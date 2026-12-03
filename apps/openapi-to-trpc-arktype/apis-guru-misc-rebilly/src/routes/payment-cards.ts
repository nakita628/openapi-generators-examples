import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContactObjectSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardCreateTokenSchema,
  PaymentCardSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
} from '../components'

const t = initTRPC.create()

export const paymentCardsRouter = t.router({
  getPaymentCards: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
        'sort?': 'string[]',
        'q?': 'string',
        'expand?': 'string',
      }),
    )
    .output(type(PaymentCardSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentCards: t.procedure
    .input(type(PaymentCardCreateTokenSchema).or(PaymentCardCreatePlainSchema))
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentCardsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(PaymentCardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentCardsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        body: type(PaymentCardCreateTokenSchema).or(PaymentCardCreatePlainSchema),
      }),
    )
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentCardsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'billingAddress?': ContactObjectSchema.describe('The billing address.'),
        'customFields?': ResourceCustomFieldsSchema,
        'cvv?': type('string').describe("Card's cvv (card verification value)."),
        'expMonth?': type('number.integer').describe("Card's expiration month."),
        'expYear?': type('number.integer').describe("Card's expiration year."),
        'stickyGatewayAccountId?': ResourceIdSchema.describe('Sticky gateway account ID.'),
      }),
    )
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentCardsIdDeactivation: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
