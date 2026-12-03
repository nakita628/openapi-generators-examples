import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListPortfoliosForProductOutputSchema,
  ListPortfoliosForProductInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListPortfoliosForProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
  describeRoute({
    operationId: 'ListPortfoliosForProduct',
    description: 'Lists all portfolios that the specified product is associated with.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListPortfoliosForProductOutputSchema)),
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
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        PageSize: Schema.optionalKey(Schema.String),
        PageToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.ListPortfoliosForProduct'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListPortfoliosForProductInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
