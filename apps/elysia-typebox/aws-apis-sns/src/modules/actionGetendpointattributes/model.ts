import { t, type UnwrapSchema } from 'elysia'

export const ActionGetendpointattributesModel = {
  GET_GetEndpointAttributesQuery: t.Object({
    EndpointArn: t.String(),
    Action: t.Literal('GetEndpointAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_GetEndpointAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetEndpointAttributesQuery: t.Object({
    Action: t.Literal('GetEndpointAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_GetEndpointAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetendpointattributesModel = {
  [k in keyof typeof ActionGetendpointattributesModel]: UnwrapSchema<
    (typeof ActionGetendpointattributesModel)[k]
  >
}
