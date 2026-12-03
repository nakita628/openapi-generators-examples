import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.RenderUiTemplate'",
    }),
  ),
  validator('json', RenderUiTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
