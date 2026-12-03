import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EventRecordSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    description:
      'By passing in the company, site or deal Id a set of user interaction event records is returned. For pagination of a large result set use queryexecutionid and nexttoken instead.\n',
    operationId: 'getEvents',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventRecordSchema))),
          },
        },
        description: 'analytics results matching criteria',
      },
      '400': { description: 'bad input parameter' },
    },
    summary: 'get events for analytics',
    tags: ['developers'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        company: Schema.optionalKey(Schema.String),
        site: Schema.optionalKey(Schema.String),
        deal: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.Literals(['all', 'clicks', 'contacts'])),
        nexttoken: Schema.optionalKey(Schema.String),
        queryexecutionid: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
