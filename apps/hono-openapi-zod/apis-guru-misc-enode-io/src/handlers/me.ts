import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  id: z
                    .string()
                    .min(1)
                    .meta({ examples: ['123456789-ABc'] })
                    .exactOptional(),
                  linkedVendors: z
                    .array(
                      z.object({
                        isValid: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
                          })
                          .exactOptional(),
                        vendor: Paths1me1vendors1VendorDeleteParameters0Schema.exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        vendor: z
          .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
          .meta({ description: 'Vendor ID', examples: ['TESLA'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
