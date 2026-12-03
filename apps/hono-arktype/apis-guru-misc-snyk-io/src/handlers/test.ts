import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const testHandler = new Hono()
  .post(
    '/test/composer',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/dep-graph',
    sValidator('query', type({ 'org?': 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/golangdep',
    sValidator('query', type({ 'org?': 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/govendor',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/gradle',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/test/gradle/:group/:name/:version',
    sValidator('param', type({ group: 'string', name: 'string', version: 'string' })),
    sValidator('query', type({ 'org?': 'string', 'repository?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/maven',
    sValidator('query', type({ 'org?': 'string', 'repository?': 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/test/maven/:groupId/:artifactId/:version',
    sValidator('param', type({ groupId: 'string', artifactId: 'string', version: 'string' })),
    sValidator('query', type({ 'org?': 'string', 'repository?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/npm',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/test/npm/:packageName/:version',
    sValidator('param', type({ packageName: 'string', version: 'string' })),
    sValidator('query', type({ 'org?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/pip',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/test/pip/:packageName/:version',
    sValidator('param', type({ packageName: 'string', version: 'string' })),
    sValidator('query', type({ 'org?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/rubygems',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/test/rubygems/:gemName/:version',
    sValidator('param', type({ gemName: 'string', version: 'string' })),
    sValidator('query', type({ 'org?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/sbt',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/test/sbt/:groupId/:artifactId/:version',
    sValidator('param', type({ groupId: 'string', artifactId: 'string', version: 'string' })),
    sValidator('query', type({ 'org?': 'string', 'repository?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/yarn',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
