import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InsufficientPrivilegesExceptionSchema } from '../components'

export const actionDisassociateEnvironmentOperationsRoleHandler = new Hono()
  .get(
    '/#Action=DisassociateEnvironmentOperationsRole',
    describeRoute({
      operationId: 'GET_DisassociateEnvironmentOperationsRole',
      description:
        'Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller\'s permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EnvironmentName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 4, {
              expected: 'a string of at least 4 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
          Action: Schema.Literal('DisassociateEnvironmentOperationsRole'),
          Version: Schema.Literal('2010-12-01'),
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
    '/#Action=DisassociateEnvironmentOperationsRole',
    describeRoute({
      operationId: 'POST_DisassociateEnvironmentOperationsRole',
      description:
        'Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller\'s permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisassociateEnvironmentOperationsRole'),
          Version: Schema.Literal('2010-12-01'),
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
