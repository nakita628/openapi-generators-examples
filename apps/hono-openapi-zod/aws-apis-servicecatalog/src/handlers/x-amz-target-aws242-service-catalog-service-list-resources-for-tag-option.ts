import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ PageSize: z.string().exactOptional(), PageToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal('AWS242ServiceCatalogService.ListResourcesForTagOption'),
      }),
    ),
    validator('json', ListResourcesForTagOptionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
