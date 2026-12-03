import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteTagOptionOutputSchema,
  DeleteTagOptionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDeleteTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption',
  describeRoute({
    operationId: 'DeleteTagOption',
    description:
      '<p>Deletes the specified TagOption.</p> <p>You cannot delete a TagOption if it is associated with a product or portfolio.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTagOptionOutputSchema) } },
      },
      '480': {
        description: 'TagOptionNotMigratedException',
        content: { 'application/json': { schema: resolver(TagOptionNotMigratedExceptionSchema) } },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.DeleteTagOption'),
    }),
  ),
  validator('json', DeleteTagOptionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
