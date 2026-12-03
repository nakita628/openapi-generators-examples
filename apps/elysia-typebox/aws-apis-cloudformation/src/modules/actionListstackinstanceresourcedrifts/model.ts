import { t, type UnwrapSchema } from 'elysia'

export const ActionListstackinstanceresourcedriftsModel = {
  GET_ListStackInstanceResourceDriftsQuery: t.Object({
    StackSetName: t.String({
      pattern:
        '[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?',
    }),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    StackInstanceResourceDriftStatuses: t.Optional(
      t.Array(
        t.UnionEnum(['IN_SYNC', 'MODIFIED', 'DELETED', 'NOT_CHECKED'], { default: undefined }),
        { minItems: 1, maxItems: 4 },
      ),
    ),
    StackInstanceAccount: t.String({ pattern: '^[0-9]{12}$' }),
    StackInstanceRegion: t.String({ pattern: '^[a-zA-Z0-9-]{1,128}$' }),
    OperationId: t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('ListStackInstanceResourceDrifts'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListStackInstanceResourceDriftsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListStackInstanceResourceDriftsQuery: t.Object({
    Action: t.Literal('ListStackInstanceResourceDrifts'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListStackInstanceResourceDriftsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListstackinstanceresourcedriftsModel = {
  [k in keyof typeof ActionListstackinstanceresourcedriftsModel]: UnwrapSchema<
    (typeof ActionListstackinstanceresourcedriftsModel)[k]
  >
}
