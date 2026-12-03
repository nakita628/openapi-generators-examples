import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GiftSchema, InvoiceSchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const giftsRouter = t.router({
  postGiftsCreateForItems: t.procedure
    .output(
      type({
        gift: GiftSchema.describe('Resource object representing gift\n'),
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdCancel: t.procedure
    .input(type({ 'gift-id': 'string' }))
    .output(
      type({
        gift: GiftSchema.describe('Resource object representing gift\n'),
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdUpdateGift: t.procedure
    .input(type({ 'gift-id': 'string' }))
    .output(
      type({
        gift: GiftSchema.describe('Resource object representing gift\n'),
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifts: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'status?': type({
          'is?': type("'scheduled' | 'unclaimed' | 'claimed' | 'cancelled' | 'expired'").describe(
            '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
          ),
          'is_not?': type(
            "'scheduled' | 'unclaimed' | 'claimed' | 'cancelled' | 'expired'",
          ).describe(
            '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
          ),
          'in?': type("'scheduled' | 'unclaimed' | 'claimed' | 'cancelled' | 'expired'").describe(
            '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
          ),
          'not_in?': type(
            "'scheduled' | 'unclaimed' | 'claimed' | 'cancelled' | 'expired'",
          ).describe(
            '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
          ),
        }),
        'gift_receiver?': type({
          'email?': type({
            'is?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'is_not?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'starts_with?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }).describe('Email of the receiver. All gift related emails are sent to this email.\n'),
          'customer_id?': type({
            'is?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'is_not?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'starts_with?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }).describe('Receiver customer id.\n'),
        }),
        'gifter?': type({
          'customer_id?': type({
            'is?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'is_not?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'starts_with?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }).describe('Gifter customer id.\n'),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            gift: GiftSchema.describe('Resource object representing gift'),
            subscription: SubscriptionSchema.describe('Resource object representing subscription'),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftsGiftId: t.procedure
    .input(type({ 'gift-id': 'string' }))
    .output(
      type({
        gift: GiftSchema.describe('Resource object representing gift\n'),
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdClaim: t.procedure
    .input(type({ 'gift-id': 'string' }))
    .output(
      type({
        gift: GiftSchema.describe('Resource object representing gift\n'),
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
