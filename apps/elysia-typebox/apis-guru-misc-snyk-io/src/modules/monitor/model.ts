import { t, type UnwrapSchema } from 'elysia'

export const MonitorModel = {
  MonitorDepGraphQuery: t.Object({ org: t.Optional(t.String()) }),
  MonitorDepGraphBody: t.Object(
    {
      depGraph: t.Object(
        {
          graph: t.Object(
            {
              nodes: t.Array(t.Unknown(), { description: 'Array of node objects.' }),
              rootNodeId: t.String({
                description: 'Root node id. Note the root node name is used as your project name.',
              }),
            },
            {
              description:
                'Graph object references each pkg and how they depend on each other through the deps property.',
            },
          ),
          pkgManager: t.Object(
            {
              name: t.String({ description: 'Package manager name.' }),
              repositories: t.Optional(
                t.Array(t.Unknown(), {
                  description:
                    'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                }),
              ),
            },
            { description: 'Package manager information.' },
          ),
          pkgs: t.Array(t.Unknown(), { description: 'Array of package dependencies.' }),
          schemaVersion: t.String({ description: 'Snyk DepGraph library schema version.' }),
        },
        {
          description:
            'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
        },
      ),
      meta: t.Optional(
        t.Object(
          {
            targetFramework: t.Optional(
              t.String({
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
      example: {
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
    },
  ),
} as const

export type MonitorModel = {
  [k in keyof typeof MonitorModel]: UnwrapSchema<(typeof MonitorModel)[k]>
}
