import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeNotebookInstance'),
    }),
  ),
  validator('json', DescribeNotebookInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
