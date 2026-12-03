import { t, type UnwrapSchema } from 'elysia'
import {
  CompleteOTAUpdateSchema,
  PaginationMetaSchema,
  SimplifiedOTAUpdateSchema,
} from '../../components/schemas'

export const OtaUpdatesModel = {
  OTAUpdatesListQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[status]': t.Optional(
      t.UnionEnum(['in-progress', 'completed', 'failed'], {
        example: 'in-progress',
        default: undefined,
      }),
    ),
    'filter[sim_card_id]': t.Optional(t.String()),
    'filter[type]': t.Optional(
      t.Literal('sim_card_network_preferences', { example: 'sim_card_network_preferences' }),
    ),
  }),
  OTAUpdatesListResponse200: t.Object({
    data: t.Optional(t.Array(SimplifiedOTAUpdateSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  OTAUpdateGETParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  OTAUpdateGETResponse200: t.Object({ data: t.Optional(CompleteOTAUpdateSchema) }),
} as const

export type OtaUpdatesModel = {
  [k in keyof typeof OtaUpdatesModel]: UnwrapSchema<(typeof OtaUpdatesModel)[k]>
}
