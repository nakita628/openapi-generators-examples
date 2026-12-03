import { t, type UnwrapSchema } from 'elysia'
import { ZoneInfoSchema, ZoneStatsSchema } from '../../components/schemas'

export const InfoModel = {
  get_api_info_itemQuery: t.Object({ api_key: t.Optional(t.String()) }),
  get_statistics_collectionQuery: t.Object({
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
  }),
  get_statistics_collectionResponse200: t.Array(ZoneStatsSchema),
  get_statistics_itemParams: t.Object({ zone: t.String() }),
  get_statistics_itemQuery: t.Object({
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
  }),
  getInfoTldResponse200: t.Array(ZoneInfoSchema),
  getInfoTldByZoneParams: t.Object({ zone: t.String() }),
  getInfoTldByZoneQuery: t.Object({
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
  }),
} as const

export type InfoModel = { [k in keyof typeof InfoModel]: UnwrapSchema<(typeof InfoModel)[k]> }
