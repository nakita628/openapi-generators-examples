import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DuplicateResourceExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  UpdateTagOptionOutputSchema,
  UpdateTagOptionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceUpdateTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption',
  describeRoute({
    operationId: 'UpdateTagOption',
    description: 'Updates the specified TagOption.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateTagOptionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'TagOptionNotMigratedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagOptionNotMigratedExceptionSchema)),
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
      '482': {
        description: 'DuplicateResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateResourceExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.UpdateTagOption'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateTagOptionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
