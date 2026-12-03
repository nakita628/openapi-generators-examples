import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SendSMSRequestSchema } from '../components'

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

export const sendHandler = new Hono().post(
  '/send',
  describeRoute({
    deprecated: false,
    description: 'Send SMS  to recipients using D7 SMS Gateway',
    operationId: 'SendPost',
    responses: {
      '200': { description: '', headers: {} },
      '500': {
        content: { 'application/json': { schema: {} } },
        description: 'Internal Server Error',
      },
    },
    summary: 'SendSMS',
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'content-type': Type.String(), accept: Type.String() })),
  ),
  validator('json', toStandardSchemaV1(SendSMSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
