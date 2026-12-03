import { Hono } from 'hono'
import { getRoomParticipantsHandler, getRoomParticipantsRoomParticipantIdHandler } from '../routes'

export const roomParticipantsHandler = new Hono()
  .get(
    '/room_participants',
    getRoomParticipantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/room_participants/:room_participant_id',
    getRoomParticipantsRoomParticipantIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
