import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, ShortCodeSchema } from '../../components/schemas'

export const ShortCodesModel = {
  listShortCodesQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[messaging_profile_id]': t.Optional(t.String()),
  }),
  listShortCodesResponse200: t.Object(
    { data: t.Optional(t.Array(ShortCodeSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Short Codes Response' },
  ),
  retrieveShortCodeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveShortCodeResponse200: t.Object(
    { data: t.Optional(ShortCodeSchema) },
    { title: 'Short Code Response' },
  ),
  updateShortCodeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateShortCodeResponse200: t.Object(
    { data: t.Optional(ShortCodeSchema) },
    { title: 'Short Code Response' },
  ),
} as const

export type ShortCodesModel = {
  [k in keyof typeof ShortCodesModel]: UnwrapSchema<(typeof ShortCodesModel)[k]>
}
