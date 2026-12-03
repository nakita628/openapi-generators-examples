import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BulkSMSRequestSchema } from '../components'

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

export const sendbatchHandler = new Hono().post(
  '/sendbatch',
  describeRoute({
    deprecated: false,
    description: 'Send Bulk SMS  to multiple recipients using D7 SMS Gateway',
    operationId: 'SendbatchPost',
    responses: { '200': { description: '', headers: {} } },
    summary: 'Bulk SMS',
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'content-type': Type.String(), accept: Type.String() })),
  ),
  validator('json', toStandardSchemaV1(BulkSMSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
