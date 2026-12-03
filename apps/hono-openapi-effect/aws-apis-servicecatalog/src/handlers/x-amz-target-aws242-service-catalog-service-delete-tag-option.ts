import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteTagOptionOutputSchema,
  DeleteTagOptionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDeleteTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption',
  describeRoute({
    operationId: 'DeleteTagOption',
    description:
      '<p>Deletes the specified TagOption.</p> <p>You cannot delete a TagOption if it is associated with a product or portfolio.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteTagOptionOutputSchema)),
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
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.DeleteTagOption'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteTagOptionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
