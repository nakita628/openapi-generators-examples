import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const searchHandler = new Hono().get(
  '/search/:aspectId/fullsearch',
  describeRoute({
    responses: {
      '200': { description: 'List of metadata available for the specified aspect and search term' },
    },
    summary:
      'A listing of metadata available for the specified aspect and search term from the BCLaws legislative repository',
    tags: ['search'],
  }),
  validator(
    'param',
    z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
    }),
  ),
  validator(
    'query',
    z.object({
      q: z.string().default('water'),
      s: z.string().default('0'),
      e: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20),
      nFrag: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(5),
      lFrag: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
