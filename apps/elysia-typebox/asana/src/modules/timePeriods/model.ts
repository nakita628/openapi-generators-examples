import { t, type UnwrapSchema } from 'elysia'
import {
  NextPageSchema,
  TimePeriodBaseSchema,
  TimePeriodCompactSchema,
} from '../../components/schemas'

export const TimePeriodsModel = {
  getTimePeriodParams: t.Object({ time_period_gid: t.String() }),
  getTimePeriodQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'display_name',
            'end_on',
            'parent',
            'parent.display_name',
            'parent.end_on',
            'parent.period',
            'parent.start_on',
            'period',
            'start_on',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTimePeriodResponse200: t.Object({ data: t.Optional(TimePeriodBaseSchema) }),
  getTimePeriodsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    start_on: t.Optional(t.Date()),
    end_on: t.Optional(t.Date()),
    workspace: t.String(),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'display_name',
            'end_on',
            'offset',
            'parent',
            'parent.display_name',
            'parent.end_on',
            'parent.period',
            'parent.start_on',
            'path',
            'period',
            'start_on',
            'uri',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTimePeriodsResponse200: t.Object({
    data: t.Optional(t.Array(TimePeriodCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
} as const

export type TimePeriodsModel = {
  [k in keyof typeof TimePeriodsModel]: UnwrapSchema<(typeof TimePeriodsModel)[k]>
}
