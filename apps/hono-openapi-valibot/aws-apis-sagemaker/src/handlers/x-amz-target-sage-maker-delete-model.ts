import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DeleteModel'),
    }),
  ),
  validator('json', DeleteModelInputSchema),
  (c) => { throw new Error('Not implemented') },
)
