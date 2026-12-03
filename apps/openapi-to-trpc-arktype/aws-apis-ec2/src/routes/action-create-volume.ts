import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVolumeRouter = t.router({
  getActionCreateVolume: t.procedure
    .input(
      type({
        AvailabilityZone: 'string',
        'Encrypted?': 'boolean',
        'Iops?': 'number.integer',
        'KmsKeyId?': 'string',
        'OutpostArn?': 'string',
        'Size?': 'number.integer',
        'SnapshotId?': 'string',
        'VolumeType?': "'standard' | 'io1' | 'io2' | 'gp2' | 'sc1' | 'st1' | 'gp3'",
        'DryRun?': 'boolean',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'MultiAttachEnabled?': 'boolean',
        'Throughput?': 'number.integer',
        'ClientToken?': 'string',
        Action: "'CreateVolume'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVolume: t.procedure
    .input(type({ Action: "'CreateVolume'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
