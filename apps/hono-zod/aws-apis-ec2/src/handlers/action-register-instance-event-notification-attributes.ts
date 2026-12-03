import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const actionRegisterInstanceEventNotificationAttributesHandler = new Hono()
  .get(
    '/#Action=RegisterInstanceEventNotificationAttributes',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        InstanceTagAttribute: z
          .object({
            IncludeAllTagsOfInstance: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to register all tag keys in the current Region. Specify <code>true</code> to register all tag keys.',
                  }),
              )
              .exactOptional(),
            InstanceTagKeys: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(StringSchema, z.any())),
                ),
                z.any().meta({ description: 'The tag keys to register.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
          })
          .exactOptional(),
        Action: z.literal('RegisterInstanceEventNotificationAttributes'),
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
    '/#Action=RegisterInstanceEventNotificationAttributes',
    sValidator(
      'query',
      z.object({
        Action: z.literal('RegisterInstanceEventNotificationAttributes'),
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
