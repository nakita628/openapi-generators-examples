import { t, type UnwrapSchema } from 'elysia'
import { TimePeriodCompactSchema, TimePeriodResponseSchema } from '../../components/schemas'

export const TimePeriodsModel = {
  getTimePeriodsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    start_on: t.Optional(t.Date()),
    end_on: t.Optional(t.Date()),
    workspace: t.String(),
  }),
  getTimePeriodsResponse200: t.Object({ data: t.Optional(t.Array(TimePeriodCompactSchema)) }),
  getTimePeriodParams: t.Object({ time_period_gid: t.String() }),
  getTimePeriodQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getTimePeriodResponse200: t.Object({ data: t.Optional(TimePeriodResponseSchema) }),
} as const

export type TimePeriodsModel = {
  [k in keyof typeof TimePeriodsModel]: UnwrapSchema<(typeof TimePeriodsModel)[k]>
}
