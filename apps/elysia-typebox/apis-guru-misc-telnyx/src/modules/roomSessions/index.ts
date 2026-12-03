import { Elysia } from 'elysia'
import {
  ErrorSchema,
  PaginationMetaSchema,
  RoomParticipantSchema,
  RoomSessionSchema,
} from '../../components/schemas'
import { RoomSessionsModel } from './model'

export const roomSessions = new Elysia()
  .model({
    Error: ErrorSchema,
    PaginationMeta: PaginationMetaSchema,
    RoomParticipant: RoomParticipantSchema,
    RoomSession: RoomSessionSchema,
  })
  .get('/room_sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoomSessionsModel.ListRoomSessionsQuery,
    response: { 200: RoomSessionsModel.ListRoomSessionsResponse200 },
    detail: {
      tags: ['Room Sessions'],
      summary: 'View a list of room sessions.',
      operationId: 'ListRoomSessions',
    },
  })
  .get('/room_sessions/:room_session_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoomSessionsModel.ViewRoomSessionParams,
    query: RoomSessionsModel.ViewRoomSessionQuery,
    response: { 200: RoomSessionsModel.ViewRoomSessionResponse200, 404: 'Error' },
    detail: {
      tags: ['Room Sessions'],
      summary: 'View a room session.',
      operationId: 'ViewRoomSession',
    },
  })
  .get('/room_sessions/:room_session_id/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoomSessionsModel.NestedListRoomParticipantsParams,
    query: RoomSessionsModel.NestedListRoomParticipantsQuery,
    response: { 200: RoomSessionsModel.NestedListRoomParticipantsResponse200 },
    detail: {
      tags: ['Room Sessions'],
      summary: 'View a list of room participants.',
      operationId: 'NestedListRoomParticipants',
    },
  })
