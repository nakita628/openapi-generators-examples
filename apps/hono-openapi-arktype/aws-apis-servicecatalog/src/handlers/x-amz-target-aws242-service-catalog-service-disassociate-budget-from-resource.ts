import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  DisassociateBudgetFromResourceOutputSchema,
  DisassociateBudgetFromResourceInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDisassociateBudgetFromResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
    describeRoute({
      operationId: 'DisassociateBudgetFromResource',
      description: 'Disassociates the specified budget from the specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DisassociateBudgetFromResourceOutputSchema) },
          },
        },
        '480': {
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
        'x-amz-target': "'AWS242ServiceCatalogService.DisassociateBudgetFromResource'",
      }),
    ),
    validator('json', DisassociateBudgetFromResourceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
