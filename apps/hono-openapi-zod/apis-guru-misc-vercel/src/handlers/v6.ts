import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FileTreeSchema, PaginationSchema } from '../components'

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
                z.object({
                  deployments: z.array(
                    z.object({
                      aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
                      aliasError: z
                        .object({ code: z.string(), message: z.string() })
                        .nullable()
                        .meta({
                          description: 'An error object in case aliasing of the deployment failed.',
                        })
                        .exactOptional(),
                      buildingAt: z
                        .number()
                        .meta({
                          description: 'Timestamp of when the deployment started building at.',
                          examples: [1609492210000],
                        })
                        .exactOptional(),
                      checksConclusion: z
                        .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                        .meta({ description: 'Conclusion for checks' })
                        .exactOptional(),
                      checksState: z
                        .enum(['registered', 'running', 'completed'])
                        .meta({ description: 'State of all registered checks' })
                        .exactOptional(),
                      created: z
                        .number()
                        .meta({
                          description: 'Timestamp of when the deployment got created.',
                          examples: [1609492210000],
                        }),
                      createdAt: z
                        .number()
                        .meta({
                          description: 'Timestamp of when the deployment got created.',
                          examples: [1609492210000],
                        })
                        .exactOptional(),
                      creator: z
                        .object({
                          email: z
                            .string()
                            .meta({
                              description: 'The email address of the user.',
                              examples: ['example@example.com'],
                            })
                            .exactOptional(),
                          githubLogin: z
                            .string()
                            .meta({
                              description: 'The GitHub login of the user.',
                              examples: ['johndoe'],
                            })
                            .exactOptional(),
                          gitlabLogin: z
                            .string()
                            .meta({
                              description: 'The GitLab login of the user.',
                              examples: ['johndoe'],
                            })
                            .exactOptional(),
                          uid: z
                            .string()
                            .meta({
                              description: 'The unique identifier of the user.',
                              examples: ['eLrCnEgbKhsHyfbiNR7E8496'],
                            }),
                          username: z
                            .string()
                            .meta({
                              description: 'The username of the user.',
                              examples: ['johndoe'],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Metadata information of the user who created the deployment.',
                        }),
                      inspectorUrl: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Vercel URL to inspect the deployment.',
                          examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
                        }),
                      isRollbackCandidate: z
                        .boolean()
                        .nullable()
                        .meta({ description: 'Deployment can be used for instant rollback' })
                        .exactOptional(),
                      meta: z
                        .record(
                          z.string(),
                          z
                            .string()
                            .meta({
                              description: "An object containing the deployment's metadata",
                              examples: [{ foo: 'bar' }],
                            }),
                        )
                        .meta({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the deployment.', examples: ['docs'] }),
                      ready: z
                        .number()
                        .meta({
                          description: 'Timestamp of when the deployment got ready.',
                          examples: [1609492210000],
                        })
                        .exactOptional(),
                      source: z
                        .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
                        .meta({ description: 'The source of the deployment.', examples: ['cli'] })
                        .exactOptional(),
                      state: z
                        .enum(['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED'])
                        .meta({
                          description: 'In which state is the deployment.',
                          examples: ['READY'],
                        })
                        .exactOptional(),
                      target: z
                        .enum(['production', 'staging'])
                        .nullable()
                        .meta({
                          description: 'On which environment has the deployment been deployed to.',
                          examples: ['production'],
                        })
                        .exactOptional(),
                      type: z
                        .literal('LAMBDAS')
                        .meta({
                          description: 'The type of the deployment.',
                          examples: ['LAMBDAS'],
                        }),
                      uid: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the deployment.',
                          examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'],
                        }),
                      url: z
                        .string()
                        .meta({
                          description: 'The URL of the deployment.',
                          examples: ['docs-9jaeg38me.vercel.app'],
                        }),
                    }),
                  ),
                  pagination: PaginationSchema,
                }),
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
      z.object({
        app: z
          .string()
          .meta({ description: 'Name of the deployment.', examples: ['docs'] })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Gets the deployment created after this Date timestamp. (default: current time)',
            examples: [1612948664566],
            deprecated: true,
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Maximum number of deployments to list from a request.',
            examples: [10],
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Filter deployments from the given `projectId`.',
            examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'],
          })
          .exactOptional(),
        target: z
          .enum(['production', 'preview'])
          .meta({
            description: 'Filter deployments based on the environment.',
            examples: ['production'],
          })
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Gets the deployment created before this Date timestamp. (default: current time)',
            examples: [1612948664566],
            deprecated: true,
          })
          .exactOptional(),
        users: z
          .string()
          .meta({
            description: 'Filter out deployments based on users who have created the deployment.',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get Deployments created after this JavaScript timestamp.',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get Deployments created before this JavaScript timestamp.',
            examples: [1540095775951],
          })
          .exactOptional(),
        state: z
          .string()
          .meta({
            description:
              'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
            examples: ['BUILDING,READY'],
          })
          .exactOptional(),
        rollbackCandidate: z
          .stringbool()
          .meta({ description: 'Filter deployments based on their rollback candidacy' })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(FileTreeSchema)) } },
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
      z.object({ id: z.string().meta({ description: 'The unique deployment identifier' }) }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
      z.object({
        id: z.string().meta({ description: 'The unique deployment identifier' }),
        fileId: z.string().meta({ description: 'The unique file identifier' }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.object({ uid: z.string() })) } },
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
      z.object({
        domain: z
          .string()
          .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
                z.object({
                  acceptedChallenges: z
                    .array(
                      z
                        .enum(['dns-01', 'http-01'])
                        .meta({
                          description:
                            'Which challenge types the domain can use for issuing certs.',
                        }),
                    )
                    .meta({
                      description: 'Which challenge types the domain can use for issuing certs.',
                    })
                    .exactOptional(),
                  configuredBy: z
                    .enum(['CNAME', 'A', 'http'])
                    .nullable()
                    .meta({
                      description:
                        "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
                    })
                    .exactOptional(),
                  misconfigured: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
                    }),
                }),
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
      z.object({
        domain: z
          .string()
          .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
