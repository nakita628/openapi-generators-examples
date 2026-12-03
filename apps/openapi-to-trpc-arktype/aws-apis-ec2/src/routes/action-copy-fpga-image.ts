import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCopyFpgaImageRouter = t.router({
  getActionCopyFpgaImage: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        SourceFpgaImageId: 'string',
        'Description?': 'string',
        'Name?': 'string',
        SourceRegion: 'string',
        'ClientToken?': 'string',
        Action: "'CopyFpgaImage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyFpgaImage: t.procedure
    .input(type({ Action: "'CopyFpgaImage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
