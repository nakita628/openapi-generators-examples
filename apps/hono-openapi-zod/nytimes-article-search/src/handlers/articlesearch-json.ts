import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                response: z
                  .object({
                    docs: z.array(DocSchema).exactOptional(),
                    meta: z
                      .object({
                        hits: z.int().exactOptional(),
                        offset: z.int().exactOptional(),
                        time: z.int().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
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
    z.object({
      q: z.string().exactOptional(),
      fq: z.string().exactOptional(),
      begin_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      sort: z.enum(['newest', 'oldest']).exactOptional(),
      fl: z.string().exactOptional(),
      hl: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10),
        )
        .default(0)
        .exactOptional(),
      facet_field: z.string().exactOptional(),
      facet_filter: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
