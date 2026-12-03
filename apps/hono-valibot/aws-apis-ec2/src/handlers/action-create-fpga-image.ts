import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema, TagSchema, ResourceTypeSchema } from '../components'

export const actionCreateFpgaImageHandler = new Hono()
  .get(
    '/#Action=CreateFpgaImage',
    sValidator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        InputStorageLocation: v.pipe(
          v.partial(
            v.object({
              Bucket: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The name of the S3 bucket.')),
              ]),
              Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('The key.'))]),
            }),
          ),
          v.description('Describes a storage location in Amazon S3.'),
        ),
        LogsStorageLocation: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Bucket: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The name of the S3 bucket.')),
                ]),
                Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('The key.'))]),
              }),
            ),
            v.description('Describes a storage location in Amazon S3.'),
          ),
        ),
        Description: v.optional(v.string()),
        Name: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        TagSpecification: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      ResourceType: v.intersect([
                        ResourceTypeSchema,
                        v.pipe(v.any(), v.description('The type of resource to tag on creation.')),
                      ]),
                      Tags: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([TagSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The tags to apply to the resource.')),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        Action: v.literal('CreateFpgaImage'),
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
    '/#Action=CreateFpgaImage',
    sValidator(
      'query',
      v.object({ Action: v.literal('CreateFpgaImage'), Version: v.literal('2016-11-15') }),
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
