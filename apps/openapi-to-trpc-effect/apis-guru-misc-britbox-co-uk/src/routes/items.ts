import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ItemDetailSchema,
  ItemListSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
} from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  getItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          max_rating: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.Literals(['all', 'children', 'ancestors', 'parent'])),
          select_season: Schema.optionalKey(Schema.Literals(['first', 'latest'])),
          use_custom_id: Schema.optionalKey(Schema.Boolean),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(12))),
          max_rating: Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdRelated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(12))),
          max_rating: Schema.optionalKey(Schema.String),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          delivery: Schema.Array(Schema.Literals(['stream', 'progressive', 'download'])),
          resolution: Schema.Literals(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
          formats: Schema.optionalKey(
            Schema.Array(Schema.Literals(['mp4', 'mpd', 'hls', 'external'])),
          ),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdNext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String,
          max_rating: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.Literals(['parent', 'ancestors'])),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NextPlaybackItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
