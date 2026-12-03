import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: ['123456789-ABc'] }),
                    ),
                    linkedVendors: v.array(
                      v.partial(
                        v.object({
                          isValid: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
                            ),
                          ),
                          vendor: Paths1me1vendors1VendorDeleteParameters0Schema,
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
      v.object({
        vendor: v.pipe(
          v.picklist(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN']),
          v.description('Vendor ID'),
          v.metadata({ examples: ['TESLA'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
