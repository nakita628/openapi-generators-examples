import { t, type UnwrapSchema } from 'elysia'
import { OperationResultFilterSchema } from '../../components/schemas'

export const ActionListstacksetoperationresultsModel = {
  GET_ListStackSetOperationResultsQuery: t.Object({
    StackSetName: t.String(),
    OperationId: t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Filters: t.Optional(t.Array(OperationResultFilterSchema, { maxItems: 1 })),
    Action: t.Literal('ListStackSetOperationResults'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListStackSetOperationResultsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListStackSetOperationResultsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListStackSetOperationResults'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListStackSetOperationResultsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListstacksetoperationresultsModel = {
  [k in keyof typeof ActionListstacksetoperationresultsModel]: UnwrapSchema<
    (typeof ActionListstacksetoperationresultsModel)[k]
  >
}
