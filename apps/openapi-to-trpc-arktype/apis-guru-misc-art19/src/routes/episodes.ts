import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EpisodeSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const episodesRouter = t.router({
  getEpisodes: t.procedure
    .input(
      type({
        'ids[]?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'page[number]': 'number.integer >= 1',
        'page[size]': 'number.integer >= 1 & number.integer <= 100',
        'included_in_inventory_calendar?': 'string.uuid',
        'month?': 'string',
        'published?': 'boolean',
        'q?': 'string',
        'released_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'released_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'rss?': 'boolean',
        'season_id?': 'string.uuid',
        'series_id?': 'string.uuid',
        'sort?': type(
          "'created_at' | 'earliest_released_at' | 'released_at' | 'released_or_created_at' | 'sort_title' | 'title' | 'updated_at'",
        ).array(),
        'year?': 'string',
      }),
    )
    .output(type({ 'data?': type(EpisodeSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': EpisodeSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdNextSibling: t.procedure
    .input(type({ id: 'string.uuid', 'rss?': 'boolean' }))
    .output(type({ 'data?': EpisodeSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdPreviousSibling: t.procedure
    .input(type({ id: 'string.uuid', 'rss?': 'boolean' }))
    .output(type({ 'data?': EpisodeSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
