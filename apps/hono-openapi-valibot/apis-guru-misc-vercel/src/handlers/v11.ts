import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                builds: v.array(
                  v.pipe(
                    v.object({
                      config: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              distDir: v.string(),
                              forceBuildIn: v.string(),
                              reuseWorkPathFrom: v.string(),
                              zeroConfig: v.boolean(),
                            }),
                          ),
                          v.description("An object that contains the Build's configuration"),
                          v.metadata({ examples: [{ zeroConfig: true }] }),
                        ),
                      ),
                      copiedFrom: v.optional(v.string()),
                      createdAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('The time at which the Build was created'),
                          v.metadata({ examples: [1567071524208] }),
                        ),
                      ),
                      createdIn: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The region where the Build was first created'),
                          v.metadata({ examples: ['sfo1'] }),
                        ),
                      ),
                      deployedAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('The time at which the Build was deployed'),
                          v.metadata({ examples: [1567071598563] }),
                        ),
                      ),
                      deploymentId: v.pipe(
                        v.string(),
                        v.description('The unique identifier of the deployment'),
                        v.metadata({
                          examples: ['dpl_BRGyoU2Jzzwx7myBnqv3xjRDD2GnHTwUWyFybnrUvjDD'],
                        }),
                      ),
                      entrypoint: v.pipe(
                        v.string(),
                        v.description('The entrypoint of the deployment'),
                        v.metadata({ examples: ['api/index.js'] }),
                      ),
                      fingerprint: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier of the Build'),
                        v.metadata({ examples: ['bld_q5fj68jh7eewfe8'] }),
                      ),
                      output: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              digest: v.pipe(v.string(), v.description('The SHA1 of the file')),
                              edge: v.optional(
                                v.pipe(
                                  v.nullable(
                                    v.object({
                                      regions: v.pipe(
                                        v.nullable(v.array(v.string())),
                                        v.description(
                                          'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Exists if the output is an edge function.'),
                                ),
                              ),
                              lambda: v.optional(
                                v.pipe(
                                  v.nullable(
                                    v.object({
                                      deployedTo: v.array(v.string()),
                                      functionName: v.string(),
                                      layers: v.optional(v.array(v.string())),
                                      memorySize: v.optional(v.number()),
                                      timeout: v.optional(v.number()),
                                    }),
                                  ),
                                  v.description(
                                    'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                                  ),
                                ),
                              ),
                              mode: v.pipe(v.number(), v.description('The POSIX file permissions')),
                              path: v.pipe(
                                v.string(),
                                v.description(
                                  'The absolute path of the file or Serverless Function',
                                ),
                              ),
                              size: v.optional(
                                v.pipe(v.number(), v.description('The size of the file in bytes')),
                              ),
                              type: v.optional(
                                v.pipe(
                                  v.picklist(['lambda', 'file', 'edge']),
                                  v.description('The type of the output'),
                                ),
                              ),
                            }),
                            v.description(
                              'A list of outputs for the Build that can be either Serverless Functions or static files',
                            ),
                          ),
                        ),
                        v.description(
                          'A list of outputs for the Build that can be either Serverless Functions or static files',
                        ),
                      ),
                      readyState: v.pipe(
                        v.picklist([
                          'BUILDING',
                          'ERROR',
                          'INITIALIZING',
                          'QUEUED',
                          'READY',
                          'CANCELED',
                          'UPLOADING',
                          'DEPLOYING',
                          'ARCHIVED',
                        ]),
                        v.description(
                          'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                        ),
                        v.metadata({ examples: ['READY'] }),
                      ),
                      readyStateAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('The time at which the Build state was last modified'),
                          v.metadata({ examples: [1567024758130] }),
                        ),
                      ),
                      scheduledAt: v.optional(
                        v.pipe(
                          v.nullable(v.number()),
                          v.description('The time at which the Build was scheduled to be built'),
                          v.metadata({ examples: [1567024756543] }),
                        ),
                      ),
                      use: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The Runtime the Build used to generate the output'),
                          v.metadata({ examples: ['@vercel/node'] }),
                        ),
                      ),
                    }),
                    v.description('An object representing a Build on Vercel'),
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
      '404': { description: 'Deployment was not found' },
    },
    security: [{ bearerToken: [] }],
    summary: 'List Deployment Builds',
    tags: ['deployments'],
  }),
  validator(
    'param',
    v.object({
      deploymentId: v.pipe(v.string(), v.description('The deployment unique identifier')),
    }),
  ),
  validator('query', v.partial(v.object({ teamId: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
