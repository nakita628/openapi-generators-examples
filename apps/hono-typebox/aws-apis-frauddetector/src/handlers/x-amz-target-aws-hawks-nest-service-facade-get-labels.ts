import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetLabelsRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeGetLabelsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetLabels',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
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
      'x-amz-target': Type.Literal('AWSHawksNestServiceFacade.GetLabels'),
    }),
  ),
  tbValidator('json', GetLabelsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
