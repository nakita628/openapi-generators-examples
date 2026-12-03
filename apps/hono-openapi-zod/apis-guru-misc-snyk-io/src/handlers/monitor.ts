import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const monitorHandler = new Hono().post(
  '/monitor/dep-graph',
  describeRoute({
    description:
      'Use this endpoint to monitor a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).',
    operationId: 'Monitor Dep Graph',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              response: {
                value: {
                  id: 'f7c065cd-5850-462d-a0ca-9719d07e3e38',
                  ok: true,
                  uri: 'https://app.snyk.io/org/my-org/project/f7c065cd-5850-462d-a0ca-9719d07e3e38/history/39d14036-31f3-4f22-8037-1d979e0516ef',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Monitor Dep Graph',
    tags: ['Monitor'],
  }),
  validator('query', z.object({ org: z.string().exactOptional() })),
  validator(
    'json',
    z
      .object({
        depGraph: z
          .object({
            graph: z
              .object({
                nodes: z.array(z.any()).meta({ description: 'Array of node objects.' }),
                rootNodeId: z
                  .string()
                  .meta({
                    description:
                      'Root node id. Note the root node name is used as your project name.',
                  }),
              })
              .meta({
                description:
                  'Graph object references each pkg and how they depend on each other through the deps property.',
              }),
            pkgManager: z
              .object({
                name: z.string().meta({ description: 'Package manager name.' }),
                repositories: z
                  .array(z.any())
                  .meta({
                    description:
                      'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Package manager information.' }),
            pkgs: z.array(z.any()).meta({ description: 'Array of package dependencies.' }),
            schemaVersion: z
              .string()
              .meta({ description: 'Snyk DepGraph library schema version.' }),
          })
          .meta({
            description:
              'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
          }),
        meta: z
          .object({
            targetFramework: z
              .string()
              .meta({
                description:
                  'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Project metadata' })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            depGraph: {
              graph: {
                nodes: [
                  {
                    deps: [{ nodeId: 'ch.qos.logback:logback-core@1.0.13' }],
                    nodeId: 'root-node',
                    pkgId: 'my-maven-app@1.0.0',
                  },
                  {
                    deps: [],
                    nodeId: 'ch.qos.logback:logback-core@1.0.13',
                    pkgId: 'ch.qos.logback:logback-core@1.0.13',
                  },
                ],
                rootNodeId: 'root-node',
              },
              pkgManager: { name: 'maven' },
              pkgs: [
                { id: 'my-maven-app@1.0.0', info: { name: 'my-maven-app', version: '1.0.0' } },
                {
                  id: 'ch.qos.logback:logback-core@1.0.13',
                  info: { name: 'ch.qos.logback:logback-core', version: '1.0.13' },
                },
              ],
              schemaVersion: '1.2.0',
            },
          },
        ],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
