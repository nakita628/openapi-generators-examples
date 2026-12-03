import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CheckoutGetResponseSchema,
  CheckoutUpdateResponseSchema,
  GetAvailableFulfilmentTimesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const checkoutRouter = t.router({
  getCheckoutTenantCheckoutId: t.procedure
    .input(type({ tenant: 'string', checkoutId: 'string' }))
    .output(CheckoutGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCheckoutTenantCheckoutId: t.procedure
    .input(
      type({
        tenant: 'string',
        checkoutId: 'string',
        'customer?': type(
          type({
            'dateOfBirth?': type('string | null').describe(
              "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
            ),
            'firstName?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
            )
              .or('null')
              .describe("Customer's first name. \n\nAlso known as Given Name(s).\n"),
            'lastName?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
            )
              .or('null')
              .describe("Customer's last name (Optional). \n\nAlso known as Family Name.\n"),
            'phoneNumber?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                ),
            )
              .or('null')
              .describe(
                "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
              ),
          }),
        )
          .or('null')
          .describe('Details of the customer making the purchase.'),
        'fulfilment?': type(
          type({
            'location?': type(
              type({
                'address?': type(
                  type({
                    'administrativeArea?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        ),
                    )
                      .or('null')
                      .describe(
                        'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                      ),
                    'lines?': type(
                      type(
                        type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                            )
                            .describe('Represents part of a street address.'),
                        ).array(),
                      ).and(type('1 <= unknown[] <= 4')),
                    )
                      .or('null')
                      .describe('One or more lines representing the street address.'),
                    'locality?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        ),
                    )
                      .or('null')
                      .describe('The locality of this address.\n\nAlso known as Town or City.\n'),
                    'postalCode?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        ),
                    )
                      .or('null')
                      .describe('Postal code of this address.'),
                  }),
                )
                  .or('null')
                  .describe('The postal address where the customer wants to receive the order.'),
                'geolocation?': type(
                  type({
                    latitude: type('number').describe('The latitude of the geographical location.'),
                    longitude: type('number').describe(
                      'The longitude of the geographical location.',
                    ),
                  }),
                )
                  .or('null')
                  .describe(
                    'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                  ),
              }),
            )
              .or('null')
              .describe(
                'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
              ),
            'time?': type(
              type({
                'asap?': type('boolean').describe(
                  'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                ),
                'scheduled?': type(
                  type({
                    from: type('string').describe(
                      'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                    ),
                    to: type('string').describe(
                      'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                    ),
                  }),
                )
                  .or('null')
                  .describe(
                    'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
                  ),
              }),
            )
              .or('null')
              .describe(
                'Time the customer wants to receive the order i.e. when order is fulfilled.',
              ),
          }),
        )
          .or('null')
          .describe('How and when the items will be received by the customer.'),
        'notes?': type(
          type(
            type(
              type({
                note: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                  )
                  .describe('The contents of the note.'),
                type: type("'delivery'").describe('The type of note.'),
              }).describe('Instructions about the order that the customer wants to submit.'),
            ).array(),
          ).and(type('0 <= unknown[] <= 1')),
        )
          .or('null')
          .describe('Instructions about the order that the customer wants to submit.'),
      }),
    )
    .output(CheckoutUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCheckoutTenantCheckoutIdFulfilmentAvailabletimes: t.procedure
    .input(type({ tenant: 'string', checkoutId: 'string' }))
    .output(GetAvailableFulfilmentTimesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
