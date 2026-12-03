import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TraceSegmentDocumentSchema } from '../components'

export const traceSegmentsHandler = new Hono().post(
  '/TraceSegments',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      TraceSegmentDocuments: v.pipe(
        v.array(TraceSegmentDocumentSchema),
        v.description(
          'A string containing a JSON document defining one or more segments or subsegments.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
