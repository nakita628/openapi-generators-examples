import { t, type UnwrapSchema } from 'elysia'
import { SIMCardOrderPreviewSchema } from '../../components/schemas'

export const SimCardOrderPreviewModel = {
  SimCardOrdersPreviewBody: t.Object({
    address_id: t.String({
      example: '1293384261075731499',
      description: 'Uniquely identifies the address for the order.',
    }),
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 21,
      description:
        'The amount of SIM cards that the user would like to purchase in the SIM card order.',
    }),
  }),
  SimCardOrdersPreviewResponse202: t.Object({ data: t.Optional(SIMCardOrderPreviewSchema) }),
} as const

export type SimCardOrderPreviewModel = {
  [k in keyof typeof SimCardOrderPreviewModel]: UnwrapSchema<(typeof SimCardOrderPreviewModel)[k]>
}
