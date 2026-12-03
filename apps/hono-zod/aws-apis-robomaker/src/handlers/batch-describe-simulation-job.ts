import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ArnSchema } from '../components'

export const batchDescribeSimulationJobHandler = new Hono().post(
  '/batchDescribeSimulationJob',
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
      jobs: z
        .array(ArnSchema)
        .min(1)
        .max(100)
        .meta({
          description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
