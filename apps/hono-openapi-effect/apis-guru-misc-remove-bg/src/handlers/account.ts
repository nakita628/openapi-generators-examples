import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthFailedSchema, RateLimitSchema } from '../components'

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    description:
      'Get the current credit balance and number of free API calls.\n\nNotes:\n\n* Balance changes may be delayed by several seconds. To locally keep track of your credit balance, you should therefore only call this endpoint initially (or e.g. when the user manually triggers a refresh), then use the `X-Credits-Charged` response header returned with each image processing response to adjust the local balance.\n\n* The "*sizes*" field is always "all", is deprecated and will soon be removed.\n',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      attributes: Schema.optionalKey(
                        Schema.Struct({
                          api: Schema.optionalKey(
                            Schema.Struct({
                              free_calls: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  jsonSchemaExamples: [50],
                                }),
                              ),
                              sizes: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['all'] }),
                              ),
                            }),
                          ),
                          credits: Schema.optionalKey(
                            Schema.Struct({
                              enterprise: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ jsonSchemaExamples: [0] }),
                              ),
                              payg: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ jsonSchemaExamples: [50] }),
                              ),
                              subscription: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ jsonSchemaExamples: [150] }),
                              ),
                              total: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ jsonSchemaExamples: [200] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      '403': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AuthFailedSchema)) } },
        description: 'Error: Authentication failed',
      },
      '429': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(RateLimitSchema)) } },
        description: 'Error: Rate limit exceeded',
      },
    },
    summary: 'Fetch credit balance and free API calls.',
    tags: ['Fetch account info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
