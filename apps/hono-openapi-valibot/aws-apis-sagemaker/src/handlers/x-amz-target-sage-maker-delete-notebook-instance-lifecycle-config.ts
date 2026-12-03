import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeleteNotebookInstanceLifecycleConfigInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
  describeRoute({
    operationId: 'DeleteNotebookInstanceLifecycleConfig',
    description: 'Deletes a notebook instance lifecycle configuration.',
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
      'x-amz-target': v.literal('SageMaker.DeleteNotebookInstanceLifecycleConfig'),
    }),
  ),
  validator('json', DeleteNotebookInstanceLifecycleConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
