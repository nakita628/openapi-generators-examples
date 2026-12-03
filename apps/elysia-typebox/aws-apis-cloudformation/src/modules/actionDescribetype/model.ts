import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribetypeModel = {
  GET_DescribeTypeQuery: t.Object({
    Type: t.Optional(t.UnionEnum(['RESOURCE', 'MODULE', 'HOOK'], { default: undefined })),
    TypeName: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
        minLength: 10,
        maxLength: 204,
      }),
    ),
    Arn: t.Optional(
      t.String({
        pattern: 'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type/.+',
        maxLength: 1024,
      }),
    ),
    VersionId: t.Optional(t.String({ pattern: '[A-Za-z0-9-]+', minLength: 1, maxLength: 128 })),
    PublisherId: t.Optional(
      t.String({ pattern: '[0-9a-zA-Z]{12,40}', minLength: 1, maxLength: 40 }),
    ),
    PublicVersionNumber: t.Optional(
      t.String({ pattern: '^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$', minLength: 5 }),
    ),
    Action: t.Literal('DescribeType'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeTypeQuery: t.Object({
    Action: t.Literal('DescribeType'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribetypeModel = {
  [k in keyof typeof ActionDescribetypeModel]: UnwrapSchema<(typeof ActionDescribetypeModel)[k]>
}
