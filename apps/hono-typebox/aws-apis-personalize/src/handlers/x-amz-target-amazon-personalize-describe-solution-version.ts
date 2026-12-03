import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeSolutionVersionRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeSolutionVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion',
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
      'x-amz-target': Type.Literal('AmazonPersonalize.DescribeSolutionVersion'),
    }),
  ),
  tbValidator('json', DescribeSolutionVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
