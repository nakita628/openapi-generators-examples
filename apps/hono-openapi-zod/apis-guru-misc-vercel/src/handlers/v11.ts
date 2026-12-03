import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                builds: z.array(
                  z
                    .object({
                      config: z
                        .object({
                          distDir: z.string().exactOptional(),
                          forceBuildIn: z.string().exactOptional(),
                          reuseWorkPathFrom: z.string().exactOptional(),
                          zeroConfig: z.boolean().exactOptional(),
                        })
                        .meta({
                          description: "An object that contains the Build's configuration",
                          examples: [{ zeroConfig: true }],
                        })
                        .exactOptional(),
                      copiedFrom: z.string().exactOptional(),
                      createdAt: z
                        .number()
                        .meta({
                          description: 'The time at which the Build was created',
                          examples: [1567071524208],
                        })
                        .exactOptional(),
                      createdIn: z
                        .string()
                        .meta({
                          description: 'The region where the Build was first created',
                          examples: ['sfo1'],
                        })
                        .exactOptional(),
                      deployedAt: z
                        .number()
                        .meta({
                          description: 'The time at which the Build was deployed',
                          examples: [1567071598563],
                        })
                        .exactOptional(),
                      deploymentId: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the deployment',
                          examples: ['dpl_BRGyoU2Jzzwx7myBnqv3xjRDD2GnHTwUWyFybnrUvjDD'],
                        }),
                      entrypoint: z
                        .string()
                        .meta({
                          description: 'The entrypoint of the deployment',
                          examples: ['api/index.js'],
                        }),
                      fingerprint: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
                          examples: [null],
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the Build',
                          examples: ['bld_q5fj68jh7eewfe8'],
                        }),
                      output: z
                        .array(
                          z
                            .object({
                              digest: z.string().meta({ description: 'The SHA1 of the file' }),
                              edge: z
                                .object({
                                  regions: z
                                    .array(z.string())
                                    .nullable()
                                    .meta({
                                      description:
                                        'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                                    }),
                                })
                                .nullable()
                                .meta({ description: 'Exists if the output is an edge function.' })
                                .exactOptional(),
                              lambda: z
                                .object({
                                  deployedTo: z.array(z.string()),
                                  functionName: z.string(),
                                  layers: z.array(z.string()).exactOptional(),
                                  memorySize: z.number().exactOptional(),
                                  timeout: z.number().exactOptional(),
                                })
                                .nullable()
                                .meta({
                                  description:
                                    'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                                })
                                .exactOptional(),
                              mode: z.number().meta({ description: 'The POSIX file permissions' }),
                              path: z
                                .string()
                                .meta({
                                  description:
                                    'The absolute path of the file or Serverless Function',
                                }),
                              size: z
                                .number()
                                .meta({ description: 'The size of the file in bytes' })
                                .exactOptional(),
                              type: z
                                .enum(['lambda', 'file', 'edge'])
                                .meta({ description: 'The type of the output' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'A list of outputs for the Build that can be either Serverless Functions or static files',
                            }),
                        )
                        .meta({
                          description:
                            'A list of outputs for the Build that can be either Serverless Functions or static files',
                        }),
                      readyState: z
                        .enum([
                          'BUILDING',
                          'ERROR',
                          'INITIALIZING',
                          'QUEUED',
                          'READY',
                          'CANCELED',
                          'UPLOADING',
                          'DEPLOYING',
                          'ARCHIVED',
                        ])
                        .meta({
                          description:
                            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                          examples: ['READY'],
                        }),
                      readyStateAt: z
                        .number()
                        .meta({
                          description: 'The time at which the Build state was last modified',
                          examples: [1567024758130],
                        })
                        .exactOptional(),
                      scheduledAt: z
                        .number()
                        .nullable()
                        .meta({
                          description: 'The time at which the Build was scheduled to be built',
                          examples: [1567024756543],
                        })
                        .exactOptional(),
                      use: z
                        .string()
                        .meta({
                          description: 'The Runtime the Build used to generate the output',
                          examples: ['@vercel/node'],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'An object representing a Build on Vercel' }),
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
    z.object({
      deploymentId: z.string().meta({ description: 'The deployment unique identifier' }),
    }),
  ),
  validator('query', z.object({ teamId: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
