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
              toStandardSchemaV1(
                Type.Object({
                  builds: Type.Array(
                    Type.Object(
                      {
                        config: Type.Optional(
                          Type.Object(
                            {
                              distDir: Type.Optional(Type.String()),
                              forceBuildIn: Type.Optional(Type.String()),
                              reuseWorkPathFrom: Type.Optional(Type.String()),
                              zeroConfig: Type.Optional(Type.Boolean()),
                            },
                            {
                              description: "An object that contains the Build's configuration",
                              examples: [{ zeroConfig: true }],
                            },
                          ),
                        ),
                        copiedFrom: Type.Optional(Type.String()),
                        createdAt: Type.Optional(
                          Type.Number({
                            description: 'The time at which the Build was created',
                            examples: [1567071524208],
                          }),
                        ),
                        createdIn: Type.Optional(
                          Type.String({
                            description: 'The region where the Build was first created',
                            examples: ['sfo1'],
                          }),
                        ),
                        deployedAt: Type.Optional(
                          Type.Number({
                            description: 'The time at which the Build was deployed',
                            examples: [1567071598563],
                          }),
                        ),
                        deploymentId: Type.String({
                          description: 'The unique identifier of the deployment',
                          examples: ['dpl_BRGyoU2Jzzwx7myBnqv3xjRDD2GnHTwUWyFybnrUvjDD'],
                        }),
                        entrypoint: Type.String({
                          description: 'The entrypoint of the deployment',
                          examples: ['api/index.js'],
                        }),
                        fingerprint: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
                              examples: [null],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        id: Type.String({
                          description: 'The unique identifier of the Build',
                          examples: ['bld_q5fj68jh7eewfe8'],
                        }),
                        output: Type.Array(
                          Type.Object(
                            {
                              digest: Type.String({ description: 'The SHA1 of the file' }),
                              edge: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      regions: Type.Union([
                                        Type.Array(Type.String(), {
                                          description:
                                            'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                                        }),
                                        Type.Null(),
                                      ]),
                                    },
                                    { description: 'Exists if the output is an edge function.' },
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              lambda: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      deployedTo: Type.Array(Type.String()),
                                      functionName: Type.String(),
                                      layers: Type.Optional(Type.Array(Type.String())),
                                      memorySize: Type.Optional(Type.Number()),
                                      timeout: Type.Optional(Type.Number()),
                                    },
                                    {
                                      description:
                                        'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                                    },
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              mode: Type.Number({ description: 'The POSIX file permissions' }),
                              path: Type.String({
                                description: 'The absolute path of the file or Serverless Function',
                              }),
                              size: Type.Optional(
                                Type.Number({ description: 'The size of the file in bytes' }),
                              ),
                              type: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('lambda'),
                                    Type.Literal('file'),
                                    Type.Literal('edge'),
                                  ],
                                  { description: 'The type of the output' },
                                ),
                              ),
                            },
                            {
                              description:
                                'A list of outputs for the Build that can be either Serverless Functions or static files',
                            },
                          ),
                          {
                            description:
                              'A list of outputs for the Build that can be either Serverless Functions or static files',
                          },
                        ),
                        readyState: Type.Union(
                          [
                            Type.Literal('BUILDING'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                            Type.Literal('CANCELED'),
                            Type.Literal('UPLOADING'),
                            Type.Literal('DEPLOYING'),
                            Type.Literal('ARCHIVED'),
                          ],
                          {
                            description:
                              'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                            examples: ['READY'],
                          },
                        ),
                        readyStateAt: Type.Optional(
                          Type.Number({
                            description: 'The time at which the Build state was last modified',
                            examples: [1567024758130],
                          }),
                        ),
                        scheduledAt: Type.Optional(
                          Type.Union([
                            Type.Number({
                              description: 'The time at which the Build was scheduled to be built',
                              examples: [1567024756543],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        use: Type.Optional(
                          Type.String({
                            description: 'The Runtime the Build used to generate the output',
                            examples: ['@vercel/node'],
                          }),
                        ),
                      },
                      { description: 'An object representing a Build on Vercel' },
                    ),
                  ),
                }),
              ),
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
    toStandardSchemaV1(
      Type.Object({
        deploymentId: Type.String({ description: 'The deployment unique identifier' }),
      }),
    ),
  ),
  validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
