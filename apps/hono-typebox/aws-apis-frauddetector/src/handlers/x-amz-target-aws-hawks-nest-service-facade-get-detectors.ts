import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetDetectorsRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeGetDetectorsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectors',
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
      'x-amz-target': Type.Literal('AWSHawksNestServiceFacade.GetDetectors'),
    }),
  ),
  tbValidator('json', GetDetectorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
