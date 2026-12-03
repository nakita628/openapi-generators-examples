import { t, type UnwrapSchema } from 'elysia'

export const ActionListservicespecificcredentialsModel = {
  GET_ListServiceSpecificCredentialsQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 })),
    ServiceName: t.Optional(t.String()),
    Action: t.Literal('ListServiceSpecificCredentials'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListServiceSpecificCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListServiceSpecificCredentialsQuery: t.Object({
    Action: t.Literal('ListServiceSpecificCredentials'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListServiceSpecificCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListservicespecificcredentialsModel = {
  [k in keyof typeof ActionListservicespecificcredentialsModel]: UnwrapSchema<
    (typeof ActionListservicespecificcredentialsModel)[k]
  >
}
