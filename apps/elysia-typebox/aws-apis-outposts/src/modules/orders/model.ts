import { t, type UnwrapSchema } from 'elysia'
import { LineItemRequestSchema } from '../../components/schemas'

export const OrdersModel = {
  CancelOrderParams: t.Object({
    OrderId: t.String({ pattern: 'oo-[a-f0-9]{17}$', minLength: 1, maxLength: 20 }),
  }),
  CancelOrderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateOrderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateOrderBody: t.Object({
    OutpostIdentifier: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
      minLength: 1,
      maxLength: 180,
      description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ',
    }),
    LineItems: t.Array(LineItemRequestSchema, {
      minItems: 1,
      maxItems: 20,
      description: 'The line items that make up the order.',
    }),
    PaymentOption: t.UnionEnum(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT'], {
      description: 'The payment option.',
      default: undefined,
    }),
    PaymentTerm: t.Optional(
      t.UnionEnum(['THREE_YEARS', 'ONE_YEAR'], {
        description: 'The payment terms.',
        default: undefined,
      }),
    ),
  }),
  GetOrderParams: t.Object({
    OrderId: t.String({ pattern: 'oo-[a-f0-9]{17}$', minLength: 1, maxLength: 20 }),
  }),
  GetOrderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
