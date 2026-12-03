import { Elysia } from 'elysia'
import { ErrorSchema, PaginationMetaSchema, RoomParticipantSchema } from '../../components/schemas'
import { RoomParticipantsModel } from './model'

export const roomParticipants = new Elysia()
  .model({
    Error: ErrorSchema,
    PaginationMeta: PaginationMetaSchema,
    RoomParticipant: RoomParticipantSchema,
  })
  .get('/room_participants', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoomParticipantsModel.ListRoomParticipantsQuery,
    response: { 200: RoomParticipantsModel.ListRoomParticipantsResponse200 },
    detail: {
      tags: ['Room Participants'],
      summary: 'View a list of room participants.',
      operationId: 'ListRoomParticipants',
    },
  })
  .get('/room_participants/:room_participant_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoomParticipantsModel.ViewRoomParticipantParams,
    response: { 200: RoomParticipantsModel.ViewRoomParticipantResponse200, 404: 'Error' },
    detail: {
      tags: ['Room Participants'],
      summary: 'View a room participant.',
      operationId: 'ViewRoomParticipant',
    },
  })
