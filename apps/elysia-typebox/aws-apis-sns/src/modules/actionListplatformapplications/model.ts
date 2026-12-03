import { t, type UnwrapSchema } from 'elysia'

export const ActionListplatformapplicationsModel = {
  GET_ListPlatformApplicationsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListPlatformApplications'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ListPlatformApplicationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListPlatformApplicationsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListPlatformApplications'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ListPlatformApplicationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListplatformapplicationsModel = {
  [k in keyof typeof ActionListplatformapplicationsModel]: UnwrapSchema<
    (typeof ActionListplatformapplicationsModel)[k]
  >
}
