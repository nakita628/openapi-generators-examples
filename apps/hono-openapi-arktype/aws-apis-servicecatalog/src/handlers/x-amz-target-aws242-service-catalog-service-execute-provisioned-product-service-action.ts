import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction'",
      }),
    ),
    validator('json', ExecuteProvisionedProductServiceActionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
