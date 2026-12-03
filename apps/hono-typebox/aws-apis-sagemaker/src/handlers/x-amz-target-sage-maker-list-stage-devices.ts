import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListStageDevicesRequestSchema } from '../components'

export const xAmzTargetSageMakerListStageDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListStageDevices',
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
      'x-amz-target': Type.Literal('SageMaker.ListStageDevices'),
    }),
  ),
  tbValidator('json', ListStageDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
