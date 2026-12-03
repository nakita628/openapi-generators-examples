import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  RenderUiTemplateResponseSchema,
  RenderUiTemplateRequestSchema,
} from '../components'

export const xAmzTargetSageMakerRenderUiTemplateHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.RenderUiTemplate',
  describeRoute({
    operationId: 'RenderUiTemplate',
    description: "Renders the UI template so that you can preview the worker's experience. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RenderUiTemplateResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.RenderUiTemplate'),
    }),
  ),
  validator('json', RenderUiTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
