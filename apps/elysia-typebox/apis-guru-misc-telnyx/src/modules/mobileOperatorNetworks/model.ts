import { t, type UnwrapSchema } from 'elysia'
import { MobileOperatorNetworkSchema, PaginationMetaSchema } from '../../components/schemas'

export const MobileOperatorNetworksModel = {
  MobileOperatorNetworksGetQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[name][starts_with]': t.Optional(t.String({ example: 'AT' })),
    'filter[name][contains]': t.Optional(t.String({ example: 'T&T' })),
    'filter[name][ends_with]': t.Optional(t.String({ example: 'T' })),
    'filter[country_code]': t.Optional(t.String({ example: 'US' })),
    'filter[mcc]': t.Optional(t.String({ example: '310' })),
    'filter[mnc]': t.Optional(t.String({ example: '410' })),
    'filter[tadig]': t.Optional(t.String({ example: 'USACG' })),
  }),
  MobileOperatorNetworksGetResponse200: t.Object({
    data: t.Optional(t.Array(MobileOperatorNetworkSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
} as const

export type MobileOperatorNetworksModel = {
  [k in keyof typeof MobileOperatorNetworksModel]: UnwrapSchema<
    (typeof MobileOperatorNetworksModel)[k]
  >
}
