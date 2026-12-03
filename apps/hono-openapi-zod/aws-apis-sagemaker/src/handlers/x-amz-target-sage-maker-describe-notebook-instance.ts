import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeNotebookInstance'),
    }),
  ),
  validator('json', DescribeNotebookInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
