import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const validateEntityHandler = new Hono().post(
  '/validate-entity',
  describeRoute({
    operationId: 'ValidateEntity',
    tags: ['Entity'],
    description: 'Validate that a passed in entity has no errors in schema.',
    responses: {
      '200': { description: 'Ok' },
      '400': {
        description: 'Validation errors.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  errors: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({ name: Schema.String, message: Schema.String }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.entries(input).every(
                          ([key, value]) =>
                            ['name', 'message'].includes(key) ||
                            Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                        ),
                      ),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        location: Schema.String,
        entity: Schema.Record(Schema.String, Schema.Unknown),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
