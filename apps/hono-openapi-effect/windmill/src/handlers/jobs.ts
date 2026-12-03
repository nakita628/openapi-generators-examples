import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const jobsHandler = new Hono()
  .get(
    '/jobs/db_clock',
    describeRoute({
      summary: 'get db clock',
      operationId: 'getDbClock',
      tags: ['job'],
      responses: {
        '200': {
          description: 'the timestamp of the db that can be used to compute the drift',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/completed/count_by_tag',
    describeRoute({
      summary: 'Count jobs by tag',
      operationId: 'countJobsByTag',
      tags: ['job'],
      responses: {
        '200': {
          description: 'Job counts by tag',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      tag: Schema.String,
                      count: Schema.Number.check(Schema.isInt()),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          horizon_secs: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          workspace_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
