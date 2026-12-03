import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const promotionalCodesHandler = new Hono()
  .get(
    '/promotional_codes',
    describeRoute({
      description: '',
      operationId: 'Get all promotional codes for user',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      promotional_code: {
                        code: 'PROMOCODE',
                        created_at: '2014-07-02T17:38:42+02:00',
                        end_date: '2099-01-31T00:00:00+01:00',
                        id: 4,
                        label: 'Parrainage chauffeur',
                        promotional_type: 'pourcent',
                        start_date: '2012-11-01T00:00:00+01:00',
                        status: 'notused',
                        value: 10,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all promotional codes for user',
      tags: ['Promotional Codes'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotional_codes',
    describeRoute({
      description: '',
      operationId: 'Add a promotional code',
      responses: { '201': { description: 'Created', headers: {} } },
      summary: 'Add a promotional code',
      tags: ['Promotional Codes'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
