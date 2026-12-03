import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidStateExceptionSchema,
  ExecuteProvisionedProductServiceActionOutputSchema,
  ExecuteProvisionedProductServiceActionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceExecuteProvisionedProductServiceActionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
    describeRoute({
      operationId: 'ExecuteProvisionedProductServiceAction',
      description: 'Executes a self-service action against a provisioned product.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ExecuteProvisionedProductServiceActionOutputSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParametersException',
          content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidStateException',
          content: { 'application/json': { schema: resolver(InvalidStateExceptionSchema) } },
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
        'x-amz-target': v.literal(
          'AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
        ),
      }),
    ),
    validator('json', ExecuteProvisionedProductServiceActionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
