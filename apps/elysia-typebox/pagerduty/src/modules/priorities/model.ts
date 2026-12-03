import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema, PrioritySchema } from '../../components/schemas'

export const PrioritiesModel = {
  listPrioritiesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  listPrioritiesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listPrioritiesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ priorities: t.Array(PrioritySchema) }),
  ]),
  listPrioritiesResponse400: t.Unknown(),
  listPrioritiesResponse401: t.Unknown(),
  listPrioritiesResponse402: t.Unknown(),
  listPrioritiesResponse403: t.Unknown(),
  listPrioritiesResponse429: t.Unknown(),
} as const

export type PrioritiesModel = {
  [k in keyof typeof PrioritiesModel]: UnwrapSchema<(typeof PrioritiesModel)[k]>
}
