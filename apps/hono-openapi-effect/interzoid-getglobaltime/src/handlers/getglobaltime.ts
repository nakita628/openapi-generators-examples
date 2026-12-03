import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getglobaltimeHandler = new Hono().get(
  '/getglobaltime',
  describeRoute({
    description:
      'Gets the current time for a global locale (city, state, region, or country such as Chicago, London, Paris, Seoul, Spain, Buenos Aires, Hawaii, Moscow, Tokyo, Hanoi, etc.)',
    operationId: 'getglobaltime',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ClockTime: Schema.optionalKey(Schema.String),
                  Code: Schema.optionalKey(Schema.String),
                  Credits: Schema.optionalKey(Schema.String),
                  CurrentDate: Schema.optionalKey(Schema.String),
                  CurrentTime: Schema.optionalKey(Schema.String),
                  Day: Schema.optionalKey(Schema.String),
                  Hour: Schema.optionalKey(Schema.String),
                  Locale: Schema.optionalKey(Schema.String),
                  Minute: Schema.optionalKey(Schema.String),
                  Month: Schema.optionalKey(Schema.String),
                  MonthNumber: Schema.optionalKey(Schema.String),
                  Second: Schema.optionalKey(Schema.String),
                  TimeStamp: Schema.optionalKey(Schema.String),
                  Weekday: Schema.optionalKey(Schema.String),
                  Year: Schema.optionalKey(Schema.String),
                  Zone: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Current global time in many forms and related information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'locale not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets the current time for a global locale',
    tags: ['Current Global Time'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, locale: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
