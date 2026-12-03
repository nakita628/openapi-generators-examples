import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.ListOrganizationPortfolioAccess'),
      }),
    ),
    validator('json', ListOrganizationPortfolioAccessInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
