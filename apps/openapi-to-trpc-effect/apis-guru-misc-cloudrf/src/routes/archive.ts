import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const archiveRouter = t.router({
  getArchiveDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cid: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchiveDeleteNetwork: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ nid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchiveExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String,
          fmt: Schema.Literals(['kml', 'kml', 'kmzppa', 'shp', 'tiff']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchiveList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          n: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          e: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          s: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          w: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
