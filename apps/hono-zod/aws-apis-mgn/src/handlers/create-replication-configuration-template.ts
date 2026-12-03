import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema, SecurityGroupIDSchema } from '../components'

export const createReplicationConfigurationTemplateHandler = new Hono().post(
  '/CreateReplicationConfigurationTemplate',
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
      associateDefaultSecurityGroup: z
        .boolean()
        .meta({
          description:
            'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
        }),
      bandwidthThrottling: z
        .int()
        .min(0)
        .meta({
          description:
            'Request to configure bandwidth throttling during Replication Settings template creation.',
        }),
      createPublicIP: z
        .boolean()
        .meta({
          description: 'Request to create Public IP during Replication Settings template creation.',
        }),
      dataPlaneRouting: z
        .enum(['PRIVATE_IP', 'PUBLIC_IP'])
        .meta({
          description:
            'Request to configure data plane routing during Replication Settings template creation.',
        }),
      defaultLargeStagingDiskType: z
        .enum(['GP2', 'ST1', 'GP3'])
        .meta({
          description:
            'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
        }),
      ebsEncryption: z
        .enum(['DEFAULT', 'CUSTOM'])
        .meta({
          description:
            'Request to configure EBS encryption during Replication Settings template creation.',
        }),
      ebsEncryptionKeyArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description:
            'Request to configure an EBS encryption key during Replication Settings template creation.',
        })
        .exactOptional(),
      replicationServerInstanceType: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'Request to configure the Replication Server instance type during Replication Settings template creation.',
        }),
      replicationServersSecurityGroupsIDs: z
        .array(SecurityGroupIDSchema)
        .min(0)
        .max(32)
        .meta({
          description:
            'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
        }),
      stagingAreaSubnetId: z
        .string()
        .regex(/^subnet-[0-9a-fA-F]{8,}$/)
        .min(0)
        .max(255)
        .meta({
          description:
            'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
        }),
      stagingAreaTags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'Request to configure Staging Area tags during Replication Settings template creation.',
        }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description: 'Request to configure tags during Replication Settings template creation.',
        })
        .exactOptional(),
      useDedicatedReplicationServer: z
        .boolean()
        .meta({
          description:
            'Request to use Dedicated Replication Servers during Replication Settings template creation.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
