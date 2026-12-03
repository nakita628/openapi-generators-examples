import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationMetaSchema,
  RoomParticipantSchema,
  RoomSessionSchema,
} from '../../components/schemas'

export const RoomSessionsModel = {
  ListRoomSessionsQuery: t.Object({
    'filter[date_created_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_created_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_created_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_ended_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_ended_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_ended_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[room_id]': t.Optional(t.String({ example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' })),
    'filter[active]': t.Optional(t.Boolean({ example: true })),
    include_participants: t.Optional(t.Boolean({ example: true })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  ListRoomSessionsResponse200: t.Object({
    data: t.Optional(t.Array(RoomSessionSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  ViewRoomSessionParams: t.Object({
    room_session_id: t.String({ format: 'uuid', example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' }),
  }),
  ViewRoomSessionQuery: t.Object({
    include_participants: t.Optional(t.Boolean({ example: true })),
  }),
  ViewRoomSessionResponse200: t.Object({ data: t.Optional(RoomSessionSchema) }),
  NestedListRoomParticipantsParams: t.Object({
    room_session_id: t.String({ format: 'uuid', example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' }),
  }),
  NestedListRoomParticipantsQuery: t.Object({
    'filter[date_joined_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_joined_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_joined_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_left_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_left_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_left_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[context]': t.Optional(t.String({ example: 'Alice' })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  NestedListRoomParticipantsResponse200: t.Object({
    data: t.Optional(t.Array(RoomParticipantSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
} as const

export type RoomSessionsModel = {
  [k in keyof typeof RoomSessionsModel]: UnwrapSchema<(typeof RoomSessionsModel)[k]>
}
