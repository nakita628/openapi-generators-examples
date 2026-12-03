import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionSetendpointattributesModel = {
  GET_SetEndpointAttributesQuery: t.Object({
    EndpointArn: t.String(),
    Attributes: t.Record(t.String(), StringSchema),
    Action: t.Literal('SetEndpointAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_SetEndpointAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetEndpointAttributesQuery: t.Object({
    Action: t.Literal('SetEndpointAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_SetEndpointAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetendpointattributesModel = {
  [k in keyof typeof ActionSetendpointattributesModel]: UnwrapSchema<
    (typeof ActionSetendpointattributesModel)[k]
  >
}
