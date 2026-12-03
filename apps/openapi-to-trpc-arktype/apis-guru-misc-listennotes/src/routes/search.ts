import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      type({
        q: 'string',
        'sort_by_date?': '0 | 1',
        'type?': "'episode' | 'podcast' | 'curated'",
        'offset?': 'number.integer',
        'len_min?': 'number.integer',
        'len_max?': 'number.integer',
        'episode_count_min?': 'number.integer',
        'episode_count_max?': 'number.integer',
        'update_freq_min?': 'number.integer',
        'update_freq_max?': 'number.integer',
        'genre_ids?': 'string',
        'published_before?': 'number.integer',
        'published_after?': 'number.integer',
        'only_in?': 'string',
        'language?': 'string',
        'region?': 'string',
        'ocid?': 'string',
        'ncid?': 'string',
        'safe_mode?': '0 | 1',
        'unique_podcasts?': '0 | 1',
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
