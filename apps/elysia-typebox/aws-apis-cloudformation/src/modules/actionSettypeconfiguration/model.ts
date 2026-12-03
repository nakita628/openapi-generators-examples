import { t, type UnwrapSchema } from 'elysia'

export const ActionSettypeconfigurationModel = {
  GET_SetTypeConfigurationQuery: t.Object({
    TypeArn: t.Optional(
      t.String({
        pattern: 'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type/.+',
        maxLength: 1024,
      }),
    ),
    Configuration: t.String({ pattern: '[\\s\\S]+', minLength: 1, maxLength: 204800 }),
    ConfigurationAlias: t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9]{1,256}$', minLength: 1, maxLength: 256 }),
    ),
    TypeName: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
        minLength: 10,
        maxLength: 204,
      }),
    ),
    Type: t.Optional(t.UnionEnum(['RESOURCE', 'MODULE', 'HOOK'], { default: undefined })),
    Action: t.Literal('SetTypeConfiguration'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_SetTypeConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetTypeConfigurationQuery: t.Object({
    Action: t.Literal('SetTypeConfiguration'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_SetTypeConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSettypeconfigurationModel = {
  [k in keyof typeof ActionSettypeconfigurationModel]: UnwrapSchema<
    (typeof ActionSettypeconfigurationModel)[k]
  >
}
