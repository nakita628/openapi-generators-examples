import { Hono } from 'hono'
import {
  getWorkingStateIndexHandler,
  postWorkingStateIndexHandler,
  getWorkingStateIdIndexHandler,
} from '../routes'

export const workingStateHandler = new Hono()
  .get(
    '/working_state/',
    getWorkingStateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/working_state/',
    postWorkingStateIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/working_state/:id/',
    getWorkingStateIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
