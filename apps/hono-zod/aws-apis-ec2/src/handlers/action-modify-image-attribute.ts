import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, LaunchPermissionSchema } from '../components'

export const actionModifyImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyImageAttribute',
    sValidator(
      'query',
      z.object({
        Attribute: z.string().exactOptional(),
        Description: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        ImageId: z.string(),
        LaunchPermission: z
          .object({
            Add: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(LaunchPermissionSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch permissions for the AMI.',
                  }),
              )
              .exactOptional(),
            Remove: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(LaunchPermissionSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of launch permissions for the AMI.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a launch permission modification.' })
          .exactOptional(),
        OperationType: z.enum(['add', 'remove']).exactOptional(),
        ProductCode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        UserGroup: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        UserId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Value: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        OrganizationArn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        OrganizationalUnitArn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        ImdsSupport: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        Action: z.literal('ModifyImageAttribute'),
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
    '/#Action=ModifyImageAttribute',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyImageAttribute'), Version: z.literal('2016-11-15') }),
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
