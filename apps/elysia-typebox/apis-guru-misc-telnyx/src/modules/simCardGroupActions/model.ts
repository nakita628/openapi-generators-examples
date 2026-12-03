import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, SIMCardGroupActionSchema } from '../../components/schemas'

export const SimCardGroupActionsModel = {
  SimCardGroupActionsGetQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[sim_card_group_id]': t.Optional(
      t.String({ format: 'uuid', example: '47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9' }),
    ),
    'filter[status]': t.Optional(
      t.UnionEnum(['in-progress', 'completed', 'failed'], {
        example: 'in-progress',
        default: undefined,
      }),
    ),
    'filter[type]': t.Optional(
      t.UnionEnum(['set_private_wireless_gateway', 'remove_private_wireless_gateway'], {
        example: 'set_private_wireless_gateway',
        default: undefined,
      }),
    ),
  }),
  SimCardGroupActionsGetResponse200: t.Object({
    data: t.Optional(t.Array(SIMCardGroupActionSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  SimCardGroupActionGetParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardGroupActionGetResponse200: t.Object({ data: t.Optional(SIMCardGroupActionSchema) }),
} as const

export type SimCardGroupActionsModel = {
  [k in keyof typeof SimCardGroupActionsModel]: UnwrapSchema<(typeof SimCardGroupActionsModel)[k]>
}
