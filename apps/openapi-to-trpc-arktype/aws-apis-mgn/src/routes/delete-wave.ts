import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteWaveResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteWaveRouter = t.router({
  postDeleteWave: t.procedure
    .input(
      type({
        waveID: type('string')
          .and(/^wave-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
          .describe('Wave ID.'),
      }),
    )
    .output(DeleteWaveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
