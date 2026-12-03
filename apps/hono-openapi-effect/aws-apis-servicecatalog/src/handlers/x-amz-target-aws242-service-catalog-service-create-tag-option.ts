import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  DuplicateResourceExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  CreateTagOptionOutputSchema,
  CreateTagOptionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceCreateTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption',
  describeRoute({
    operationId: 'CreateTagOption',
    description: 'Creates a TagOption.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateTagOptionOutputSchema)),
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
        description: 'DuplicateResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateResourceExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.CreateTagOption'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateTagOptionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
