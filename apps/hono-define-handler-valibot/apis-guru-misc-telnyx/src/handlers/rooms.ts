import { Hono } from 'hono'
import {
  getRoomsHandler,
  postRoomsHandler,
  getRoomsRoomIdHandler,
  deleteRoomsRoomIdHandler,
  postRoomsRoomIdActionsGenerateJoinClientTokenHandler,
  postRoomsRoomIdActionsRefreshClientTokenHandler,
  getRoomsRoomIdSessionsHandler,
} from '../routes'

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    getRoomsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rooms',
    postRoomsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/:room_id',
    getRoomsRoomIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rooms/:room_id',
    deleteRoomsRoomIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rooms/:room_id/actions/generate_join_client_token',
    postRoomsRoomIdActionsGenerateJoinClientTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rooms/:room_id/actions/refresh_client_token',
    postRoomsRoomIdActionsRefreshClientTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/:room_id/sessions',
    getRoomsRoomIdSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
