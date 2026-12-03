import { t, type UnwrapSchema } from 'elysia'

export const ActionCompletemigrationModel = {
  GET_CompleteMigrationQuery: t.Object({
    ReplicationGroupId: t.String(),
    Force: t.Optional(t.Boolean()),
    Action: t.Literal('CompleteMigration'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CompleteMigrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CompleteMigrationQuery: t.Object({
    Action: t.Literal('CompleteMigration'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CompleteMigrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCompletemigrationModel = {
  [k in keyof typeof ActionCompletemigrationModel]: UnwrapSchema<
    (typeof ActionCompletemigrationModel)[k]
  >
}
