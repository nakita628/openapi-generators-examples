import { Hono } from 'hono'
import {
  postTestComposerHandler,
  postTestDepGraphHandler,
  postTestGolangdepHandler,
  postTestGovendorHandler,
  postTestGradleHandler,
  getTestGradleGroupNameVersionHandler,
  postTestMavenHandler,
  getTestMavenGroupIdArtifactIdVersionHandler,
  postTestNpmHandler,
  getTestNpmPackageNameVersionHandler,
  postTestPipHandler,
  getTestPipPackageNameVersionHandler,
  postTestRubygemsHandler,
  getTestRubygemsGemNameVersionHandler,
  postTestSbtHandler,
  getTestSbtGroupIdArtifactIdVersionHandler,
  postTestYarnHandler,
} from '../routes'

export const testHandler = new Hono()
  .post(
    '/test/composer',
    postTestComposerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/dep-graph',
    postTestDepGraphHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/golangdep',
    postTestGolangdepHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/govendor',
    postTestGovendorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/gradle',
    postTestGradleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/test/gradle/:group/:name/:version',
    getTestGradleGroupNameVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/maven',
    postTestMavenHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/test/maven/:groupId/:artifactId/:version',
    getTestMavenGroupIdArtifactIdVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/npm',
    postTestNpmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/test/npm/:packageName/:version',
    getTestNpmPackageNameVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/pip',
    postTestPipHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/test/pip/:packageName/:version',
    getTestPipPackageNameVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/rubygems',
    postTestRubygemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/test/rubygems/:gemName/:version',
    getTestRubygemsGemNameVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/sbt',
    postTestSbtHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/test/sbt/:groupId/:artifactId/:version',
    getTestSbtGroupIdArtifactIdVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/yarn',
    postTestYarnHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
