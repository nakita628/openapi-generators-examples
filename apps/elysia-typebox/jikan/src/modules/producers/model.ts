import { t, type UnwrapSchema } from 'elysia'
import { ProducerSchema, ProducerFullSchema } from '../../components/schemas'

export const ProducersModel = {
  getProducerByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getProducerByIdResponse200: t.Object({ data: t.Optional(ProducerSchema) }),
  getProducerFullByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getProducerFullByIdResponse200: t.Object({ data: t.Optional(ProducerFullSchema) }),
  getProducerExternalParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getProducersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(['mal_id', 'count', 'favorites', 'established'], {
        description: 'Producers Search Query Order By',
        default: undefined,
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(['desc', 'asc'], {
        description: 'Search query sort direction',
        default: undefined,
      }),
    ),
    letter: t.Optional(t.String()),
  }),
} as const

export type ProducersModel = {
  [k in keyof typeof ProducersModel]: UnwrapSchema<(typeof ProducersModel)[k]>
}
