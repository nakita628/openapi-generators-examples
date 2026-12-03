import { t, type UnwrapSchema } from 'elysia'
import { TaxClassSchema } from '../../components/schemas'

export const TaxClassInfoJsonModel = {
  TaxClassInfoQuery: t.Object({
    tax_class_id: t.String(),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'tax_class_id,name,avail' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
  TaxClassInfoResponse200: t.Object({
    result: t.Optional(TaxClassSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type TaxClassInfoJsonModel = {
  [k in keyof typeof TaxClassInfoJsonModel]: UnwrapSchema<(typeof TaxClassInfoJsonModel)[k]>
}
