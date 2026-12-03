import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  UpdateSpaceResponseSchema,
  UpdateSpaceRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateSpaceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateSpace',
  describeRoute({
    operationId: 'UpdateSpace',
    description: 'Updates the settings of a space.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSpaceResponseSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '482': {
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
      'x-amz-target': "'SageMaker.UpdateSpace'",
    }),
  ),
  validator('json', UpdateSpaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
