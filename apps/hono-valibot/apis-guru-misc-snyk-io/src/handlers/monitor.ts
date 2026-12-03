import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const monitorHandler = new Hono().post(
  '/monitor/dep-graph',
  sValidator('query', v.partial(v.object({ org: v.string() }))),
  sValidator(
    'json',
    v.pipe(
      v.object({
        depGraph: v.pipe(
          v.object({
            graph: v.pipe(
              v.object({
                nodes: v.pipe(v.array(v.any()), v.description('Array of node objects.')),
                rootNodeId: v.pipe(
                  v.string(),
                  v.description(
                    'Root node id. Note the root node name is used as your project name.',
                  ),
                ),
              }),
              v.description(
                'Graph object references each pkg and how they depend on each other through the deps property.',
              ),
            ),
            pkgManager: v.pipe(
              v.object({
                name: v.pipe(v.string(), v.description('Package manager name.')),
                repositories: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description(
                      'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                    ),
                  ),
                ),
              }),
              v.description('Package manager information.'),
            ),
            pkgs: v.pipe(v.array(v.any()), v.description('Array of package dependencies.')),
            schemaVersion: v.pipe(
              v.string(),
              v.description('Snyk DepGraph library schema version.'),
            ),
          }),
          v.description(
            'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.partial(
              v.object({
                targetFramework: v.pipe(
                  v.string(),
                  v.description(
                    'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
                  ),
                ),
              }),
            ),
            v.description('Project metadata'),
          ),
        ),
      }),
      v.metadata({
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
  ),
  (c) => { throw new Error('Not implemented') },
)
