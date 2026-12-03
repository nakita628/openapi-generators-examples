import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { FiltersSchema } from '../components'

export const filtersHandler = new Hono()
  .get(
    '/filters',
    describeRoute({
      description: 'Returns a list of all the valid filters to construct API calls.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FiltersSchema)) },
          },
          description: 'Successful response.',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available filters',
      tags: ['Utility'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
          app_key: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/filters/:endpoint',
    describeRoute({
      description:
        'Returns a list of all the valid filters for a given endpoint to construct API calls.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FiltersSchema)) },
          },
          description: 'Successful response.',
        },
        '404': { description: 'Unknown endpoint.' },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available filters for specific endpoint',
      tags: ['Utility'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ endpoint: Schema.Literals(['entries', 'inflections', 'translations']) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
          app_key: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
