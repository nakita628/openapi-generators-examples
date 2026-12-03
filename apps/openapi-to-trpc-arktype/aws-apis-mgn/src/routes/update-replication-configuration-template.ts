import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ReplicationConfigurationTemplateSchema,
  SecurityGroupIDSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateReplicationConfigurationTemplateRouter = t.router({
  postUpdateReplicationConfigurationTemplate: t.procedure
    .input(
      type({
        'arn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Update replication configuration template ARN request.'),
        'associateDefaultSecurityGroup?': type('boolean').describe(
          'Update replication configuration template associate default Application Migration Service Security group request.',
        ),
        'bandwidthThrottling?': type('number.integer >= 0').describe(
          'Update replication configuration template bandwidth throttling request.',
        ),
        'createPublicIP?': type('boolean').describe(
          'Update replication configuration template create Public IP request.',
        ),
        'dataPlaneRouting?': type("'PRIVATE_IP' | 'PUBLIC_IP'").describe(
          'Update replication configuration template data plane routing request.',
        ),
        'defaultLargeStagingDiskType?': type("'GP2' | 'ST1' | 'GP3'").describe(
          'Update replication configuration template use default large Staging Disk type request.',
        ),
        'ebsEncryption?': type("'DEFAULT' | 'CUSTOM'").describe(
          'Update replication configuration template EBS encryption request.',
        ),
        'ebsEncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Update replication configuration template EBS encryption key ARN request.'),
        replicationConfigurationTemplateID: type('string')
          .and(/^rct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Update replication configuration template template ID request.'),
        'replicationServerInstanceType?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Update replication configuration template Replication Server instance type request.',
          ),
        'replicationServersSecurityGroupsIDs?': type(type(SecurityGroupIDSchema).array())
          .and(type('0 <= unknown[] <= 32'))
          .describe(
            'Update replication configuration template Replication Server Security groups IDs request.',
          ),
        'stagingAreaSubnetId?': type('string')
          .and(/^subnet-[0-9a-fA-F]{8,}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Update replication configuration template Staging Area subnet ID request.'),
        'stagingAreaTags?': type({ '[string]': TagValueSchema }).describe(
          'Update replication configuration template Staging Area Tags request.',
        ),
        'useDedicatedReplicationServer?': type('boolean').describe(
          'Update replication configuration template use dedicated Replication Server request.',
        ),
      }),
    )
    .output(ReplicationConfigurationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
