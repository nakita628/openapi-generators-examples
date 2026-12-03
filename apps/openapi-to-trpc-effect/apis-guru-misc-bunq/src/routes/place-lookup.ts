import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PlacePhotoLookupContentListingSchema } from '../components'

const t = initTRPC.create()

export const placeLookupRouter = t.router({
  getPlaceLookupPlaceLookupIDPhotoPhotoIDContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'place-lookupID': Schema.Number.check(Schema.isInt()),
          photoID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlacePhotoLookupContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
