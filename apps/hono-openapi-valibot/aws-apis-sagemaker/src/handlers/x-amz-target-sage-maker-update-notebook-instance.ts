import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.UpdateNotebookInstance'),
    }),
  ),
  validator('json', UpdateNotebookInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
