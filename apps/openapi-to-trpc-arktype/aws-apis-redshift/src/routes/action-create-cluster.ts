import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterRouter = t.router({
  getActionCreateCluster: t.procedure
    .input(
      type({
        'DBName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        NodeType: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        MasterUsername: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        MasterUserPassword: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterSecurityGroups?': type(type(StringSchema).and('unknown')).array(),
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'ClusterSubnetGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AvailabilityZone?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'PreferredMaintenanceWindow?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterParameterGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AutomatedSnapshotRetentionPeriod?': 'number.integer',
        'ManualSnapshotRetentionPeriod?': 'number.integer',
        'Port?': 'number.integer',
        'ClusterVersion?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AllowVersionUpgrade?': 'boolean',
        'NumberOfNodes?': 'number.integer',
        'PubliclyAccessible?': 'boolean',
        'Encrypted?': 'boolean',
        'HsmClientCertificateIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'HsmConfigurationIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ElasticIp?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'KmsKeyId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EnhancedVpcRouting?': 'boolean',
        'AdditionalInfo?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'IamRoles?': type(type(StringSchema).and('unknown')).array(),
        'MaintenanceTrackName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotScheduleIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AvailabilityZoneRelocation?': 'boolean',
        'AquaConfigurationStatus?': "'enabled' | 'disabled' | 'auto'",
        'DefaultIamRoleArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'LoadSampleData?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'CreateCluster'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCluster: t.procedure
    .input(type({ Action: "'CreateCluster'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
