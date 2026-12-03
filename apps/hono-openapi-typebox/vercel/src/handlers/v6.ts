import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginationSchema, AuthTokenSchema, FileTreeSchema } from '../components'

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

export const v6Handler = new Hono()
  .get(
    '/v6/domains/:domain/config',
    describeRoute({
      description: "Get a Domain's configuration.",
      operationId: 'getDomainConfig',
      security: [{ bearerToken: [] }],
      summary: "Get a Domain's configuration",
      tags: ['domains'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    acceptedChallenges: Type.Array(
                      Type.Union([Type.Literal('dns-01'), Type.Literal('http-01')], {
                        description: 'Which challenge types the domain can use for issuing certs.',
                      }),
                      {
                        description: 'Which challenge types the domain can use for issuing certs.',
                      },
                    ),
                    configuredBy: Type.Union([
                      Type.Union(
                        [
                          Type.Literal('A'),
                          Type.Literal('CNAME'),
                          Type.Literal('dns-01'),
                          Type.Literal('http'),
                        ],
                        {
                          description:
                            "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `dns-01`: Domain is not resolving to Vercel but dns-01 challenge is enabled. - `null`: Domain is not resolving to Vercel.",
                        },
                      ),
                      Type.Null(),
                    ]),
                    recommendedCNAME: Type.Array(
                      Type.Object(
                        { rank: Type.Number(), value: Type.String() },
                        {
                          description:
                            'Recommended CNAMEs for the domain. rank=1 is the preferred value to use.',
                        },
                      ),
                      {
                        description:
                          'Recommended CNAMEs for the domain. rank=1 is the preferred value to use.',
                      },
                    ),
                    recommendedIPv4: Type.Array(
                      Type.Object(
                        { rank: Type.Number(), value: Type.Array(Type.String()) },
                        {
                          description:
                            'Recommended IPv4s for the domain. rank=1 is the preferred value(s) to use. Only using 1 ip value is acceptable.',
                        },
                      ),
                      {
                        description:
                          'Recommended IPv4s for the domain. rank=1 is the preferred value(s) to use. Only using 1 ip value is acceptable.',
                      },
                    ),
                    misconfigured: Type.Union([Type.Literal(false), Type.Literal(true)], {
                      description:
                        'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({
            description: 'The name of the domain.',
            examples: ['example.com'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectIdOrName: Type.Optional(
            Type.String({
              description:
                'The project id or name that will be associated with the domain. Use this when the domain is not yet associated with a project.',
            }),
          ),
          strict: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description:
                "When true, the response will only include the nameservers assigned directly to the specified domain. When false and there are no nameservers assigned directly to the specified domain, the response will include the nameservers of the domain's parent zone.",
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v6/domains/:domain',
    describeRoute({
      description:
        'Delete a previously registered domain name from Vercel. Deleting a domain will automatically remove any associated aliases.',
      operationId: 'deleteDomain',
      security: [{ bearerToken: [] }],
      summary: 'Remove a domain by name',
      tags: ['domains'],
      responses: {
        '200': {
          description: 'Successful response removing a domain.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ uid: Type.String() }))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({
            description: 'The name of the domain.',
            examples: ['example.com'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/user/tokens',
    describeRoute({
      description: "Retrieve a list of the current User's authentication tokens.",
      operationId: 'listAuthTokens',
      security: [{ bearerToken: [] }],
      summary: 'List Auth Tokens',
      tags: ['authentication'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      pagination: Type.Object({
                        count: Type.Number(),
                        next: Type.Union([Type.String(), Type.Null()]),
                        prev: Type.Union([Type.String(), Type.Null()]),
                      }),
                      tokens: Type.Array(AuthTokenSchema),
                    }),
                    Type.Object({
                      pagination: PaginationSchema,
                      tokens: Type.Array(AuthTokenSchema),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '410': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kind: Type.Optional(
            Type.Union(
              [
                Type.Literal('access-token'),
                Type.Literal('all'),
                Type.Literal('app'),
                Type.Literal('sign-in-session'),
              ],
              { description: 'Filter by token kind. Omit or use `all` to include every kind.' },
            ),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('active'),
                Type.Literal('all'),
                Type.Literal('expired'),
                Type.Literal('revoked'),
              ],
              { description: 'Filter by token status. Omit or use `all` to include every status.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/deployments/:id/files',
    describeRoute({
      description:
        'Allows to retrieve the file structure of the source code of a deployment by supplying the deployment unique identifier. If the deployment was created with the Vercel CLI or the API directly with the `files` key, it will have a file tree that can be retrievable.',
      operationId: 'listDeploymentFiles',
      security: [{ bearerToken: [] }],
      summary: 'List Deployment Files',
      tags: ['deployments'],
      responses: {
        '200': {
          description: 'Retrieved the file tree successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FileTreeSchema))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'File tree not found\nDeployment not found' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The unique deployment identifier' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
