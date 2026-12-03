import { Hono } from 'hono'
import {
  getEnvGroupsHandler,
  postEnvGroupsHandler,
  getEnvGroupsEnvGroupIdHandler,
  deleteEnvGroupsEnvGroupIdHandler,
  patchEnvGroupsEnvGroupIdHandler,
  postEnvGroupsEnvGroupIdServicesServiceIdHandler,
  deleteEnvGroupsEnvGroupIdServicesServiceIdHandler,
  getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler,
  putEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler,
  deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler,
  getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler,
  putEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler,
  deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler,
} from '../routes'

export const envGroupsHandler = new Hono()
  .get(
    '/env-groups',
    getEnvGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/env-groups',
    postEnvGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/env-groups/:envGroupId',
    getEnvGroupsEnvGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/env-groups/:envGroupId',
    deleteEnvGroupsEnvGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/env-groups/:envGroupId',
    patchEnvGroupsEnvGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/env-groups/:envGroupId/services/:serviceId',
    postEnvGroupsEnvGroupIdServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/env-groups/:envGroupId/services/:serviceId',
    deleteEnvGroupsEnvGroupIdServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    putEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    putEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
