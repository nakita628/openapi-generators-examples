import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      attributes: v.partial(
                        v.object({
                          api: v.partial(
                            v.object({
                              free_calls: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.metadata({ examples: [50] }),
                              ),
                              sizes: v.pipe(v.string(), v.metadata({ examples: ['all'] })),
                            }),
                          ),
                          credits: v.partial(
                            v.object({
                              enterprise: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.metadata({ examples: [0] }),
                              ),
                              payg: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.metadata({ examples: [50] }),
                              ),
                              subscription: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.metadata({ examples: [150] }),
                              ),
                              total: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.metadata({ examples: [200] }),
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
        content: { '*/*': { schema: resolver(AuthFailedSchema) } },
        description: 'Error: Authentication failed',
      },
      '429': {
        content: { '*/*': { schema: resolver(RateLimitSchema) } },
        description: 'Error: Rate limit exceeded',
      },
    },
    summary: 'Fetch credit balance and free API calls.',
    tags: ['Fetch account info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
