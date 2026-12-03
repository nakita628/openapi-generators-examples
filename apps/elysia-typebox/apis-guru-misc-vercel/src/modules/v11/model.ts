import { t, type UnwrapSchema } from 'elysia'

export const V11Model = {
  listDeploymentBuildsParams: t.Object({
    deploymentId: t.String({ description: 'The deployment unique identifier' }),
  }),
  listDeploymentBuildsQuery: t.Object({ teamId: t.Optional(t.String()) }),
  listDeploymentBuildsResponse200: t.Object({
    builds: t.Array(
      t.Object(
        {
          config: t.Optional(
            t.Object(
              {
                distDir: t.Optional(t.String()),
                forceBuildIn: t.Optional(t.String()),
                reuseWorkPathFrom: t.Optional(t.String()),
                zeroConfig: t.Optional(t.Boolean()),
              },
              {
                examples: [{ zeroConfig: true }],
                description: "An object that contains the Build's configuration",
              },
            ),
          ),
          copiedFrom: t.Optional(t.String()),
          createdAt: t.Optional(
            t.Number({
              examples: [1567071524208],
              description: 'The time at which the Build was created',
            }),
          ),
          createdIn: t.Optional(
            t.String({
              examples: ['sfo1'],
              description: 'The region where the Build was first created',
            }),
          ),
          deployedAt: t.Optional(
            t.Number({
              examples: [1567071598563],
              description: 'The time at which the Build was deployed',
            }),
          ),
          deploymentId: t.String({
            examples: ['dpl_BRGyoU2Jzzwx7myBnqv3xjRDD2GnHTwUWyFybnrUvjDD'],
            description: 'The unique identifier of the deployment',
          }),
          entrypoint: t.String({
            examples: ['api/index.js'],
            description: 'The entrypoint of the deployment',
          }),
          fingerprint: t.Optional(
            t.Union([
              t.String({
                examples: [null],
                description:
                  'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
              }),
              t.Null(),
            ]),
          ),
          id: t.String({
            examples: ['bld_q5fj68jh7eewfe8'],
            description: 'The unique identifier of the Build',
          }),
          output: t.Array(
            t.Object(
              {
                digest: t.String({ description: 'The SHA1 of the file' }),
                edge: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        regions: t.Union([
                          t.Array(t.String(), {
                            description:
                              'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                          }),
                          t.Null(),
                        ]),
                      },
                      { description: 'Exists if the output is an edge function.' },
                    ),
                    t.Null(),
                  ]),
                ),
                lambda: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        deployedTo: t.Array(t.String()),
                        functionName: t.String(),
                        layers: t.Optional(t.Array(t.String())),
                        memorySize: t.Optional(t.Number()),
                        timeout: t.Optional(t.Number()),
                      },
                      {
                        description:
                          'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                      },
                    ),
                    t.Null(),
                  ]),
                ),
                mode: t.Number({ description: 'The POSIX file permissions' }),
                path: t.String({
                  description: 'The absolute path of the file or Serverless Function',
                }),
                size: t.Optional(t.Number({ description: 'The size of the file in bytes' })),
                type: t.Optional(
                  t.UnionEnum(['lambda', 'file', 'edge'], {
                    description: 'The type of the output',
                    default: undefined,
                  }),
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
          readyState: t.UnionEnum(
            [
              'BUILDING',
              'ERROR',
              'INITIALIZING',
              'QUEUED',
              'READY',
              'CANCELED',
              'UPLOADING',
              'DEPLOYING',
              'ARCHIVED',
            ],
            {
              examples: ['READY'],
              description:
                'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
              default: undefined,
            },
          ),
          readyStateAt: t.Optional(
            t.Number({
              examples: [1567024758130],
              description: 'The time at which the Build state was last modified',
            }),
          ),
          scheduledAt: t.Optional(
            t.Union([
              t.Number({
                examples: [1567024756543],
                description: 'The time at which the Build was scheduled to be built',
              }),
              t.Null(),
            ]),
          ),
          use: t.Optional(
            t.String({
              examples: ['@vercel/node'],
              description: 'The Runtime the Build used to generate the output',
            }),
          ),
        },
        { description: 'An object representing a Build on Vercel' },
      ),
    ),
  }),
} as const

export type V11Model = { [k in keyof typeof V11Model]: UnwrapSchema<(typeof V11Model)[k]> }
