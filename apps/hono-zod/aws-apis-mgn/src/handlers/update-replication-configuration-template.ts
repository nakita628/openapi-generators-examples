import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema, SecurityGroupIDSchema } from '../components'

export const updateReplicationConfigurationTemplateHandler = new Hono().post(
  '/UpdateReplicationConfigurationTemplate',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      arn: z
        .string()
        .min(20)
        .max(2048)
        .meta({ description: 'Update replication configuration template ARN request.' })
        .exactOptional(),
      associateDefaultSecurityGroup: z
        .boolean()
        .meta({
          description:
            'Update replication configuration template associate default Application Migration Service Security group request.',
        })
        .exactOptional(),
      bandwidthThrottling: z
        .int()
        .min(0)
        .meta({
          description: 'Update replication configuration template bandwidth throttling request.',
        })
        .exactOptional(),
      createPublicIP: z
        .boolean()
        .meta({
          description: 'Update replication configuration template create Public IP request.',
        })
        .exactOptional(),
      dataPlaneRouting: z
        .enum(['PRIVATE_IP', 'PUBLIC_IP'])
        .meta({
          description: 'Update replication configuration template data plane routing request.',
        })
        .exactOptional(),
      defaultLargeStagingDiskType: z
        .enum(['GP2', 'ST1', 'GP3'])
        .meta({
          description:
            'Update replication configuration template use default large Staging Disk type request.',
        })
        .exactOptional(),
      ebsEncryption: z
        .enum(['DEFAULT', 'CUSTOM'])
        .meta({ description: 'Update replication configuration template EBS encryption request.' })
        .exactOptional(),
      ebsEncryptionKeyArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description: 'Update replication configuration template EBS encryption key ARN request.',
        })
        .exactOptional(),
      replicationConfigurationTemplateID: z
        .string()
        .regex(/^rct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'Update replication configuration template template ID request.' }),
      replicationServerInstanceType: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'Update replication configuration template Replication Server instance type request.',
        })
        .exactOptional(),
      replicationServersSecurityGroupsIDs: z
        .array(SecurityGroupIDSchema)
        .min(0)
        .max(32)
        .meta({
          description:
            'Update replication configuration template Replication Server Security groups IDs request.',
        })
        .exactOptional(),
      stagingAreaSubnetId: z
        .string()
        .regex(/^subnet-[0-9a-fA-F]{8,}$/)
        .min(0)
        .max(255)
        .meta({
          description: 'Update replication configuration template Staging Area subnet ID request.',
        })
        .exactOptional(),
      stagingAreaTags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description: 'Update replication configuration template Staging Area Tags request.',
        })
        .exactOptional(),
      useDedicatedReplicationServer: z
        .boolean()
        .meta({
          description:
            'Update replication configuration template use dedicated Replication Server request.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
