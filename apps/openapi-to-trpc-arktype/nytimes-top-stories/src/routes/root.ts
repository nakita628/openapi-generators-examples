import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getSectionFormat: t.procedure
    .input(
      type({
        section: type.enumerated(
          'home',
          'opinion',
          'world',
          'national',
          'politics',
          'upshot',
          'nyregion',
          'business',
          'technology',
          'science',
          'health',
          'sports',
          'arts',
          'books',
          'movies',
          'theater',
          'sundayreview',
          'fashion',
          'tmagazine',
          'food',
          'travel',
          'magazine',
          'realestate',
          'automobiles',
          'obituaries',
          'insider',
        ),
        format: "'json' | 'jsonp'",
        'callback?': 'string',
      }),
    )
    .output(type({ 'results?': type(ArticleSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
