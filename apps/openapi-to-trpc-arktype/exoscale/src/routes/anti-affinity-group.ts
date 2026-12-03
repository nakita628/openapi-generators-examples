import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AntiAffinityGroupSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const antiAffinityGroupRouter = t.router({
  getAntiAffinityGroup: t.procedure
    .output(type({ 'anti-affinity-groups?': type(AntiAffinityGroupSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAntiAffinityGroup: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Anti-affinity Group name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Anti-affinity Group description'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAntiAffinityGroupId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(AntiAffinityGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAntiAffinityGroupId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
