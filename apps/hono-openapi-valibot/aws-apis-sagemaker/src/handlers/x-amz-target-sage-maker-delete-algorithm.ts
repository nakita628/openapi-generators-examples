import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DeleteAlgorithm'),
    }),
  ),
  validator('json', DeleteAlgorithmInputSchema),
  (c) => { throw new Error('Not implemented') },
)
