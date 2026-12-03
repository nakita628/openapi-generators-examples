import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceLimitExceededSchema, StartNotebookInstanceInputSchema } from '../components'

export const xAmzTargetSageMakerStartNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartNotebookInstance',
  describeRoute({
    operationId: 'StartNotebookInstance',
    description:
      "Launches an ML compute instance with the latest version of the libraries and attaches your ML storage volume. After configuring the notebook instance, SageMaker sets the notebook instance status to <code>InService</code>. A notebook instance's status must be <code>InService</code> before you can connect to your Jupyter notebook. ",
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
    },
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
      'x-amz-target': "'SageMaker.StartNotebookInstance'",
    }),
  ),
  validator('json', StartNotebookInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
