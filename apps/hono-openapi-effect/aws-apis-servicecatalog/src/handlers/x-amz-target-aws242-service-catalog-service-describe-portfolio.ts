import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  DescribePortfolioOutputSchema,
  DescribePortfolioInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribePortfolioHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio',
  describeRoute({
    operationId: 'DescribePortfolio',
    description:
      '<p>Gets information about the specified portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribePortfolioOutputSchema)),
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.DescribePortfolio'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribePortfolioInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
