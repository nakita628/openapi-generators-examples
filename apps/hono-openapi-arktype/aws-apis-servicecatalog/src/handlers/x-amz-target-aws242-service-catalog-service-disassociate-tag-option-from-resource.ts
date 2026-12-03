import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWS242ServiceCatalogService.DisassociateTagOptionFromResource'",
      }),
    ),
    validator('json', DisassociateTagOptionFromResourceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
