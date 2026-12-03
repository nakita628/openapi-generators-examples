import { t, type UnwrapSchema } from 'elysia'

export const ActionListtyperegistrationsModel = {
  GET_ListTypeRegistrationsQuery: t.Object({
    Type: t.Optional(t.UnionEnum(['RESOURCE', 'MODULE', 'HOOK'], { default: undefined })),
    TypeName: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
        minLength: 10,
        maxLength: 204,
      }),
    ),
    TypeArn: t.Optional(
      t.String({
        pattern: 'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type/.+',
        maxLength: 1024,
      }),
    ),
    RegistrationStatusFilter: t.Optional(
      t.UnionEnum(['COMPLETE', 'IN_PROGRESS', 'FAILED'], { default: undefined }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Action: t.Literal('ListTypeRegistrations'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListTypeRegistrationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListTypeRegistrationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListTypeRegistrations'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListTypeRegistrationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListtyperegistrationsModel = {
  [k in keyof typeof ActionListtyperegistrationsModel]: UnwrapSchema<
    (typeof ActionListtyperegistrationsModel)[k]
  >
}
