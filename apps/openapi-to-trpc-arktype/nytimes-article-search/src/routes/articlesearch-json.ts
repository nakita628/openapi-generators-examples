import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const articlesearchJsonRouter = t.router({
  getArticlesearchJson: t.procedure
    .input(
      type({
        'q?': 'string',
        'fq?': 'string',
        'begin_date?': 'string',
        'end_date?': 'string',
        'sort?': "'newest' | 'oldest'",
        'fl?': 'string',
        'hl?': 'boolean',
        'page?': 'number.integer >= 0 & number.integer <= 10',
        'facet_field?': 'string',
        'facet_filter?': 'boolean',
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
