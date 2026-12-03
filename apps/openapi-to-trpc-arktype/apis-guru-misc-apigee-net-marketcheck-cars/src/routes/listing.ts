import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HeavyEquipmentsListingSchema,
  ListingExtraAttributesSchema,
  ListingMediaSchema,
  ListingSchema,
  MotorcycleListingSchema,
  RVListingSchema,
} from '../components'

const t = initTRPC.create()

export const listingRouter = t.router({
  getListingCarAuctionId: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'append_api_key?': 'boolean',
        id: 'string',
        'include_relevant_links?': 'boolean',
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarAuctionIdExtra: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarAuctionIdMedia: t.procedure
    .input(type({ 'api_key?': 'string', 'append_api_key?': 'boolean', id: 'string' }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboId: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'append_api_key?': 'boolean',
        id: 'string',
        'include_relevant_links?': 'boolean',
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboIdExtra: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboIdMedia: t.procedure
    .input(type({ 'api_key?': 'string', 'append_api_key?': 'boolean', id: 'string' }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkId: t.procedure
    .input(type({ 'api_key?': 'string', 'append_api_key?': 'boolean', id: 'string' }))
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkIdExtra: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkIdMedia: t.procedure
    .input(type({ 'api_key?': 'string', 'append_api_key?': 'boolean', id: 'string' }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarId: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'append_api_key?': 'boolean',
        id: 'string',
        'include_relevant_links?': 'boolean',
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarIdExtra: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarIdMedia: t.procedure
    .input(type({ 'api_key?': 'string', 'append_api_key?': 'boolean', id: 'string' }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentId: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(HeavyEquipmentsListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentIdExtra: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentIdMedia: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleId: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(MotorcycleListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleIdExtra: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleIdMedia: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkId: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(RVListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkIdExtra: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkIdMedia: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvId: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(RVListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvIdExtra: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvIdMedia: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string' }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
