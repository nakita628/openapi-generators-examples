import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything/all-param-types/:id/:id2',
  describeRoute({
    summary: 'Utilizes all available parameter types.',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id2: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        queryParam: Schema.optionalKey(Schema.String),
        queryParam2: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-header-value': Schema.optionalKey(Schema.String),
        'x-header-data': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'cookie',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        cookieString: Schema.optionalKey(Schema.String),
        cookieInt: Schema.optionalKey(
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
  validator('json', Schema.toStandardSchemaV1(PetSchema)),
  (c) => { throw new Error('Not implemented') },
)
