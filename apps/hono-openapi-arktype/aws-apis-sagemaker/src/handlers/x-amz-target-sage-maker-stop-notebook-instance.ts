import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StopNotebookInstanceInputSchema } from '../components'

export const xAmzTargetSageMakerStopNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopNotebookInstance',
  describeRoute({
    operationId: 'StopNotebookInstance',
    description:
      '<p>Terminates the ML compute instance. Before terminating the instance, SageMaker disconnects the ML storage volume from it. SageMaker preserves the ML storage volume. SageMaker stops charging you for the ML compute instance when you call <code>StopNotebookInstance</code>.</p> <p>To access data on the ML storage volume for a notebook instance that has been terminated, call the <code>StartNotebookInstance</code> API. <code>StartNotebookInstance</code> launches another ML compute instance, configures it, and attaches the preserved ML storage volume so you can continue your work. </p>',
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
      'x-amz-target': "'SageMaker.StopNotebookInstance'",
    }),
  ),
  validator('json', StopNotebookInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
