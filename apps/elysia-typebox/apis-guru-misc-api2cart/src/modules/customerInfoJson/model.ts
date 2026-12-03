import { t, type UnwrapSchema } from 'elysia'
import { CustomerSchema } from '../../components/schemas'

export const CustomerInfoJsonModel = {
  CustomerInfoQuery: t.Object({
    id: t.String(),
    params: t.Optional(t.String({ default: 'id,email,first_name,last_name' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
  }),
  CustomerInfoResponse200: t.Object({
    result: t.Optional(CustomerSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CustomerInfoJsonModel = {
  [k in keyof typeof CustomerInfoJsonModel]: UnwrapSchema<(typeof CustomerInfoJsonModel)[k]>
}
