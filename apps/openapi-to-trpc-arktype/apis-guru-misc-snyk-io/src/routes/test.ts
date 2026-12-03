import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const testRouter = t.router({
  postTestComposer: t.procedure
    .input(
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          additional: type('unknown[]').describe(
            'a lockfile encoded according the the "encoding" field.',
          ),
          target: type({ 'contents?': 'string' }).describe(
            'the `composer.json` file, encoded according the the "encoding" field.',
          ),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestDepGraph: t.procedure
    .input(
      type({
        'org?': 'string',
        depGraph: type({
          graph: type({
            nodes: type('unknown[]').describe('Array of node objects.'),
            rootNodeId: type('string').describe('Root node id.'),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestGolangdep: t.procedure
    .input(
      type({
        'org?': 'string',
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          additional: type('unknown[]').describe(
            'a lockfile encoded according the the "encoding" field.',
          ),
          target: type({ 'contents?': 'string' }).describe(
            'the `Gopkg.toml` file, encoded according the the "encoding" field.',
          ),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestGovendor: t.procedure
    .input(
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({ 'contents?': 'string' }).describe(
            'the `vendor.json` file, encoded according the the "encoding" field.',
          ),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestGradle: t.procedure
    .input(
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({
            contents: type('string').describe(
              'The contents of the file, encoded according to the `encoding` field.',
            ),
          }).describe('the manifest file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestGradleGroupNameVersion: t.procedure
    .input(
      type({
        group: 'string',
        name: 'string',
        version: 'string',
        'org?': 'string',
        'repository?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestMaven: t.procedure
    .input(
      type({
        'org?': 'string',
        'repository?': 'string',
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          'additional?': type('unknown[]').describe(
            'additional manifest files (if needed), encoded according the the "encoding" field.',
          ),
          target: type({
            contents: type('string').describe(
              'The contents of the file, encoded according to the `encoding` field.',
            ),
          }).describe('the main/root manifest file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestMavenGroupIdArtifactIdVersion: t.procedure
    .input(
      type({
        groupId: 'string',
        artifactId: 'string',
        version: 'string',
        'org?': 'string',
        'repository?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestNpm: t.procedure
    .input(
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          'additional?': type('unknown[]').describe(
            'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
          ),
          target: type({
            contents: type('string').describe('the contents of `package.json` as a string.'),
          }).describe('the `package.json` file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestNpmPackageNameVersion: t.procedure
    .input(type({ packageName: 'string', version: 'string', 'org?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestPip: t.procedure
    .input(
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({
            contents: type('string').describe(
              'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
            ),
          }).describe('the `requirements.txt` file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestPipPackageNameVersion: t.procedure
    .input(type({ packageName: 'string', version: 'string', 'org?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestRubygems: t.procedure
    .input(
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({
            contents: type('string').describe('the contents of `Gemfile.lock` as a string.'),
          }).describe('the `Gemfile.lock` file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestRubygemsGemNameVersion: t.procedure
    .input(type({ gemName: 'string', version: 'string', 'org?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestSbt: t.procedure
    .input(
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({
            contents: type('string').describe(
              'The contents of the file, encoded according to the `encoding` field.',
            ),
          }).describe('the manifest file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestSbtGroupIdArtifactIdVersion: t.procedure
    .input(
      type({
        groupId: 'string',
        artifactId: 'string',
        version: 'string',
        'org?': 'string',
        'repository?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestYarn: t.procedure
    .input(
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          'additional?': type('unknown[]').describe(
            'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
          ),
          target: type({
            contents: type('string').describe('the contents of `package.json` as a string.'),
          }).describe('the `package.json` file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
