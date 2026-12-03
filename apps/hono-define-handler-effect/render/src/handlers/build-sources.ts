import { Hono } from 'hono'
import {
  getBuildSourcesHandler,
  postBuildSourcesHandler,
  getBuildSourcesBuildSourceIdHandler,
  deleteBuildSourcesBuildSourceIdHandler,
  patchBuildSourcesBuildSourceIdHandler,
  getBuildSourcesBuildSourceIdBuildsHandler,
  postBuildSourcesBuildSourceIdBuildsHandler,
  getBuildSourcesBuildSourceIdBuildsBuildIdHandler,
  getBuildSourcesBuildSourceIdEnvVarsHandler,
  putBuildSourcesBuildSourceIdEnvVarsHandler,
  getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler,
  putBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler,
  deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler,
  getBuildSourcesBuildSourceIdSecretFilesHandler,
  putBuildSourcesBuildSourceIdSecretFilesHandler,
  getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler,
  putBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler,
  deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler,
  postBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler,
  deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler,
} from '../routes'

export const buildSourcesHandler = new Hono()
  .get(
    '/build-sources',
    getBuildSourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/build-sources',
    postBuildSourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/build-sources/:buildSourceId',
    getBuildSourcesBuildSourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/build-sources/:buildSourceId',
    deleteBuildSourcesBuildSourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/build-sources/:buildSourceId',
    patchBuildSourcesBuildSourceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/build-sources/:buildSourceId/builds',
    getBuildSourcesBuildSourceIdBuildsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/build-sources/:buildSourceId/builds',
    postBuildSourcesBuildSourceIdBuildsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/build-sources/:buildSourceId/builds/:buildId',
    getBuildSourcesBuildSourceIdBuildsBuildIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/build-sources/:buildSourceId/env-vars',
    getBuildSourcesBuildSourceIdEnvVarsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/build-sources/:buildSourceId/env-vars',
    putBuildSourcesBuildSourceIdEnvVarsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    putBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/build-sources/:buildSourceId/secret-files',
    getBuildSourcesBuildSourceIdSecretFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/build-sources/:buildSourceId/secret-files',
    putBuildSourcesBuildSourceIdSecretFilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    putBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    postBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
