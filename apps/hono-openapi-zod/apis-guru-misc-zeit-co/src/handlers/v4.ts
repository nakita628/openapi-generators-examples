import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const v4Handler = new Hono()
  .get(
    '/v4/domains',
    describeRoute({
      operationId: 'getDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    domains: z
                      .array(
                        z.object({
                          boughtAt: z
                            .int()
                            .nullable()
                            .meta({
                              description:
                                'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                            }),
                          cdnEnabled: z
                            .boolean()
                            .meta({
                              description:
                                'Wether the Cloudfare CDN is enabled for the domain or not',
                            }),
                          createdAt: z
                            .int()
                            .nullable()
                            .meta({
                              description: 'A timestamp that shows when the domain was created',
                            }),
                          expiresAt: z
                            .int()
                            .nullable()
                            .meta({
                              description:
                                "The expiration date for the domain in case it's in ZEIT",
                            }),
                          id: z
                            .string()
                            .meta({ description: 'The unique identifier of the domain.' }),
                          intendedNameservers: z
                            .array(
                              z
                                .string()
                                .meta({ description: 'An intended nameserver for the domain' }),
                            )
                            .meta({
                              description:
                                'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                            }),
                          name: z
                            .string()
                            .meta({ description: 'The domain name including the TLD' }),
                          nameservers: z
                            .array(
                              z.string().meta({ description: 'A nameserver the domain has set' }),
                            )
                            .meta({
                              description:
                                'The current nameservers we have detected for the domain',
                            }),
                          nsVerifiedAt: z
                            .int()
                            .nullable()
                            .meta({
                              description:
                                'The timestamp of the last time the domain was verified using Nameservers',
                            }),
                          orderedAt: z
                            .int()
                            .nullable()
                            .meta({
                              description:
                                'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                            })
                            .exactOptional(),
                          serviceType: z
                            .enum(['zeit.world', 'external', 'na'])
                            .meta({
                              description: 'Indicates the current DNS service the domain is using',
                            }),
                          transferredAt: z
                            .int()
                            .nullable()
                            .meta({
                              description:
                                'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                            })
                            .exactOptional(),
                          txtVerifiedAt: z
                            .int()
                            .nullable()
                            .meta({
                              description:
                                'The timestamp of the last time the domain was verified using a TXT record',
                            }),
                          verificationRecord: z
                            .string()
                            .meta({
                              description:
                                'Indicates the verification record that should be used to verify the domain using a TXT record',
                            }),
                          verified: z
                            .boolean()
                            .meta({
                              description: 'Indicates if the domain ownership was already verified',
                            }),
                        }),
                      )
                      .meta({ description: 'An Array of domains for the given account' }),
                  })
                  .meta({
                    examples: [
                      {
                        domains: [
                          {
                            boughtAt: 1549492066000,
                            cdnEnabled: false,
                            createdAt: 1549492062697,
                            expiresAt: 1581033599000,
                            id: 'Qmf2RSrNz5sqt6nznp4JpAyXgT6pY65qwJJn8gESt2iKoi',
                            intendedNameservers: [
                              'b.zeit-world.co.uk',
                              'c.zeit-world.org',
                              'e.zeit-world.com',
                              'f.zeit-world.net',
                            ],
                            name: 'zeit.rocks',
                            nameservers: [
                              'f.zeit-world.net',
                              'e.zeit-world.com',
                              'b.zeit-world.co.uk',
                              'c.zeit-world.org',
                            ],
                            nsVerifiedAt: 1549492417256,
                            orderedAt: 1549492057859,
                            serviceType: 'zeit.world',
                            txtVerifiedAt: null,
                            verificationRecord: 'QmReErtvkKUkogSYEAFJCQVPboxRcrCygaFG8xUKinurD4',
                            verified: true,
                          },
                        ],
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of domains registered for the authenticating user.',
      tags: ['domains'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/:name',
    describeRoute({
      operationId: 'getDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    domain: z
                      .object({
                        aliases: z
                          .array(z.object({ alias: z.string(), created: z.int(), id: z.string() }))
                          .meta({ description: 'Collection of aliases where the domain is used.' }),
                        boughtAt: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                          }),
                        cdnEnabled: z
                          .boolean()
                          .meta({
                            description:
                              'Wether the Cloudfare CDN is enabled for the domain or not',
                          }),
                        certs: z
                          .array(
                            z.object({
                              cns: z.array(z.string()),
                              created: z.int(),
                              id: z.string(),
                            }),
                          )
                          .meta({ description: 'Collection of certs for the domain' }),
                        createdAt: z
                          .int()
                          .nullable()
                          .meta({
                            description: 'A timestamp that shows when the domain was created',
                          }),
                        creator: z
                          .object({
                            customerId: z.string().exactOptional(),
                            email: z.string(),
                            id: z.string(),
                            isDomainReseller: z.boolean().exactOptional(),
                            username: z.string(),
                          })
                          .meta({ description: 'Information about who added the domain' }),
                        expiresAt: z
                          .int()
                          .nullable()
                          .meta({
                            description: "The expiration date for the domain in case it's in ZEIT",
                          }),
                        id: z
                          .string()
                          .meta({ description: 'The unique identifier of the domain.' }),
                        intendedNameservers: z
                          .array(
                            z
                              .string()
                              .meta({ description: 'An intended nameserver for the domain' }),
                          )
                          .meta({
                            description:
                              'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                          }),
                        name: z.string().meta({ description: 'The domain name including the TLD' }),
                        nameservers: z
                          .array(
                            z.string().meta({ description: 'A nameserver the domain has set' }),
                          )
                          .meta({
                            description: 'The current nameservers we have detected for the domain',
                          }),
                        nsVerifiedAt: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              'The timestamp of the last time the domain was verified using Nameservers',
                          }),
                        orderedAt: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                          })
                          .exactOptional(),
                        serviceType: z
                          .enum(['zeit.world', 'external', 'na'])
                          .meta({
                            description: 'Indicates the current DNS service the domain is using',
                          }),
                        suffix: z
                          .boolean()
                          .meta({
                            description:
                              'Tells if the domain is being used as a custom suffix for the user or team',
                          }),
                        transferredAt: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                          })
                          .exactOptional(),
                        txtVerifiedAt: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              'The timestamp of the last time the domain was verified using a TXT record',
                          }),
                        verificationRecord: z
                          .string()
                          .meta({
                            description:
                              'Indicates the verification record that should be used to verify the domain using a TXT record',
                          }),
                        verified: z
                          .boolean()
                          .meta({
                            description: 'Indicates if the domain ownership was already verified',
                          }),
                      })
                      .meta({ description: 'The domain information' }),
                  })
                  .meta({
                    examples: [
                      {
                        domain: {
                          aliases: [],
                          boughtAt: null,
                          cdnEnabled: false,
                          certs: [],
                          createdAt: 1544658552174,
                          creator: {
                            customerId: 'cus_COxSxT1ysva5Xa',
                            email: 'demo@zeit.co',
                            id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                            username: 'zeit_user',
                          },
                          expiresAt: null,
                          id: 'EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1',
                          intendedNameservers: [
                            'a.zeit-world.co.uk',
                            'c.zeit-world.org',
                            'd.zeit-world.com',
                            'f.zeit-world.net',
                          ],
                          name: 'my-zeit-domain.website',
                          nameservers: ['ns1.nameserver.net', 'ns2.nameserver.net'],
                          nsVerifiedAt: null,
                          serviceType: 'external',
                          suffix: false,
                          txtVerifiedAt: null,
                          verificationRecord: 'YMc9dEJKbAncYtTqSH8dp1j5NXycfEzyjkzBJ3m3UGwR43',
                          verified: false,
                        },
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    error: z.object({
                      code: z.literal('not_found'),
                      message: z.string(),
                      name: z.string(),
                    }),
                  })
                  .meta({
                    examples: [
                      {
                        error: {
                          code: 'not_found',
                          message: 'The domain with name zeit.rocks could not be found',
                          name: 'zeit.rocks',
                        },
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'Not Found',
        },
      },
      summary: 'Get a domain for the authenticated user by name',
      tags: ['domains'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
