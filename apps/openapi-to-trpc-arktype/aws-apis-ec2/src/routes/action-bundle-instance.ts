import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { S3StorageSchema } from '../components'

const t = initTRPC.create()

export const ActionBundleInstanceRouter = t.router({
  getActionBundleInstance: t.procedure
    .input(
      type({
        InstanceId: 'string',
        Storage: type({
          'S3?': type(S3StorageSchema).and(
            type('unknown').describe('An Amazon S3 storage location.'),
          ),
        }).describe('Describes the storage location for an instance store-backed AMI.'),
        'DryRun?': 'boolean',
        Action: "'BundleInstance'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBundleInstance: t.procedure
    .input(type({ Action: "'BundleInstance'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
