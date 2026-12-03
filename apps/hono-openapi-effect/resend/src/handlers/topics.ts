import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateTopicOptionsSchema,
  CreateTopicResponseSuccessSchema,
  GetTopicResponseSuccessSchema,
  ListTopicsResponseSuccessSchema,
  UpdateTopicOptionsSchema,
  UpdateTopicResponseSuccessSchema,
  RemoveTopicResponseSuccessSchema,
} from '../components'

export const topicsHandler = new Hono()
  .get(
    '/topics',
    describeRoute({
      operationId: 'topics/list',
      tags: ['Topics'],
      summary: 'Retrieve a list of topics',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTopicsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/topics',
    describeRoute({
      operationId: 'topics/create',
      tags: ['Topics'],
      summary: 'Create a new topic',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateTopicResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateTopicOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:id',
    describeRoute({
      operationId: 'topics/get',
      tags: ['Topics'],
      summary: 'Retrieve a single topic',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTopicResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/topics/:id',
    describeRoute({
      operationId: 'topics/remove',
      tags: ['Topics'],
      summary: 'Remove an existing topic',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveTopicResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/topics/:id',
    describeRoute({
      operationId: 'topics/update',
      tags: ['Topics'],
      summary: 'Update an existing topic',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateTopicResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateTopicOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
