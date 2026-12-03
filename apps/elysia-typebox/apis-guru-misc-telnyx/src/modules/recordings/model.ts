import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, RecordingSchema } from '../../components/schemas'

export const RecordingsModel = {
  listRecordingsQuery: t.Object({
    'filter[conference_id]': t.Optional(
      t.String({ example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1' }),
    ),
    'filter[created_at][gte]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'filter[created_at][lte]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listRecordingsResponse200: t.Object(
    { data: t.Optional(t.Array(RecordingSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Recordings Response' },
  ),
  retrieveRecordingParams: t.Object({ id: t.String() }),
  retrieveRecordingResponse200: t.Object(
    { data: t.Optional(RecordingSchema) },
    { title: 'Get Recording Response' },
  ),
} as const

export type RecordingsModel = {
  [k in keyof typeof RecordingsModel]: UnwrapSchema<(typeof RecordingsModel)[k]>
}
