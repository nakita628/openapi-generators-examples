import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSsmcontactsListrotationoverridesModel = {
  ListRotationOverridesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRotationOverridesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SSMContacts.ListRotationOverrides'),
  }),
} as const

export type XAmzTargetSsmcontactsListrotationoverridesModel = {
  [k in keyof typeof XAmzTargetSsmcontactsListrotationoverridesModel]: UnwrapSchema<
    (typeof XAmzTargetSsmcontactsListrotationoverridesModel)[k]
  >
}
