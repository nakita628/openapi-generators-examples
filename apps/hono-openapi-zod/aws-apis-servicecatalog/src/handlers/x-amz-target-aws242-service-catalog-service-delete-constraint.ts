import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteConstraintOutputSchema,
  DeleteConstraintInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDeleteConstraintHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint',
  describeRoute({
    operationId: 'DeleteConstraint',
    description:
      '<p>Deletes the specified constraint.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteConstraintOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParametersException',
        content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.DeleteConstraint'),
    }),
  ),
  validator('json', DeleteConstraintInputSchema),
  (c) => { throw new Error('Not implemented') },
)
