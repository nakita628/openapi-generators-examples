import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RebootandFactoryResetRequestSchema } from '../components'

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

export const rebootHandler = new Hono().post(
  '/reboot',
  describeRoute({
    deprecated: false,
    description:
      'This can simply reboot the device (`params: "now"`) or factory reset the device (`params: "fdr"`).',
    operationId: 'RebootandFactoryReset',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
        description: '',
        headers: {},
      },
    },
    summary: 'Reboot and Factory Reset',
    tags: ['Device Settings'],
  }),
  validator('json', toStandardSchemaV1(RebootandFactoryResetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
