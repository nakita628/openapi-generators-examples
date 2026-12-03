import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  deployments: v.array(
                    v.object({
                      aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
                      aliasError: v.optional(
                        v.pipe(
                          v.nullable(v.object({ code: v.string(), message: v.string() })),
                          v.description(
                            'An error object in case aliasing of the deployment failed.',
                          ),
                        ),
                      ),
                      buildingAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('Timestamp of when the deployment started building at.'),
                          v.metadata({ examples: [1609492210000] }),
                        ),
                      ),
                      checksConclusion: v.optional(
                        v.pipe(
                          v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
                          v.description('Conclusion for checks'),
                        ),
                      ),
                      checksState: v.optional(
                        v.pipe(
                          v.picklist(['registered', 'running', 'completed']),
                          v.description('State of all registered checks'),
                        ),
                      ),
                      created: v.pipe(
                        v.number(),
                        v.description('Timestamp of when the deployment got created.'),
                        v.metadata({ examples: [1609492210000] }),
                      ),
                      createdAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('Timestamp of when the deployment got created.'),
                          v.metadata({ examples: [1609492210000] }),
                        ),
                      ),
                      creator: v.pipe(
                        v.object({
                          email: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The email address of the user.'),
                              v.metadata({ examples: ['example@example.com'] }),
                            ),
                          ),
                          githubLogin: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The GitHub login of the user.'),
                              v.metadata({ examples: ['johndoe'] }),
                            ),
                          ),
                          gitlabLogin: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The GitLab login of the user.'),
                              v.metadata({ examples: ['johndoe'] }),
                            ),
                          ),
                          uid: v.pipe(
                            v.string(),
                            v.description('The unique identifier of the user.'),
                            v.metadata({ examples: ['eLrCnEgbKhsHyfbiNR7E8496'] }),
                          ),
                          username: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The username of the user.'),
                              v.metadata({ examples: ['johndoe'] }),
                            ),
                          ),
                        }),
                        v.description(
                          'Metadata information of the user who created the deployment.',
                        ),
                      ),
                      inspectorUrl: v.pipe(
                        v.nullable(v.string()),
                        v.description('Vercel URL to inspect the deployment.'),
                        v.metadata({
                          examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
                        }),
                      ),
                      isRollbackCandidate: v.optional(
                        v.pipe(
                          v.nullable(v.boolean()),
                          v.description('Deployment can be used for instant rollback'),
                        ),
                      ),
                      meta: v.optional(
                        v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(
                              v.string(),
                              v.description("An object containing the deployment's metadata"),
                              v.metadata({ examples: [{ foo: 'bar' }] }),
                            ),
                          ),
                          v.description("An object containing the deployment's metadata"),
                          v.metadata({ examples: [{ foo: 'bar' }] }),
                        ),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('The name of the deployment.'),
                        v.metadata({ examples: ['docs'] }),
                      ),
                      ready: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('Timestamp of when the deployment got ready.'),
                          v.metadata({ examples: [1609492210000] }),
                        ),
                      ),
                      source: v.optional(
                        v.pipe(
                          v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
                          v.description('The source of the deployment.'),
                          v.metadata({ examples: ['cli'] }),
                        ),
                      ),
                      state: v.optional(
                        v.pipe(
                          v.picklist([
                            'BUILDING',
                            'ERROR',
                            'INITIALIZING',
                            'QUEUED',
                            'READY',
                            'CANCELED',
                          ]),
                          v.description('In which state is the deployment.'),
                          v.metadata({ examples: ['READY'] }),
                        ),
                      ),
                      target: v.optional(
                        v.pipe(
                          v.nullable(v.picklist(['production', 'staging'])),
                          v.description(
                            'On which environment has the deployment been deployed to.',
                          ),
                          v.metadata({ examples: ['production'] }),
                        ),
                      ),
                      type: v.pipe(
                        v.literal('LAMBDAS'),
                        v.description('The type of the deployment.'),
                        v.metadata({ examples: ['LAMBDAS'] }),
                      ),
                      uid: v.pipe(
                        v.string(),
                        v.description('The unique identifier of the deployment.'),
                        v.metadata({ examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'] }),
                      ),
                      url: v.pipe(
                        v.string(),
                        v.description('The URL of the deployment.'),
                        v.metadata({ examples: ['docs-9jaeg38me.vercel.app'] }),
                      ),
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
      v.partial(
        v.object({
          app: v.pipe(
            v.string(),
            v.description('Name of the deployment.'),
            v.metadata({ examples: ['docs'] }),
          ),
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Gets the deployment created after this Date timestamp. (default: current time)',
            ),
            v.metadata({ examples: [1612948664566], deprecated: true }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of deployments to list from a request.'),
            v.metadata({ examples: [10] }),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Filter deployments from the given `projectId`.'),
            v.metadata({ examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'] }),
          ),
          target: v.pipe(
            v.picklist(['production', 'preview']),
            v.description('Filter deployments based on the environment.'),
            v.metadata({ examples: ['production'] }),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Gets the deployment created before this Date timestamp. (default: current time)',
            ),
            v.metadata({ examples: [1612948664566], deprecated: true }),
          ),
          users: v.pipe(
            v.string(),
            v.description('Filter out deployments based on users who have created the deployment.'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'] }),
          ),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get Deployments created after this JavaScript timestamp.'),
            v.metadata({ examples: [1540095775941] }),
          ),
          until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get Deployments created before this JavaScript timestamp.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          state: v.pipe(
            v.string(),
            v.description(
              'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
            ),
            v.metadata({ examples: ['BUILDING,READY'] }),
          ),
          rollbackCandidate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter deployments based on their rollback candidacy'),
          ),
          teamId: v.string(),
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
          content: { 'application/json': { schema: resolver(v.array(FileTreeSchema)) } },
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
      v.object({ id: v.pipe(v.string(), v.description('The unique deployment identifier')) }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
      v.object({
        id: v.pipe(v.string(), v.description('The unique deployment identifier')),
        fileId: v.pipe(v.string(), v.description('The unique file identifier')),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
          content: { 'application/json': { schema: resolver(v.object({ uid: v.string() })) } },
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
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.object({
                  acceptedChallenges: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.picklist(['dns-01', 'http-01']),
                          v.description(
                            'Which challenge types the domain can use for issuing certs.',
                          ),
                        ),
                      ),
                      v.description('Which challenge types the domain can use for issuing certs.'),
                    ),
                  ),
                  configuredBy: v.optional(
                    v.pipe(
                      v.nullable(v.picklist(['CNAME', 'A', 'http'])),
                      v.description(
                        "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
                      ),
                    ),
                  ),
                  misconfigured: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
                    ),
                  ),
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
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
