import { t, type UnwrapSchema } from 'elysia'
import { PositionLocateSchema } from '../../components/schemas'

export const LocateModel = {
  postLocateQuery: t.Object({
    confidence: t.Optional(t.Integer({ minimum: 50, maximum: 99, default: 68 })),
    fallback: t.Optional(
      t.Array(t.UnionEnum(['any', 'area', 'singleWifi'], { default: undefined })),
    ),
    desired: t.Optional(t.Array(t.Literal('altitude'))),
    required: t.Optional(t.Array(t.Literal('altitude'))),
  }),
  postLocateHeaders: t.Object({
    'content-encoding': t.Optional(t.Literal('gzip')),
    'x-request-id': t.Optional(t.String()),
  }),
  postLocateResponse200: t.Object(
    { location: PositionLocateSchema },
    { description: 'Object wrapper for the response to a location request.' },
  ),
} as const

export type LocateModel = { [k in keyof typeof LocateModel]: UnwrapSchema<(typeof LocateModel)[k]> }
