import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { S3ObjectTagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateStoreImageTaskRouter = t.router({
  getActionCreateStoreImageTask: t.procedure
    .input(
      type({
        ImageId: 'string',
        Bucket: 'string',
        'S3ObjectTag?': type(type(S3ObjectTagSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateStoreImageTask'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateStoreImageTask: t.procedure
    .input(type({ Action: "'CreateStoreImageTask'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
