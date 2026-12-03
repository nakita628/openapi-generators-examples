import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DeleteAssociation'),
    }),
  ),
  validator('json', DeleteAssociationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
