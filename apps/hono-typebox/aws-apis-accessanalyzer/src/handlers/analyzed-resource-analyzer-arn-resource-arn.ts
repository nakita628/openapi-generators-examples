import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const analyzedResourceAnalyzerArnResourceArnHandler = new Hono().get(
  '/analyzed-resource#analyzerArn&resourceArn',
  tbValidator(
    'query',
    Type.Object({
      analyzerArn: Type.String({ pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}' }),
      resourceArn: Type.String({ pattern: 'arn:[^:]*:[^:]*:[^:]*:[^:]*:.*' }),
    }),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
