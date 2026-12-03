import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { VarzResponseSchema, SystemSettingsResponseSchema } from '../components'

export const varzHandler = new Hono()
  .get(
    '/varz',
    describeRoute({
      summary: 'Get System Variables',
      description: 'Get system variables and metrics',
      tags: ['Monitoring'],
      responses: {
        '200': {
          description: 'System variables and metrics',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VarzResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show: Schema.optionalKey(Schema.Literal('conn')),
          conn_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          node_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/varz/setting',
    describeRoute({
      summary: 'Get System Settings',
      description: 'Get system configuration settings',
      tags: ['Monitoring'],
      responses: {
        '200': {
          description: 'System settings',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemSettingsResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
