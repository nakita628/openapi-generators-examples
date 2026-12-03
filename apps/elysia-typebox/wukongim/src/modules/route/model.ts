import { t, type UnwrapSchema } from 'elysia'
import { BatchIMAddressResponseSchema } from '../../components/schemas'

export const RouteModel = {
  getRouteQuery: t.Object({
    intranet: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  postRouteBatchQuery: t.Object({
    intranet: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  postRouteBatchBody: t.Array(t.String(), { example: ['user1', 'user2', 'user3'] }),
  postRouteBatchResponse200: t.Array(BatchIMAddressResponseSchema),
} as const

export type RouteModel = { [k in keyof typeof RouteModel]: UnwrapSchema<(typeof RouteModel)[k]> }
