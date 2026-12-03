import { t, type UnwrapSchema } from 'elysia'
import {
  BillingEntityObjectSchema,
  BillingEntityObjectExtendedSchema,
} from '../../components/schemas'

export const BillingEntitiesModel = {
  listBillingEntitiesResponse200: t.Object({
    billing_entities: t.Array(BillingEntityObjectSchema),
  }),
  createBillingEntityResponse200: t.Object({ billing_entity: BillingEntityObjectSchema }),
  getBillingEntityParams: t.Object({ code: t.String({ example: 'acme_corp' }) }),
  getBillingEntityResponse200: t.Object({ billing_entity: BillingEntityObjectExtendedSchema }),
  updateBillingEntityParams: t.Object({ code: t.String({ example: 'acme_corp' }) }),
  updateBillingEntityResponse200: t.Object({ billing_entity: BillingEntityObjectExtendedSchema }),
} as const

export type BillingEntitiesModel = {
  [k in keyof typeof BillingEntitiesModel]: UnwrapSchema<(typeof BillingEntitiesModel)[k]>
}
