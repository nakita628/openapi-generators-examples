import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ListOrganizationPortfolioAccessOutputSchema,
  ListOrganizationPortfolioAccessInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListOrganizationPortfolioAccessHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess',
    describeRoute({
      operationId: 'ListOrganizationPortfolioAccess',
      description:
        '<p>Lists the organization nodes that have access to the specified portfolio. This API can only be called by the management account in the organization or by a delegated admin.</p> <p>If a delegated admin is de-registered, they can no longer perform this operation.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListOrganizationPortfolioAccessOutputSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParametersException',
          content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
        },
        '482': {
          description: 'OperationNotSupportedException',
          content: {
            'application/json': { schema: resolver(OperationNotSupportedExceptionSchema) },
          },
        },
      },
    }),
    validator('query', type({ 'PageSize?': 'string', 'PageToken?': 'string' })),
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
        'x-amz-target': "'AWS242ServiceCatalogService.ListOrganizationPortfolioAccess'",
      }),
    ),
    validator('json', ListOrganizationPortfolioAccessInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
