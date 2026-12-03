import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PlayMediaRequestSchema,
  QueueSchema,
  UpdateActivityRequestSchema,
  UpdateActivityResponseSchema,
} from '../components'

export const queuesHandler = new Hono()
  .post(
    '/queues/playMedia',
    describeRoute({
      operationId: 'playMediaOnQueue',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(QueueSchema)) },
          },
          description: '',
        },
        '204': { description: '' },
        '401': { description: '' },
        '410': { description: '' },
      },
      summary: 'playMedia',
      tags: ['queues'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-applecloudextension-session-id': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          'x-applecloudextension-retry-count': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          'user-agent': Schema.String.check(
            Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ),
          'accept-language': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PlayMediaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/updateActivity',
    describeRoute({
      operationId: 'updateActivityOnQueue',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateActivityResponseSchema)),
            },
          },
          description: '',
        },
        '204': { description: '' },
        '401': { description: '' },
        '404': { description: '' },
        '410': { description: '' },
      },
      summary: 'updateActivity',
      tags: ['queues'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-applecloudextension-session-id': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          'x-applecloudextension-retry-count': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          'user-agent': Schema.String.check(
            Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ),
          'accept-language': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
