import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  domains: type(
                    type({
                      boughtAt: type('number.integer | null').describe(
                        'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                      ),
                      cdnEnabled: type('boolean').describe(
                        'Wether the Cloudfare CDN is enabled for the domain or not',
                      ),
                      createdAt: type('number.integer | null').describe(
                        'A timestamp that shows when the domain was created',
                      ),
                      expiresAt: type('number.integer | null').describe(
                        "The expiration date for the domain in case it's in ZEIT",
                      ),
                      id: type('string').describe('The unique identifier of the domain.'),
                      intendedNameservers: type(
                        type('string').describe('An intended nameserver for the domain'),
                      )
                        .array()
                        .describe(
                          'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                        ),
                      name: type('string').describe('The domain name including the TLD'),
                      nameservers: type(type('string').describe('A nameserver the domain has set'))
                        .array()
                        .describe('The current nameservers we have detected for the domain'),
                      nsVerifiedAt: type('number.integer | null').describe(
                        'The timestamp of the last time the domain was verified using Nameservers',
                      ),
                      'orderedAt?': type('number.integer | null').describe(
                        'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                      ),
                      serviceType: type("'zeit.world' | 'external' | 'na'").describe(
                        'Indicates the current DNS service the domain is using',
                      ),
                      'transferredAt?': type('number.integer | null').describe(
                        'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                      ),
                      txtVerifiedAt: type('number.integer | null').describe(
                        'The timestamp of the last time the domain was verified using a TXT record',
                      ),
                      verificationRecord: type('string').describe(
                        'Indicates the verification record that should be used to verify the domain using a TXT record',
                      ),
                      verified: type('boolean').describe(
                        'Indicates if the domain ownership was already verified',
                      ),
                    }),
                  )
                    .array()
                    .describe('An Array of domains for the given account'),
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
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  domain: type({
                    aliases: type(
                      type({ alias: 'string', created: 'number.integer', id: 'string' }),
                    )
                      .array()
                      .describe('Collection of aliases where the domain is used.'),
                    boughtAt: type('number.integer | null').describe(
                      'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                    ),
                    cdnEnabled: type('boolean').describe(
                      'Wether the Cloudfare CDN is enabled for the domain or not',
                    ),
                    certs: type(type({ cns: 'string[]', created: 'number.integer', id: 'string' }))
                      .array()
                      .describe('Collection of certs for the domain'),
                    createdAt: type('number.integer | null').describe(
                      'A timestamp that shows when the domain was created',
                    ),
                    creator: type({
                      'customerId?': 'string',
                      email: 'string',
                      id: 'string',
                      'isDomainReseller?': 'boolean',
                      username: 'string',
                    }).describe('Information about who added the domain'),
                    expiresAt: type('number.integer | null').describe(
                      "The expiration date for the domain in case it's in ZEIT",
                    ),
                    id: type('string').describe('The unique identifier of the domain.'),
                    intendedNameservers: type(
                      type('string').describe('An intended nameserver for the domain'),
                    )
                      .array()
                      .describe(
                        'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                      ),
                    name: type('string').describe('The domain name including the TLD'),
                    nameservers: type(type('string').describe('A nameserver the domain has set'))
                      .array()
                      .describe('The current nameservers we have detected for the domain'),
                    nsVerifiedAt: type('number.integer | null').describe(
                      'The timestamp of the last time the domain was verified using Nameservers',
                    ),
                    'orderedAt?': type('number.integer | null').describe(
                      'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                    ),
                    serviceType: type("'zeit.world' | 'external' | 'na'").describe(
                      'Indicates the current DNS service the domain is using',
                    ),
                    suffix: type('boolean').describe(
                      'Tells if the domain is being used as a custom suffix for the user or team',
                    ),
                    'transferredAt?': type('number.integer | null').describe(
                      'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                    ),
                    txtVerifiedAt: type('number.integer | null').describe(
                      'The timestamp of the last time the domain was verified using a TXT record',
                    ),
                    verificationRecord: type('string').describe(
                      'Indicates the verification record that should be used to verify the domain using a TXT record',
                    ),
                    verified: type('boolean').describe(
                      'Indicates if the domain ownership was already verified',
                    ),
                  }).describe('The domain information'),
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
                type({ error: type({ code: "'not_found'", message: 'string', name: 'string' }) }),
              ),
            },
          },
          description: 'Not Found',
        },
      },
      summary: 'Get a domain for the authenticated user by name',
      tags: ['domains'],
    }),
    validator('param', type({ name: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
