import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  AssociateBudgetWithResourceOutputSchema,
  AssociateBudgetWithResourceInputSchema,
  DuplicateResourceExceptionSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceAssociateBudgetWithResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource',
    describeRoute({
      operationId: 'AssociateBudgetWithResource',
      description: 'Associates the specified budget with the specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(AssociateBudgetWithResourceOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidParametersException',
          content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
        },
        '481': {
          description: 'DuplicateResourceException',
          content: { 'application/json': { schema: resolver(DuplicateResourceExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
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
        'x-amz-target': z.literal('AWS242ServiceCatalogService.AssociateBudgetWithResource'),
      }),
    ),
    validator('json', AssociateBudgetWithResourceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
