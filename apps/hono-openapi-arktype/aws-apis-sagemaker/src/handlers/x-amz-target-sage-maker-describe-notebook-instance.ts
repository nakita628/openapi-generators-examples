import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeNotebookInstanceOutputSchema,
  DescribeNotebookInstanceInputSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeNotebookInstance',
  describeRoute({
    operationId: 'DescribeNotebookInstance',
    description: 'Returns information about a notebook instance.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeNotebookInstanceOutputSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeNotebookInstance'",
    }),
  ),
  validator('json', DescribeNotebookInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
