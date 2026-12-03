import { Elysia } from 'elysia'
import {
  ConfigurationExceptionSchema,
  EventTypeIdSchema,
  ResourceNotFoundExceptionSchema,
  TargetSchema,
  TargetAddressSchema,
  TargetTypeSchema,
  UpdateNotificationRuleResultSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdatenotificationruleModel } from './model'

export const updatenotificationrule = new Elysia()
  .model({
    ConfigurationException: ConfigurationExceptionSchema,
    EventTypeId: EventTypeIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Target: TargetSchema,
    TargetAddress: TargetAddressSchema,
    TargetType: TargetTypeSchema,
    UpdateNotificationRuleResult: UpdateNotificationRuleResultSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/updateNotificationRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatenotificationruleModel.UpdateNotificationRuleHeaders,
    body: UpdatenotificationruleModel.UpdateNotificationRuleBody,
    response: {
      200: 'UpdateNotificationRuleResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ConfigurationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a notification rule for a resource. You can change the events that trigger the notification rule, the status of the rule, and the targets that receive the notifications.</p> <note> <p>To add or remove tags for a notification rule, you must use <a>TagResource</a> and <a>UntagResource</a>.</p> </note>',
      operationId: 'UpdateNotificationRule',
    },
  })
