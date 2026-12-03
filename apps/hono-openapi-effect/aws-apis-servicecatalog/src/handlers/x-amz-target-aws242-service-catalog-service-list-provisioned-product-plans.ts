import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListProvisionedProductPlansOutputSchema,
  ListProvisionedProductPlansInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListProvisionedProductPlansHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
    describeRoute({
      operationId: 'ListProvisionedProductPlans',
      description:
        'Lists the plans for the specified provisioned product or all plans to which the user has access.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListProvisionedProductPlansOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParametersException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParametersExceptionSchema)),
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
          'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.ListProvisionedProductPlans'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ListProvisionedProductPlansInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
