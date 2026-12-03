import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UserGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidUserGroupStateFaultSchema,
  UserGroupSchema,
} from '../components'

export const actionDeleteUserGroupHandler = new Hono()
  .get(
    '/#Action=DeleteUserGroup',
    describeRoute({
      operationId: 'GET_DeleteUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserGroupSchema)) } },
        },
        '480': {
          description: 'UserGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UserGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidUserGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidUserGroupStateFaultSchema)),
            },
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserGroupId: Schema.String,
          Action: Schema.Literal('DeleteUserGroup'),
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
    '/#Action=DeleteUserGroup',
    describeRoute({
      operationId: 'POST_DeleteUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserGroupSchema)) } },
        },
        '480': {
          description: 'UserGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UserGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidUserGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidUserGroupStateFaultSchema)),
            },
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteUserGroup'),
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
