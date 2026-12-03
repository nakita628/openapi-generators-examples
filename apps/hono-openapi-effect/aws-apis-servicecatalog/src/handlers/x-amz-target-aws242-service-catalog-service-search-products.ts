import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  SearchProductsOutputSchema,
  SearchProductsInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceSearchProductsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
  describeRoute({
    operationId: 'SearchProducts',
    description: 'Gets information about the products to which the caller has access.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SearchProductsOutputSchema)),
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.SearchProducts'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SearchProductsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
