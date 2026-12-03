import { t, type UnwrapSchema } from 'elysia'
import { CategorySchema } from '../../components/schemas'

export const CategoryInfoJsonModel = {
  CategoryInfoQuery: t.Object({
    id: t.String(),
    params: t.Optional(t.String({ default: 'id,parent_id,name,description' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
  }),
  CategoryInfoResponse200: t.Object({
    result: t.Optional(CategorySchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CategoryInfoJsonModel = {
  [k in keyof typeof CategoryInfoJsonModel]: UnwrapSchema<(typeof CategoryInfoJsonModel)[k]>
}
