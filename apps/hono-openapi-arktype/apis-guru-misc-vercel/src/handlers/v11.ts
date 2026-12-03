import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v11Handler = new Hono().get(
  '/v11/deployments/:deploymentId/builds',
  describeRoute({
    description: "Retrieves the list of builds given their deployment's unique identifier.",
    operationId: 'listDeploymentBuilds',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                builds: type(
                  type({
                    'config?': type({
                      'distDir?': 'string',
                      'forceBuildIn?': 'string',
                      'reuseWorkPathFrom?': 'string',
                      'zeroConfig?': 'boolean',
                    }).describe("An object that contains the Build's configuration"),
                    'copiedFrom?': 'string',
                    'createdAt?': type('number').describe(
                      'The time at which the Build was created',
                    ),
                    'createdIn?': type('string').describe(
                      'The region where the Build was first created',
                    ),
                    'deployedAt?': type('number').describe(
                      'The time at which the Build was deployed',
                    ),
                    deploymentId: type('string').describe(
                      'The unique identifier of the deployment',
                    ),
                    entrypoint: type('string').describe('The entrypoint of the deployment'),
                    'fingerprint?': type('string | null').describe(
                      'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
                    ),
                    id: type('string').describe('The unique identifier of the Build'),
                    output: type(
                      type({
                        digest: type('string').describe('The SHA1 of the file'),
                        'edge?': type(
                          type({
                            regions: type('string[] | null').describe(
                              'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                            ),
                          }),
                        )
                          .or('null')
                          .describe('Exists if the output is an edge function.'),
                        'lambda?': type(
                          type({
                            deployedTo: 'string[]',
                            functionName: 'string',
                            'layers?': 'string[]',
                            'memorySize?': 'number',
                            'timeout?': 'number',
                          }),
                        )
                          .or('null')
                          .describe(
                            'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                          ),
                        mode: type('number').describe('The POSIX file permissions'),
                        path: type('string').describe(
                          'The absolute path of the file or Serverless Function',
                        ),
                        'size?': type('number').describe('The size of the file in bytes'),
                        'type?': type("'lambda' | 'file' | 'edge'").describe(
                          'The type of the output',
                        ),
                      }).describe(
                        'A list of outputs for the Build that can be either Serverless Functions or static files',
                      ),
                    )
                      .array()
                      .describe(
                        'A list of outputs for the Build that can be either Serverless Functions or static files',
                      ),
                    readyState: type(
                      "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED' | 'UPLOADING' | 'DEPLOYING' | 'ARCHIVED'",
                    ).describe(
                      'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                    ),
                    'readyStateAt?': type('number').describe(
                      'The time at which the Build state was last modified',
                    ),
                    'scheduledAt?': type('number | null').describe(
                      'The time at which the Build was scheduled to be built',
                    ),
                    'use?': type('string').describe(
                      'The Runtime the Build used to generate the output',
                    ),
                  }).describe('An object representing a Build on Vercel'),
                ).array(),
              }),
            ),
          },
        },
        description: '',
      },
      '400': { description: 'One of the provided values in the request query is invalid.' },
      '403': { description: 'You do not have permission to access this resource.' },
      '404': { description: 'Deployment was not found' },
    },
    security: [{ bearerToken: [] }],
    summary: 'List Deployment Builds',
    tags: ['deployments'],
  }),
  validator(
    'param',
    type({ deploymentId: type('string').describe('The deployment unique identifier') }),
  ),
  validator('query', type({ 'teamId?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
