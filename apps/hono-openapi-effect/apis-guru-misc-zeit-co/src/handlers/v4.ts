import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    domains: Schema.Array(
                      Schema.Struct({
                        boughtAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description:
                            'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                        }),
                        cdnEnabled: Schema.Boolean.annotate({
                          description: 'Wether the Cloudfare CDN is enabled for the domain or not',
                        }),
                        createdAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description: 'A timestamp that shows when the domain was created',
                        }),
                        expiresAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description: "The expiration date for the domain in case it's in ZEIT",
                        }),
                        id: Schema.String.annotate({
                          description: 'The unique identifier of the domain.',
                        }),
                        intendedNameservers: Schema.Array(
                          Schema.String.annotate({
                            description: 'An intended nameserver for the domain',
                          }),
                        ).annotate({
                          description:
                            'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                        }),
                        name: Schema.String.annotate({
                          description: 'The domain name including the TLD',
                        }),
                        nameservers: Schema.Array(
                          Schema.String.annotate({
                            description: 'A nameserver the domain has set',
                          }),
                        ).annotate({
                          description: 'The current nameservers we have detected for the domain',
                        }),
                        nsVerifiedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description:
                            'The timestamp of the last time the domain was verified using Nameservers',
                        }),
                        orderedAt: Schema.optionalKey(
                          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                            description:
                              'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                          }),
                        ),
                        serviceType: Schema.Literals(['zeit.world', 'external', 'na']).annotate({
                          description: 'Indicates the current DNS service the domain is using',
                        }),
                        transferredAt: Schema.optionalKey(
                          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                            description:
                              'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                          }),
                        ),
                        txtVerifiedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description:
                            'The timestamp of the last time the domain was verified using a TXT record',
                        }),
                        verificationRecord: Schema.String.annotate({
                          description:
                            'Indicates the verification record that should be used to verify the domain using a TXT record',
                        }),
                        verified: Schema.Boolean.annotate({
                          description: 'Indicates if the domain ownership was already verified',
                        }),
                      }),
                    ).annotate({ description: 'An Array of domains for the given account' }),
                  }).annotate({
                    jsonSchemaExamples: [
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of domains registered for the authenticating user.',
      tags: ['domains'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    domain: Schema.Struct({
                      aliases: Schema.Array(
                        Schema.Struct({
                          alias: Schema.String,
                          created: Schema.Number.check(Schema.isInt()),
                          id: Schema.String,
                        }),
                      ).annotate({
                        description: 'Collection of aliases where the domain is used.',
                      }),
                      boughtAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                      }),
                      cdnEnabled: Schema.Boolean.annotate({
                        description: 'Wether the Cloudfare CDN is enabled for the domain or not',
                      }),
                      certs: Schema.Array(
                        Schema.Struct({
                          cns: Schema.Array(Schema.String),
                          created: Schema.Number.check(Schema.isInt()),
                          id: Schema.String,
                        }),
                      ).annotate({ description: 'Collection of certs for the domain' }),
                      createdAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'A timestamp that shows when the domain was created',
                      }),
                      creator: Schema.Struct({
                        customerId: Schema.optionalKey(Schema.String),
                        email: Schema.String,
                        id: Schema.String,
                        isDomainReseller: Schema.optionalKey(Schema.Boolean),
                        username: Schema.String,
                      }).annotate({ description: 'Information about who added the domain' }),
                      expiresAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: "The expiration date for the domain in case it's in ZEIT",
                      }),
                      id: Schema.String.annotate({
                        description: 'The unique identifier of the domain.',
                      }),
                      intendedNameservers: Schema.Array(
                        Schema.String.annotate({
                          description: 'An intended nameserver for the domain',
                        }),
                      ).annotate({
                        description:
                          'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                      }),
                      name: Schema.String.annotate({
                        description: 'The domain name including the TLD',
                      }),
                      nameservers: Schema.Array(
                        Schema.String.annotate({ description: 'A nameserver the domain has set' }),
                      ).annotate({
                        description: 'The current nameservers we have detected for the domain',
                      }),
                      nsVerifiedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'The timestamp of the last time the domain was verified using Nameservers',
                      }),
                      orderedAt: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description:
                            'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                        }),
                      ),
                      serviceType: Schema.Literals(['zeit.world', 'external', 'na']).annotate({
                        description: 'Indicates the current DNS service the domain is using',
                      }),
                      suffix: Schema.Boolean.annotate({
                        description:
                          'Tells if the domain is being used as a custom suffix for the user or team',
                      }),
                      transferredAt: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description:
                            'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                        }),
                      ),
                      txtVerifiedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'The timestamp of the last time the domain was verified using a TXT record',
                      }),
                      verificationRecord: Schema.String.annotate({
                        description:
                          'Indicates the verification record that should be used to verify the domain using a TXT record',
                      }),
                      verified: Schema.Boolean.annotate({
                        description: 'Indicates if the domain ownership was already verified',
                      }),
                    }).annotate({ description: 'The domain information' }),
                  }).annotate({
                    jsonSchemaExamples: [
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
              ),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.Struct({
                      code: Schema.Literal('not_found'),
                      message: Schema.String,
                      name: Schema.String,
                    }),
                  }).annotate({
                    jsonSchemaExamples: [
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
              ),
            },
          },
          description: 'Not Found',
        },
      },
      summary: 'Get a domain for the authenticated user by name',
      tags: ['domains'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
