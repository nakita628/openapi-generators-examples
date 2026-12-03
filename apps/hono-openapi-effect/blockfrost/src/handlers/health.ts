import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { _400Response, _403Response, _418Response, _429Response, _500Response } from '../components'

export const healthHandler = new Hono()
  .get(
    '/health',
    describeRoute({
      tags: ['Health'],
      summary: 'Backend health status',
      security: [],
      description:
        'Return backend status as a boolean. Your application should handle situations when backend for the given chain is unavailable.\n',
      responses: {
        '200': {
          description: 'Return the boolean indicating the health of the backend.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    is_healthy: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/clock',
    describeRoute({
      tags: ['Health'],
      summary: 'Current backend time',
      description:
        'This endpoint provides the current UNIX time. Your application might\nuse this to verify if the client clock is not out of sync.\n',
      responses: {
        '200': {
          description: 'Return the current UNIX time in milliseconds.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    server_time: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({ jsonSchemaExamples: [1603400958947] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
