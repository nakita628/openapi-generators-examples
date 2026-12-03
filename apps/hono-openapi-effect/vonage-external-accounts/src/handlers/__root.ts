import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { _401ResponseSchema, GetAllAccountResponseSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'GetAllAccounts',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  _embedded: Schema.optionalKey(Schema.Array(GetAllAccountResponseSchema)),
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      first: Schema.optionalKey(
                        Schema.Struct({
                          href: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      last: Schema.optionalKey(
                        Schema.Struct({
                          href: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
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
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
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
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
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
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  page_number: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
                  ),
                  page_size: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401ResponseSchema)) },
        },
        description: 'Unauthorized.',
      },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Retrieve all accounts you own',
    tags: ['Account'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        provider: Schema.optionalKey(
          Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
        ),
        page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
          .annotate({ jsonSchemaExamples: [1] }),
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
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
          .annotate({ jsonSchemaExamples: [1] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
