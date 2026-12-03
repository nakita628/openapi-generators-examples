import { Hono } from 'hono'
import {
  getEnvironmentsHandler,
  postEnvironmentsHandler,
  getEnvironmentsEnvironmentUuidHandler,
  deleteEnvironmentsEnvironmentUuidHandler,
  patchEnvironmentsEnvironmentUuidHandler,
  getEnvironmentsEnvironmentUuidApiKeysHandler,
  postEnvironmentsEnvironmentUuidApiKeysHandler,
  getEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler,
  deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler,
  patchEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler,
} from '../routes'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    getEnvironmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/environments',
    postEnvironmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/environments/:environmentUuid',
    getEnvironmentsEnvironmentUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/environments/:environmentUuid',
    deleteEnvironmentsEnvironmentUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/environments/:environmentUuid',
    patchEnvironmentsEnvironmentUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/environments/:environmentUuid/api-keys',
    getEnvironmentsEnvironmentUuidApiKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/environments/:environmentUuid/api-keys',
    postEnvironmentsEnvironmentUuidApiKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    getEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    patchEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
