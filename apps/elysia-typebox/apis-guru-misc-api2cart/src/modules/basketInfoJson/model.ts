import { t, type UnwrapSchema } from 'elysia'
import { BasketSchema } from '../../components/schemas'

export const BasketInfoJsonModel = {
  BasketInfoQuery: t.Object({
    id: t.String(),
    store_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'force_all' })),
    exclude: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
  }),
  BasketInfoResponse200: t.Object({
    result: t.Optional(BasketSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type BasketInfoJsonModel = {
  [k in keyof typeof BasketInfoJsonModel]: UnwrapSchema<(typeof BasketInfoJsonModel)[k]>
}
