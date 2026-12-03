import { Elysia, t } from 'elysia'
import {
  DateSchema,
  EventDatesSchema,
  EventDescriptionSchema,
  EventIdSchema,
  EventLocationSchema,
  EventNameSchema,
  EventPriceSchema,
  SpecialEventSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Date: DateSchema,
    EventDates: EventDatesSchema,
    EventDescription: EventDescriptionSchema,
    EventId: EventIdSchema,
    EventLocation: EventLocationSchema,
    EventName: EventNameSchema,
    EventPrice: EventPriceSchema,
    SpecialEvent: SpecialEventSchema,
  })
  .post('/webhooks/publishNewEvent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpecialEvent',
    response: { 202: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'New special event added',
      description: 'Publish details of a new or updated event.',
      operationId: 'publishNewEvent',
    },
  })
