import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _401ResponseSchema, WAAccountResponseSchema } from '../components'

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

export const whatsappHandler = new Hono().get(
  '/whatsapp/:external_id',
  describeRoute({
    operationId: 'GetWAAccount',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(WAAccountResponseSchema)) },
        },
        description: 'OK.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(_401ResponseSchema)) },
        },
        description: 'Unauthorized.',
      },
      '404': { description: 'Not Found.' },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Retrieve a Whatsapp account',
    tags: ['WhatsApp'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ external_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
