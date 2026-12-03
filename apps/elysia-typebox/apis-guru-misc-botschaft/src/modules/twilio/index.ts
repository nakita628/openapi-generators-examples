import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  TwilioMessageRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { TwilioModel } from './model'

export const twilio = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    TwilioMessageRequest: TwilioMessageRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/twilio', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TwilioModel.twilio_message_get_twilio_getQuery,
    headers: TwilioModel.twilio_message_get_twilio_getHeaders,
    response: {
      200: TwilioModel.twilio_message_get_twilio_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['twilio'],
      summary: 'Twilio Message Get',
      operationId: 'twilio_message_get_twilio_get',
    },
  })
  .post('/twilio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TwilioModel.twilio_message_post_twilio_postHeaders,
    body: 'TwilioMessageRequest',
    response: {
      200: TwilioModel.twilio_message_post_twilio_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['twilio'],
      summary: 'Twilio Message Post',
      operationId: 'twilio_message_post_twilio_post',
    },
  })
