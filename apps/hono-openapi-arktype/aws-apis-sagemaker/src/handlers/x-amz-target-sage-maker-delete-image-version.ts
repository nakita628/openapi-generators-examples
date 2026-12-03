import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ResourceInUseSchema,
  DeleteImageVersionResponseSchema,
  DeleteImageVersionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteImageVersion',
  describeRoute({
    operationId: 'DeleteImageVersion',
    description:
      "Deletes a version of a SageMaker image. The container image the version represents isn't deleted.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteImageVersionResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DeleteImageVersion'",
    }),
  ),
  validator('json', DeleteImageVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
