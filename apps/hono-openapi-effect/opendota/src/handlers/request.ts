import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const requestHandler = new Hono()
  .get(
    '/request/:jobId',
    describeRoute({
      operationId: 'get_request_by_job_id',
      summary: 'GET /request/{jobId}',
      description: 'Get parse request state',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:match_id',
    describeRoute({
      operationId: 'post_request_by_job_id',
      summary: 'POST /request/{match_id}',
      description:
        'Submit a new parse request. This call counts as 10 calls for rate limit (but not billing) purposes.',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          match_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
