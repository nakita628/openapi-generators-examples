import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'response?': type({
                  'docs?': type(DocSchema).array(),
                  'meta?': type({
                    'hits?': 'number.integer',
                    'offset?': 'number.integer',
                    'time?': 'number.integer',
                  }),
                }),
              }),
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
    type({
      'q?': 'string',
      'fq?': 'string',
      'begin_date?': 'string',
      'end_date?': 'string',
      'sort?': "'newest' | 'oldest'",
      'fl?': 'string',
      'hl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10'),
      'facet_field?': 'string',
      'facet_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
