import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionCopyImageHandler = new Hono()
  .get(
    '/#Action=CopyImage',
    sValidator(
      'query',
      z.object({
        ClientToken: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        Encrypted: z.stringbool().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        Name: z.string(),
        SourceImageId: z.string(),
        SourceRegion: z.string(),
        DestinationOutpostArn: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        CopyImageTags: z.stringbool().exactOptional(),
        Action: z.literal('CopyImage'),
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
    '/#Action=CopyImage',
    sValidator(
      'query',
      z.object({ Action: z.literal('CopyImage'), Version: z.literal('2016-11-15') }),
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
