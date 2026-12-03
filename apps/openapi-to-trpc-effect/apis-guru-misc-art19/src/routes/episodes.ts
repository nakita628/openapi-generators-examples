import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EpisodeSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const episodesRouter = t.router({
  getEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ids[]': Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
          'page[number]': Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          'page[size]': Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
          included_in_inventory_calendar: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          month: Schema.optionalKey(Schema.String),
          published: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          released_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          released_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          rss: Schema.optionalKey(Schema.Boolean),
          season_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          series_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'earliest_released_at',
                'released_at',
                'released_or_created_at',
                'sort_title',
                'title',
                'updated_at',
              ]),
            ),
          ),
          year: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(EpisodeSchema)),
          links: Schema.optionalKey(LinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(EpisodeSchema),
          links: Schema.optionalKey(ResourceLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdNextSibling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          rss: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(EpisodeSchema),
          links: Schema.optionalKey(ResourceLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdPreviousSibling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          rss: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(EpisodeSchema),
          links: Schema.optionalKey(ResourceLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
