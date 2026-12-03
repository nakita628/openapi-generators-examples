import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinksSchema, ResourceLinkSchema, SeriesSchema } from '../components'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure
    .input(
      type({
        'ids[]?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 100',
        'ad_rep_account_id?': 'string.uuid',
        'network_id?': 'string.uuid',
        'q?': 'string',
        'sort?': type(
          "'created_at' | 'episode_released_at' | 'sort_title' | 'title' | 'updated_at'",
        ).array(),
      }),
    )
    .output(type({ 'data?': type(SeriesSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SeriesSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
