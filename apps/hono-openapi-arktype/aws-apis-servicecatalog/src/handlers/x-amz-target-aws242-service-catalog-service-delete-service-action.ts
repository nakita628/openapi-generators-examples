import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteServiceActionOutputSchema,
  DeleteServiceActionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDeleteServiceActionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction',
  describeRoute({
    operationId: 'DeleteServiceAction',
    description: 'Deletes a self-service action.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteServiceActionOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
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
      'x-amz-target': "'AWS242ServiceCatalogService.DeleteServiceAction'",
    }),
  ),
  validator('json', DeleteServiceActionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
