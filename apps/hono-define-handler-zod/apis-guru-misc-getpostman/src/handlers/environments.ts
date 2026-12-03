import { Hono } from 'hono'
import {
  getEnvironmentsHandler,
  postEnvironmentsHandler,
  getEnvironmentsEnvironmentUidHandler,
  putEnvironmentsEnvironmentUidHandler,
  deleteEnvironmentsEnvironmentUidHandler,
} from '../routes'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    getEnvironmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/environments',
    postEnvironmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/environments/:environment_uid',
    getEnvironmentsEnvironmentUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/environments/:environment_uid',
    putEnvironmentsEnvironmentUidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/environments/:environment_uid',
    deleteEnvironmentsEnvironmentUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
