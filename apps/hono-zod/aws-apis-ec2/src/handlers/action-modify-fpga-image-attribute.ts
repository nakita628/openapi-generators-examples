import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, LoadPermissionRequestSchema } from '../components'

export const actionModifyFpgaImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyFpgaImageAttribute',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        FpgaImageId: z.string(),
        Attribute: z
          .enum(['description', 'name', 'loadPermission', 'productCodes'])
          .exactOptional(),
        OperationType: z.enum(['add', 'remove']).exactOptional(),
        UserId: z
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
        ProductCode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        LoadPermission: z
          .object({
            Add: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(LoadPermissionRequestSchema, z.any())),
                ),
                z.any().meta({ description: 'The load permissions to add.' }),
              )
              .exactOptional(),
            Remove: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(LoadPermissionRequestSchema, z.any())),
                ),
                z.any().meta({ description: 'The load permissions to remove.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes modifications to the load permissions of an Amazon FPGA image (AFI).',
          })
          .exactOptional(),
        Description: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        Action: z.literal('ModifyFpgaImageAttribute'),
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
    '/#Action=ModifyFpgaImageAttribute',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyFpgaImageAttribute'), Version: z.literal('2016-11-15') }),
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
