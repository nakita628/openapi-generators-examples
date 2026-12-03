import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        depGraph: Schema.Struct({
          graph: Schema.Struct({
            nodes: Schema.Array(Schema.Unknown).annotate({ description: 'Array of node objects.' }),
            rootNodeId: Schema.String.annotate({
              description: 'Root node id. Note the root node name is used as your project name.',
            }),
          }).annotate({
            description:
              'Graph object references each pkg and how they depend on each other through the deps property.',
          }),
          pkgManager: Schema.Struct({
            name: Schema.String.annotate({ description: 'Package manager name.' }),
            repositories: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description:
                  'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
              }),
            ),
          }).annotate({ description: 'Package manager information.' }),
          pkgs: Schema.Array(Schema.Unknown).annotate({
            description: 'Array of package dependencies.',
          }),
          schemaVersion: Schema.String.annotate({
            description: 'Snyk DepGraph library schema version.',
          }),
        }).annotate({
          description:
            'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
        }),
        meta: Schema.optionalKey(
          Schema.Struct({
            targetFramework: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
              }),
            ),
          }).annotate({ description: 'Project metadata' }),
        ),
      }).annotate({
        jsonSchemaExamples: [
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
  ),
  (c) => { throw new Error('Not implemented') },
)
