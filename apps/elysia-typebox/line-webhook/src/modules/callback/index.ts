import { Elysia } from 'elysia'
import {
  CallbackRequestSchema,
  DeliveryContextSchema,
  EventSchema,
  EventModeSchema,
  SourceSchema,
} from '../../components/schemas'
import { CallbackModel } from './model'

export const callback = new Elysia()
  .model({
    CallbackRequest: CallbackRequestSchema,
    DeliveryContext: DeliveryContextSchema,
    Event: EventSchema,
    EventMode: EventModeSchema,
    Source: SourceSchema,
  })
  .post('/callback', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CallbackRequest',
    response: { 200: CallbackModel.callbackResponse200 },
    detail: {
      tags: ['dummy'],
      description: 'This is the dummy endpoint to generate the model classes',
      operationId: 'callback',
    },
  })
