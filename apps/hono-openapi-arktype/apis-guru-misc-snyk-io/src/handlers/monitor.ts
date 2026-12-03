import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
  validator('query', type({ 'org?': 'string' })),
  validator(
    'json',
    type({
      depGraph: type({
        graph: type({
          nodes: type('unknown[]').describe('Array of node objects.'),
          rootNodeId: type('string').describe(
            'Root node id. Note the root node name is used as your project name.',
          ),
        }).describe(
          'Graph object references each pkg and how they depend on each other through the deps property.',
        ),
        pkgManager: type({
          name: type('string').describe('Package manager name.'),
          'repositories?': type('unknown[]').describe(
            'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
          ),
        }).describe('Package manager information.'),
        pkgs: type('unknown[]').describe('Array of package dependencies.'),
        schemaVersion: type('string').describe('Snyk DepGraph library schema version.'),
      }).describe(
        'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
      ),
      'meta?': type({
        'targetFramework?': type('string').describe(
          'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
        ),
      }).describe('Project metadata'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
