import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateApiKeySchema, KeyViewSchema, PaginationViewKeyViewSchema } from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure
    .input(type({ offset: 'number.integer >= 0', limit: 'number.integer >= 0' }))
    .output(PaginationViewKeyViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeys: t.procedure
    .input(CreateApiKeySchema)
    .output(KeyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysUidOrKey: t.procedure
    .input(type({ uidOrKey: 'string' }))
    .output(KeyViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysUidOrKey: t.procedure.input(type({ uidOrKey: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchKeysUidOrKey: t.procedure
    .input(type({ uidOrKey: 'string', 'description?': 'string | null', 'name?': 'string | null' }))
    .output(KeyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
