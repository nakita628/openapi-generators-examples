import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MediaFileObjectSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure.output(type({ 'data?': type(MediaFileObjectSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMedia: t.procedure.output(type({ 'data?': MediaFileObjectSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': MediaFileObjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
