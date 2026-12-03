import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DeleteNotebookInstance'",
    }),
  ),
  validator('json', DeleteNotebookInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
