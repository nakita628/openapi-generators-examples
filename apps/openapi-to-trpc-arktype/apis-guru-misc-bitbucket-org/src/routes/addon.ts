import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const addonRouter = t.router({
  putAddon: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAddon: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAddonLinkers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAddonLinkersLinkerKey: t.procedure.input(type({ linker_key: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAddonLinkersLinkerKeyValues: t.procedure.input(type({ linker_key: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAddonLinkersLinkerKeyValues: t.procedure.input(type({ linker_key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAddonLinkersLinkerKeyValues: t.procedure
    .input(type({ linker_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddonLinkersLinkerKeyValues: t.procedure
    .input(type({ linker_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonLinkersLinkerKeyValuesValueId: t.procedure
    .input(type({ linker_key: 'string', value_id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddonLinkersLinkerKeyValuesValueId: t.procedure
    .input(type({ linker_key: 'string', value_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
