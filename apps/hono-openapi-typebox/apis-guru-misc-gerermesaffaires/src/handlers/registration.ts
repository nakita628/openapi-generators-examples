import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RegistrationResponse } from '../components'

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

export const registrationHandler = new Hono()
  .get(
    '/registration',
    describeRoute({
      description:
        'Returns the method to get the validation code or the link to register after invitation',
      responses: { '200': RegistrationResponse },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ Code: Type.String({ examples: ['HFIHA'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registration',
    describeRoute({
      description: 'complete the invitation',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    Private: Type.Optional(
                      Type.Object({
                        FolderId: Type.Optional(Type.String({ examples: ['POJFA987EA'] })),
                        SpaceId: Type.Optional(Type.String({ examples: ['P1234'] })),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Id of the private space and the contract folder',
        },
      },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Code: Type.Optional(Type.String({ examples: ['OJFOA'] })),
          Secret: Type.Optional(Type.String({ examples: [123456] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
