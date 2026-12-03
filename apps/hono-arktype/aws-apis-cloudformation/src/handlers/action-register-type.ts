import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RoleArnSchema, LogGroupNameSchema } from '../components'

export const actionRegisterTypeHandler = new Hono()
  .get(
    '/#Action=RegisterType',
    sValidator(
      'query',
      type({
        'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
        TypeName: type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        SchemaHandlerPackage: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'LoggingConfig?': type({
          LogRoleArn: type(RoleArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
            ),
          ),
          LogGroupName: type(LogGroupNameSchema).and(
            type('unknown').describe(
              "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
            ),
          ),
        }).describe('Contains logging configuration information for an extension.'),
        'ExecutionRoleArn?': type('string')
          .and(/arn:.+:iam::[0-9]{12}:role\/.+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: "'RegisterType'",
        Version: "'2010-05-15'",
      }),
    ),
    sValidator(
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
    '/#Action=RegisterType',
    sValidator('query', type({ Action: "'RegisterType'", Version: "'2010-05-15'" })),
    sValidator(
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
