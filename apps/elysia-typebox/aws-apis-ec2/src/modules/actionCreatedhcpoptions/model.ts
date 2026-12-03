import { t, type UnwrapSchema } from 'elysia'
import { NewDhcpConfigurationSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatedhcpoptionsModel = {
  GET_CreateDhcpOptionsQuery: t.Object({
    DhcpConfiguration: t.Array(t.Intersect([NewDhcpConfigurationSchema, t.Unknown()])),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateDhcpOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateDhcpOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDhcpOptionsQuery: t.Object({
    Action: t.Literal('CreateDhcpOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateDhcpOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedhcpoptionsModel = {
  [k in keyof typeof ActionCreatedhcpoptionsModel]: UnwrapSchema<
    (typeof ActionCreatedhcpoptionsModel)[k]
  >
}
