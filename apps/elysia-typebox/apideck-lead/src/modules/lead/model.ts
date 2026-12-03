import { t, type UnwrapSchema } from 'elysia'
import { LeadsFilterSchema, LeadsSortSchema } from '../../components/schemas'

export const LeadModel = {
  leadsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    filter: t.Optional(LeadsFilterSchema),
    sort: t.Optional(LeadsSortSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  leadsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  leadsAddQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  leadsAddHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  leadsOneParams: t.Object({ id: t.String() }),
  leadsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  leadsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  leadsDeleteParams: t.Object({ id: t.String() }),
  leadsDeleteQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  leadsDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  leadsUpdateParams: t.Object({ id: t.String() }),
  leadsUpdateQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  leadsUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
} as const

export type LeadModel = { [k in keyof typeof LeadModel]: UnwrapSchema<(typeof LeadModel)[k]> }
