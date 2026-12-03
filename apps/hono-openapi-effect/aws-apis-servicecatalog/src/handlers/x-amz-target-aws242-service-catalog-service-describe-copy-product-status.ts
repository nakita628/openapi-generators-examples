import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  DescribeCopyProductStatusOutputSchema,
  DescribeCopyProductStatusInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeCopyProductStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
    describeRoute({
      operationId: 'DescribeCopyProductStatus',
      description: 'Gets the status of the specified copy product operation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeCopyProductStatusOutputSchema)),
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
          'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.DescribeCopyProductStatus'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeCopyProductStatusInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
