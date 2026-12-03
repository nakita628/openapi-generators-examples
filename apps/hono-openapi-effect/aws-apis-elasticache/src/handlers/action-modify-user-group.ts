import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  UserNotFoundFaultSchema,
  UserGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidUserGroupStateFaultSchema,
  DuplicateUserNameFaultSchema,
  UserGroupSchema,
  UserIdSchema,
  DefaultUserRequiredSchema,
} from '../components'

export const actionModifyUserGroupHandler = new Hono()
  .get(
    '/#Action=ModifyUserGroup',
    describeRoute({
      operationId: 'GET_ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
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
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DuplicateUserNameFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateUserNameFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'DefaultUserRequired',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DefaultUserRequiredSchema)) },
          },
        },
        '485': {
          description: 'InvalidUserGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidUserGroupStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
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
          UserGroupId: Schema.String,
          UserIdsToAdd: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(UserIdSchema).check(Schema.isMinLength(1))),
            ),
          ),
          UserIdsToRemove: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(UserIdSchema).check(Schema.isMinLength(1))),
            ),
          ),
          Action: Schema.Literal('ModifyUserGroup'),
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
    '/#Action=ModifyUserGroup',
    describeRoute({
      operationId: 'POST_ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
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
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DuplicateUserNameFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateUserNameFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'DefaultUserRequired',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DefaultUserRequiredSchema)) },
          },
        },
        '485': {
          description: 'InvalidUserGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidUserGroupStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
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
          Action: Schema.Literal('ModifyUserGroup'),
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
