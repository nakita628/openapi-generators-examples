import { t, type UnwrapSchema } from 'elysia'

export const ActionSettypedefaultversionModel = {
  GET_SetTypeDefaultVersionQuery: t.Object({
    Arn: t.Optional(
      t.String({
        pattern: 'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type/.+',
        maxLength: 1024,
      }),
    ),
    Type: t.Optional(t.UnionEnum(['RESOURCE', 'MODULE', 'HOOK'], { default: undefined })),
    TypeName: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
        minLength: 10,
        maxLength: 204,
      }),
    ),
    VersionId: t.Optional(t.String({ pattern: '[A-Za-z0-9-]+', minLength: 1, maxLength: 128 })),
    Action: t.Literal('SetTypeDefaultVersion'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_SetTypeDefaultVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetTypeDefaultVersionQuery: t.Object({
    Action: t.Literal('SetTypeDefaultVersion'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_SetTypeDefaultVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSettypedefaultversionModel = {
  [k in keyof typeof ActionSettypedefaultversionModel]: UnwrapSchema<
    (typeof ActionSettypedefaultversionModel)[k]
  >
}
