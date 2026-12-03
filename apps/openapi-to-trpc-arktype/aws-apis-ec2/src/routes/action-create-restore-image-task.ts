import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateRestoreImageTaskRouter = t.router({
  getActionCreateRestoreImageTask: t.procedure
    .input(
      type({
        Bucket: 'string',
        ObjectKey: 'string',
        'Name?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateRestoreImageTask'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateRestoreImageTask: t.procedure
    .input(type({ Action: "'CreateRestoreImageTask'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
