import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const describeSimulationJobHandler = new Hono().post(
  '/describeSimulationJob',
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
          description: 'The Amazon Resource Name (ARN) of the simulation job to be described.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
