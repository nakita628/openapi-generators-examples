import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DocSchema } from '../components'

export const articlesearchJsonHandler = new Hono().get(
  '/articlesearch.json',
  describeRoute({
    description: 'Article Search requests use the following URI structure:\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  response: v.partial(
                    v.object({
                      docs: v.array(DocSchema),
                      meta: v.partial(
                        v.object({
                          hits: v.pipe(v.number(), v.integer()),
                          offset: v.pipe(v.number(), v.integer()),
                          time: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'The docs requested by the article search.',
      },
    },
    summary: 'Article Search',
    tags: ['Stories'],
  }),
  validator(
    'query',
    v.object({
      q: v.optional(v.string()),
      fq: v.optional(v.string()),
      begin_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      sort: v.optional(v.picklist(['newest', 'oldest'])),
      fl: v.optional(v.string()),
      hl: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(10),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      facet_field: v.optional(v.string()),
      facet_filter: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
