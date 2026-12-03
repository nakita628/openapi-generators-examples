import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      description:
        'Returns metadata about the authenticated User, including a list of vendors for which the user has provided credentials.',
      operationId: 'getMe',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ minLength: 1, examples: ['123456789-ABc'] })),
                    linkedVendors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          isValid: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
                            }),
                          ),
                          vendor: Type.Optional(Paths1me1vendors1VendorDeleteParameters0Schema),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [{ UserAccessToken: [] }],
      summary: 'Get My User',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/vendors/:vendor',
    describeRoute({
      description:
        "Disconnect a single Vendor from the User's account.\n\nAll stored data about their Vendor account will be deleted, and any vehicles that were provided by that Vendor will disappear from the system.",
      operationId: 'disconnectVendor',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ UserAccessToken: [] }],
      summary: 'Disconnect Vendor',
      tags: ['Me'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          vendor: Type.Union(
            [
              Type.Literal('TESLA'),
              Type.Literal('BMW'),
              Type.Literal('AUDI'),
              Type.Literal('VOLKSWAGEN'),
              Type.Literal('HYUNDAI'),
              Type.Literal('PEUGEOT'),
              Type.Literal('NISSAN'),
            ],
            { description: 'Vendor ID', examples: ['TESLA'] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
