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
  CreateRelationalDatabaseFromSnapshotResultSchema,
  CreateRelationalDatabaseFromSnapshotRequestSchema,
} from '../components'

export const xAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotHandler =
  new Hono().post(
    '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot',
    describeRoute({
      operationId: 'CreateRelationalDatabaseFromSnapshot',
      description:
        '<p>Creates a new database from an existing database snapshot in Amazon Lightsail.</p> <p>You can create a new database from a snapshot in if something goes wrong with your original database, or to change it to a different plan, such as a high availability or standard plan.</p> <p>The <code>create relational database from snapshot</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by relationalDatabaseSnapshotName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CreateRelationalDatabaseFromSnapshotResultSchema),
              ),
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
          'x-amz-target': Schema.Literal('Lightsail_20161128.CreateRelationalDatabaseFromSnapshot'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateRelationalDatabaseFromSnapshotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
