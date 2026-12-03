import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DeleteNotebookInstanceLifecycleConfig'),
    }),
  ),
  validator('json', DeleteNotebookInstanceLifecycleConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
