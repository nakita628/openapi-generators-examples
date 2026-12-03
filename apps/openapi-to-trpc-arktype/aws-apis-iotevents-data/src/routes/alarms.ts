import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcknowledgeAlarmActionRequestSchema,
  BatchAcknowledgeAlarmResponseSchema,
  BatchDisableAlarmResponseSchema,
  BatchEnableAlarmResponseSchema,
  BatchResetAlarmResponseSchema,
  BatchSnoozeAlarmResponseSchema,
  DescribeAlarmResponseSchema,
  DisableAlarmActionRequestSchema,
  EnableAlarmActionRequestSchema,
  ListAlarmsResponseSchema,
  ResetAlarmActionRequestSchema,
  SnoozeAlarmActionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const alarmsRouter = t.router({
  postAlarmsAcknowledge: t.procedure
    .input(
      type({
        acknowledgeActionRequests: type(type(AcknowledgeAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchAcknowledgeAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsDisable: t.procedure
    .input(
      type({
        disableActionRequests: type(type(DisableAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of disable action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchDisableAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsEnable: t.procedure
    .input(
      type({
        enableActionRequests: type(type(EnableAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of enable action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchEnableAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsReset: t.procedure
    .input(
      type({
        resetActionRequests: type(type(ResetAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of reset action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchResetAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsSnooze: t.procedure
    .input(
      type({
        snoozeActionRequests: type(type(SnoozeAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of snooze action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    )
    .output(BatchSnoozeAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmsAlarmModelNameKeyValues: t.procedure
    .input(
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'keyValue?': type('string')
          .and(/^[a-zA-Z0-9\-_:]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeAlarmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmsAlarmModelName: t.procedure
    .input(
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListAlarmsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
