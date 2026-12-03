import { initTRPC, TRPCError } from '@trpc/server'
import { VersionV1VersionRequestSchema, VersionV1VersionResponseSchema } from '../components'

const t = initTRPC.create()

export const versionV1VersionRouter = t.router({
  postVersionV1VersionVersion: t.procedure
    .input(VersionV1VersionRequestSchema)
    .output(VersionV1VersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
