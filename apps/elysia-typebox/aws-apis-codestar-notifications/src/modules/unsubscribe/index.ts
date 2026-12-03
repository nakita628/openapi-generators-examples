import { Elysia } from 'elysia'
import {
  NotificationRuleArnSchema,
  UnsubscribeResultSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UnsubscribeModel } from './model'

export const unsubscribe = new Elysia()
  .model({
    NotificationRuleArn: NotificationRuleArnSchema,
    UnsubscribeResult: UnsubscribeResultSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/unsubscribe', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UnsubscribeModel.UnsubscribeHeaders,
    body: UnsubscribeModel.UnsubscribeBody,
    response: { 200: 'UnsubscribeResult', 480: 'ValidationException' },
    detail: {
      tags: [],
      description:
        'Removes an association between a notification rule and an Chatbot topic so that subscribers to that topic stop receiving notifications when the events described in the rule are triggered.',
      operationId: 'Unsubscribe',
    },
  })
