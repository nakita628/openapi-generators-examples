import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionModifyVolumeAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyVolumeAttribute',
    sValidator(
      'query',
      z.object({
        AutoEnableIO: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        VolumeId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyVolumeAttribute'),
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
    '/#Action=ModifyVolumeAttribute',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyVolumeAttribute'), Version: z.literal('2016-11-15') }),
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
