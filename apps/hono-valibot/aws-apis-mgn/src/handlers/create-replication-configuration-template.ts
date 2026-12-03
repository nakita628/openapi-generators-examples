import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema, SecurityGroupIDSchema } from '../components'

export const createReplicationConfigurationTemplateHandler = new Hono().post(
  '/CreateReplicationConfigurationTemplate',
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
  sValidator(
    'json',
    v.object({
      associateDefaultSecurityGroup: v.pipe(
        v.boolean(),
        v.description(
          'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
        ),
      ),
      bandwidthThrottling: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Request to configure bandwidth throttling during Replication Settings template creation.',
        ),
      ),
      createPublicIP: v.pipe(
        v.boolean(),
        v.description('Request to create Public IP during Replication Settings template creation.'),
      ),
      dataPlaneRouting: v.pipe(
        v.picklist(['PRIVATE_IP', 'PUBLIC_IP']),
        v.description(
          'Request to configure data plane routing during Replication Settings template creation.',
        ),
      ),
      defaultLargeStagingDiskType: v.pipe(
        v.picklist(['GP2', 'ST1', 'GP3']),
        v.description(
          'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
        ),
      ),
      ebsEncryption: v.pipe(
        v.picklist(['DEFAULT', 'CUSTOM']),
        v.description(
          'Request to configure EBS encryption during Replication Settings template creation.',
        ),
      ),
      ebsEncryptionKeyArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'Request to configure an EBS encryption key during Replication Settings template creation.',
          ),
        ),
      ),
      replicationServerInstanceType: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'Request to configure the Replication Server instance type during Replication Settings template creation.',
        ),
      ),
      replicationServersSecurityGroupsIDs: v.pipe(
        v.pipe(v.array(SecurityGroupIDSchema), v.minLength(0), v.maxLength(32)),
        v.description(
          'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
        ),
      ),
      stagingAreaSubnetId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^subnet-[0-9a-fA-F]{8,}$/),
          v.minCodePoints(0),
          v.maxCodePoints(255),
        ),
        v.description(
          'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
        ),
      ),
      stagingAreaTags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'Request to configure Staging Area tags during Replication Settings template creation.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Request to configure tags during Replication Settings template creation.'),
        ),
      ),
      useDedicatedReplicationServer: v.pipe(
        v.boolean(),
        v.description(
          'Request to use Dedicated Replication Servers during Replication Settings template creation.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
