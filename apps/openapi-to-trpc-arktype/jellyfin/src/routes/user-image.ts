import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImageFormatSchema } from '../components'

const t = initTRPC.create()

export const UserImageRouter = t.router({
  getUserImage: t.procedure
    .input(type({ 'userId?': 'string.uuid', 'tag?': 'string', 'format?': ImageFormatSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserImage: t.procedure.input(type({ 'userId?': 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserImage: t.procedure.input(type({ 'userId?': 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headUserImage: t.procedure
    .input(type({ 'userId?': 'string.uuid', 'tag?': 'string', 'format?': ImageFormatSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
