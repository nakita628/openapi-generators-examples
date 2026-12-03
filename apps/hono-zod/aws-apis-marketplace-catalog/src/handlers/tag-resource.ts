import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema } from '../components'

export const tagResourceHandler = new Hono().post(
  '/TagResource',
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
  sValidator(
    'json',
    z.object({
      ResourceArn: z
        .string()
        .regex(
          /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
        )
        .min(1)
        .max(255)
        .meta({
          description:
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
        }),
      Tags: z
        .array(TagSchema)
        .min(1)
        .max(200)
        .meta({
          description:
            'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
