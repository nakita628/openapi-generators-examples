import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ResourceInUseSchema,
  UpdateImageVersionResponseSchema,
  UpdateImageVersionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateImageVersion',
  describeRoute({
    operationId: 'UpdateImageVersion',
    description: 'Updates the properties of a SageMaker image version.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateImageVersionResponseSchema) } },
      },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '481': {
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
      'x-amz-target': "'SageMaker.UpdateImageVersion'",
    }),
  ),
  validator('json', UpdateImageVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
