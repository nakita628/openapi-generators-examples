import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IMAddressResponseSchema, BatchIMAddressResponseSchema } from '../components'

export const routeHandler = new Hono()
  .get(
    '/route',
    describeRoute({
      summary: 'Get User IM Address',
      description: 'Get the IM connection address for users',
      tags: ['Route'],
      responses: {
        '200': {
          description: 'IM connection addresses',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IMAddressResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intranet: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route/batch',
    describeRoute({
      summary: 'Batch Get User IM Addresses',
      description: 'Get IM connection addresses for multiple users',
      tags: ['Route'],
      responses: {
        '200': {
          description: 'Batch IM connection addresses',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(BatchIMAddressResponseSchema)),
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
          intranet: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['user1', 'user2', 'user3']] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
