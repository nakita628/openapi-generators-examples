import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceLimitExceededSchema,
  UpdateNotebookInstanceOutputSchema,
  UpdateNotebookInstanceInputSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateNotebookInstance',
  describeRoute({
    operationId: 'UpdateNotebookInstance',
    description:
      'Updates a notebook instance. NotebookInstance updates include upgrading or downgrading the ML compute instance used for your notebook instance to accommodate changes in your workload requirements.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateNotebookInstanceOutputSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': z.literal('SageMaker.UpdateNotebookInstance'),
    }),
  ),
  validator('json', UpdateNotebookInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
