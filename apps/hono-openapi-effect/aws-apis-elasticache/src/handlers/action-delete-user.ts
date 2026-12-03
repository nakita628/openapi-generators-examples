import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UserNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  UserSchema,
  InvalidUserStateFaultSchema,
  DefaultUserAssociatedToUserGroupFaultSchema,
} from '../components'

export const actionDeleteUserHandler = new Hono()
  .get(
    '/#Action=DeleteUser',
    describeRoute({
      operationId: 'GET_DeleteUser',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) } },
        },
        '480': {
          description: 'InvalidUserStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidUserStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DefaultUserAssociatedToUserGroupFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DefaultUserAssociatedToUserGroupFaultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.String.check(
            Schema.isPattern(/[a-zA-Z][a-zA-Z0-9\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          Action: Schema.Literal('DeleteUser'),
          Version: Schema.Literal('2015-02-02'),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteUser',
    describeRoute({
      operationId: 'POST_DeleteUser',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) } },
        },
        '480': {
          description: 'InvalidUserStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidUserStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DefaultUserAssociatedToUserGroupFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DefaultUserAssociatedToUserGroupFaultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteUser'),
          Version: Schema.Literal('2015-02-02'),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
