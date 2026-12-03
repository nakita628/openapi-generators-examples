import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TraceSegmentDocumentSchema } from '../components'

export const traceSegmentsHandler = new Hono().post(
  '/TraceSegments',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      TraceSegmentDocuments: type(TraceSegmentDocumentSchema)
        .array()
        .describe(
          'A string containing a JSON document defining one or more segments or subsegments.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
