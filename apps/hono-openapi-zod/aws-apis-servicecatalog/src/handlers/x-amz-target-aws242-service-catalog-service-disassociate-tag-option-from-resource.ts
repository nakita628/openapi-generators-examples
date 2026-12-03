import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWS242ServiceCatalogService.DisassociateTagOptionFromResource'),
      }),
    ),
    validator('json', DisassociateTagOptionFromResourceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
