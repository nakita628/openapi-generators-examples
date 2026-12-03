import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateReplaceRootVolumeTaskRouter = t.router({
  getActionCreateReplaceRootVolumeTask: t.procedure
    .input(
      type({
        InstanceId: 'string',
        'SnapshotId?': 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'ImageId?': 'string',
        'DeleteReplacedRootVolume?': 'boolean',
        Action: "'CreateReplaceRootVolumeTask'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReplaceRootVolumeTask: t.procedure
    .input(type({ Action: "'CreateReplaceRootVolumeTask'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
