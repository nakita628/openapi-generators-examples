import { Elysia, t } from 'elysia'
import {
  DateSchema,
  EventSchema,
  EventAttributionSourceSchema,
  FloatTypeSchema,
  ImpressionSchema,
  InvalidInputExceptionSchema,
  ItemIdSchema,
  MetricAttributionSchema,
  RecommendationIdSchema,
  StringTypeSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    Date: DateSchema,
    Event: EventSchema,
    EventAttributionSource: EventAttributionSourceSchema,
    FloatType: FloatTypeSchema,
    Impression: ImpressionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ItemId: ItemIdSchema,
    MetricAttribution: MetricAttributionSchema,
    RecommendationId: RecommendationIdSchema,
    StringType: StringTypeSchema,
  })
  .post('/events', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EventsModel.PutEventsHeaders,
    body: EventsModel.PutEventsBody,
    response: { 200: t.Void(), 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description:
        'Records user interaction event data. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html">Recording Events</a>.',
      operationId: 'PutEvents',
    },
  })
