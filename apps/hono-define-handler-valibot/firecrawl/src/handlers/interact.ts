import { Hono } from 'hono'
import {
  getInteractHandler,
  postInteractHandler,
  postInteractSessionIdExecuteHandler,
  deleteInteractSessionIdHandler,
} from '../routes'

export const interactHandler = new Hono()
  .get(
    '/interact',
    getInteractHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/interact',
    postInteractHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/interact/:sessionId/execute',
    postInteractSessionIdExecuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/interact/:sessionId',
    deleteInteractSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
