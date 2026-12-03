import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SamplingStatisticsDocumentSchema } from '../components'

export const samplingTargetsHandler = new Hono().post(
  '/SamplingTargets',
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
      SamplingStatisticsDocuments: z
        .array(SamplingStatisticsDocumentSchema)
        .max(25)
        .meta({
          description: 'Information about rules that the service is using to sample requests.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
