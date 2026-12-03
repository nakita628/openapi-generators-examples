import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ProjectSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api',
    describeRoute({
      description: 'Returns the swagger specification for the API.',
      responses: {
        '200': { description: 'Successful response' },
        default: { description: 'Object not found.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id:.format',
    describeRoute({
      description: 'Returns information about a specific technology project.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
          description: 'Successful response',
        },
        default: { description: 'Object not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          '.format': Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects:.format',
    describeRoute({
      description: 'Returns a list of available technology project IDs.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Union([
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
                        ),
                    ),
                    lastUpdated: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Union([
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
                        ),
                    ),
                    lastUpdated: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        default: { description: 'Object not found.' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ '.format': Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
