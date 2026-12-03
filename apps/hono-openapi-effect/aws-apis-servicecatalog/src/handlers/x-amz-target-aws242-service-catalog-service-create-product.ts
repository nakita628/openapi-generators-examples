import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  CreateProductOutputSchema,
  CreateProductInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceCreateProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct',
  describeRoute({
    operationId: 'CreateProduct',
    description:
      '<p>Creates a product.</p> <p>A delegated admin is authorized to invoke this command.</p> <p>The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> IAM policy permission. This policy permission is required when using the <code>ImportFromPhysicalId</code> template source in the information data section.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateProductOutputSchema)),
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
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TagOptionNotMigratedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagOptionNotMigratedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.CreateProduct'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateProductInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
