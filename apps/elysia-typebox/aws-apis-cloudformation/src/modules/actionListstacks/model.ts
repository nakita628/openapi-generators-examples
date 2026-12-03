import { t, type UnwrapSchema } from 'elysia'

export const ActionListstacksModel = {
  GET_ListStacksQuery: t.Object({
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    StackStatusFilter: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CREATE_IN_PROGRESS',
            'CREATE_FAILED',
            'CREATE_COMPLETE',
            'ROLLBACK_IN_PROGRESS',
            'ROLLBACK_FAILED',
            'ROLLBACK_COMPLETE',
            'DELETE_IN_PROGRESS',
            'DELETE_FAILED',
            'DELETE_COMPLETE',
            'UPDATE_IN_PROGRESS',
            'UPDATE_COMPLETE_CLEANUP_IN_PROGRESS',
            'UPDATE_COMPLETE',
            'UPDATE_FAILED',
            'UPDATE_ROLLBACK_IN_PROGRESS',
            'UPDATE_ROLLBACK_FAILED',
            'UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS',
            'UPDATE_ROLLBACK_COMPLETE',
            'REVIEW_IN_PROGRESS',
            'IMPORT_IN_PROGRESS',
            'IMPORT_COMPLETE',
            'IMPORT_ROLLBACK_IN_PROGRESS',
            'IMPORT_ROLLBACK_FAILED',
            'IMPORT_ROLLBACK_COMPLETE',
          ],
          { default: undefined },
        ),
      ),
    ),
    Action: t.Literal('ListStacks'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListStacksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListStacksQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListStacks'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListStacksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListstacksModel = {
  [k in keyof typeof ActionListstacksModel]: UnwrapSchema<(typeof ActionListstacksModel)[k]>
}
