import { t, type UnwrapSchema } from 'elysia'
import {
  AttributeRestSearchFilterSchema,
  AttributeValueSchema,
  NullableTimestampSchema,
  SightingSchema,
} from '../../components/schemas'

export const SightingsModel = {
  getSightingsByEventIdParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getSightingsByEventIdResponse200: t.Array(SightingSchema),
  addSightingByValueBody: t.Object({
    values: t.Optional(t.Array(AttributeValueSchema)),
    timestamp: t.Optional(NullableTimestampSchema),
    filters: t.Optional(AttributeRestSearchFilterSchema),
  }),
  addSightingParams: t.Object({
    attributeId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteSightingParams: t.Object({
    sightingId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  deleteSightingResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Sighting successfully deleted.' })),
    message: t.Optional(t.String({ example: 'Sighting successfully deleted.' })),
    url: t.Optional(t.String({ example: '/sightings/delete/1' })),
  }),
} as const

export type SightingsModel = {
  [k in keyof typeof SightingsModel]: UnwrapSchema<(typeof SightingsModel)[k]>
}
