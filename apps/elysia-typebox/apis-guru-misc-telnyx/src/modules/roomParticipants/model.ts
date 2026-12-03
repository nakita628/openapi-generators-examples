import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, RoomParticipantSchema } from '../../components/schemas'

export const RoomParticipantsModel = {
  ListRoomParticipantsQuery: t.Object({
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
    'filter[session_id]': t.Optional(t.String({ example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  ListRoomParticipantsResponse200: t.Object({
    data: t.Optional(t.Array(RoomParticipantSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  ViewRoomParticipantParams: t.Object({
    room_participant_id: t.String({
      format: 'uuid',
      example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
    }),
  }),
  ViewRoomParticipantResponse200: t.Object({ data: t.Optional(RoomParticipantSchema) }),
} as const

export type RoomParticipantsModel = {
  [k in keyof typeof RoomParticipantsModel]: UnwrapSchema<(typeof RoomParticipantsModel)[k]>
}
