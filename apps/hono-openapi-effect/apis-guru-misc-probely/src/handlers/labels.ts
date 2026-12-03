import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  LabelSchema,
  IdSchema,
  BadRequestErrorResponse,
  LabelResponse,
  LabelListResponse,
  NoContentResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/',
    describeRoute({
      responses: { '200': LabelListResponse, '401': UnauthorizedErrorResponse },
      summary: 'List labels',
      tags: ['Labels'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels/',
    describeRoute({
      responses: {
        '201': LabelResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
      },
      summary: 'Create label',
      tags: ['Labels'],
    }),
    validator('json', Schema.toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:id/',
    describeRoute({
      responses: {
        '200': LabelResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve framework',
      tags: ['Labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id/',
    describeRoute({
      responses: {
        '200': LabelResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update label',
      tags: ['Labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    validator('json', Schema.toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:id/',
    describeRoute({
      responses: { '204': NoContentResponse, '401': UnauthorizedErrorResponse },
      summary: 'Delete label',
      tags: ['Labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:id/',
    describeRoute({
      responses: {
        '200': LabelResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update',
      tags: ['Labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    validator('json', Schema.toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
