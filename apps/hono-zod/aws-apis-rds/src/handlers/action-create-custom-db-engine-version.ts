import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema } from '../components'

export const actionCreateCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=CreateCustomDBEngineVersion',
    sValidator(
      'query',
      z.object({
        Engine: z
          .string()
          .regex(/^[A-Za-z0-9-]{1,35}$/)
          .min(1)
          .max(35),
        EngineVersion: z
          .string()
          .regex(/^[a-z0-9_.-]{1,60}$/)
          .min(1)
          .max(60),
        DatabaseInstallationFilesS3BucketName: z
          .string()
          .regex(/.*/)
          .min(3)
          .max(63)
          .exactOptional(),
        DatabaseInstallationFilesS3Prefix: z.string().regex(/.*/).min(1).max(255).exactOptional(),
        ImageId: z.string().regex(/.*/).min(1).max(255).exactOptional(),
        KMSKeyId: z
          .string()
          .regex(/[a-zA-Z0-9_:\-\/]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        Description: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        Manifest: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(51000)
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=CreateCustomDBEngineVersion',
    sValidator(
      'query',
      z.object({
        Action: z.literal('CreateCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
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
