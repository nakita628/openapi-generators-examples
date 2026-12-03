import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImageDescriptionSchema } from '../components'

const t = initTRPC.create()

export const describeRouter = t.router({
  postDescribe: t.procedure
    .input(
      type({
        'maxCandidates?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'",
        'descriptionExclude?': type("'Celebrities' | 'Landmarks'").array(),
        url: type('string').describe('Publicly reachable URL of an image.'),
      }),
    )
    .output(ImageDescriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
