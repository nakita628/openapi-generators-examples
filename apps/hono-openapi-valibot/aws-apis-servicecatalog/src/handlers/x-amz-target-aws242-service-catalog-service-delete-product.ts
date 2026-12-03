import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteProductOutputSchema,
  DeleteProductInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDeleteProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct',
  describeRoute({
    operationId: 'DeleteProduct',
    description:
      '<p>Deletes the specified product.</p> <p>You cannot delete a product if it was shared with you or is associated with a portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteProductOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParametersException',
        content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
      },
      '483': {
        description: 'TagOptionNotMigratedException',
        content: { 'application/json': { schema: resolver(TagOptionNotMigratedExceptionSchema) } },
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
      'x-amz-target': v.literal('AWS242ServiceCatalogService.DeleteProduct'),
    }),
  ),
  validator('json', DeleteProductInputSchema),
  (c) => { throw new Error('Not implemented') },
)
