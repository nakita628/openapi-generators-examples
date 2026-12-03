import { Hono } from 'hono'
import {
  getRoomSessionsHandler,
  getRoomSessionsRoomSessionIdHandler,
  getRoomSessionsRoomSessionIdParticipantsHandler,
} from '../routes'

export const roomSessionsHandler = new Hono()
  .get(
    '/room_sessions',
    getRoomSessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/room_sessions/:room_session_id',
    getRoomSessionsRoomSessionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/room_sessions/:room_session_id/participants',
    getRoomSessionsRoomSessionIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
