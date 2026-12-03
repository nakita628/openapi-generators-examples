import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteNotebookInstanceInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteNotebookInstance',
  describeRoute({
    operationId: 'DeleteNotebookInstance',
    description:
      '<p> Deletes an SageMaker notebook instance. Before you can delete a notebook instance, you must call the <code>StopNotebookInstance</code> API. </p> <important> <p>When you delete a notebook instance, you lose all of your data. SageMaker removes the ML compute instance, and deletes the ML storage volume and the network interface associated with the notebook instance. </p> </important>',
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
      'x-amz-target': z.literal('SageMaker.DeleteNotebookInstance'),
    }),
  ),
  validator('json', DeleteNotebookInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
