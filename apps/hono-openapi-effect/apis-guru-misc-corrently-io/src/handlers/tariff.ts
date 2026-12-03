import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { Tariffh0Schema, Componentsh0Schema } from '../components'

export const tariffHandler = new Hono()
  .get(
    '/tariff/components',
    describeRoute({
      description:
        'Provides insides into the different cost components of energy for a private household.\nSample Request: https://api.corrently.io/v2.0/tariff/components?email=demo%40corrently.io&zip=69168&kwha=3300\n',
      operationId: 'tariffcomponents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Componentsh0Schema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Energy Tariff price components',
      tags: ['Tariff (Price API)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zipcode: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          kwha: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          milliseconds: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          wh: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tariff/slph0',
    describeRoute({
      description:
        'Provides pricing data for private households with standard load profiles (Standardlastprofil H0).\n',
      operationId: 'tariffSLPH0',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Tariffh0Schema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Energy Tariff information',
      tags: ['Tariff (Price API)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ zipcode: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
