import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const topfeedsHandler = new Hono().get(
  '/topfeeds/:tag/:mode',
  describeRoute({
    description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  topfeeds: v.array(v.pipe(v.string(), v.metadata({ examples: ['b2076afc4930'] }))),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Topfeeds',
    tags: ['Misc'],
  }),
  validator(
    'param',
    v.object({
      tag: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
      mode: v.pipe(v.string(), v.metadata({ examples: ['new'] })),
    }),
  ),
  validator(
    'query',
    v.object({
      after: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ examples: [10], default: 0 }),
      ),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '25',
        ),
        v.metadata({ examples: [20], default: 25 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
