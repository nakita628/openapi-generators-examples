import { Hono } from 'hono'
import {
  getEnvironmentsNameHandler,
  putEnvironmentsNameHandler,
  deleteEnvironmentsNameHandler,
  patchEnvironmentsNameHandler,
  getEnvironmentsHandler,
} from '../routes'

export const environmentsHandler = new Hono()
  .get(
    '/environments/:Name',
    getEnvironmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/environments/:Name',
    putEnvironmentsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/environments/:Name',
    deleteEnvironmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/environments/:Name',
    patchEnvironmentsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/environments',
    getEnvironmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
