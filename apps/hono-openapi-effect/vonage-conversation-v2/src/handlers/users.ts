import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { UserListSchema } from '../components'

export const usersHandler = new Hono().get(
  '/users',
  describeRoute({
    operationId: 'get-users',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  _embedded: Schema.optionalKey(
                    Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Struct({
                          users: Schema.optionalKey(
                            Schema.Array(UserListSchema).annotate({
                              description: 'List of users matching the provided filter',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      first: Schema.optionalKey(
                        Schema.Struct({
                          href: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      next: Schema.optionalKey(
                        Schema.Struct({
                          href: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                              ],
                            }),
                          ),
                        }),
                      ),
                      prev: Schema.optionalKey(
                        Schema.Struct({
                          href: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                              ],
                            }),
                          ),
                        }),
                      ),
                      self: Schema.optionalKey(
                        Schema.Struct({
                          href: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                              ],
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  cursor: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Current cursor',
                      jsonSchemaExamples: [
                        '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                      ],
                    }),
                  ),
                  page_size: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of results returned on this page',
                      jsonSchemaExamples: [10],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'List Users',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        order: Schema.Literals(['asc', 'desc']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('asc')),
        ),
        cursor: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
