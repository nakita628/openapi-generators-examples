import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MonitorCheckDetailResponseSchema,
  MonitorCheckListResponseSchema,
  MonitorCreateRequestSchema,
  MonitorListResponseSchema,
  MonitorNotificationSchema,
  MonitorResponseSchema,
  MonitorRunResponseSchema,
  MonitorScheduleSchema,
  MonitorTargetSchema,
  MonitorWebhookSchema,
  SuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const monitorRouter = t.router({
  getMonitor: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(MonitorListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitor: t.procedure
    .input(MonitorCreateRequestSchema)
    .output(MonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorMonitorId: t.procedure
    .input(type({ monitorId: 'string.uuid' }))
    .output(MonitorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMonitorMonitorId: t.procedure
    .input(type({ monitorId: 'string.uuid' }))
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMonitorMonitorId: t.procedure
    .input(
      type({
        monitorId: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'schedule?': MonitorScheduleSchema,
        'webhook?': MonitorWebhookSchema,
        'notification?': MonitorNotificationSchema,
        'targets?': type(type(MonitorTargetSchema).array()).and(type('1 <= unknown[] <= 50')),
        'retentionDays?': 'number.integer >= 1 & number.integer <= 365',
        'goal?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
          ),
        'judgeEnabled?': type('boolean').describe(
          'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
        ),
        'status?': "'active' | 'paused'",
      }),
    )
    .output(MonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorMonitorIdRun: t.procedure
    .input(type({ monitorId: 'string.uuid' }))
    .output(MonitorRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorMonitorIdChecks: t.procedure
    .input(
      type({
        monitorId: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        'status?':
          "'queued' | 'running' | 'completed' | 'failed' | 'partial' | 'skipped_overlap' | 'skipped_no_credits'",
      }),
    )
    .output(MonitorCheckListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorMonitorIdChecksCheckId: t.procedure
    .input(
      type({
        monitorId: 'string.uuid',
        checkId: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'skip?': 'number.integer >= 0',
        'status?': "'same' | 'new' | 'changed' | 'removed' | 'error'",
      }),
    )
    .output(MonitorCheckDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
