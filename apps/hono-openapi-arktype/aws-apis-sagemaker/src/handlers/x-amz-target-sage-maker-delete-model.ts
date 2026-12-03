import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteModelInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteModelHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModel',
  describeRoute({
    operationId: 'DeleteModel',
    description:
      'Deletes a model. The <code>DeleteModel</code> API deletes only the model entry that was created in SageMaker when you called the <code>CreateModel</code> API. It does not delete model artifacts, inference code, or the IAM role that you specified when creating the model. ',
    responses: { '200': { description: 'Success' } },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DeleteModel'",
    }),
  ),
  validator('json', DeleteModelInputSchema),
  (c) => { throw new Error('Not implemented') },
)
