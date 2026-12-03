import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntityFacetsResponseSchema, JsonObjectSchema } from '../components'

const t = initTRPC.create()

export const entityFacetsRouter = t.router({
  getEntityFacets: t.procedure
    .input(type({ facet: 'string[]', 'filter?': 'string[]' }))
    .output(EntityFacetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntityFacets: t.procedure
    .input(type({ facets: 'string[]', 'query?': JsonObjectSchema }))
    .output(EntityFacetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
