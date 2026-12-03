import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  deployments: type(
                    type({
                      'aliasAssigned?': 'number | boolean | null',
                      'aliasError?': type(type({ code: 'string', message: 'string' }))
                        .or('null')
                        .describe('An error object in case aliasing of the deployment failed.'),
                      'buildingAt?': type('number').describe(
                        'Timestamp of when the deployment started building at.',
                      ),
                      'checksConclusion?': type(
                        "'succeeded' | 'failed' | 'skipped' | 'canceled'",
                      ).describe('Conclusion for checks'),
                      'checksState?': type("'registered' | 'running' | 'completed'").describe(
                        'State of all registered checks',
                      ),
                      created: type('number').describe(
                        'Timestamp of when the deployment got created.',
                      ),
                      'createdAt?': type('number').describe(
                        'Timestamp of when the deployment got created.',
                      ),
                      creator: type({
                        'email?': type('string').describe('The email address of the user.'),
                        'githubLogin?': type('string').describe('The GitHub login of the user.'),
                        'gitlabLogin?': type('string').describe('The GitLab login of the user.'),
                        uid: type('string').describe('The unique identifier of the user.'),
                        'username?': type('string').describe('The username of the user.'),
                      }).describe('Metadata information of the user who created the deployment.'),
                      inspectorUrl: type('string | null').describe(
                        'Vercel URL to inspect the deployment.',
                      ),
                      'isRollbackCandidate?': type('boolean | null').describe(
                        'Deployment can be used for instant rollback',
                      ),
                      'meta?': type({
                        '[string]': type('string').describe(
                          "An object containing the deployment's metadata",
                        ),
                      }).describe("An object containing the deployment's metadata"),
                      name: type('string').describe('The name of the deployment.'),
                      'ready?': type('number').describe(
                        'Timestamp of when the deployment got ready.',
                      ),
                      'source?': type(
                        "'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'",
                      ).describe('The source of the deployment.'),
                      'state?': type(
                        "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
                      ).describe('In which state is the deployment.'),
                      'target?': type("'production' | 'staging' | null").describe(
                        'On which environment has the deployment been deployed to.',
                      ),
                      type: type("'LAMBDAS'").describe('The type of the deployment.'),
                      uid: type('string').describe('The unique identifier of the deployment.'),
                      url: type('string').describe('The URL of the deployment.'),
                    }),
                  ).array(),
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
      type({
        'app?': type('string').describe('Name of the deployment.'),
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Gets the deployment created after this Date timestamp. (default: current time)',
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of deployments to list from a request.'),
        'projectId?': type('string').describe('Filter deployments from the given `projectId`.'),
        'target?': type("'production' | 'preview'").describe(
          'Filter deployments based on the environment.',
        ),
        'to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Gets the deployment created before this Date timestamp. (default: current time)',
          ),
        'users?': type('string').describe(
          'Filter out deployments based on users who have created the deployment.',
        ),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get Deployments created after this JavaScript timestamp.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get Deployments created before this JavaScript timestamp.'),
        'state?': type('string').describe(
          'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
        ),
        'rollbackCandidate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter deployments based on their rollback candidacy'),
        'teamId?': 'string',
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
          content: { 'application/json': { schema: resolver(type(FileTreeSchema).array()) } },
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
    validator('param', type({ id: type('string').describe('The unique deployment identifier') })),
    validator('query', type({ 'teamId?': 'string' })),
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
      type({
        id: type('string').describe('The unique deployment identifier'),
        fileId: type('string').describe('The unique file identifier'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ uid: 'string' })) } },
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
    validator('param', type({ domain: type('string').describe('The name of the domain.') })),
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  'acceptedChallenges?': type(
                    type("'dns-01' | 'http-01'").describe(
                      'Which challenge types the domain can use for issuing certs.',
                    ),
                  )
                    .array()
                    .describe('Which challenge types the domain can use for issuing certs.'),
                  'configuredBy?': type("'CNAME' | 'A' | 'http' | null").describe(
                    "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
                  ),
                  misconfigured: type('boolean').describe(
                    'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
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
    validator('param', type({ domain: type('string').describe('The name of the domain.') })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
