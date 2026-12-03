import { Hono } from 'hono'
import {
  getTaskCommandsIndexHandler,
  postTaskCommandsIndexHandler,
  getTaskCommandsIdIndexHandler,
  putTaskCommandsIdIndexHandler,
} from '../routes'

export const taskCommandsHandler = new Hono()
  .get(
    '/task_commands/',
    getTaskCommandsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/task_commands/',
    postTaskCommandsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_commands/:id/',
    getTaskCommandsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/task_commands/:id/',
    putTaskCommandsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
