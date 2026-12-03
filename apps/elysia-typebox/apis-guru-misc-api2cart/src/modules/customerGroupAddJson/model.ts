import { t, type UnwrapSchema } from 'elysia'
import { CustomerGroupSchema } from '../../components/schemas'

export const CustomerGroupAddJsonModel = {
  CustomerGroupAddQuery: t.Object({
    name: t.String(),
    store_id: t.Optional(t.String()),
    stores_ids: t.Optional(t.String()),
  }),
  CustomerGroupAddResponse200: t.Object({
    result: t.Optional(t.Object({})),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CustomerGroupAddJsonModel = {
  [k in keyof typeof CustomerGroupAddJsonModel]: UnwrapSchema<(typeof CustomerGroupAddJsonModel)[k]>
}
