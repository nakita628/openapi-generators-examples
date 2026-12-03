import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerListuserprofilesModel = {
  ListUserProfilesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListUserProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.ListUserProfiles'),
  }),
} as const

export type XAmzTargetSagemakerListuserprofilesModel = {
  [k in keyof typeof XAmzTargetSagemakerListuserprofilesModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerListuserprofilesModel)[k]
  >
}
