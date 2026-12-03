import { Elysia } from 'elysia'
import {
  ConfigurationExceptionSchema,
  NotificationRuleArnSchema,
  ResourceNotFoundExceptionSchema,
  SubscribeResultSchema,
  TargetAddressSchema,
  TargetTypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { SubscribeModel } from './model'

export const subscribe = new Elysia()
  .model({
    ConfigurationException: ConfigurationExceptionSchema,
    NotificationRuleArn: NotificationRuleArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SubscribeResult: SubscribeResultSchema,
    TargetAddress: TargetAddressSchema,
    TargetType: TargetTypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/subscribe', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SubscribeModel.SubscribeHeaders,
    body: SubscribeModel.SubscribeBody,
    response: {
      200: 'SubscribeResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ConfigurationException',
    },
    detail: {
      tags: [],
      description:
        'Creates an association between a notification rule and an Chatbot topic or Chatbot client so that the associated target can receive notifications when the events described in the rule are triggered.',
      operationId: 'Subscribe',
    },
  })
