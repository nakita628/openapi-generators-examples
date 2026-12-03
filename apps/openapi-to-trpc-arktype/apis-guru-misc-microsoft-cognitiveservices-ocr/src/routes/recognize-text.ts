import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const recognizeTextRouter = t.router({
  postRecognizeText: t.procedure
    .input(
      type({
        mode: "'Handwritten' | 'Printed'",
        url: type('string').describe('Publicly reachable URL of an image.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
