import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FluxResponseSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  NotificationRuleSchema,
  NotificationRulesSchema,
  PostNotificationRuleSchema,
} from '../components'

const t = initTRPC.create()

export const notificationRulesRouter = t.router({
  getNotificationRules: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        orgID: 'string',
        'checkID?': 'string',
        'tag?': type('string').and(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/),
      }),
    )
    .output(NotificationRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationRules: t.procedure
    .input(PostNotificationRuleSchema)
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleID: t.procedure
    .input(type({ ruleID: 'string' }))
    .output(NotificationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationRulesRuleID: t.procedure
    .input(type({ ruleID: 'string', body: NotificationRuleSchema }))
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationRulesRuleID: t.procedure.input(type({ ruleID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchNotificationRulesRuleID: t.procedure
    .input(
      type({
        ruleID: 'string',
        'description?': 'string',
        'name?': 'string',
        'status?': "'active' | 'inactive'",
      }),
    )
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleIDLabels: t.procedure
    .input(type({ ruleID: 'string' }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationRulesRuleIDLabels: t.procedure
    .input(type({ ruleID: 'string', 'labelID?': 'string' }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationRulesRuleIDLabelsLabelID: t.procedure
    .input(type({ ruleID: 'string', labelID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleIDQuery: t.procedure
    .input(type({ ruleID: 'string' }))
    .output(FluxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
