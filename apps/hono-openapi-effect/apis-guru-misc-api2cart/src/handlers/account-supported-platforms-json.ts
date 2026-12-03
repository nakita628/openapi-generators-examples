import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const accountSupportedPlatformsJsonHandler = new Hono().get(
  '/account.supported_platforms.json',
  describeRoute({
    description: 'Get list of supported platforms',
    operationId: 'AccountSupportedPlatforms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      supported_platforms: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            cart_id: Schema.optionalKey(Schema.String),
                            cart_method: Schema.optionalKey(Schema.String),
                            cart_name: Schema.optionalKey(Schema.String),
                            cart_versions: Schema.optionalKey(Schema.String),
                            params: Schema.optionalKey(
                              Schema.Struct({
                                additional: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      description: Schema.optionalKey(Schema.String),
                                      name: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                                required: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Array(
                                      Schema.Struct({
                                        description: Schema.optionalKey(Schema.String),
                                        name: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  return_message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
