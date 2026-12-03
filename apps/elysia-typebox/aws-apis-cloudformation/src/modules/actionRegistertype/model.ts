import { t, type UnwrapSchema } from 'elysia'
import { LogGroupNameSchema, RoleArnSchema } from '../../components/schemas'

export const ActionRegistertypeModel = {
  GET_RegisterTypeQuery: t.Object({
    Type: t.Optional(t.UnionEnum(['RESOURCE', 'MODULE', 'HOOK'], { default: undefined })),
    TypeName: t.String({
      pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
      minLength: 10,
      maxLength: 204,
    }),
    SchemaHandlerPackage: t.String({ minLength: 1, maxLength: 4096 }),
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
    ClientRequestToken: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    Action: t.Literal('RegisterType'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_RegisterTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RegisterTypeQuery: t.Object({
    Action: t.Literal('RegisterType'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_RegisterTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRegistertypeModel = {
  [k in keyof typeof ActionRegistertypeModel]: UnwrapSchema<(typeof ActionRegistertypeModel)[k]>
}
