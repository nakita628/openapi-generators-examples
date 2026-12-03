import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConfigurationExceptionSchema,
  CreateNotificationRuleResultSchema,
  EventTypeIdSchema,
  LimitExceededExceptionSchema,
  NotificationRuleArnSchema,
  ResourceAlreadyExistsExceptionSchema,
  TagValueSchema,
  TargetSchema,
  TargetAddressSchema,
  TargetTypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CreatenotificationruleModel } from './model'

export const createnotificationrule = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConfigurationException: ConfigurationExceptionSchema,
    CreateNotificationRuleResult: CreateNotificationRuleResultSchema,
    EventTypeId: EventTypeIdSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotificationRuleArn: NotificationRuleArnSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    TagValue: TagValueSchema,
    Target: TargetSchema,
    TargetAddress: TargetAddressSchema,
    TargetType: TargetTypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/createNotificationRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatenotificationruleModel.CreateNotificationRuleHeaders,
    body: CreatenotificationruleModel.CreateNotificationRuleBody,
    response: {
      200: 'CreateNotificationRuleResult',
      480: 'ResourceAlreadyExistsException',
      481: 'ValidationException',
      482: 'LimitExceededException',
      483: 'ConfigurationException',
      484: 'ConcurrentModificationException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Creates a notification rule for a resource. The rule specifies the events you want notifications about and the targets (such as Chatbot topics or Chatbot clients configured for Slack) where you want to receive them.',
      operationId: 'CreateNotificationRule',
    },
  })
