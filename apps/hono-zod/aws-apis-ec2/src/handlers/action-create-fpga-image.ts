import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, TagSchema, ResourceTypeSchema } from '../components'

export const actionCreateFpgaImageHandler = new Hono()
  .get(
    '/#Action=CreateFpgaImage',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        InputStorageLocation: z
          .object({
            Bucket: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the S3 bucket.' }),
              )
              .exactOptional(),
            Key: z
              .intersection(StringSchema, z.any().meta({ description: 'The key.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes a storage location in Amazon S3.' }),
        LogsStorageLocation: z
          .object({
            Bucket: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the S3 bucket.' }),
              )
              .exactOptional(),
            Key: z
              .intersection(StringSchema, z.any().meta({ description: 'The key.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes a storage location in Amazon S3.' })
          .exactOptional(),
        Description: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Action: z.literal('CreateFpgaImage'),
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
    '/#Action=CreateFpgaImage',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateFpgaImage'), Version: z.literal('2016-11-15') }),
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
