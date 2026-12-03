import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  ListNotificationRulesFilterSchema,
  ListNotificationRulesFilterNameSchema,
  ListNotificationRulesFilterValueSchema,
  ListNotificationRulesResultSchema,
  NextTokenSchema,
  NotificationRuleArnSchema,
  NotificationRuleBatchSchema,
  NotificationRuleIdSchema,
  NotificationRuleSummarySchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListnotificationrulesModel } from './model'

export const listnotificationrules = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListNotificationRulesFilter: ListNotificationRulesFilterSchema,
    ListNotificationRulesFilterName: ListNotificationRulesFilterNameSchema,
    ListNotificationRulesFilterValue: ListNotificationRulesFilterValueSchema,
    ListNotificationRulesResult: ListNotificationRulesResultSchema,
    NextToken: NextTokenSchema,
    NotificationRuleArn: NotificationRuleArnSchema,
    NotificationRuleBatch: NotificationRuleBatchSchema,
    NotificationRuleId: NotificationRuleIdSchema,
    NotificationRuleSummary: NotificationRuleSummarySchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/listNotificationRules', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListnotificationrulesModel.ListNotificationRulesQuery,
    headers: ListnotificationrulesModel.ListNotificationRulesHeaders,
    body: ListnotificationrulesModel.ListNotificationRulesBody,
    response: {
      200: 'ListNotificationRulesResult',
      480: 'InvalidNextTokenException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of the notification rules for an Amazon Web Services account.',
      operationId: 'ListNotificationRules',
    },
  })
