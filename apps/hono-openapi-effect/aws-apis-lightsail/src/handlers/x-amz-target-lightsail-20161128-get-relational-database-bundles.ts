import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  UnauthenticatedExceptionSchema,
  GetRelationalDatabaseBundlesResultSchema,
  GetRelationalDatabaseBundlesRequestSchema,
} from '../components'

export const xAmzTargetLightsail20161128GetRelationalDatabaseBundlesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles',
  describeRoute({
    operationId: 'GetRelationalDatabaseBundles',
    description:
      '<p>Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the performance specifications for a database.</p> <p>You can use a bundle ID to create a new database with explicit performance specifications.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetRelationalDatabaseBundlesResultSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OperationFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationFailureExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccountSetupInProgressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccountSetupInProgressExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'UnauthenticatedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnauthenticatedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('Lightsail_20161128.GetRelationalDatabaseBundles'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetRelationalDatabaseBundlesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
