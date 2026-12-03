import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagResultSchema } from '../components'

const t = initTRPC.create()

export const tagRouter = t.router({
  postTag: t.procedure
    .input(
      type({
        'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'",
        url: type('string').describe('Publicly reachable URL of an image.'),
      }),
    )
    .output(TagResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
