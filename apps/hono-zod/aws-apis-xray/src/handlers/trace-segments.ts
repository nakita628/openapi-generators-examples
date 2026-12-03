import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TraceSegmentDocumentSchema } from '../components'

export const traceSegmentsHandler = new Hono().post(
  '/TraceSegments',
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
      TraceSegmentDocuments: z
        .array(TraceSegmentDocumentSchema)
        .meta({
          description:
            'A string containing a JSON document defining one or more segments or subsegments.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
