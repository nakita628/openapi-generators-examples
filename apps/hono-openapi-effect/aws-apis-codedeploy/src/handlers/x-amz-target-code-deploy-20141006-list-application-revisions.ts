import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  ListApplicationRevisionsOutputSchema,
  ListApplicationRevisionsInputSchema,
  InvalidSortByExceptionSchema,
  InvalidSortOrderExceptionSchema,
  InvalidBucketNameFilterExceptionSchema,
  InvalidKeyPrefixFilterExceptionSchema,
  BucketNameFilterRequiredExceptionSchema,
  InvalidDeployedStateFilterExceptionSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListApplicationRevisionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListApplicationRevisions',
  describeRoute({
    operationId: 'ListApplicationRevisions',
    description: 'Lists information about revisions for an application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListApplicationRevisionsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidSortByException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidSortByExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidSortOrderException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidSortOrderExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidBucketNameFilterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidBucketNameFilterExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidKeyPrefixFilterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidKeyPrefixFilterExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'BucketNameFilterRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BucketNameFilterRequiredExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidDeployedStateFilterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeployedStateFilterExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.ListApplicationRevisions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListApplicationRevisionsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
