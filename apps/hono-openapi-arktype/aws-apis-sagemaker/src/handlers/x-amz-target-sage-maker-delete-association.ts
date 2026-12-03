import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DeleteAssociationResponseSchema,
  DeleteAssociationRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteAssociationHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteAssociation',
  describeRoute({
    operationId: 'DeleteAssociation',
    description: 'Deletes an association.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteAssociationResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DeleteAssociation'",
    }),
  ),
  validator('json', DeleteAssociationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
