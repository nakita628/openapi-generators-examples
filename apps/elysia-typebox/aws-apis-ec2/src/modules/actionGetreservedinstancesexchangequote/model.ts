import { t, type UnwrapSchema } from 'elysia'
import { TargetConfigurationRequestSchema } from '../../components/schemas'

export const ActionGetreservedinstancesexchangequoteModel = {
  GET_GetReservedInstancesExchangeQuoteQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ReservedInstanceId: t.Array(t.String()),
    TargetConfiguration: t.Optional(
      t.Array(t.Intersect([TargetConfigurationRequestSchema, t.Unknown()])),
    ),
    Action: t.Literal('GetReservedInstancesExchangeQuote'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetReservedInstancesExchangeQuoteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetReservedInstancesExchangeQuoteQuery: t.Object({
    Action: t.Literal('GetReservedInstancesExchangeQuote'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetReservedInstancesExchangeQuoteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetreservedinstancesexchangequoteModel = {
  [k in keyof typeof ActionGetreservedinstancesexchangequoteModel]: UnwrapSchema<
    (typeof ActionGetreservedinstancesexchangequoteModel)[k]
  >
}
