import { Hono } from 'hono'
import {
  getEnvironmentHandler,
  postEnvironmentHandler,
  getEnvironmentEnvironmentIdHandler,
  putEnvironmentEnvironmentIdHandler,
  deleteEnvironmentEnvironmentIdHandler,
} from '../routes'

export const environmentHandler = new Hono()
  .get(
    '/environment',
    getEnvironmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/environment',
    postEnvironmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/environment/:environmentId',
    getEnvironmentEnvironmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/environment/:environmentId',
    putEnvironmentEnvironmentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/environment/:environmentId',
    deleteEnvironmentEnvironmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
