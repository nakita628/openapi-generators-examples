import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        EnvironmentName: type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        Action: "'DisassociateEnvironmentOperationsRole'",
        Version: "'2010-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DisassociateEnvironmentOperationsRole'", Version: "'2010-12-01'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
