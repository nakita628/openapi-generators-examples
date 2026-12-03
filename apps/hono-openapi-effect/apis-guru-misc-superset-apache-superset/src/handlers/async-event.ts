import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _401Response, _500Response } from '../components'

export const asyncEventHandler = new Hono().get(
  '/async_event/',
  describeRoute({
    description:
      "Reads off of the Redis events stream, using the user's JWT token and optional query params for last event received.",
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        channel_id: Schema.optionalKey(Schema.String),
                        errors: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        id: Schema.optionalKey(Schema.String),
                        job_id: Schema.optionalKey(Schema.String),
                        result_url: Schema.optionalKey(Schema.String),
                        status: Schema.optionalKey(Schema.String),
                        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Async event results',
      },
      '401': _401Response,
      '500': _500Response,
    },
    security: [{ jwt: [] }],
    tags: ['AsyncEventsRestApi'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ last_id: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
