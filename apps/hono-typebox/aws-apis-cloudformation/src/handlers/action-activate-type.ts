import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RoleArnSchema, LogGroupNameSchema } from '../components'

export const actionActivateTypeHandler = new Hono()
  .get(
    '/#Action=ActivateType',
    tbValidator(
      'query',
      Type.Object({
        Type: Type.Optional(
          Type.Union([Type.Literal('RESOURCE'), Type.Literal('MODULE'), Type.Literal('HOOK')]),
        ),
        PublicTypeArn: Type.Optional(
          Type.String({
            pattern:
              'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type/.+/[0-9a-zA-Z]{12,40}/.+',
            maxLength: 1024,
          }),
        ),
        PublisherId: Type.Optional(
          Type.String({ pattern: '[0-9a-zA-Z]{12,40}', minLength: 1, maxLength: 40 }),
        ),
        TypeName: Type.Optional(
          Type.String({
            pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
            minLength: 10,
            maxLength: 204,
          }),
        ),
        TypeNameAlias: Type.Optional(
          Type.String({
            pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
            minLength: 10,
            maxLength: 204,
          }),
        ),
        AutoUpdate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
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
        VersionBump: Type.Optional(Type.Union([Type.Literal('MAJOR'), Type.Literal('MINOR')])),
        MajorVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100000,
              () => 'must be <= 100000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Action: Type.Literal('ActivateType'),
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
    '/#Action=ActivateType',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('ActivateType'), Version: Type.Literal('2010-05-15') }),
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
