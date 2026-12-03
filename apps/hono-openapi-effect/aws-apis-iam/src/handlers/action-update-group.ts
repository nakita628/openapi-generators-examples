import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
} from '../components'

export const actionUpdateGroupHandler = new Hono()
  .get(
    '/#Action=UpdateGroup',
    describeRoute({
      operationId: 'GET_UpdateGroup',
      description:
        '<p>Updates the name and/or the path of the specified IAM group.</p> <important> <p> You should understand the implications of changing a group\'s path or name. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_WorkingWithGroupsAndUsers.html">Renaming users and groups</a> in the <i>IAM User Guide</i>.</p> </important> <note> <p>The person making the request (the principal), must have permission to change the role group with the old name and the new name. For example, to change the group named <code>Managers</code> to <code>MGRs</code>, the principal must have a policy that allows them to update both groups. If the principal has permission to update the <code>Managers</code> group, but not the <code>MGRs</code> group, then the update fails. For more information about permissions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access.html">Access management</a>. </p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          NewPath: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
          ),
          NewGroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+=,.@-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          Action: Schema.Literal('UpdateGroup'),
          Version: Schema.Literal('2010-05-08'),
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
    '/#Action=UpdateGroup',
    describeRoute({
      operationId: 'POST_UpdateGroup',
      description:
        '<p>Updates the name and/or the path of the specified IAM group.</p> <important> <p> You should understand the implications of changing a group\'s path or name. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_WorkingWithGroupsAndUsers.html">Renaming users and groups</a> in the <i>IAM User Guide</i>.</p> </important> <note> <p>The person making the request (the principal), must have permission to change the role group with the old name and the new name. For example, to change the group named <code>Managers</code> to <code>MGRs</code>, the principal must have a policy that allows them to update both groups. If the principal has permission to update the <code>Managers</code> group, but not the <code>MGRs</code> group, then the update fails. For more information about permissions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access.html">Access management</a>. </p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateGroup'),
          Version: Schema.Literal('2010-05-08'),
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
