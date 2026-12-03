import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteNotificationRuleResultSchema,
  LimitExceededExceptionSchema,
  NotificationRuleArnSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeletenotificationruleModel } from './model'

export const deletenotificationrule = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteNotificationRuleResult: DeleteNotificationRuleResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotificationRuleArn: NotificationRuleArnSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/deleteNotificationRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletenotificationruleModel.DeleteNotificationRuleHeaders,
    body: DeletenotificationruleModel.DeleteNotificationRuleBody,
    response: {
      200: 'DeleteNotificationRuleResult',
      480: 'ValidationException',
      481: 'LimitExceededException',
      482: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a notification rule for a resource.',
      operationId: 'DeleteNotificationRule',
    },
  })
