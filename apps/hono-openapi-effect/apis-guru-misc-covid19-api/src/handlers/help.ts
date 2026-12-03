import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const helpHandler = new Hono().get(
  '/help/countries',
  describeRoute({
    description: 'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country.',
    operationId: 'getListOfCountries',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    'alpha-2-code': Schema.optionalKey(Schema.String),
                    'alpha-3-code': Schema.optionalKey(Schema.String),
                    latitude: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                    longitude: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    'alpha-2-code': Schema.optionalKey(Schema.String),
                    'alpha-3-code': Schema.optionalKey(Schema.String),
                    latitude: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                    longitude: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            ),
          },
        },
        description:
          'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country',
      },
    },
    summary: 'getListOfCountries',
    tags: ['Help'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['json', 'xml']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
