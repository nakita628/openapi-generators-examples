import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerListcontextsModel = {
  ListContextsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListContextsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.ListContexts'),
  }),
} as const

export type XAmzTargetSagemakerListcontextsModel = {
  [k in keyof typeof XAmzTargetSagemakerListcontextsModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerListcontextsModel)[k]
  >
}
