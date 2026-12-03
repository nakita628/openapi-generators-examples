import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  ListResourcesForTagOptionOutputSchema,
  ListResourcesForTagOptionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListResourcesForTagOptionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
    describeRoute({
      operationId: 'ListResourcesForTagOption',
      description: 'Lists the resources associated with the specified TagOption.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListResourcesForTagOptionOutputSchema)),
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
          'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.ListResourcesForTagOption'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ListResourcesForTagOptionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
