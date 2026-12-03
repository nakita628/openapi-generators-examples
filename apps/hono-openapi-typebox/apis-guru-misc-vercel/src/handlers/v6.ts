import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FileTreeSchema, PaginationSchema } from '../components'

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
    '/v6/deployments',
    describeRoute({
      description:
        "List deployments under the account corresponding to the API token. If a deployment hasn't finished uploading (is incomplete), the `url` property will have a value of `null`.",
      operationId: 'getDeployments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    deployments: Type.Array(
                      Type.Object({
                        aliasAssigned: Type.Optional(
                          Type.Union([Type.Union([Type.Number(), Type.Boolean()]), Type.Null()]),
                        ),
                        aliasError: Type.Optional(
                          Type.Union([
                            Type.Object(
                              { code: Type.String(), message: Type.String() },
                              {
                                description:
                                  'An error object in case aliasing of the deployment failed.',
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        buildingAt: Type.Optional(
                          Type.Number({
                            description: 'Timestamp of when the deployment started building at.',
                            examples: [1609492210000],
                          }),
                        ),
                        checksConclusion: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('succeeded'),
                              Type.Literal('failed'),
                              Type.Literal('skipped'),
                              Type.Literal('canceled'),
                            ],
                            { description: 'Conclusion for checks' },
                          ),
                        ),
                        checksState: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('registered'),
                              Type.Literal('running'),
                              Type.Literal('completed'),
                            ],
                            { description: 'State of all registered checks' },
                          ),
                        ),
                        created: Type.Number({
                          description: 'Timestamp of when the deployment got created.',
                          examples: [1609492210000],
                        }),
                        createdAt: Type.Optional(
                          Type.Number({
                            description: 'Timestamp of when the deployment got created.',
                            examples: [1609492210000],
                          }),
                        ),
                        creator: Type.Object(
                          {
                            email: Type.Optional(
                              Type.String({
                                description: 'The email address of the user.',
                                examples: ['example@example.com'],
                              }),
                            ),
                            githubLogin: Type.Optional(
                              Type.String({
                                description: 'The GitHub login of the user.',
                                examples: ['johndoe'],
                              }),
                            ),
                            gitlabLogin: Type.Optional(
                              Type.String({
                                description: 'The GitLab login of the user.',
                                examples: ['johndoe'],
                              }),
                            ),
                            uid: Type.String({
                              description: 'The unique identifier of the user.',
                              examples: ['eLrCnEgbKhsHyfbiNR7E8496'],
                            }),
                            username: Type.Optional(
                              Type.String({
                                description: 'The username of the user.',
                                examples: ['johndoe'],
                              }),
                            ),
                          },
                          {
                            description:
                              'Metadata information of the user who created the deployment.',
                          },
                        ),
                        inspectorUrl: Type.Union([
                          Type.String({
                            description: 'Vercel URL to inspect the deployment.',
                            examples: [
                              'https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq',
                            ],
                          }),
                          Type.Null(),
                        ]),
                        isRollbackCandidate: Type.Optional(
                          Type.Union([
                            Type.Boolean({
                              description: 'Deployment can be used for instant rollback',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        meta: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.String({
                              description: "An object containing the deployment's metadata",
                              examples: [{ foo: 'bar' }],
                            }),
                            {
                              description: "An object containing the deployment's metadata",
                              examples: [{ foo: 'bar' }],
                            },
                          ),
                        ),
                        name: Type.String({
                          description: 'The name of the deployment.',
                          examples: ['docs'],
                        }),
                        ready: Type.Optional(
                          Type.Number({
                            description: 'Timestamp of when the deployment got ready.',
                            examples: [1609492210000],
                          }),
                        ),
                        source: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('cli'),
                              Type.Literal('git'),
                              Type.Literal('import'),
                              Type.Literal('import/repo'),
                              Type.Literal('clone/repo'),
                            ],
                            { description: 'The source of the deployment.', examples: ['cli'] },
                          ),
                        ),
                        state: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('BUILDING'),
                              Type.Literal('ERROR'),
                              Type.Literal('INITIALIZING'),
                              Type.Literal('QUEUED'),
                              Type.Literal('READY'),
                              Type.Literal('CANCELED'),
                            ],
                            {
                              description: 'In which state is the deployment.',
                              examples: ['READY'],
                            },
                          ),
                        ),
                        target: Type.Optional(
                          Type.Union([
                            Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                              description:
                                'On which environment has the deployment been deployed to.',
                              examples: ['production'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        type: Type.Literal('LAMBDAS', {
                          description: 'The type of the deployment.',
                          examples: ['LAMBDAS'],
                        }),
                        uid: Type.String({
                          description: 'The unique identifier of the deployment.',
                          examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'],
                        }),
                        url: Type.String({
                          description: 'The URL of the deployment.',
                          examples: ['docs-9jaeg38me.vercel.app'],
                        }),
                      }),
                    ),
                    pagination: PaginationSchema,
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List deployments',
      tags: ['deployments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          app: Type.Optional(
            Type.String({ description: 'Name of the deployment.', examples: ['docs'] }),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          projectId: Type.Optional(
            Type.String({
              description: 'Filter deployments from the given `projectId`.',
              examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'],
            }),
          ),
          target: Type.Optional(
            Type.Union([Type.Literal('production'), Type.Literal('preview')], {
              description: 'Filter deployments based on the environment.',
              examples: ['production'],
            }),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          users: Type.Optional(
            Type.String({
              description: 'Filter out deployments based on users who have created the deployment.',
              examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'],
            }),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(
            Type.String({
              description:
                'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
              examples: ['BUILDING,READY'],
            }),
          ),
          rollbackCandidate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          teamId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/deployments/:id/files',
    describeRoute({
      description:
        'Allows to retrieve the file structure of a deployment by supplying the deployment unique identifier.',
      operationId: 'listDeploymentFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FileTreeSchema))),
            },
          },
          description: 'Retrieved the file tree successfully',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'File tree not found\nDeployment not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List Deployment Files',
      tags: ['deployments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The unique deployment identifier' }) }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/deployments/:id/files/:fileId',
    describeRoute({
      description:
        'Allows to retrieve the content of a file by supplying the file identifier and the deployment unique identifier. The response body will contain the raw content of the file.',
      operationId: 'getDeploymentFileContents',
      responses: {
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'File not found\nDeployment not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get Deployment File Contents',
      tags: ['deployments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ description: 'The unique deployment identifier' }),
          fileId: Type.String({ description: 'The unique file identifier' }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v6/domains/:domain',
    describeRoute({
      description:
        'Delete a previously registered domain name from Vercel. Deleting a domain will automatically remove any associated aliases.',
      operationId: 'deleteDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ uid: Type.String() }))),
            },
          },
          description: 'Successful response removing a domain.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Remove a domain by name',
      tags: ['domains'],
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/domains/:domain/config',
    describeRoute({
      description: "Get a Domain's configuration.",
      operationId: 'getDomainConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    acceptedChallenges: Type.Optional(
                      Type.Array(
                        Type.Union([Type.Literal('dns-01'), Type.Literal('http-01')], {
                          description:
                            'Which challenge types the domain can use for issuing certs.',
                        }),
                        {
                          description:
                            'Which challenge types the domain can use for issuing certs.',
                        },
                      ),
                    ),
                    configuredBy: Type.Optional(
                      Type.Union([
                        Type.Union(
                          [Type.Literal('CNAME'), Type.Literal('A'), Type.Literal('http')],
                          {
                            description:
                              "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    misconfigured: Type.Boolean({
                      description:
                        'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: "Get a Domain's configuration",
      tags: ['domains'],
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
