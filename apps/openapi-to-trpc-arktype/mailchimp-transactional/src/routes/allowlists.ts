import { initTRPC, TRPCError } from '@trpc/server'
import {
  AllowlistsAddRequestSchema,
  AllowlistsAddResponseSchema,
  AllowlistsDeleteRequestSchema,
  AllowlistsDeleteResponseSchema,
  AllowlistsListRequestSchema,
  AllowlistsListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const allowlistsRouter = t.router({
  postAllowlistsAdd: t.procedure
    .input(AllowlistsAddRequestSchema)
    .output(AllowlistsAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowlistsList: t.procedure
    .input(AllowlistsListRequestSchema)
    .output(AllowlistsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowlistsDelete: t.procedure
    .input(AllowlistsDeleteRequestSchema)
    .output(AllowlistsDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
