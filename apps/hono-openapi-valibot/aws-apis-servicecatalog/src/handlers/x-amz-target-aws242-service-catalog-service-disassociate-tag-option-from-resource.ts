import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  DisassociateTagOptionFromResourceOutputSchema,
  DisassociateTagOptionFromResourceInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDisassociateTagOptionFromResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource',
    describeRoute({
      operationId: 'DisassociateTagOptionFromResource',
      description: 'Disassociates the specified TagOption from the specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DisassociateTagOptionFromResourceOutputSchema) },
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.DisassociateTagOptionFromResource'),
      }),
    ),
    validator('json', DisassociateTagOptionFromResourceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
