import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  DuplicateResourceExceptionSchema,
  AssociateTagOptionWithResourceOutputSchema,
  AssociateTagOptionWithResourceInputSchema,
  TagOptionNotMigratedExceptionSchema,
  InvalidStateExceptionSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceAssociateTagOptionWithResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource',
    describeRoute({
      operationId: 'AssociateTagOptionWithResource',
      description: 'Associate the specified TagOption with the specified portfolio or product.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AssociateTagOptionWithResourceOutputSchema),
              ),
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
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DuplicateResourceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateResourceExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidStateExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'AWS242ServiceCatalogService.AssociateTagOptionWithResource',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssociateTagOptionWithResourceInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
