import { Hono } from 'hono'
import {
  getCommandsHandler,
  postCommandsHandler,
  getCommandsNameHandler,
  putCommandsNameHandler,
  deleteCommandsNameHandler,
} from '../routes'

export const commandsHandler = new Hono()
  .get(
    '/commands',
    getCommandsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commands',
    postCommandsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/commands/:name',
    getCommandsNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/commands/:name',
    putCommandsNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/commands/:name',
    deleteCommandsNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
