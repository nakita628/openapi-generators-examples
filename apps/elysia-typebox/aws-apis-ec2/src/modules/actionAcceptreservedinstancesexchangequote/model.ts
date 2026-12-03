import { t, type UnwrapSchema } from 'elysia'
import { TargetConfigurationRequestSchema } from '../../components/schemas'

export const ActionAcceptreservedinstancesexchangequoteModel = {
  GET_AcceptReservedInstancesExchangeQuoteQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ReservedInstanceId: t.Array(t.String()),
    TargetConfiguration: t.Optional(
      t.Array(t.Intersect([TargetConfigurationRequestSchema, t.Unknown()])),
    ),
    Action: t.Literal('AcceptReservedInstancesExchangeQuote'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AcceptReservedInstancesExchangeQuoteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AcceptReservedInstancesExchangeQuoteQuery: t.Object({
    Action: t.Literal('AcceptReservedInstancesExchangeQuote'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AcceptReservedInstancesExchangeQuoteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAcceptreservedinstancesexchangequoteModel = {
  [k in keyof typeof ActionAcceptreservedinstancesexchangequoteModel]: UnwrapSchema<
    (typeof ActionAcceptreservedinstancesexchangequoteModel)[k]
  >
}
