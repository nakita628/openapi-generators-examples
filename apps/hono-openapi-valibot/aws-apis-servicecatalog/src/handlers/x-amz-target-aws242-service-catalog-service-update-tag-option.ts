import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWS242ServiceCatalogService.UpdateTagOption'),
    }),
  ),
  validator('json', UpdateTagOptionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
