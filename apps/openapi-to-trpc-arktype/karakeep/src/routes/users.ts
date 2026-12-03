import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure
    .output(
      type({
        id: 'string',
        'name?': 'string | null',
        'email?': 'string | null',
        'image?': 'string | null',
        localUser: 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeStats: t.procedure
    .output(
      type({
        numBookmarks: 'number',
        numFavorites: 'number',
        numArchived: 'number',
        numTags: 'number',
        numLists: 'number',
        numHighlights: 'number',
        bookmarksByType: type({ link: 'number', text: 'number', asset: 'number' }),
        topDomains: type(type(type({ domain: 'string', count: 'number' })).array()).and(
          type('unknown[] <= 10'),
        ),
        totalAssetSize: 'number',
        assetsByType: type(type({ type: 'string', count: 'number', totalSize: 'number' })).array(),
        bookmarkingActivity: type({
          thisWeek: 'number',
          thisMonth: 'number',
          thisYear: 'number',
          byHour: type(type({ hour: 'number', count: 'number' })).array(),
          byDayOfWeek: type(type({ day: 'number', count: 'number' })).array(),
        }),
        tagUsage: type(type(type({ name: 'string', count: 'number' })).array()).and(
          type('unknown[] <= 10'),
        ),
        bookmarksBySource: type(
          type({
            source:
              "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import' | null",
            count: 'number',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
