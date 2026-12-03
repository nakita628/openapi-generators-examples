import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ContentRatingSchema } from '../components'

const t = initTRPC.create()

export const contentratingsRouter = t.router({
  getContentratings: t.procedure.output(type(ContentRatingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
