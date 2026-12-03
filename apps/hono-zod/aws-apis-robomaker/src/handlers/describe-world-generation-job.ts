import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const describeWorldGenerationJobHandler = new Hono().post(
  '/describeWorldGenerationJob',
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
      job: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({
          description: 'The Amazon Resource Name (arn) of the world generation job to describe.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
