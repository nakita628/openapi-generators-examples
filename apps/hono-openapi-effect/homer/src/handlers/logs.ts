import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  LokiLabelsResponseSchema,
  LokiValuesResponseSchema,
  LokiQuerySchema,
  LokiQueryResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ServerErrorResponse,
} from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs/loki/labels',
    describeRoute({
      tags: ['Logs'],
      summary: 'Loki labels',
      operationId: 'lokiLabelsList',
      responses: {
        '200': {
          description: 'Labels',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LokiLabelsResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/loki/values',
    describeRoute({
      tags: ['Logs'],
      summary: 'Loki values',
      operationId: 'lokiValuesList',
      responses: {
        '200': {
          description: 'Values',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LokiValuesResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/logs/loki/query',
    describeRoute({
      tags: ['Logs'],
      summary: 'Loki query',
      operationId: 'lokiQuery',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LokiQueryResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LokiQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
