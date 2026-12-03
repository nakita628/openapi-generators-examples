import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
  validator('query', toStandardSchemaV1(Type.Object({ org: Type.Optional(Type.String()) }))),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          depGraph: Type.Object(
            {
              graph: Type.Object(
                {
                  nodes: Type.Array(Type.Any(), { description: 'Array of node objects.' }),
                  rootNodeId: Type.String({
                    description:
                      'Root node id. Note the root node name is used as your project name.',
                  }),
                },
                {
                  description:
                    'Graph object references each pkg and how they depend on each other through the deps property.',
                },
              ),
              pkgManager: Type.Object(
                {
                  name: Type.String({ description: 'Package manager name.' }),
                  repositories: Type.Optional(
                    Type.Array(Type.Any(), {
                      description:
                        'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                    }),
                  ),
                },
                { description: 'Package manager information.' },
              ),
              pkgs: Type.Array(Type.Any(), { description: 'Array of package dependencies.' }),
              schemaVersion: Type.String({ description: 'Snyk DepGraph library schema version.' }),
            },
            {
              description:
                'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
            },
          ),
          meta: Type.Optional(
            Type.Object(
              {
                targetFramework: Type.Optional(
                  Type.String({
                    description:
                      'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
                  }),
                ),
              },
              { description: 'Project metadata' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
