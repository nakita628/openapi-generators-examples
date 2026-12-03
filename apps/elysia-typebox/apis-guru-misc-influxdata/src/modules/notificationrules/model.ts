import { t, type UnwrapSchema } from 'elysia'

export const NotificationrulesModel = {
  GetNotificationRulesQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    orgID: t.String(),
    checkID: t.Optional(t.String()),
    tag: t.Optional(t.String({ pattern: '^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$', example: 'env:prod' })),
  }),
  GetNotificationRulesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetNotificationRulesIDParams: t.Object({ ruleID: t.String() }),
  GetNotificationRulesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PutNotificationRulesIDParams: t.Object({ ruleID: t.String() }),
  PutNotificationRulesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteNotificationRulesIDParams: t.Object({ ruleID: t.String() }),
  DeleteNotificationRulesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchNotificationRulesIDParams: t.Object({ ruleID: t.String() }),
  PatchNotificationRulesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetNotificationRulesIDLabelsParams: t.Object({ ruleID: t.String() }),
  GetNotificationRulesIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostNotificationRuleIDLabelsParams: t.Object({ ruleID: t.String() }),
  PostNotificationRuleIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteNotificationRulesIDLabelsIDParams: t.Object({ ruleID: t.String(), labelID: t.String() }),
  DeleteNotificationRulesIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetNotificationRulesIDQueryParams: t.Object({ ruleID: t.String() }),
  GetNotificationRulesIDQueryHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type NotificationrulesModel = {
  [k in keyof typeof NotificationrulesModel]: UnwrapSchema<(typeof NotificationrulesModel)[k]>
}
