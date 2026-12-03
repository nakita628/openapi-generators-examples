import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const analyzedResourceAnalyzerArnResourceArnHandler = new Hono().get(
  '/analyzed-resource#analyzerArn&resourceArn',
  sValidator(
    'query',
    z.object({
      analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      resourceArn: z.string().regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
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
