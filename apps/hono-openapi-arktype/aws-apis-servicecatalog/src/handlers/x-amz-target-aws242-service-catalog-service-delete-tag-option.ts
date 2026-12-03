import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWS242ServiceCatalogService.DeleteTagOption'",
    }),
  ),
  validator('json', DeleteTagOptionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
