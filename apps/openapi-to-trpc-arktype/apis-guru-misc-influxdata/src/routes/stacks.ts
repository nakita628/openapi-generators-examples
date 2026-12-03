import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StackSchema } from '../components'

const t = initTRPC.create()

export const stacksRouter = t.router({
  getStacks: t.procedure
    .input(type({ orgID: 'string', 'name?': 'string', 'stackID?': 'string' }))
    .output(type({ 'stacks?': type(StackSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacks: t.procedure
    .input(
      type({
        'description?': 'string',
        'name?': 'string',
        'orgID?': 'string',
        'urls?': 'string[]',
      }),
    )
    .output(StackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStacksStackId: t.procedure
    .input(type({ stack_id: 'string' }))
    .output(StackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksStackId: t.procedure
    .input(type({ stack_id: 'string', orgID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStacksStackId: t.procedure
    .input(
      type({
        stack_id: 'string',
        'additionalResources?': type(
          type({ kind: 'string', resourceID: 'string', 'templateMetaName?': 'string' }),
        ).array(),
        'description?': 'string | null',
        'name?': 'string | null',
        'templateURLs?': 'string[] | null',
      }),
    )
    .output(StackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksStackIdUninstall: t.procedure
    .input(type({ stack_id: 'string' }))
    .output(StackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
