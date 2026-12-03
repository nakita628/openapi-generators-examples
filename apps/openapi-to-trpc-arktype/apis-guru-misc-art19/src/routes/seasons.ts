import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinksSchema, ResourceLinkSchema, SeasonSchema } from '../components'

const t = initTRPC.create()

export const seasonsRouter = t.router({
  getSeasons: t.procedure
    .input(
      type({
        'ids[]?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 100',
        'series_id?': 'string.uuid',
        'q?': 'string',
        'sort?': type("'created_at' | 'sort_title' | 'title' | 'updated_at'").array(),
      }),
    )
    .output(type({ 'data?': type(SeasonSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeasonsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SeasonSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
