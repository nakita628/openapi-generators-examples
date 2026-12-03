import { Elysia, t } from 'elysia'
import { TestModel } from './model'

export const test = new Elysia()
  .post('/test/composer', ({ body }) => { throw new Error('Not implemented') }, {
    body: TestModel.TestComposerJsonComposerLockFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test composer.json & composer.lock file',
      description:
        'You can test your Composer packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `composer.json` and a `composer.lock`.',
      operationId: 'Test composer.json & composer.lock file',
    },
  })
  .post('/test/dep-graph', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TestModel.TestDepGraphQuery,
    body: TestModel.TestDepGraphBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test Dep Graph',
      description:
        'Use this endpoint to find issues in a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).',
      operationId: 'Test Dep Graph',
    },
  })
  .post('/test/golangdep', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TestModel.TestGopkgTomlGopkgLockFileQuery,
    body: TestModel.TestGopkgTomlGopkgLockFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test Gopkg.toml & Gopkg.lock File',
      description:
        'You can test your Go dep packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `Gopkg.toml` and a `Gopkg.lock`.',
      operationId: 'Test Gopkg.toml & Gopkg.lock File',
    },
  })
  .post('/test/govendor', ({ body }) => { throw new Error('Not implemented') }, {
    body: TestModel.TestVendorJsonFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test vendor.json File',
      description:
        'You can test your Go vendor packages for issues according to their manifest file using this action. It takes a JSON object containing a "target" `vendor.json`.',
      operationId: 'Test vendor.json File',
    },
  })
  .post('/test/gradle', ({ body }) => { throw new Error('Not implemented') }, {
    body: TestModel.TestGradleFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test gradle file',
      description:
        'You can test your Gradle packages for issues according to their manifest file using this action. It takes a JSON object containing the "target" `build.gradle`.',
      operationId: 'Test gradle file',
    },
  })
  .get('/test/gradle/:group/:name/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestModel.TestForIssuesInAPublicPackageByGroupNameAndVersionParams,
    query: TestModel.TestForIssuesInAPublicPackageByGroupNameAndVersionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test for issues in a public package by group, name and version',
      description:
        'You can test `gradle` packages for issues according to their group, name and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See "Maven" above for details.',
      operationId: 'Test for issues in a public package by group, name and version',
    },
  })
  .post('/test/maven', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TestModel.TestMavenFileQuery,
    body: TestModel.TestMavenFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test maven file',
      description:
        'You can test your Maven packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `pom.xml`.\n\nAdditional manifest files, if they are needed, like parent `pom.xml` files, child poms, etc., according the the definitions in the target `pom.xml` file, should be supplied in the `additional` body parameter.',
      operationId: 'Test maven file',
    },
  })
  .get('/test/maven/:groupId/:artifactId/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestModel.TestForIssuesInAPublicPackageByGroupIdArtifactIdAndVersionParams,
    query: TestModel.TestForIssuesInAPublicPackageByGroupIdArtifactIdAndVersionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test for issues in a public package by group id, artifact id and version',
      description:
        'You can test `maven` packages for issues according to their [coordinates](https://maven.apache.org/pom.html#Maven_Coordinates): group ID, artifact ID and version. The repository hosting the package may also be customized (see the `repository` query parameter).',
      operationId: 'Test for issues in a public package by group id, artifact id and version',
    },
  })
  .post('/test/npm', ({ body }) => { throw new Error('Not implemented') }, {
    body: TestModel.TestPackageJsonPackageLockJsonFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test package.json & package-lock.json File',
      description:
        'You can test your npm packages for issues according to their manifest file & optional lockfile using this action. It takes a JSON object containing a "target" `package.json` and optionally a `package-lock.json`.',
      operationId: 'Test package.json & package-lock.json File',
    },
  })
  .get('/test/npm/:packageName/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestModel.TestForIssuesInAPublicPackageByNameAndVersionParams,
    query: TestModel.TestForIssuesInAPublicPackageByNameAndVersionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test for issues in a public package by name and version',
      description: 'You can test `npm` packages for issues according to their name and version.',
      operationId: 'Test for issues in a public package by name and version',
    },
  })
  .post('/test/pip', ({ body }) => { throw new Error('Not implemented') }, {
    body: TestModel.TestRequirementsTxtFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test requirements.txt file',
      description:
        'You can test your pip packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `requirements.txt`.',
      operationId: 'Test requirements.txt file',
    },
  })
  .get('/test/pip/:packageName/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestModel.getTestPipByPackageNameByVersionParams,
    query: TestModel.getTestPipByPackageNameByVersionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test for issues in a public package by name and version',
      description: 'You can test `pip` packages for issues according to their name and version.',
      operationId: 'getTestPipByPackageNameByVersion',
    },
  })
  .post('/test/rubygems', ({ body }) => { throw new Error('Not implemented') }, {
    body: TestModel.TestGemfileLockFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test gemfile.lock file',
      description:
        'You can test your rubygems applications for issues according to their lockfile using this action. It takes a JSON object containing a the "target" `Gemfile.lock`.',
      operationId: 'Test gemfile.lock file',
    },
  })
  .get('/test/rubygems/:gemName/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestModel.TestForIssuesInAPublicGemByNameAndVersionParams,
    query: TestModel.TestForIssuesInAPublicGemByNameAndVersionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test for issues in a public gem by name and version',
      description:
        'You can test `rubygems` packages for issues according to their name and version.',
      operationId: 'Test for issues in a public gem by name and version',
    },
  })
  .post('/test/sbt', ({ body }) => { throw new Error('Not implemented') }, {
    body: TestModel.TestSbtFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test sbt file',
      description:
        'You can test your `sbt` packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `build.sbt`.',
      operationId: 'Test sbt file',
    },
  })
  .get('/test/sbt/:groupId/:artifactId/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestModel.getTestSbtByGroupIdByArtifactIdByVersionParams,
    query: TestModel.getTestSbtByGroupIdByArtifactIdByVersionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test for issues in a public package by group id, artifact id and version',
      description:
        'You can test `sbt` packages for issues according to their group ID, artifact ID and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See "Maven" above for details.',
      operationId: 'getTestSbtByGroupIdByArtifactIdByVersion',
    },
  })
  .post('/test/yarn', ({ body }) => { throw new Error('Not implemented') }, {
    body: TestModel.TestPackageJsonYarnLockFileBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Test'],
      summary: 'Test package.json & yarn.lock File',
      description:
        'You can test your yarn packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `package.json` and a `yarn.lock`.',
      operationId: 'Test package.json & yarn.lock File',
    },
  })
