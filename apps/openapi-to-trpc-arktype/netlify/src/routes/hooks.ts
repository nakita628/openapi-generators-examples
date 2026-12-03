import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HookSchema, HookTypeSchema } from '../components'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooks: t.procedure
    .input(type({ site_id: 'string', 'form_id?': 'string', 'event?': 'string' }))
    .output(type(HookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooks: t.procedure
    .input(
      type({
        site_id: 'string',
        'id?': 'string',
        'type?': 'string',
        'event?': 'string',
        'data?': type({}),
        'created_at?': 'string',
        'updated_at?': 'string',
        'disabled?': 'boolean',
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHooksHookId: t.procedure
    .input(type({ hook_id: 'string' }))
    .output(HookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHooksHookId: t.procedure
    .input(
      type({
        hook_id: 'string',
        'id?': 'string',
        'site_id?': 'string',
        'type?': 'string',
        'event?': 'string',
        'data?': type({}),
        'created_at?': 'string',
        'updated_at?': 'string',
        'disabled?': 'boolean',
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHooksHookId: t.procedure.input(type({ hook_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postHooksHookIdEnable: t.procedure
    .input(type({ hook_id: 'string' }))
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHooksTypes: t.procedure
    .input(type({ 'site_id?': 'string' }))
    .output(type(HookTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
