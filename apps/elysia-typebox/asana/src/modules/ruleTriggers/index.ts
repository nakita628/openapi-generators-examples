import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  RuleTriggerRequestSchema,
  RuleTriggerResponseSchema,
} from '../../components/schemas'
import { RuleTriggersModel } from './model'

export const ruleTriggers = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    RuleTriggerRequest: RuleTriggerRequestSchema,
    RuleTriggerResponse: RuleTriggerResponseSchema,
  })
  .post('/rule_triggers/:rule_trigger_gid/run', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RuleTriggersModel.triggerRuleParams,
    body: RuleTriggersModel.triggerRuleBody,
    response: {
      200: RuleTriggersModel.triggerRuleResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Rules'],
      summary: 'Trigger a rule',
      description:
        'Trigger a rule which uses an ["incoming web request"](/docs/incoming-web-requests) trigger.',
      operationId: 'triggerRule',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
