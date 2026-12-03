import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  DeleteHumanTaskUiResponseSchema,
  DeleteHumanTaskUiRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteHumanTaskUiHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteHumanTaskUi',
  describeRoute({
    operationId: 'DeleteHumanTaskUi',
    description:
      '<p>Use this operation to delete a human task user interface (worker task template).</p> <p> To see a list of human task user interfaces (work task templates) in your account, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListHumanTaskUis.html">ListHumanTaskUis</a>. When you delete a worker task template, it no longer appears when you call <code>ListHumanTaskUis</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteHumanTaskUiResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': v.literal('SageMaker.DeleteHumanTaskUi'),
    }),
  ),
  validator('json', DeleteHumanTaskUiRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
