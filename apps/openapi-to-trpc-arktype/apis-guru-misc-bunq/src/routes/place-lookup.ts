import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlacePhotoLookupContentListingSchema } from '../components'

const t = initTRPC.create()

export const placeLookupRouter = t.router({
  getPlaceLookupPlaceLookupIDPhotoPhotoIDContent: t.procedure
    .input(type({ 'place-lookupID': 'number.integer', photoID: 'number.integer' }))
    .output(type(PlacePhotoLookupContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
