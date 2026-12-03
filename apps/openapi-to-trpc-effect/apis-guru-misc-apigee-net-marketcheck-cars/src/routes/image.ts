import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CacheImageResponseSchema } from '../components'

const t = initTRPC.create()

export const imageRouter = t.router({
  getImageCacheCarListingIDImageID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          listingID: Schema.String,
          imageID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CacheImageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
