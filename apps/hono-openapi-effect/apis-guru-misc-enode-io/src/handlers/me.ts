import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).annotate({ jsonSchemaExamples: ['123456789-ABc'] }),
                    ),
                    linkedVendors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          isValid: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
                            }),
                          ),
                          vendor: Schema.optionalKey(
                            Paths1me1vendors1VendorDeleteParameters0Schema,
                          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vendor: Schema.Literals([
            'TESLA',
            'BMW',
            'AUDI',
            'VOLKSWAGEN',
            'HYUNDAI',
            'PEUGEOT',
            'NISSAN',
          ]).annotate({ description: 'Vendor ID', jsonSchemaExamples: ['TESLA'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
