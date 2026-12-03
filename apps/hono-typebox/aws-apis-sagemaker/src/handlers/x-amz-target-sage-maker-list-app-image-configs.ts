import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListAppImageConfigsRequestSchema } from '../components'

export const xAmzTargetSageMakerListAppImageConfigsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAppImageConfigs',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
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
      'x-amz-target': Type.Literal('SageMaker.ListAppImageConfigs'),
    }),
  ),
  tbValidator('json', ListAppImageConfigsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
