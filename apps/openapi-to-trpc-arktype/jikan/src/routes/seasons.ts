import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AnimeSearchSchema, SeasonsSchema } from '../components'

const t = initTRPC.create()

export const seasonsRouter = t.router({
  getSeasonsNow: t.procedure
    .input(
      type({
        'filter?': "'tv' | 'movie' | 'ova' | 'special' | 'ona' | 'music'",
        'sfw?': 'boolean',
        'unapproved?': 'boolean',
        'continuing?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeasonsYearSeason: t.procedure
    .input(
      type({
        year: 'number.integer',
        season: 'string',
        'filter?': "'tv' | 'movie' | 'ova' | 'special' | 'ona' | 'music'",
        'sfw?': 'boolean',
        'unapproved?': 'boolean',
        'continuing?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeasons: t.procedure.output(SeasonsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSeasonsUpcoming: t.procedure
    .input(
      type({
        'filter?': "'tv' | 'movie' | 'ova' | 'special' | 'ona' | 'music'",
        'sfw?': 'boolean',
        'unapproved?': 'boolean',
        'continuing?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
