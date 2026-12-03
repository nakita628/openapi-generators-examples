import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  InstanceIdWithVolumeResolverSchema,
  TagSpecificationSchema,
  VolumeIdStringListSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotsRouter = t.router({
  getActionCreateSnapshots: t.procedure
    .input(
      type({
        'Description?': 'string',
        InstanceSpecification: type({
          InstanceId: type(InstanceIdWithVolumeResolverSchema).and(
            type('unknown').describe(
              'The instance to specify which volumes should be snapshotted.',
            ),
          ),
          'ExcludeBootVolume?': type(BooleanSchema).and(
            type('unknown').describe('Excludes the root volume from being snapshotted.'),
          ),
          'ExcludeDataVolumeIds?': type(VolumeIdStringListSchema).and(
            type('unknown').describe(
              '<p>The IDs of the data (non-root) volumes to exclude from the multi-volume snapshot set. If you specify the ID of the root volume, the request fails. To exclude the root volume, use <b>ExcludeBootVolume</b>.</p> <p>You can specify up to 40 volume IDs per request.</p>',
            ),
          ),
        }).describe('The instance details to specify which volumes should be snapshotted.'),
        'OutpostArn?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'CopyTagsFromSource?': "'volume'",
        Action: "'CreateSnapshots'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshots: t.procedure
    .input(type({ Action: "'CreateSnapshots'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
