import { Hono } from 'hono'
import { getAiSessionsHandler, deleteAiSessionsAiSessionIdHandler } from '../routes'

export const aiSessionsHandler = new Hono()
  .get(
    '/ai_sessions',
    getAiSessionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ai_sessions/:ai_session_id',
    deleteAiSessionsAiSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
