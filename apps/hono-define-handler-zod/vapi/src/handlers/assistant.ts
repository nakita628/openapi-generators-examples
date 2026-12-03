import { Hono } from 'hono'
import {
  getAssistantHandler,
  postAssistantHandler,
  getAssistantIdHandler,
  deleteAssistantIdHandler,
  patchAssistantIdHandler,
} from '../routes'

export const assistantHandler = new Hono()
  .get(
    '/assistant',
    getAssistantHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assistant',
    postAssistantHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assistant/:id',
    getAssistantIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assistant/:id',
    deleteAssistantIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/assistant/:id',
    patchAssistantIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
