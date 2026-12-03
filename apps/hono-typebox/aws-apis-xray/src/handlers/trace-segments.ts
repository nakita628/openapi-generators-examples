import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TraceSegmentDocumentSchema } from '../components'

export const traceSegmentsHandler = new Hono().post(
  '/TraceSegments',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      TraceSegmentDocuments: Type.Array(TraceSegmentDocumentSchema, {
        description:
          'A string containing a JSON document defining one or more segments or subsegments.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
