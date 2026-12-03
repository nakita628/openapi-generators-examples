import { Hono } from 'hono'
import {
  getCommandsHandler,
  postCommandsHandler,
  getCommandsSendHandler,
  postCommandsSendHandler,
  getCommandsTypesHandler,
  putCommandsIdHandler,
  deleteCommandsIdHandler,
} from '../routes'

export const commandsHandler = new Hono()
  .get(
    '/commands',
    getCommandsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commands',
    postCommandsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/commands/send',
    getCommandsSendHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commands/send',
    postCommandsSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/commands/types',
    getCommandsTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/commands/:id',
    putCommandsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/commands/:id',
    deleteCommandsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
