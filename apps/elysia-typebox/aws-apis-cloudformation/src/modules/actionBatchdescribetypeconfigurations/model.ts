import { t, type UnwrapSchema } from 'elysia'
import { TypeConfigurationIdentifierSchema } from '../../components/schemas'

export const ActionBatchdescribetypeconfigurationsModel = {
  GET_BatchDescribeTypeConfigurationsQuery: t.Object({
    TypeConfigurationIdentifiers: t.Array(TypeConfigurationIdentifierSchema, { minItems: 1 }),
    Action: t.Literal('BatchDescribeTypeConfigurations'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_BatchDescribeTypeConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_BatchDescribeTypeConfigurationsQuery: t.Object({
    Action: t.Literal('BatchDescribeTypeConfigurations'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_BatchDescribeTypeConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionBatchdescribetypeconfigurationsModel = {
  [k in keyof typeof ActionBatchdescribetypeconfigurationsModel]: UnwrapSchema<
    (typeof ActionBatchdescribetypeconfigurationsModel)[k]
  >
}
