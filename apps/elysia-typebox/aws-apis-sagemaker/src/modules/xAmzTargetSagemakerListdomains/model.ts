import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerListdomainsModel = {
  ListDomainsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDomainsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.ListDomains'),
  }),
} as const

export type XAmzTargetSagemakerListdomainsModel = {
  [k in keyof typeof XAmzTargetSagemakerListdomainsModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerListdomainsModel)[k]
  >
}
