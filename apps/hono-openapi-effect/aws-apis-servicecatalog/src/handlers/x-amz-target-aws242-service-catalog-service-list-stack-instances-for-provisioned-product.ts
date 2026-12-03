import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListStackInstancesForProvisionedProductOutputSchema,
  ListStackInstancesForProvisionedProductInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListStackInstancesForProvisionedProductHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
    describeRoute({
      operationId: 'ListStackInstancesForProvisionedProduct',
      description:
        'Returns summary information about stack instances that are associated with the specified <code>CFN_STACKSET</code> type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListStackInstancesForProvisionedProductOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidParametersException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParametersExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ListStackInstancesForProvisionedProductInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
