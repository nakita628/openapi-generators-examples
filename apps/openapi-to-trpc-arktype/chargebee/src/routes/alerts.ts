import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AlertSchema, AlertStatusSchema } from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlertsAlertId: t.procedure
    .input(type({ 'alert-id': 'string' }))
    .output(type({ alert: AlertSchema.describe('Resource object representing alert.\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertId: t.procedure
    .input(type({ 'alert-id': 'string' }))
    .output(type({ alert: AlertSchema.describe('Resource object representing alert.\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdDelete: t.procedure
    .input(type({ 'alert-id': 'string' }))
    .output(type({ alert: AlertSchema.describe('Resource object representing alert.\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlerts: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'id?': type({ 'in?': type('string').and(/^\[(.*)(,.*)*\]$/) }),
        'type?': type({
          'is?': type("'usage_exceeded' | 'spend_exceeded' | 'credit_balance_dropped'").describe(
            '* `usage_exceeded` - usage_exceeded\n* `spend_exceeded` - spend_exceeded\n* `credit_balance_dropped` - credit_balance_dropped',
          ),
        }),
        'subscription_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'status?': type({
          'is?': type("'enabled' | 'disabled'").describe(
            '* `enabled` - enabled\n* `disabled` - disabled',
          ),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({ alert: AlertSchema.describe('Resource object representing alert') }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlerts: t.procedure
    .output(type({ alert: AlertSchema.describe('Resource object representing alert.\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAlertStatuses: t.procedure
    .input(
      type({
        'alert-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'alarm_status?': type({
          'is?': type("'within_limit' | 'in_alarm'").describe(
            '* `within_limit` - WITHIN_LIMIT\n* `in_alarm` - IN_ALARM',
          ),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            alert_status: AlertStatusSchema.describe('Resource object representing alert_status'),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
