import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deregisterResourceHandler = new Hono().post(
  '/DeregisterResource',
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
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
