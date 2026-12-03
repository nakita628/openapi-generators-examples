import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const actionRestoreFromClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreFromClusterSnapshot',
    sValidator(
      'query',
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SnapshotIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        AvailabilityZone: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AllowVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ClusterSubnetGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        PubliclyAccessible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        OwnerAccount: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        HsmClientCertificateIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        HsmConfigurationIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ElasticIp: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterParameterGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterSecurityGroups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        PreferredMaintenanceWindow: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AutomatedSnapshotRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ManualSnapshotRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        KmsKeyId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NodeType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EnhancedVpcRouting: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        AdditionalInfo: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        IamRoles: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        MaintenanceTrackName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NumberOfNodes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        AvailabilityZoneRelocation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        AquaConfigurationStatus: v.optional(v.picklist(['enabled', 'disabled', 'auto'])),
        DefaultIamRoleArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ReservedNodeId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        TargetReservedNodeOfferingId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Encrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('RestoreFromClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RestoreFromClusterSnapshot',
    sValidator(
      'query',
      v.object({
        Action: v.literal('RestoreFromClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
