import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetCategoriesResponseSchema,
  GetCategoryResponseSchema,
  GetCollectionResponseSchema,
  GetCollectionsResponseSchema,
  GetEcosystemResponseSchema,
  GetListingResponseSchema,
  GetListingsResponseSchema,
  GetProductResponseSchema,
  GetProductsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ecosystemsRouter = t.router({
  getEcosystemsEcosystemId: t.procedure
    .input(type({ ecosystem_id: 'string' }))
    .output(GetEcosystemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategories: t.procedure
    .input(
      type({
        ecosystem_id: 'string',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(GetCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategoriesId: t.procedure
    .input(type({ ecosystem_id: 'string', id: 'string' }))
    .output(GetCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategoriesIdListings: t.procedure
    .input(
      type({
        ecosystem_id: 'string',
        id: 'string',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollections: t.procedure
    .input(
      type({
        ecosystem_id: 'string',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(GetCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollectionsId: t.procedure
    .input(type({ ecosystem_id: 'string', id: 'string' }))
    .output(GetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollectionsIdListings: t.procedure
    .input(
      type({
        ecosystem_id: 'string',
        id: 'string',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdListings: t.procedure
    .input(
      type({
        ecosystem_id: 'string',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'external_id?': 'string',
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdListingsId: t.procedure
    .input(type({ ecosystem_id: 'string', id: 'string' }))
    .output(GetListingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProducts: t.procedure
    .input(type({ ecosystem_id: 'string' }))
    .output(GetProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProductsId: t.procedure
    .input(type({ ecosystem_id: 'string', id: 'string' }))
    .output(GetProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProductsIdListings: t.procedure
    .input(
      type({
        ecosystem_id: 'string',
        id: 'string',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
