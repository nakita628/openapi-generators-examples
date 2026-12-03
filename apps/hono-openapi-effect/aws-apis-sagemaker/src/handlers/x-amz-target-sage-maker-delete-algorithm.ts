import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DeleteAlgorithmInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteAlgorithm',
  describeRoute({
    operationId: 'DeleteAlgorithm',
    description: 'Removes the specified algorithm from your account.',
    responses: { '200': { description: 'Success' } },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('SageMaker.DeleteAlgorithm'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteAlgorithmInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
