import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeInferenceExperimentRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeInferenceExperiment',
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
      'x-amz-target': Type.Literal('SageMaker.DescribeInferenceExperiment'),
    }),
  ),
  tbValidator('json', DescribeInferenceExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
