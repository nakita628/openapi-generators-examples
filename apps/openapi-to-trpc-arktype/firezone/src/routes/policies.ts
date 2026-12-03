import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PolicyCreateRequestSchema,
  PolicyListResponseSchema,
  PolicyResponseSchema,
  PolicyUpdateParamsSchema,
} from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPoliciesId: t.procedure
    .input(type({ id: 'string' }))
    .output(PolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesId: t.procedure
    .input(type({ id: 'string', policy: PolicyUpdateParamsSchema }))
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesId: t.procedure
    .input(type({ id: 'string' }))
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesId: t.procedure
    .input(type({ id: 'string', policy: PolicyUpdateParamsSchema }))
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPolicies: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'group_id?': 'string',
        'resource_id?': 'string',
      }),
    )
    .output(PolicyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolicies: t.procedure
    .input(PolicyCreateRequestSchema)
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
