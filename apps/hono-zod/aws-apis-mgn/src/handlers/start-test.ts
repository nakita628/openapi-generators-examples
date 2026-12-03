import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SourceServerIDSchema, TagValueSchema } from '../components'

export const startTestHandler = new Hono().post(
  '/StartTest',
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
      sourceServerIDs: z
        .array(SourceServerIDSchema)
        .min(1)
        .max(200)
        .meta({ description: 'Start Test for Source Server IDs.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Start Test by Tags.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
