import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetLogEventsRequestSchema } from '../components'

export const xAmzTargetLogs20140328GetLogEventsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.GetLogEvents',
  tbValidator(
    'query',
    Type.Object({ limit: Type.Optional(Type.String()), nextToken: Type.Optional(Type.String()) }),
  ),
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
      'x-amz-target': Type.Literal('Logs_20140328.GetLogEvents'),
    }),
  ),
  tbValidator('json', GetLogEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
