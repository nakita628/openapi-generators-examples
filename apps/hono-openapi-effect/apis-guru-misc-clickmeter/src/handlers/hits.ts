import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ApiCoreDtoClickStreamHitListPageSchema } from '../components'

export const hitsHandler = new Hono().get(
  '/hits',
  describeRoute({
    deprecated: false,
    operationId: 'Hits_GetHits',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema)),
          },
          'text/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema)),
          },
        },
        description: '',
      },
      '401': { description: 'Unauthorized' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Retrieve the list of events related to this account.',
    tags: ['Hits'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        timeframe: Schema.Literals([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        offset: Schema.optionalKey(Schema.String),
        fromDay: Schema.optionalKey(Schema.String),
        toDay: Schema.optionalKey(Schema.String),
        filter: Schema.optionalKey(
          Schema.Literals(['spiders', 'uniques', 'nonuniques', 'conversions']),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
