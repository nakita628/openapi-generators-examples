import { t, type UnwrapSchema } from 'elysia'
import { LogGroupNameSchema, RoleArnSchema } from '../../components/schemas'

export const ActionActivatetypeModel = {
  GET_ActivateTypeQuery: t.Object({
    Type: t.Optional(t.UnionEnum(['RESOURCE', 'MODULE', 'HOOK'], { default: undefined })),
    PublicTypeArn: t.Optional(
      t.String({
        pattern:
          'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type/.+/[0-9a-zA-Z]{12,40}/.+',
        maxLength: 1024,
      }),
    ),
    PublisherId: t.Optional(
      t.String({ pattern: '[0-9a-zA-Z]{12,40}', minLength: 1, maxLength: 40 }),
    ),
    TypeName: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
        minLength: 10,
        maxLength: 204,
      }),
    ),
    TypeNameAlias: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
        minLength: 10,
        maxLength: 204,
      }),
    ),
    AutoUpdate: t.Optional(t.Boolean()),
    LoggingConfig: t.Optional(
      t.ObjectString(
        {
          LogRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
          LogGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
        },
        { description: 'Contains logging configuration information for an extension.' },
      ),
    ),
    ExecutionRoleArn: t.Optional(
      t.String({ pattern: 'arn:.+:iam::[0-9]{12}:role/.+', minLength: 1, maxLength: 256 }),
    ),
    VersionBump: t.Optional(t.UnionEnum(['MAJOR', 'MINOR'], { default: undefined })),
    MajorVersion: t.Optional(t.Integer({ minimum: 1, maximum: 100000 })),
    Action: t.Literal('ActivateType'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ActivateTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ActivateTypeQuery: t.Object({
    Action: t.Literal('ActivateType'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ActivateTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionActivatetypeModel = {
  [k in keyof typeof ActionActivatetypeModel]: UnwrapSchema<(typeof ActionActivatetypeModel)[k]>
}
