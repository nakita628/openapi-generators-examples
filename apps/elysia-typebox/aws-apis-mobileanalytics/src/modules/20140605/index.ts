import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  DoubleSchema,
  EventSchema,
  ISO8601TimestampSchema,
  LongSchema,
  MapOfStringToNumberSchema,
  MapOfStringToStringSchema,
  SessionSchema,
  StringSchema,
  String0to1000CharsSchema,
  String10CharsSchema,
  String50CharsSchema,
} from '../../components/schemas'
import { _20140605Model } from './model'

export const _20140605 = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    Double: DoubleSchema,
    Event: EventSchema,
    ISO8601Timestamp: ISO8601TimestampSchema,
    Long: LongSchema,
    MapOfStringToNumber: MapOfStringToNumberSchema,
    MapOfStringToString: MapOfStringToStringSchema,
    Session: SessionSchema,
    String: StringSchema,
    String0to1000Chars: String0to1000CharsSchema,
    String10Chars: String10CharsSchema,
    String50Chars: String50CharsSchema,
  })
  .post('/2014-06-05/events#x-amz-Client-Context', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: _20140605Model.PutEventsHeaders,
    body: _20140605Model.PutEventsBody,
    response: { 202: t.Void(), 400: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        'The PutEvents operation records one or more events. You can have up to 1,500 unique custom events per app, any combination of up to 40 attributes and metrics per custom event, and any number of attribute or metric values.',
      operationId: 'PutEvents',
    },
  })
