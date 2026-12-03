import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const generateThumbnailRouter = t.router({
  postGenerateThumbnail: t.procedure
    .input(
      type({
        width:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
        height:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
        'smartCropping?': 'boolean',
        url: type('string').describe('Publicly reachable URL of an image.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
