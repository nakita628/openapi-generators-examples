import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RoleArnSchema, LogGroupNameSchema } from '../components'

export const actionRegisterTypeHandler = new Hono()
  .get(
    '/#Action=RegisterType',
    tbValidator(
      'query',
      Type.Object({
        Type: Type.Optional(
          Type.Union([Type.Literal('RESOURCE'), Type.Literal('MODULE'), Type.Literal('HOOK')]),
        ),
        TypeName: Type.String({
          pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
          minLength: 10,
          maxLength: 204,
        }),
        SchemaHandlerPackage: Type.String({ minLength: 1, maxLength: 4096 }),
        LoggingConfig: Type.Optional(
          Type.Object(
            {
              LogRoleArn: Type.Intersect([
                RoleArnSchema,
                Type.Any({
                  description:
                    'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
                }),
              ]),
              LogGroupName: Type.Intersect([
                LogGroupNameSchema,
                Type.Any({
                  description:
                    "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
                }),
              ]),
            },
            { description: 'Contains logging configuration information for an extension.' },
          ),
        ),
        ExecutionRoleArn: Type.Optional(
          Type.String({ pattern: 'arn:.+:iam::[0-9]{12}:role/.+', minLength: 1, maxLength: 256 }),
        ),
        ClientRequestToken: Type.Optional(
          Type.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
        ),
        Action: Type.Literal('RegisterType'),
        Version: Type.Literal('2010-05-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RegisterType',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('RegisterType'), Version: Type.Literal('2010-05-15') }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
