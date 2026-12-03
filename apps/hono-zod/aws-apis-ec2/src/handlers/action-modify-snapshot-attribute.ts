import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, SecurityGroupNameSchema, CreateVolumePermissionSchema } from '../components'

export const actionModifySnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotAttribute',
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifySnapshotAttribute',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifySnapshotAttribute'), Version: z.literal('2016-11-15') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
