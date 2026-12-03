import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  ListResourcesForTagOptionOutputSchema,
  ListResourcesForTagOptionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListResourcesForTagOptionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
    describeRoute({
      operationId: 'ListResourcesForTagOption',
      description: 'Lists the resources associated with the specified TagOption.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListResourcesForTagOptionOutputSchema) },
          },
        },
        '480': {
          description: 'TagOptionNotMigratedException',
          content: {
            'application/json': { schema: resolver(TagOptionNotMigratedExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParametersException',
          content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ PageSize: v.string(), PageToken: v.string() }))),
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.ListResourcesForTagOption'),
      }),
    ),
    validator('json', ListResourcesForTagOptionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
