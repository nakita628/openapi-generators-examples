import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCopyImageRouter = t.router({
  getActionCopyImage: t.procedure
    .input(
      type({
        'ClientToken?': 'string',
        'Description?': 'string',
        'Encrypted?': 'boolean',
        'KmsKeyId?': 'string',
        Name: 'string',
        SourceImageId: 'string',
        SourceRegion: 'string',
        'DestinationOutpostArn?': 'string',
        'DryRun?': 'boolean',
        'CopyImageTags?': 'boolean',
        Action: "'CopyImage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyImage: t.procedure
    .input(type({ Action: "'CopyImage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
