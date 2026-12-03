import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateSuppressionOptionsSchema,
  CreateSuppressionResponseSuccessSchema,
  BatchAddSuppressionsOptionsSchema,
  BatchAddSuppressionsResponseSuccessSchema,
  BatchRemoveSuppressionsOptionsSchema,
  BatchRemoveSuppressionsResponseSuccessSchema,
  RemoveSuppressionResponseSuccessSchema,
  GetSuppressionResponseSuccessSchema,
  ListSuppressionsResponseSuccessSchema,
} from '../components'

export const suppressionsHandler = new Hono()
  .get(
    '/suppressions',
    describeRoute({
      operationId: 'suppressions/list',
      tags: ['Suppressions'],
      summary: 'Retrieve a list of suppressions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSuppressionsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.optionalKey(Schema.Literals(['bounce', 'complaint', 'manual'])),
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions',
    describeRoute({
      operationId: 'suppressions/add',
      tags: ['Suppressions'],
      summary: 'Create a suppression',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateSuppressionResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSuppressionOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions/batch/add',
    describeRoute({
      operationId: 'suppressions/batch-add',
      tags: ['Suppressions'],
      summary: 'Add up to 100 suppressions at once',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchAddSuppressionsResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchAddSuppressionsOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions/batch/remove',
    describeRoute({
      operationId: 'suppressions/batch-remove',
      tags: ['Suppressions'],
      summary: 'Remove up to 100 suppressions at once',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchRemoveSuppressionsResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchRemoveSuppressionsOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppressions/:suppression',
    describeRoute({
      operationId: 'suppressions/get',
      tags: ['Suppressions'],
      summary: 'Retrieve a single suppression by ID or email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSuppressionResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ suppression: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppressions/:suppression',
    describeRoute({
      operationId: 'suppressions/remove',
      tags: ['Suppressions'],
      summary: 'Remove a single suppression by ID or email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveSuppressionResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ suppression: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
