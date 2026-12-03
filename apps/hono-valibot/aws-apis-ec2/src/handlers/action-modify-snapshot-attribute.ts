import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema, SecurityGroupNameSchema, CreateVolumePermissionSchema } from '../components'

export const actionModifySnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotAttribute',
    sValidator(
      'query',
      v.object({
        Attribute: v.optional(v.picklist(['productCodes', 'createVolumePermission'])),
        CreateVolumePermission: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Add: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([CreateVolumePermissionSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Adds the specified Amazon Web Services account ID or group to the list.',
                    ),
                  ),
                ]),
                Remove: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([CreateVolumePermissionSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Removes the specified Amazon Web Services account ID or group from the list.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Describes modifications to the list of create volume permissions for a volume.',
            ),
          ),
        ),
        UserGroup: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([SecurityGroupNameSchema, v.any()])),
          ),
        ),
        OperationType: v.optional(v.picklist(['add', 'remove'])),
        SnapshotId: v.string(),
        UserId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifySnapshotAttribute'),
        Version: v.literal('2016-11-15'),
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
    '/#Action=ModifySnapshotAttribute',
    sValidator(
      'query',
      v.object({ Action: v.literal('ModifySnapshotAttribute'), Version: v.literal('2016-11-15') }),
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
