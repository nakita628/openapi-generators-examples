import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  AttachmentSchema,
  CustomerSchema,
  CustomerTokenCreationResponseSchema,
  MerchantSessionSchema,
  MerchantUrlsSchema,
  OptionsSchema,
  OrderLineSchema,
  OrderSchema,
  PaymentMethodCategorySchema,
  SessionCreateSchema,
  SessionReadSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  deletePaymentsV1AuthorizationsAuthorizationToken: t.procedure
    .input(type({ authorizationToken: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1AuthorizationsAuthorizationTokenCustomerToken: t.procedure
    .input(
      type({
        authorizationToken: 'string',
        'billing_address?': AddressSchema,
        'customer?': CustomerSchema,
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Description of the purpose of the token.'),
        intended_use: type("'SUBSCRIPTION'").describe('Intended use for the token.'),
        locale: type('string')
          .and(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
          .describe("RFC 1766 customer's locale."),
        purchase_country: type('string')
          .and(/^[A-Za-z]{2,2}$/)
          .describe('ISO 3166 alpha-2 purchase country.'),
        purchase_currency: type('string')
          .and(/^[A-Za-z]{3,3}$/)
          .describe('ISO 4217 purchase currency.'),
      }),
    )
    .output(CustomerTokenCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1AuthorizationsAuthorizationTokenOrder: t.procedure
    .input(
      type({
        authorizationToken: 'string',
        'authorization_token?': type('string').describe('Authorization token.'),
        'auto_capture?': type('boolean').describe('Allow merchant to trigger auto capturing.'),
        'billing_address?': AddressSchema,
        'custom_payment_method_ids?': type('string[]').describe(
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
        ),
        'customer?': CustomerSchema,
        'locale?': type('string')
          .and(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
          .describe(
            'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
          ),
        'merchant_data?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
          .describe(
            'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
          ),
        'merchant_reference1?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe("Used for storing merchant's internal order number or other reference."),
        'merchant_reference2?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
          ),
        'merchant_urls?': MerchantUrlsSchema,
        order_amount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
          ),
        order_lines: type(type(OrderLineSchema).array())
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
          ),
        'order_tax_amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
          ),
        'payment_method_categories?': type(PaymentMethodCategorySchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Available payment method categories'),
        purchase_country: type('string')
          .and(/^[A-Za-z]{2,2}$/)
          .describe(
            'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
          ),
        purchase_currency: type('string')
          .and(/^[A-Za-z]{3,3}$/)
          .describe(
            'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
          ),
        'shipping_address?': AddressSchema,
        'status?': type("'complete' | 'incomplete'").describe(
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        ),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1Sessions: t.procedure
    .input(SessionCreateSchema)
    .output(MerchantSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsV1SessionsSessionId: t.procedure
    .input(type({ session_id: 'string' }))
    .output(SessionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1SessionsSessionId: t.procedure
    .input(
      type({
        session_id: 'string',
        'acquiring_channel?': type("'ECOMMERCE' | 'IN_STORE' | 'TELESALES'").describe(
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        ),
        'attachment?': AttachmentSchema,
        'authorization_token?': type('string').describe('Authorization token.'),
        'billing_address?': AddressSchema,
        'client_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Token to be passed to the JS client'),
        'custom_payment_method_ids?': type('string[]').describe(
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
        ),
        'customer?': CustomerSchema,
        'design?': type('string').describe(
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
        ),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Session expiration date'),
        'intent?': type("'buy' | 'tokenize' | 'buy_and_tokenize'").describe(
          'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
        ),
        'locale?': type('string')
          .and(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
          .describe(
            'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
          ),
        'merchant_data?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
          .describe(
            'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
          ),
        'merchant_reference1?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe("Used for storing merchant's internal order number or other reference."),
        'merchant_reference2?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
          ),
        'merchant_urls?': MerchantUrlsSchema,
        'options?': OptionsSchema,
        'order_amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
          ),
        'order_lines?': type(type(OrderLineSchema).array())
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
          ),
        'order_tax_amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
          ),
        'payment_method_categories?': type(PaymentMethodCategorySchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Available payment method categories'),
        'purchase_country?': type('string')
          .and(/^[A-Za-z]{2,2}$/)
          .describe(
            'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
          ),
        'purchase_currency?': type('string')
          .and(/^[A-Za-z]{3,3}$/)
          .describe(
            'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
          ),
        'shipping_address?': AddressSchema,
        'status?': type("'complete' | 'incomplete'").describe(
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
