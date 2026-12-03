import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DedicatedIPPOSTSchema, DedicatedIPSchema } from '../components'

const t = initTRPC.create()

export const dedicatedIpsRouter = t.router({
  getDedicatedIps: t.procedure
    .input(type({ ownerId: 'string', 'environmentId?': 'string' }))
    .output(type(DedicatedIPSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDedicatedIps: t.procedure
    .input(DedicatedIPPOSTSchema)
    .output(DedicatedIPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDedicatedIpsDedicatedIpId: t.procedure
    .input(type({ dedicatedIpId: 'string' }))
    .output(DedicatedIPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDedicatedIpsDedicatedIpId: t.procedure
    .input(type({ dedicatedIpId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDedicatedIpsDedicatedIpId: t.procedure
    .input(
      type({
        dedicatedIpId: 'string',
        'name?': 'string',
        'description?': 'string',
        'environmentIds?': 'string[]',
      }),
    )
    .output(DedicatedIPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
