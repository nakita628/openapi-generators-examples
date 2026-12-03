import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationNotSupportedExceptionSchema,
  DescribePortfolioShareStatusOutputSchema,
  DescribePortfolioShareStatusInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribePortfolioShareStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus',
    describeRoute({
      operationId: 'DescribePortfolioShareStatus',
      description:
        'Gets the status of the specified portfolio share operation. This API can only be called by the management account in the organization or by a delegated admin.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribePortfolioShareStatusOutputSchema) },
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.DescribePortfolioShareStatus'),
      }),
    ),
    validator('json', DescribePortfolioShareStatusInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
