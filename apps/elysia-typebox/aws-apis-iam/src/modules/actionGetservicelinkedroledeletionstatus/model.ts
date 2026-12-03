import { t, type UnwrapSchema } from 'elysia'

export const ActionGetservicelinkedroledeletionstatusModel = {
  GET_GetServiceLinkedRoleDeletionStatusQuery: t.Object({
    DeletionTaskId: t.String({ minLength: 1, maxLength: 1000 }),
    Action: t.Literal('GetServiceLinkedRoleDeletionStatus'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetServiceLinkedRoleDeletionStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetServiceLinkedRoleDeletionStatusQuery: t.Object({
    Action: t.Literal('GetServiceLinkedRoleDeletionStatus'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetServiceLinkedRoleDeletionStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetservicelinkedroledeletionstatusModel = {
  [k in keyof typeof ActionGetservicelinkedroledeletionstatusModel]: UnwrapSchema<
    (typeof ActionGetservicelinkedroledeletionstatusModel)[k]
  >
}
