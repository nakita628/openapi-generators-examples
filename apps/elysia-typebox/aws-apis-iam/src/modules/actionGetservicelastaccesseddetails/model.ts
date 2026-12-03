import { t, type UnwrapSchema } from 'elysia'

export const ActionGetservicelastaccesseddetailsModel = {
  GET_GetServiceLastAccessedDetailsQuery: t.Object({
    JobId: t.String({ minLength: 36, maxLength: 36 }),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    Action: t.Literal('GetServiceLastAccessedDetails'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetServiceLastAccessedDetailsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetServiceLastAccessedDetailsQuery: t.Object({
    Action: t.Literal('GetServiceLastAccessedDetails'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetServiceLastAccessedDetailsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetservicelastaccesseddetailsModel = {
  [k in keyof typeof ActionGetservicelastaccesseddetailsModel]: UnwrapSchema<
    (typeof ActionGetservicelastaccesseddetailsModel)[k]
  >
}
