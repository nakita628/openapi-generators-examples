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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      domains: Type.Array(
                        Type.Object({
                          boughtAt: Type.Union([
                            Type.Integer({
                              description:
                                'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                            }),
                            Type.Null(),
                          ]),
                          cdnEnabled: Type.Boolean({
                            description:
                              'Wether the Cloudfare CDN is enabled for the domain or not',
                          }),
                          createdAt: Type.Union([
                            Type.Integer({
                              description: 'A timestamp that shows when the domain was created',
                            }),
                            Type.Null(),
                          ]),
                          expiresAt: Type.Union([
                            Type.Integer({
                              description:
                                "The expiration date for the domain in case it's in ZEIT",
                            }),
                            Type.Null(),
                          ]),
                          id: Type.String({ description: 'The unique identifier of the domain.' }),
                          intendedNameservers: Type.Array(
                            Type.String({ description: 'An intended nameserver for the domain' }),
                            {
                              description:
                                'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                            },
                          ),
                          name: Type.String({ description: 'The domain name including the TLD' }),
                          nameservers: Type.Array(
                            Type.String({ description: 'A nameserver the domain has set' }),
                            {
                              description:
                                'The current nameservers we have detected for the domain',
                            },
                          ),
                          nsVerifiedAt: Type.Union([
                            Type.Integer({
                              description:
                                'The timestamp of the last time the domain was verified using Nameservers',
                            }),
                            Type.Null(),
                          ]),
                          orderedAt: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          serviceType: Type.Union(
                            [
                              Type.Literal('zeit.world'),
                              Type.Literal('external'),
                              Type.Literal('na'),
                            ],
                            {
                              description: 'Indicates the current DNS service the domain is using',
                            },
                          ),
                          transferredAt: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          txtVerifiedAt: Type.Union([
                            Type.Integer({
                              description:
                                'The timestamp of the last time the domain was verified using a TXT record',
                            }),
                            Type.Null(),
                          ]),
                          verificationRecord: Type.String({
                            description:
                              'Indicates the verification record that should be used to verify the domain using a TXT record',
                          }),
                          verified: Type.Boolean({
                            description: 'Indicates if the domain ownership was already verified',
                          }),
                        }),
                        { description: 'An Array of domains for the given account' },
                      ),
                    },
                    {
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
                    },
                  ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      domain: Type.Object(
                        {
                          aliases: Type.Array(
                            Type.Object({
                              alias: Type.String(),
                              created: Type.Integer(),
                              id: Type.String(),
                            }),
                            { description: 'Collection of aliases where the domain is used.' },
                          ),
                          boughtAt: Type.Union([
                            Type.Integer({
                              description:
                                'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                            }),
                            Type.Null(),
                          ]),
                          cdnEnabled: Type.Boolean({
                            description:
                              'Wether the Cloudfare CDN is enabled for the domain or not',
                          }),
                          certs: Type.Array(
                            Type.Object({
                              cns: Type.Array(Type.String()),
                              created: Type.Integer(),
                              id: Type.String(),
                            }),
                            { description: 'Collection of certs for the domain' },
                          ),
                          createdAt: Type.Union([
                            Type.Integer({
                              description: 'A timestamp that shows when the domain was created',
                            }),
                            Type.Null(),
                          ]),
                          creator: Type.Object(
                            {
                              customerId: Type.Optional(Type.String()),
                              email: Type.String(),
                              id: Type.String(),
                              isDomainReseller: Type.Optional(Type.Boolean()),
                              username: Type.String(),
                            },
                            { description: 'Information about who added the domain' },
                          ),
                          expiresAt: Type.Union([
                            Type.Integer({
                              description:
                                "The expiration date for the domain in case it's in ZEIT",
                            }),
                            Type.Null(),
                          ]),
                          id: Type.String({ description: 'The unique identifier of the domain.' }),
                          intendedNameservers: Type.Array(
                            Type.String({ description: 'An intended nameserver for the domain' }),
                            {
                              description:
                                'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                            },
                          ),
                          name: Type.String({ description: 'The domain name including the TLD' }),
                          nameservers: Type.Array(
                            Type.String({ description: 'A nameserver the domain has set' }),
                            {
                              description:
                                'The current nameservers we have detected for the domain',
                            },
                          ),
                          nsVerifiedAt: Type.Union([
                            Type.Integer({
                              description:
                                'The timestamp of the last time the domain was verified using Nameservers',
                            }),
                            Type.Null(),
                          ]),
                          orderedAt: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          serviceType: Type.Union(
                            [
                              Type.Literal('zeit.world'),
                              Type.Literal('external'),
                              Type.Literal('na'),
                            ],
                            {
                              description: 'Indicates the current DNS service the domain is using',
                            },
                          ),
                          suffix: Type.Boolean({
                            description:
                              'Tells if the domain is being used as a custom suffix for the user or team',
                          }),
                          transferredAt: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          txtVerifiedAt: Type.Union([
                            Type.Integer({
                              description:
                                'The timestamp of the last time the domain was verified using a TXT record',
                            }),
                            Type.Null(),
                          ]),
                          verificationRecord: Type.String({
                            description:
                              'Indicates the verification record that should be used to verify the domain using a TXT record',
                          }),
                          verified: Type.Boolean({
                            description: 'Indicates if the domain ownership was already verified',
                          }),
                        },
                        { description: 'The domain information' },
                      ),
                    },
                    {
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
                    },
                  ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      error: Type.Object({
                        code: Type.Literal('not_found'),
                        message: Type.String(),
                        name: Type.String(),
                      }),
                    },
                    {
                      examples: [
                        {
                          error: {
                            code: 'not_found',
                            message: 'The domain with name zeit.rocks could not be found',
                            name: 'zeit.rocks',
                          },
                        },
                      ],
                    },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
