import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringSchema, SecurityGroupNameSchema, CreateVolumePermissionSchema } from '../components'

export const actionModifySnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotAttribute',
    describeRoute({
      operationId: 'GET_ModifySnapshotAttribute',
      description:
        '<p>Adds or removes permission settings for the specified snapshot. You may add or remove specified Amazon Web Services account IDs from a snapshot\'s list of create volume permissions, but you cannot do both in a single operation. If you need to both add and remove account IDs for a snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot in a single operation.</p> <p>Encrypted snapshots and snapshots with Amazon Web Services Marketplace product codes cannot be made public. Snapshots encrypted with your default KMS key cannot be shared with other accounts.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        Attribute: z.enum(['productCodes', 'createVolumePermission']).exactOptional(),
        CreateVolumePermission: z
          .object({
            Add: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(CreateVolumePermissionSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'Adds the specified Amazon Web Services account ID or group to the list.',
                  }),
              )
              .exactOptional(),
            Remove: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(CreateVolumePermissionSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'Removes the specified Amazon Web Services account ID or group from the list.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes modifications to the list of create volume permissions for a volume.',
          })
          .exactOptional(),
        UserGroup: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupNameSchema, z.any())),
          )
          .exactOptional(),
        OperationType: z.enum(['add', 'remove']).exactOptional(),
        SnapshotId: z.string(),
        UserId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifySnapshotAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifySnapshotAttribute',
    describeRoute({
      operationId: 'POST_ModifySnapshotAttribute',
      description:
        '<p>Adds or removes permission settings for the specified snapshot. You may add or remove specified Amazon Web Services account IDs from a snapshot\'s list of create volume permissions, but you cannot do both in a single operation. If you need to both add and remove account IDs for a snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot in a single operation.</p> <p>Encrypted snapshots and snapshots with Amazon Web Services Marketplace product codes cannot be made public. Snapshots encrypted with your default KMS key cannot be shared with other accounts.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifySnapshotAttribute'), Version: z.literal('2016-11-15') }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
