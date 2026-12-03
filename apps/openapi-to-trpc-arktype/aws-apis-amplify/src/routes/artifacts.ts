import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetArtifactUrlResultSchema } from '../components'

const t = initTRPC.create()

export const artifactsRouter = t.router({
  getArtifactsArtifactId: t.procedure
    .input(
      type({
        artifactId: type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(GetArtifactUrlResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
