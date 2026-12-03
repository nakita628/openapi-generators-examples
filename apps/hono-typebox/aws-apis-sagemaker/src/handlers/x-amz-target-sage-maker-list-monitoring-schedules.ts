import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListMonitoringSchedulesRequestSchema } from '../components'

export const xAmzTargetSageMakerListMonitoringSchedulesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringSchedules',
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
      'x-amz-target': Type.Literal('SageMaker.ListMonitoringSchedules'),
    }),
  ),
  tbValidator('json', ListMonitoringSchedulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
