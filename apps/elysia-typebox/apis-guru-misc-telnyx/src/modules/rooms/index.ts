import { Elysia, t } from 'elysia'
import {
  CreateRoomClientTokenRequestSchema,
  CreateRoomRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
  RefreshRoomClientTokenRequestSchema,
  RoomSchema,
  RoomParticipantSchema,
  RoomSessionSchema,
} from '../../components/schemas'
import { RoomsModel } from './model'

export const rooms = new Elysia()
  .model({
    CreateRoomClientTokenRequest: CreateRoomClientTokenRequestSchema,
    CreateRoomRequest: CreateRoomRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
    RefreshRoomClientTokenRequest: RefreshRoomClientTokenRequestSchema,
    Room: RoomSchema,
    RoomParticipant: RoomParticipantSchema,
    RoomSession: RoomSessionSchema,
  })
  .get('/rooms', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoomsModel.ListRoomsQuery,
    response: { 200: RoomsModel.ListRoomsResponse200 },
    detail: { tags: ['Rooms'], summary: 'View a list of rooms.', operationId: 'ListRooms' },
  })
  .post('/rooms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateRoomRequest',
    response: { 201: RoomsModel.CreateRoomResponse201, 422: 'Errors' },
    detail: {
      tags: ['Rooms'],
      summary: 'Create a room.',
      description: 'Synchronously create a Room.',
      operationId: 'CreateRoom',
    },
  })
  .get('/rooms/:room_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.ViewRoomParams,
    query: RoomsModel.ViewRoomQuery,
    response: { 200: RoomsModel.ViewRoomResponse200, 404: 'Error' },
    detail: { tags: ['Rooms'], summary: 'View a room.', operationId: 'ViewRoom' },
  })
  .delete('/rooms/:room_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.DeleteRoomParams,
    response: { 204: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Rooms'],
      summary: 'Delete a room.',
      description:
        "Synchronously delete a Room. Participants from that room will be kicked out, they won't be able to join that room anymore, and you won't be charged anymore for that room.",
      operationId: 'DeleteRoom',
    },
  })
  .post('/rooms/:room_id/actions/generate_join_client_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.CreateRoomClientTokenParams,
    body: 'CreateRoomClientTokenRequest',
    response: { 201: RoomsModel.CreateRoomClientTokenResponse201, 403: 'Error' },
    detail: {
      tags: ['Rooms Client Tokens'],
      summary: 'Create Client Token to join a room.',
      description:
        'Synchronously create an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`, a Refresh Token is also provided to refresh a Client Token, the Refresh Token expires after `refresh_token_ttl_secs`.',
      operationId: 'CreateRoomClientToken',
    },
  })
  .post('/rooms/:room_id/actions/refresh_client_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.RefreshRoomClientTokenParams,
    body: 'RefreshRoomClientTokenRequest',
    response: { 201: RoomsModel.RefreshRoomClientTokenResponse201, 403: 'Error' },
    detail: {
      tags: ['Rooms Client Tokens'],
      summary: 'Refresh Client Token to join a room.',
      description:
        'Synchronously refresh an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`.',
      operationId: 'RefreshRoomClientToken',
    },
  })
  .get('/rooms/:room_id/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.NestedListRoomSessionsParams,
    query: RoomsModel.NestedListRoomSessionsQuery,
    response: { 200: RoomsModel.NestedListRoomSessionsResponse200 },
    detail: {
      tags: ['Rooms'],
      summary: 'View a list of room sessions.',
      operationId: 'NestedListRoomSessions',
    },
  })
