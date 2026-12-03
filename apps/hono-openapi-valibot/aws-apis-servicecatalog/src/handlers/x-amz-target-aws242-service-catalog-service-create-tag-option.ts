import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  DuplicateResourceExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  CreateTagOptionOutputSchema,
  CreateTagOptionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceCreateTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption',
  describeRoute({
    operationId: 'CreateTagOption',
    description: 'Creates a TagOption.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateTagOptionOutputSchema) } },
      },
      '480': {
        description: 'TagOptionNotMigratedException',
        content: { 'application/json': { schema: resolver(TagOptionNotMigratedExceptionSchema) } },
      },
      '481': {
        description: 'DuplicateResourceException',
        content: { 'application/json': { schema: resolver(DuplicateResourceExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('AWS242ServiceCatalogService.CreateTagOption'),
    }),
  ),
  validator('json', CreateTagOptionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
