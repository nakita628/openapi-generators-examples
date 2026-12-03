import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DuplicateResourceExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  UpdateTagOptionOutputSchema,
  UpdateTagOptionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceUpdateTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption',
  describeRoute({
    operationId: 'UpdateTagOption',
    description: 'Updates the specified TagOption.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTagOptionOutputSchema) } },
      },
      '480': {
        description: 'TagOptionNotMigratedException',
        content: { 'application/json': { schema: resolver(TagOptionNotMigratedExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'DuplicateResourceException',
        content: { 'application/json': { schema: resolver(DuplicateResourceExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.UpdateTagOption'),
    }),
  ),
  validator('json', UpdateTagOptionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
