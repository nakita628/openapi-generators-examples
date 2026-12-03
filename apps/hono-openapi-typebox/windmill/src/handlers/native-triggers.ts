import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NativeServiceNameSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const nativeTriggersHandler = new Hono().post(
  '/native_triggers/:service_name/w/:workspace_id/webhook/:internal_id',
  describeRoute({
    summary: 'receive webhook from external native trigger service',
    operationId: 'nativeTriggerWebhook',
    tags: ['native_trigger'],
    responses: {
      '200': {
        description: 'webhook received successfully',
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        service_name: NativeServiceNameSchema,
        workspace_id: Type.String(),
        internal_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(Type.Any())),
  (c) => { throw new Error('Not implemented') },
)
