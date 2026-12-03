import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateVolumePermissionListSchema,
  SecurityGroupNameSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifySnapshotAttributeRouter = t.router({
  getActionModifySnapshotAttribute: t.procedure
    .input(
      type({
        'Attribute?': "'productCodes' | 'createVolumePermission'",
        'CreateVolumePermission?': type({
          'Add?': type(CreateVolumePermissionListSchema).and(
            type('unknown').describe(
              'Adds the specified Amazon Web Services account ID or group to the list.',
            ),
          ),
          'Remove?': type(CreateVolumePermissionListSchema).and(
            type('unknown').describe(
              'Removes the specified Amazon Web Services account ID or group from the list.',
            ),
          ),
        }).describe(
          'Describes modifications to the list of create volume permissions for a volume.',
        ),
        'UserGroup?': type(type(SecurityGroupNameSchema).and('unknown')).array(),
        'OperationType?': "'add' | 'remove'",
        SnapshotId: 'string',
        'UserId?': type(type(StringSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'ModifySnapshotAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotAttribute: t.procedure
    .input(type({ Action: "'ModifySnapshotAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
