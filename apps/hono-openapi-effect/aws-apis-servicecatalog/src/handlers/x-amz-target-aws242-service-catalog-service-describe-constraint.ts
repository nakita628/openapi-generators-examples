import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  DescribeConstraintOutputSchema,
  DescribeConstraintInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeConstraintHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
  describeRoute({
    operationId: 'DescribeConstraint',
    description: 'Gets information about the specified constraint.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeConstraintOutputSchema)),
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.DescribeConstraint'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeConstraintInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
