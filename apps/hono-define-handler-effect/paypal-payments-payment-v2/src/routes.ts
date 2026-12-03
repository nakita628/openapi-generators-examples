import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const StandardHeaderSchemaSchema = Schema.String.check(
  Schema.isPattern(/^.*$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16000, {
    expected: 'a string of at most 16000 characters',
  }),
).annotate({
  description:
    'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
})

export type StandardHeaderSchema = Schema.Schema.Type<typeof StandardHeaderSchemaSchema>

export const EmailAddressSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 254, {
    expected: 'a string of at most 254 characters',
  }),
).annotate({
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type EmailAddress = Schema.Schema.Type<typeof EmailAddressSchema>

export const CardBrandSchema = Schema.Literals([
  'VISA',
  'MASTERCARD',
  'DISCOVER',
  'AMEX',
  'SOLO',
  'JCB',
  'STAR',
  'DELTA',
  'SWITCH',
  'MAESTRO',
  'CB_NATIONALE',
  'CONFIGOGA',
  'CONFIDIS',
  'ELECTRON',
  'CETELEM',
  'CHINA_UNION_PAY',
  'DINERS',
  'ELO',
  'HIPER',
  'HIPERCARD',
  'RUPAY',
  'GE',
  'SYNCHRONY',
  'EFTPOS',
  'CARTE_BANCAIRE',
  'STAR_ACCESS',
  'PULSE',
  'NYCE',
  'ACCEL',
  'UNKNOWN',
]).annotate({
  description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
})

export type CardBrand = Schema.Schema.Type<typeof CardBrandSchema>

export const EmailSchema = Schema.String.check(
  Schema.isPattern(
    /^.*(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\]).*$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 254, {
    expected: 'a string of at most 254 characters',
  }),
).annotate({
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const NetworkTransactionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/),
      Schema.makeFilter((input) => [...input].length >= 9, {
        expected: 'a string of at least 9 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description:
        'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]+$/),
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description:
        'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
    }),
  ),
  network: Schema.optionalKey(
    (() => {
      const M0 = CardBrandSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Name of the card network through which the transaction was routed.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  acquirer_reference_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description:
        'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
    }),
  ),
}).annotate({ description: 'Reference values used by the card network to identify a transaction.' })

export type NetworkTransaction = Schema.Schema.Type<typeof NetworkTransactionSchema>

export const CurrencyCodeSchema = Schema.String.check(
  Schema.isPattern(/^[\S\s]*$/),
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const MoneySchema = Schema.Struct({
  currency_code: CurrencyCodeSchema,
  value: Schema.String.check(
    Schema.isPattern(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({
    description:
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
  }),
}).annotate({
  description:
    'The currency and amount for a financial transaction, such as a balance or payment due.',
})

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 20, {
    expected: 'a string of at least 20 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const CountryCode2Schema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode2 = Schema.Schema.Type<typeof CountryCode2Schema>

export const Phone2Schema = Schema.Struct({
  country_code: Schema.String.check(
    Schema.isPattern(/^[0-9]{1,3}?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({
    description:
      'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
  }),
  national_number: Schema.String.check(
    Schema.isPattern(/^[0-9]{1,14}?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 14, {
      expected: 'a string of at most 14 characters',
    }),
  ).annotate({
    description:
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
  }),
  extension_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{1,15}?$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: 'The extension number.' }),
  ),
}).annotate({
  description:
    'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
})

export type Phone2 = Schema.Schema.Type<typeof Phone2Schema>

export const DiscountWithBreakdownSchema = (() => {
  const M0 = MoneySchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
})

export type DiscountWithBreakdown = Schema.Schema.Type<typeof DiscountWithBreakdownSchema>

export const AmountBreakdownSchema = Schema.Struct({
  item_total: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The subtotal for all items. Required if the request includes `purchase_units[].items[].unit_amount`. Must equal the sum of `(items[].unit_amount * items[].quantity)` for all items. <code>item_total.value</code> can not be a negative number.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  shipping: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The shipping fee for all items within a given `purchase_unit`. <code>shipping.value</code> can not be a negative number.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  handling: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The handling fee for all items within a given `purchase_unit`. <code>handling.value</code> can not be a negative number.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  tax_total: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total tax for all items. Required if the request includes `purchase_units.items.tax`. Must equal the sum of `(items[].tax * items[].quantity)` for all items. <code>tax_total.value</code> can not be a negative number.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  insurance: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The insurance fee for all items within a given `purchase_unit`. <code>insurance.value</code> can not be a negative number.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  shipping_discount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The shipping discount for all items within a given `purchase_unit`. <code>shipping_discount.value</code> can not be a negative number.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  discount: Schema.optionalKey(
    (() => {
      const M0 = DiscountWithBreakdownSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The discount for all items within a given `purchase_unit`. <code>discount.value</code> can not be a negative number.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
})

export type AmountBreakdown = Schema.Schema.Type<typeof AmountBreakdownSchema>

export const AmountWithBreakdownSchema = (() => {
  const M0 = MoneySchema
  const M1 = Schema.Struct({ breakdown: Schema.optionalKey(AmountBreakdownSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
})

export type AmountWithBreakdown = Schema.Schema.Type<typeof AmountWithBreakdownSchema>

export const AccountId2Schema = Schema.String.check(
  Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
  Schema.makeFilter((input) => [...input].length === 13, { expected: 'a string of 13 characters' }),
).annotate({ description: 'The account identifier for a PayPal account.' })

export type AccountId2 = Schema.Schema.Type<typeof AccountId2Schema>

export const PayeeBaseSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailSchema
      const M1 = Schema.Unknown.annotate({ description: 'The email address of merchant.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  merchant_id: Schema.optionalKey(
    (() => {
      const M0 = AccountId2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The encrypted PayPal account ID of the merchant.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
})

export type PayeeBase = Schema.Schema.Type<typeof PayeeBaseSchema>

export const PayeeSchema = (() => {
  const M0 = PayeeBaseSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
})

export type Payee = Schema.Schema.Type<typeof PayeeSchema>

export const LinkSchemaSchema = Schema.Struct({
  additionalItems: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Any additional items.' }),
  ),
  dependencies: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The dependencies.' }),
  ),
  items: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'An item.' })),
  definitions: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Definitions.' })),
  patternProperties: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The pattern properties.' }),
  ),
  properties: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'The properties.' })),
  allOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
      }),
  ),
  anyOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description:
          'An array of sub-schemas. The data must validate against one or more sub-schemas.',
      }),
  ),
  oneOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of sub-schemas. The data must validate against one sub-schema.',
      }),
  ),
  not: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Not.' })),
  links: Schema.optionalKey(
    Schema.Array(Schema.Struct({}).annotate({ description: 'A link.', readOnly: true }))
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({ description: 'An array of links.', readOnly: true }),
  ),
  fragmentResolution: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The fragment resolution.' }),
  ),
  media: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2147483647, {
            expected: 'a string of at most 2147483647 characters',
          }),
        ).annotate({
          description:
            'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
        }),
      ),
      binaryEncoding: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2147483647, {
            expected: 'a string of at most 2147483647 characters',
          }),
        ).annotate({
          description:
            'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
        }),
      ),
    }).annotate({ description: 'The media type and context-encoding scheme.' }),
  ),
  pathStart: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description: "To apply this schema to the instances' URIs, start the URIs with this value.",
    }),
  ),
}).annotate({ description: 'The request data or link target.' })

export type LinkSchema = Schema.Schema.Type<typeof LinkSchemaSchema>

export const LinkDescriptionSchema = Schema.Struct({
  href: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals([
      'GET',
      'POST',
      'PUT',
      'DELETE',
      'HEAD',
      'CONNECT',
      'OPTIONS',
      'PATCH',
    ]).annotate({ description: 'The HTTP method required to make the related call.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The link title.' }),
  ),
  mediaType: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
    }),
  ),
  encType: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('application/json')))
    .annotate({ description: 'The media type in which to submit the request data.' }),
  schema: Schema.optionalKey(
    (() => {
      const M0 = LinkSchemaSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The schema that describes the request data.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  targetSchema: Schema.optionalKey(
    (() => {
      const M0 = LinkSchemaSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The schema that describes the link target.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type LinkDescription = Schema.Schema.Type<typeof LinkDescriptionSchema>

export const ErrorDetailsSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The value of the field that caused the error.' }),
  ),
  location: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('body')))
    .annotate({
      description:
        'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    }),
  issue: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({ description: 'The unique, fine-grained application-level error code.' }),
  links: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = LinkDescriptionSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(4))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
        readOnly: true,
      }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    }),
  ),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = Schema.Schema.Type<typeof ErrorDetailsSchema>

export const ErrorSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({ description: 'The human-readable, unique name of the error.' }),
  message: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({ description: 'The message that describes the error.' }),
  debug_id: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
  details: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = ErrorDetailsSchema
        const M1 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({ description: 'An array of additional details about the error.' }),
  ),
  links: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = LinkDescriptionSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
        readOnly: true,
      }),
  ),
}).annotate({ description: 'The error details.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const AuthorizationStatusDetailsSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literals(['PENDING_REVIEW', 'DECLINED_BY_RISK_FRAUD_FILTERS']).annotate({
      description: 'The reason why the authorized status is `PENDING`.',
    }),
  ),
}).annotate({ description: 'The details of the authorized payment status.' })

export type AuthorizationStatusDetails = Schema.Schema.Type<typeof AuthorizationStatusDetailsSchema>

export const AuthorizationStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'CREATED',
      'CAPTURED',
      'DENIED',
      'PARTIALLY_CAPTURED',
      'VOIDED',
      'PENDING',
    ]).annotate({ description: 'The status for the authorized payment.', readOnly: true }),
  ),
  status_details: Schema.optionalKey(
    (() => {
      const M0 = AuthorizationStatusDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The details of the authorized order pending status.',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The status fields and status details for an authorized payment.' })

export type AuthorizationStatus = Schema.Schema.Type<typeof AuthorizationStatusSchema>

export const SellerProtectionSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE']).annotate({
      description:
        'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
      readOnly: true,
    }),
  ),
  dispute_categories: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION']).annotate({
        description: 'The condition that is covered for the transaction.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of conditions that are covered for the transaction.',
        readOnly: true,
      }),
  ),
}).annotate({
  description:
    'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
})

export type SellerProtection = Schema.Schema.Type<typeof SellerProtectionSchema>

export const LinkSchema2Schema = Schema.Struct({
  additionalItems: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Any additional items.' }),
  ),
  dependencies: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Any Dependencies.' }),
  ),
  items: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'An item.' })),
  definitions: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Definitions.' })),
  patternProperties: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The pattern properties.' }),
  ),
  properties: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Properties.' })),
  allOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
      }),
  ),
  anyOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description:
          'An array of sub-schemas. The data must validate against one or more sub-schemas.',
      }),
  ),
  oneOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of sub-schemas. The data must validate against one sub-schema.',
      }),
  ),
  not: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Not.' })),
  links: Schema.optionalKey(
    Schema.Array(Schema.Struct({}).annotate({ description: 'A link.', readOnly: true }))
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({ description: 'An array of links.', readOnly: true }),
  ),
  fragmentResolution: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The fragment resolution.' }),
  ),
  media: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2147483647, {
            expected: 'a string of at most 2147483647 characters',
          }),
        ).annotate({
          description:
            'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
        }),
      ),
      binaryEncoding: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2147483647, {
            expected: 'a string of at most 2147483647 characters',
          }),
        ).annotate({
          description:
            'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
        }),
      ),
    }).annotate({ description: 'The media type and context-encoding scheme.' }),
  ),
  pathStart: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description: "To apply this schema to the instances' URIs, start the URIs with this value.",
    }),
  ),
}).annotate({ description: 'The request data or link target.' })

export type LinkSchema2 = Schema.Schema.Type<typeof LinkSchema2Schema>

export const LinkDescription2Schema = Schema.Struct({
  href: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals([
      'GET',
      'POST',
      'PUT',
      'DELETE',
      'HEAD',
      'CONNECT',
      'OPTIONS',
      'PATCH',
    ]).annotate({ description: 'The HTTP method required to make the related call.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The link title.' }),
  ),
  mediaType: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
    }),
  ),
  encType: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('application/json')))
    .annotate({ description: 'The media type in which to submit the request data.' }),
  schema: Schema.optionalKey(
    (() => {
      const M0 = LinkSchema2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The schema that describes the request data.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  targetSchema: Schema.optionalKey(
    (() => {
      const M0 = LinkSchema2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The schema that describes the link target.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type LinkDescription2 = Schema.Schema.Type<typeof LinkDescription2Schema>

export const ActivityTimestampsSchema = Schema.Struct({
  create_time: Schema.optionalKey(
    (() => {
      const M0 = DateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The date and time when the transaction occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  update_time: Schema.optionalKey(
    (() => {
      const M0 = DateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The date and time when the transaction was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
})

export type ActivityTimestamps = Schema.Schema.Type<typeof ActivityTimestampsSchema>

export const AuthorizationSchema = (() => {
  const M0 = AuthorizationStatusSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description: 'The PayPal-generated ID for the authorized payment.',
        readOnly: true,
      }),
    ),
    amount: Schema.optionalKey(
      (() => {
        const M0 = AmountWithBreakdownSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The amount for this authorized payment.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    invoice_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        readOnly: true,
      }),
    ),
    custom_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
      }),
    ),
    network_transaction_reference: Schema.optionalKey(NetworkTransactionSchema),
    seller_protection: Schema.optionalKey(
      (() => {
        const M0 = SellerProtectionSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    expiration_time: Schema.optionalKey(
      (() => {
        const M0 = DateTimeSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The date and time when the authorized payment expires, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    links: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = LinkDescription2Schema
          const M1 = Schema.Unknown
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
    ),
  })
  const M2 = ActivityTimestampsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The authorized payment transaction.' })

export type Authorization = Schema.Schema.Type<typeof AuthorizationSchema>

export const RelatedIdsSchema = Schema.Struct({
  order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'Order ID related to the resource.' }),
  ),
  authorization_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'Authorization ID related to the resource.' }),
  ),
  capture_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'Capture ID related to the resource.' }),
  ),
}).annotate({ description: 'Identifiers related to a specific resource.' })

export type RelatedIds = Schema.Schema.Type<typeof RelatedIdsSchema>

export const SupplementaryDataSchema = Schema.Struct({
  related_ids: Schema.optionalKey(
    (() => {
      const M0 = RelatedIdsSchema
      const M1 = Schema.Unknown.annotate({ readOnly: true })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The supplementary data.' })

export type SupplementaryData = Schema.Schema.Type<typeof SupplementaryDataSchema>

export const Authorization2Schema = (() => {
  const M0 = AuthorizationSchema
  const M1 = Schema.Struct({
    supplementary_data: Schema.optionalKey(
      (() => {
        const M0 = SupplementaryDataSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    payee: Schema.optionalKey(
      (() => {
        const M0 = PayeeBaseSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The authorized payment transaction.' })

export type Authorization2 = Schema.Schema.Type<typeof Authorization2Schema>

export const SupplementaryPurchaseDataSchema = Schema.Struct({
  invoice_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.{1,127}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
    }),
  ),
  note_to_payer: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.{1,255}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
    }),
  ),
}).annotate({
  description:
    'The capture identification-related fields. Includes the invoice ID, custom ID, note to payer, and soft descriptor.',
})

export type SupplementaryPurchaseData = Schema.Schema.Type<typeof SupplementaryPurchaseDataSchema>

export const PlatformFeeSchema = Schema.Struct({
  amount: (() => {
    const M0 = MoneySchema
    const M1 = Schema.Unknown.annotate({ description: 'The fee for this transaction.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  payee: Schema.optionalKey(
    (() => {
      const M0 = PayeeBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The recipient of the fee for this transaction.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
})

export type PlatformFee = Schema.Schema.Type<typeof PlatformFeeSchema>

export const DisbursementModeSchema = Schema.Literals(['INSTANT', 'DELAYED'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('INSTANT')))
  .annotate({ description: 'The funds that are held on behalf of the merchant.' })

export type DisbursementMode = Schema.Schema.Type<typeof DisbursementModeSchema>

export const PaymentInstructionSchema = Schema.Struct({
  platform_fees: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = PlatformFeeSchema
        const M1 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
      .annotate({
        description:
          'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
      }),
  ),
  disbursement_mode: Schema.optionalKey(
    (() => {
      const M0 = DisbursementModeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The funds that are held payee by the marketplace/platform. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  payee_pricing_tier_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
    }),
  ),
  payee_receivable_fx_rate_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
    }),
  ),
}).annotate({
  description:
    'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
})

export type PaymentInstruction = Schema.Schema.Type<typeof PaymentInstructionSchema>

export const CaptureRequestSchema = (() => {
  const M0 = SupplementaryPurchaseDataSchema
  const M1 = Schema.Struct({
    amount: Schema.optionalKey(
      (() => {
        const M0 = MoneySchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The amount to capture. To capture a portion of the full authorized amount, specify an amount. If amount is not specified, the full authorized amount is captured. The amount must be a positive number and in the same currency as the authorization against which the payment is being captured.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    invoice_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 127, {
          expected: 'a string of at most 127 characters',
        }),
      ).annotate({
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
      }),
    ),
    final_capture: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
    }),
    payment_instruction: Schema.optionalKey(
      (() => {
        const M0 = PaymentInstructionSchema
        const M1 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    note_to_payer: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
      }),
    ),
    soft_descriptor: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 22, {
          expected: 'a string of at most 22 characters',
        }),
      ).annotate({ description: "The payment descriptor on the payer's account statement." }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'Captures either a portion or the full authorized amount of an authorized payment.',
})

export type CaptureRequest = Schema.Schema.Type<typeof CaptureRequestSchema>

export const CaptureStatusDetailsSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literals([
      'BUYER_COMPLAINT',
      'CHARGEBACK',
      'ECHECK',
      'INTERNATIONAL_WITHDRAWAL',
      'OTHER',
      'PENDING_REVIEW',
      'RECEIVING_PREFERENCE_MANDATES_MANUAL_ACTION',
      'REFUNDED',
      'TRANSACTION_APPROVED_AWAITING_FUNDING',
      'UNILATERAL',
      'VERIFICATION_REQUIRED',
      'DECLINED_BY_RISK_FRAUD_FILTERS',
    ]).annotate({
      description: 'The reason why the captured payment status is `PENDING` or `DENIED`.',
    }),
  ),
}).annotate({ description: 'The details of the captured payment status.' })

export type CaptureStatusDetails = Schema.Schema.Type<typeof CaptureStatusDetailsSchema>

export const CaptureStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'COMPLETED',
      'DECLINED',
      'PARTIALLY_REFUNDED',
      'PENDING',
      'REFUNDED',
      'FAILED',
    ]).annotate({ description: 'The status of the captured payment.', readOnly: true }),
  ),
  status_details: Schema.optionalKey(
    (() => {
      const M0 = CaptureStatusDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The details of the captured payment status.',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The status and status details of a captured payment.' })

export type CaptureStatus = Schema.Schema.Type<typeof CaptureStatusSchema>

export const ExchangeRateSchema = Schema.Struct({
  source_currency: Schema.optionalKey(
    (() => {
      const M0 = CurrencyCodeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The source currency from which to convert an amount.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  target_currency: Schema.optionalKey(
    (() => {
      const M0 = CurrencyCodeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The target currency to which to convert an amount.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
    }),
  ),
}).annotate({
  description:
    'The exchange rate that determines the amount to convert from one currency to another currency.',
  readOnly: true,
})

export type ExchangeRate = Schema.Schema.Type<typeof ExchangeRateSchema>

export const SellerReceivableBreakdownSchema = Schema.Struct({
  gross_amount: (() => {
    const M0 = MoneySchema
    const M1 = Schema.Unknown.annotate({
      description: 'The amount for this captured payment in the currency of the transaction.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  paypal_fee: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The applicable fee for this captured payment in the currency of the transaction.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  paypal_fee_in_receivable_currency: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The applicable fee for this captured payment in the receivable currency. Returned only in cases the fee is charged in the receivable currency. Example 'CNY'.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  net_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The net amount that the payee receives for this captured payment in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code> minus the <code>platform_fees</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  receivable_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The net amount that is credited to the payee's PayPal account. Returned only when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds. The amount is computed as <code>net_amount</code> times <code>exchange_rate</code>.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  exchange_rate: Schema.optionalKey(
    (() => {
      const M0 = ExchangeRateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The exchange rate that determines the amount that is credited to the payee's PayPal account. Returned when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  platform_fees: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = PlatformFeeSchema
        const M1 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
      .annotate({
        description:
          'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
      }),
  ),
}).annotate({
  description:
    'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
})

export type SellerReceivableBreakdown = Schema.Schema.Type<typeof SellerReceivableBreakdownSchema>

export const ProcessorResponseSchema = Schema.Struct({
  avs_code: Schema.optionalKey(
    Schema.Literals([
      'A',
      'B',
      'C',
      'D',
      'E',
      'F',
      'G',
      'I',
      'M',
      'N',
      'P',
      'R',
      'S',
      'U',
      'W',
      'X',
      'Y',
      'Z',
      'Null',
      '0',
      '1',
      '2',
      '3',
      '4',
    ]).annotate({
      description:
        'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
      readOnly: true,
    }),
  ),
  cvv_code: Schema.optionalKey(
    Schema.Literals([
      'E',
      'I',
      'M',
      'N',
      'P',
      'S',
      'U',
      'X',
      'All others',
      '0',
      '1',
      '2',
      '3',
      '4',
    ]).annotate({
      description:
        'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
      readOnly: true,
    }),
  ),
  response_code: Schema.optionalKey(
    Schema.Literals([
      '0000',
      '00N7',
      '0100',
      '0390',
      '0500',
      '0580',
      '0800',
      '0880',
      '0890',
      '0960',
      '0R00',
      '1000',
      '10BR',
      '1300',
      '1310',
      '1312',
      '1317',
      '1320',
      '1330',
      '1335',
      '1340',
      '1350',
      '1352',
      '1360',
      '1370',
      '1380',
      '1382',
      '1384',
      '1390',
      '1393',
      '5100',
      '5110',
      '5120',
      '5130',
      '5135',
      '5140',
      '5150',
      '5160',
      '5170',
      '5180',
      '5190',
      '5200',
      '5210',
      '5400',
      '5500',
      '5650',
      '5700',
      '5710',
      '5800',
      '5900',
      '5910',
      '5920',
      '5930',
      '5950',
      '6300',
      '7600',
      '7700',
      '7710',
      '7800',
      '7900',
      '8000',
      '8010',
      '8020',
      '8030',
      '8100',
      '8110',
      '8220',
      '9100',
      '9500',
      '9510',
      '9520',
      '9530',
      '9540',
      '9600',
      'PCNR',
      'PCVV',
      'PP06',
      'PPRN',
      'PPAD',
      'PPAB',
      'PPAE',
      'PPAG',
      'PPAI',
      'PPAR',
      'PPAU',
      'PPAV',
      'PPAX',
      'PPBG',
      'PPC2',
      'PPCE',
      'PPCO',
      'PPCR',
      'PPCT',
      'PPCU',
      'PPD3',
      'PPDC',
      'PPDI',
      'PPDV',
      'PPDT',
      'PPEF',
      'PPEL',
      'PPER',
      'PPEX',
      'PPFE',
      'PPFI',
      'PPFR',
      'PPFV',
      'PPGR',
      'PPH1',
      'PPIF',
      'PPII',
      'PPIM',
      'PPIT',
      'PPLR',
      'PPLS',
      'PPMB',
      'PPMC',
      'PPMD',
      'PPNC',
      'PPNL',
      'PPNM',
      'PPNT',
      'PPPH',
      'PPPI',
      'PPPM',
      'PPQC',
      'PPRE',
      'PPRF',
      'PPRR',
      'PPS0',
      'PPS1',
      'PPS2',
      'PPS3',
      'PPS4',
      'PPS5',
      'PPS6',
      'PPSC',
      'PPSD',
      'PPSE',
      'PPTE',
      'PPTF',
      'PPTI',
      'PPTR',
      'PPTT',
      'PPTV',
      'PPUA',
      'PPUC',
      'PPUE',
      'PPUI',
      'PPUP',
      'PPUR',
      'PPVC',
      'PPVE',
      'PPVT',
    ]).annotate({
      description: 'Processor response code for the non-PayPal payment processor errors.',
      readOnly: true,
    }),
  ),
  payment_advice_code: Schema.optionalKey(
    Schema.Literals([
      '01',
      '02',
      '03',
      '04',
      '21',
      '22',
      '24',
      '25',
      '26',
      '27',
      '28',
      '29',
      '30',
      '40',
      '43',
    ]).annotate({
      description:
        'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The processor response information for payment requests, such as direct credit card transactions.',
})

export type ProcessorResponse = Schema.Schema.Type<typeof ProcessorResponseSchema>

export const CaptureSchema = (() => {
  const M0 = CaptureStatusSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description: 'The PayPal-generated ID for the captured payment.',
        readOnly: true,
      }),
    ),
    amount: Schema.optionalKey(
      (() => {
        const M0 = AmountWithBreakdownSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The amount for this captured payment.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    invoice_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        readOnly: true,
      }),
    ),
    custom_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
      }),
    ),
    network_transaction_reference: Schema.optionalKey(NetworkTransactionSchema),
    seller_protection: Schema.optionalKey(
      (() => {
        const M0 = SellerProtectionSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    final_capture: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
      readOnly: true,
    }),
    seller_receivable_breakdown: Schema.optionalKey(
      (() => {
        const M0 = SellerReceivableBreakdownSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    disbursement_mode: Schema.optionalKey(DisbursementModeSchema),
    links: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = LinkDescription2Schema
          const M1 = Schema.Unknown
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
    ),
    processor_response: Schema.optionalKey(
      (() => {
        const M0 = ProcessorResponseSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'An object that provides additional processor information for a direct credit card transaction.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const M2 = ActivityTimestampsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A captured payment.' })

export type Capture = Schema.Schema.Type<typeof CaptureSchema>

export const Capture2Schema = (() => {
  const M0 = CaptureSchema
  const M1 = Schema.Struct({
    supplementary_data: Schema.optionalKey(
      (() => {
        const M0 = SupplementaryDataSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'An object that provides supplementary/additional data related to a payment transaction.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    payee: Schema.optionalKey(
      (() => {
        const M0 = PayeeBaseSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A captured payment.' })

export type Capture2 = Schema.Schema.Type<typeof Capture2Schema>

export const ReauthorizeRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The amount to reauthorize for an authorized payment.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'Reauthorizes an authorized PayPal account payment, by ID. To ensure that funds are still available, reauthorize a payment after its initial three-day honor period expires. You can reauthorize a payment only once from days four to 29.<br/><br/>If 30 days have transpired since the date of the original authorization, you must create an authorized payment instead of reauthorizing the original authorized payment.<br/><br/>A reauthorized payment itself has a new honor period of three days.<br/><br/>You can reauthorize an authorized payment once. The allowed amount depends on context and geography, for example in US it is up to 115% of the original authorized amount, not to exceed an increase of $75 USD.<br/><br/>Supports only the `amount` request parameter.',
})

export type ReauthorizeRequest = Schema.Schema.Type<typeof ReauthorizeRequestSchema>

export const PaymentInstruction2Schema = Schema.Struct({
  platform_fees: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = PlatformFeeSchema
        const M1 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
      .annotate({
        description:
          'Specifies the amount that the API caller will contribute to the refund being processed. The amount needs to be lower than platform_fees amount originally captured or the amount that is remaining if multiple refunds have been processed. This field is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
      }),
  ),
}).annotate({
  description:
    'Any additional payments instructions during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
})

export type PaymentInstruction2 = Schema.Schema.Type<typeof PaymentInstruction2Schema>

export const RefundRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  custom_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  note_to_payer: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
    }),
  ),
  payment_instruction: Schema.optionalKey(
    (() => {
      const M0 = PaymentInstruction2Schema
      const M1 = Schema.Unknown.annotate({
        description:
          'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'Refunds a captured payment, by ID. For a full refund, include an empty request body. For a partial refund, include an <code>amount</code> object in the request body.',
})

export type RefundRequest = Schema.Schema.Type<typeof RefundRequestSchema>

export const RefundStatusDetailsSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literal('ECHECK').annotate({
      description: 'The reason why the refund has the `PENDING` or `FAILED` status.',
    }),
  ),
}).annotate({ description: 'The details of the refund status.' })

export type RefundStatusDetails = Schema.Schema.Type<typeof RefundStatusDetailsSchema>

export const RefundStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['CANCELLED', 'FAILED', 'PENDING', 'COMPLETED']).annotate({
      description: 'The status of the refund.',
      readOnly: true,
    }),
  ),
  status_details: Schema.optionalKey(
    (() => {
      const M0 = RefundStatusDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The details of the refund status.',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The refund status with details.' })

export type RefundStatus = Schema.Schema.Type<typeof RefundStatusSchema>

export const NetAmountBreakdownItemSchema = Schema.Struct({
  payable_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description: "The net amount debited from the merchant's PayPal account.",
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  converted_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The converted payable amount.',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  exchange_rate: Schema.optionalKey(
    (() => {
      const M0 = ExchangeRateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The exchange rate that determines the amount that was debited from the merchant's PayPal account.",
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
})

export type NetAmountBreakdownItem = Schema.Schema.Type<typeof NetAmountBreakdownItemSchema>

export const RefundSchema = (() => {
  const M0 = RefundStatusSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({ description: 'The PayPal-generated ID for the refund.', readOnly: true }),
    ),
    amount: Schema.optionalKey(
      (() => {
        const M0 = MoneySchema
        const M1 = Schema.Unknown.annotate({
          description: 'The amount that the payee refunded to the payer.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    invoice_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        readOnly: true,
      }),
    ),
    custom_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9-_.,]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
      }),
    ),
    acquirer_reference_number: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ).annotate({
        description:
          'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
      }),
    ),
    note_to_payer: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description:
          "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
        readOnly: true,
      }),
    ),
    seller_payable_breakdown: Schema.optionalKey(
      Schema.Struct({
        gross_amount: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description: 'The amount that the payee refunded to the payer.',
              readOnly: true,
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
        paypal_fee: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                'The PayPal fee that was refunded to the payer in the currency of the transaction. This fee might not match the PayPal fee that the payee paid when the payment was captured.',
              readOnly: true,
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
        paypal_fee_in_receivable_currency: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                "The PayPal fee that was refunded to the payer in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
              readOnly: true,
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
        net_amount: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                "The net amount that the payee's account is debited in the transaction currency. The net amount is calculated as <code>gross_amount</code> minus <code>paypal_fee</code> minus <code>platform_fees</code>.",
              readOnly: true,
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
        net_amount_in_receivable_currency: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                "The net amount that the payee's account is debited in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
              readOnly: true,
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
        platform_fees: Schema.optionalKey(
          Schema.Array(
            (() => {
              const M0 = PlatformFeeSchema
              const M1 = Schema.Unknown
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          )
            .check(Schema.isMinLength(0), Schema.isMaxLength(1))
            .annotate({
              description:
                'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
            }),
        ),
        net_amount_breakdown: Schema.optionalKey(
          Schema.Array(
            (() => {
              const M0 = NetAmountBreakdownItemSchema
              const M1 = Schema.Unknown
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          )
            .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
            .annotate({
              description:
                'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
              readOnly: true,
            }),
        ),
        total_refunded_amount: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                'The total amount refunded from the original capture to date. For example, if a payer makes a $100 purchase and was refunded $20 a week ago and was refunded $30 in this refund, the `gross_amount` is $30 for this refund and the `total_refunded_amount` is $50.',
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      }).annotate({ description: 'The breakdown of the refund.', readOnly: true }),
    ),
    payer: Schema.optionalKey(
      (() => {
        const M0 = PayeeBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The details associated with the merchant for this transaction.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    links: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = LinkDescription2Schema
          const M1 = Schema.Unknown
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
    ),
  }).annotate({
    description:
      'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
  })
  const M2 = ActivityTimestampsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The refund information.' })

export type Refund = Schema.Schema.Type<typeof RefundSchema>

export const GuidSchema = Schema.String.check(
  Schema.isPattern(/^[A-Za-z0-9-{}(),]*$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 68, {
    expected: 'a string of at most 68 characters',
  }),
).annotate({ description: 'A Globally Unique Identifier (GUID) value.' })

export type Guid = Schema.Schema.Type<typeof GuidSchema>

export const FindEligibleMethodsRequestCustomerChannelSchema = Schema.Struct({
  browser_type: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-zA-Z_,. -]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'The browser used by the customer. Example: Safari, Chrome, etc.' }),
  ),
  client_os: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-zA-Z_,. -]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({
      description:
        'The operating system on the device used by the customer. Example: iOS 16.5, Android 30, etc.',
    }),
  ),
  device_type: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-zA-Z_,. -]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({
      description:
        'The type of device used by the customer. Example: Mobile, Desktop, Tablet, etc.',
    }),
  ),
}).annotate({ description: 'Channel through which the request is being posted.' })

export type FindEligibleMethodsRequestCustomerChannel = Schema.Schema.Type<
  typeof FindEligibleMethodsRequestCustomerChannelSchema
>

export const FindEligibleMethodsRequestCustomerSchema = Schema.Struct({
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description:
          'Country from which the customer is purchasing products/services from the merchant/partner. Result will factor in local payment methods that are available in the country mentioned. Value should be in the 2-character ISO 3166-1 code format.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  channel: Schema.optionalKey(
    (() => {
      const M0 = FindEligibleMethodsRequestCustomerChannelSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Channel through which the request is being posted. This object intends to collect information such as browser, operating system, device of the buyer. If both channel and User-Agent header are passed, data passed in the channel object takes precedence and User-Agent header will be used for information not provided in channel object.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description: "The unique ID for a customer in merchant's or partner's system of records.",
    }),
  ),
  email: Schema.optionalKey(EmailAddressSchema),
  phone: Schema.optionalKey(
    (() => {
      const M0 = Phone2Schema
      const M1 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Customer who is making a purchase from the merchant/partner.' })

export type FindEligibleMethodsRequestCustomer = Schema.Schema.Type<
  typeof FindEligibleMethodsRequestCustomerSchema
>

export const EligibilityPurchaseUnitRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(AmountWithBreakdownSchema),
  payee: Schema.optionalKey(PayeeSchema),
}).annotate({ description: 'Purchase unit for payment eligibility.' })

export type EligibilityPurchaseUnitRequest = Schema.Schema.Type<
  typeof EligibilityPurchaseUnitRequestSchema
>

export const PaymentMethodSchema = Schema.Literals([
  'PAYPAL',
  'VENMO',
  'PAYPAL_CREDIT',
  'PAYPAL_PAY_LATER',
]).annotate({ description: 'Set of unique payment methods.' })

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const FindEligibleMethodsRequestPreferencesSchema = Schema.Struct({
  payment_flow: Schema.optionalKey(
    Schema.Literals([
      'ONE_TIME_PAYMENT',
      'RECURRING_PAYMENT',
      'VAULT_WITH_PAYMENT',
      'VAULT_WITHOUT_PAYMENT',
    ]).annotate({
      description:
        'This field specifies the payment flow, expected to provide a hint about which payment action the customer is intending to perform.',
    }),
  ),
  include_account_details: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If this value is set to true, response will include confirmation if the customer has PayPal and/or Venmo accounts if they are eligible payment methods. Value defaults to false.',
  }),
  include_vault_tokens: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If this value is set to true, response will include vaulted token information if the eligible funding source has any instrument vaulted for the customer. Value defaults to false.',
  }),
  payment_source_constraint: Schema.optionalKey(
    Schema.Struct({
      constraint_type: Schema.Literals(['INCLUDE', 'EXCLUDE']).annotate({
        description:
          'Constraint type defines whether given payment sources needs to be included or excluded.',
      }),
      payment_sources: Schema.Array(PaymentMethodSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(75))
        .annotate({
          description:
            'Set of unique payment methods that will be included/excluded for eligibility assessment.',
        }),
    }).annotate({
      description:
        'Payment source constraint defines the payment methods that needs to be included/excluded for eligibility assessment. If not passed, all payment methods will be assessed for eligibility.',
    }),
  ),
}).annotate({ description: 'Preferences of merchant/partner consuming the API.' })

export type FindEligibleMethodsRequestPreferences = Schema.Schema.Type<
  typeof FindEligibleMethodsRequestPreferencesSchema
>

export const FindEligibleMethodsRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(FindEligibleMethodsRequestCustomerSchema),
  purchase_units: Schema.optionalKey(
    Schema.Array(EligibilityPurchaseUnitRequestSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(10))
      .annotate({ description: 'Array of purchase units.' }),
  ),
  preferences: Schema.optionalKey(FindEligibleMethodsRequestPreferencesSchema),
}).annotate({ description: 'Request to get list of eligible payment methods.' })

export type FindEligibleMethodsRequest = Schema.Schema.Type<typeof FindEligibleMethodsRequestSchema>

export const CreditProductButtonCodeSchema = Schema.Literals([
  'CREDIT',
  'PAYLATER',
  'PAY_IN_3',
  'PAY_IN_4',
]).annotate({
  description:
    'The button code corresponding to a particular product or set of products. The values followed are defined by the SDK team.',
})

export type CreditProductButtonCode = Schema.Schema.Type<typeof CreditProductButtonCodeSchema>

export const PaymentMethodCommonSchema = Schema.Struct({
  can_be_vaulted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Indicates if the payment method can be vaulted or not. A true value indicates the payment method can be vaulted using our vaults product. If false, vaulting is not currently supported for this payment method.',
  }),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: "Returns a country_code which is derived from the buyer's country.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  product_code: Schema.optionalKey(
    (() => {
      const M0 = CreditProductButtonCodeSchema
      const M1 = Schema.Unknown.annotate({ description: 'Returns a product code.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Common response fields for all payment methods.' })

export type PaymentMethodCommon = Schema.Schema.Type<typeof PaymentMethodCommonSchema>

export const PaymentMethodEligibleInPaypalNetworkSchema = Schema.Boolean.annotate({
  description:
    'Flag that indicates if the customer is in the PayPal network. This value will be included in the response if the include_account_details flag is set to "true" in the API request.',
})

export type PaymentMethodEligibleInPaypalNetwork = Schema.Schema.Type<
  typeof PaymentMethodEligibleInPaypalNetworkSchema
>

export const PaypalSchema = (() => {
  const M0 = PaymentMethodCommonSchema
  const M1 = Schema.Struct({
    eligible_in_paypal_network: Schema.optionalKey(PaymentMethodEligibleInPaypalNetworkSchema),
    recommended: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
    }),
    recommended_priority: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(3),
      ).annotate({
        description:
          'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Response for PayPal.' })

export type Paypal = Schema.Schema.Type<typeof PaypalSchema>

export const VenmoSchema = (() => {
  const M0 = PaymentMethodCommonSchema
  const M1 = Schema.Struct({
    eligible_in_paypal_network: Schema.optionalKey(PaymentMethodEligibleInPaypalNetworkSchema),
    recommended: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
    }),
    recommended_priority: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(3),
      ).annotate({
        description:
          'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Response for Venmo.' })

export type Venmo = Schema.Schema.Type<typeof VenmoSchema>

export const PaymentMethodsSchema = Schema.Struct({
  paypal: Schema.optionalKey(
    (() => {
      const M0 = PaypalSchema
      const M1 = Schema.Unknown.annotate({ description: 'PayPal payment method.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  venmo: Schema.optionalKey(
    (() => {
      const M0 = VenmoSchema
      const M1 = Schema.Unknown.annotate({ description: 'Venmo payment method.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  paypal_credit: Schema.optionalKey(
    (() => {
      const M0 = PaymentMethodCommonSchema
      const M1 = Schema.Unknown.annotate({ description: 'PayPal Credit payment method.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  paypal_pay_later: Schema.optionalKey(
    (() => {
      const M0 = PaymentMethodCommonSchema
      const M1 = Schema.Unknown.annotate({ description: 'PayPal Pay Later payment method.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'List of payment methods.' })

export type PaymentMethods = Schema.Schema.Type<typeof PaymentMethodsSchema>

export const PayerBaseSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailSchema
      const M1 = Schema.Unknown.annotate({ description: 'The email address of the payer.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  payer_id: Schema.optionalKey(
    (() => {
      const M0 = AccountId2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The PayPal-assigned ID for the payer.',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'The customer who approves and pays for the order. The customer is also known as the payer.',
})

export type PayerBase = Schema.Schema.Type<typeof PayerBaseSchema>

export const VenmoPaymentTokenInfoSchema = Schema.Struct({
  user_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The Venmo username, as chosen by the user.' }),
  ),
}).annotate({ description: 'Payment Token info for Venmo payment source.' })

export type VenmoPaymentTokenInfo = Schema.Schema.Type<typeof VenmoPaymentTokenInfoSchema>

export const PaymentTokenSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 7, {
        expected: 'a string of at least 7 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({ description: 'The PayPal-generated ID for the vault token.' }),
  ),
  payment_source: Schema.optionalKey(
    Schema.Struct({
      paypal: Schema.optionalKey(
        (() => {
          const M0 = PayerBaseSchema
          const M1 = Schema.Unknown
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      venmo: Schema.optionalKey(VenmoPaymentTokenInfoSchema),
    }).annotate({ description: 'The vaulted payment method details.' }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkDescriptionSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(32))
      .annotate({
        description: 'An array of related [HATEOAS links](/api/rest/responses/#hateoas).',
        readOnly: true,
      }),
  ),
}).annotate({ description: 'Vaulted instrument for a payment-method.' })

export type PaymentToken = Schema.Schema.Type<typeof PaymentTokenSchema>

export const FindEligibleMethodsResponseSchema = Schema.Struct({
  eligible_methods: Schema.optionalKey(
    (() => {
      const M0 = PaymentMethodsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of payment methods that are eligible.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  payment_tokens: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = PaymentTokenSchema
        const M1 = Schema.Unknown.annotate({ description: 'Payment Token.' })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(64))
      .annotate({
        description:
          'Payment tokens for vaulted instruments, if available. This object will be included only if include_vault_tokens is set to true in the request.',
      }),
  ),
}).annotate({
  description: 'Eligible payment methods along with applicable vault tokens, if requested.',
})

export type FindEligibleMethodsResponse = Schema.Schema.Type<
  typeof FindEligibleMethodsResponseSchema
>

export const PaypalRequestIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^.*$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 10000, {
    expected: 'a string of at most 10000 characters',
  }),
).annotate({ description: 'A unique ID identifying the request header for idempotency purposes.' })
export const AuthorizationParamsSchema = StandardHeaderSchemaSchema
export const PaypalAuthAssertionParamsSchema = Schema.String.check(
  Schema.isPattern(/^.*$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 10000, {
    expected: 'a string of at most 10000 characters',
  }),
).annotate({
  description:
    'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
})
export const UserAgentParamsSchema = StandardHeaderSchemaSchema
export const PaypalClientMetadataIdParamsSchema = GuidSchema

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'OAuth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://api-m.paypal.com/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/payments/payment/authcapture':
          'Permission to do non-real time payments like capture on authorization',
        'https://uri.paypal.com/services/payments/refund':
          'Permission to initiate a refund on a capture transaction',
        'https://uri.paypal.com/services/payments/non-referenced-credit':
          'Permission to initiate non referenced credit',
        'https://uri.paypal.com/services/payments/realtimepayment':
          'Permission to do any real time payment, with support for sale/authorize/order intents',
        'https://uri.paypal.com/services/payments/reversepayment':
          'Permission to do any reverse payment',
        'https://uri.paypal.com/services/payments/payments-ready':
          'Permission to get information about payment readiness.',
        'Braintree:PaymentsReady': 'Permission to call PaymentsReady via BrainTree SDK.',
        'https://uri.paypal.com/services/payments/client-payments-eligibility':
          "Permission to get information about merchant's eligible payment methods.",
      },
    },
  },
}

export const DefaultResponseResponse = {
  description: 'Default response.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: 'Default response.',
          description: 'Example catch all response, should not be encountered in practice.',
          value: {
            name: 'INTERNAL_SERVER_ERROR',
            debug_id: 'b1d1f06c7246c',
            message: 'An internal server error has occurred.',
          },
        },
      },
    },
  },
}
export const _401ErrorResponseResponse = {
  description: 'Unauthorized.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: "Generic 'Unauthorized' error.",
          description: 'Example response for unauthorized request.',
          value: {
            name: 'AUTHENTICATION_FAILURE',
            debug_id: 'b1d1f06c7246c',
            message:
              'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
          },
        },
      },
    },
  },
}
export const _403ErrorResponseResponse = {
  description: 'Forbidden.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: "Generic 'Forbidden' error.",
          description: 'Example response for a forbidden request.',
          value: {
            name: 'NOT_AUTHORIZED',
            debug_id: 'b1d1f06c7246c',
            message: 'Authorization failed due to insufficient permissions.',
          },
        },
      },
    },
  },
}
export const _404ErrorResponseResponse = {
  description: 'Not Found.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: "Generic 'Not Found' error.",
          description: 'Example response for a request to a resource that does not exist.',
          value: {
            name: 'RESOURCE_NOT_FOUND',
            debug_id: 'b1d1f06c7246c',
            message: 'The specified resource does not exist.',
          },
        },
      },
    },
  },
}
export const _500ErrorResponseResponse = {
  description: 'Internal Server Error.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: 'Generic internal server error.',
          description:
            'Example response for a request that fails for reasons internal to the server.',
          value: {
            name: 'INTERNAL_SERVER_ERROR',
            debug_id: 'b1d1f06c7246c',
            message: 'An internal server error has occurred.',
          },
        },
      },
    },
  },
}
export const _204ResponseResponse = { description: 'No Content.' }

export const AuthorizationCreatedCallback = {
  'authorizations/{$request.path.authorization_id}': {
    post: {
      summary: 'Authorization created notification',
      description: 'Notification sent when the authorization is created.',
      operationId: 'authorizations.created.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The ID of the webhook event notification.' }),
              ),
              event_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the event.' }),
              ),
              create_time: Schema.optionalKey(
                DateTimeSchema.annotate({
                  description: 'The date and time when the webhook event notification was created.',
                }),
              ),
              resource_type: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description:
                    'The name of the resource related to the webhook notification event.',
                }),
              ),
              resource_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the resource.' }),
              ),
              event_type: Schema.optionalKey(
                Schema.Literal('PAYMENT.AUTHORIZATION.CREATED').annotate({
                  description: 'The event that triggered the webhook event notification.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ).annotate({ description: 'A summary description for the event notification.' }),
              ),
              resource: Schema.optionalKey(Authorization2Schema),
              links: Schema.optionalKey(
                Schema.Array(LinkDescription2Schema)
                  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of request-related HATEOAS links.' }),
              ),
            }).annotate({ description: 'Webhook event notification for authorization created.' }),
            examples: {
              authorization_created: {
                summary: 'Authorization created event',
                description: 'Webhook notification when the authorization is created.',
                value: {
                  id: 'WH-5VE77420C3914002P-5G649181HP975980P',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:00:21.590Z',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.AUTHORIZATION.CREATED',
                  summary: 'A successful payment authorization was created for $ 10.0 USD',
                  resource: {
                    amount: { value: '10.00', currency_code: 'USD' },
                    seller_protection: {
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                      status: 'ELIGIBLE',
                    },
                    supplementary_data: { related_ids: { order_id: '91A92299SF4077927' } },
                    update_time: '2022-10-27T22:00:17Z',
                    create_time: '2022-10-27T22:00:17Z',
                    expiration_time: '2022-11-25T22:00:17Z',
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823',
                      },
                      {
                        method: 'POST',
                        rel: 'capture',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/capture',
                      },
                      {
                        method: 'POST',
                        rel: 'void',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/void',
                      },
                      {
                        method: 'POST',
                        rel: 'reauthorize',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/reauthorize',
                      },
                    ],
                    id: '91T13242G72341823',
                    status: 'CREATED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-5VE77420C3914002P-5G649181HP975980P',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-5VE77420C3914002P-5G649181HP975980P/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CaptureCompletedCallback = {
  'captures/{$request.path.capture_id}': {
    post: {
      summary: 'Capture completed notification',
      description: 'Notification sent when the capture is completed.',
      operationId: 'captures.completed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The ID of the webhook event notification.' }),
              ),
              event_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the event.' }),
              ),
              create_time: Schema.optionalKey(
                DateTimeSchema.annotate({
                  description: 'The date and time when the webhook event notification was created.',
                }),
              ),
              resource_type: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description:
                    'The name of the resource related to the webhook notification event.',
                }),
              ),
              resource_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the resource.' }),
              ),
              event_type: Schema.optionalKey(
                Schema.Literal('PAYMENT.CAPTURE.COMPLETED').annotate({
                  description: 'The event that triggered the webhook event notification.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ).annotate({ description: 'A summary description for the event notification.' }),
              ),
              resource: Schema.optionalKey(Capture2Schema),
              links: Schema.optionalKey(
                Schema.Array(LinkDescription2Schema)
                  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of request-related HATEOAS links.' }),
              ),
            }).annotate({ description: 'Webhook event notification for capture completed.' }),
            examples: {
              capture_completed: {
                summary: 'Capture completed event',
                description: 'Webhook notification when the capture is completed.',
                value: {
                  id: 'WH-152442318H6474839-1HN0997948621344U',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:32:49.870Z',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.COMPLETED',
                  summary: 'Payment completed for $ 10.0 USD',
                  resource: {
                    amount: { value: '10.00', currency_code: 'USD' },
                    seller_protection: {
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                      status: 'ELIGIBLE',
                    },
                    supplementary_data: { related_ids: { order_id: '28U14622MW998902M' } },
                    update_time: '2022-10-27T22:32:45Z',
                    create_time: '2022-10-27T22:32:45Z',
                    final_capture: true,
                    seller_receivable_breakdown: {
                      paypal_fee: { value: '0.84', currency_code: 'USD' },
                      gross_amount: { value: '10.00', currency_code: 'USD' },
                      net_amount: { value: '9.16', currency_code: 'USD' },
                    },
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E',
                      },
                      {
                        method: 'POST',
                        rel: 'refund',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E/refund',
                      },
                      {
                        method: 'GET',
                        rel: 'up',
                        href: 'https://api-m.paypal.com/v2/checkout/orders/28U14622MW998902M',
                      },
                    ],
                    id: '27C890397M291943E',
                    status: 'COMPLETED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-152442318H6474839-1HN0997948621344U',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-152442318H6474839-1HN0997948621344U/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CaptureDeclinedCallback = {
  'captures/{$request.path.capture_id}/declined': {
    post: {
      summary: 'Capture declined notification',
      description: 'Notification sent when capture for authorization is declined.',
      operationId: 'captures.declined.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The ID of the webhook event notification.' }),
              ),
              event_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the event.' }),
              ),
              create_time: Schema.optionalKey(
                DateTimeSchema.annotate({
                  description: 'The date and time when the webhook event notification was created.',
                }),
              ),
              resource_type: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description:
                    'The name of the resource related to the webhook notification event.',
                }),
              ),
              resource_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the resource.' }),
              ),
              event_type: Schema.optionalKey(
                Schema.Literal('PAYMENT.CAPTURE.DECLINED').annotate({
                  description: 'The event that triggered the webhook event notification.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ).annotate({ description: 'A summary description for the event notification.' }),
              ),
              resource: Schema.optionalKey(Capture2Schema),
              links: Schema.optionalKey(
                Schema.Array(LinkDescription2Schema)
                  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of request-related HATEOAS links.' }),
              ),
            }).annotate({ description: 'Webhook event notification for capture declined.' }),
            examples: {
              capture_declined: {
                summary: 'Capture declined event',
                description: 'Webhook notification when capture for authorization is declined.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972021E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.CAPTURE.DECLINED',
                  event_version: '1.0',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  summary: 'A payment capture for $ 50.0 USD was declined.',
                  resource: {
                    id: '40222075YX552741V',
                    status: 'DECLINED',
                    amount: { currency_code: 'USD', value: '50.00' },
                    final_capture: false,
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    disbursement_mode: 'INSTANT',
                    seller_receivable_breakdown: {
                      gross_amount: { currency_code: 'USD', value: '50.00' },
                      paypal_fee: { currency_code: 'USD', value: '2.24' },
                      net_amount: { currency_code: 'USD', value: '47.76' },
                    },
                    invoice_id: '1663785654',
                    supplementary_data: {
                      related_ids: {
                        order_id: '6AY135578D653613P',
                        authorization_id: '3U5721406T774122W',
                      },
                    },
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/40222075YX552741V',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/3U5721406T774122W',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972021E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972021E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CapturePendingKycIncompleteCallback = {
  'captures/{$request.path.capture_id}/pending': {
    post: {
      summary: 'Capture pending KYC incomplete notification',
      description:
        'Notification sent when capture a sale order for a merchant with incomplete KYC status, and the partner is enabled for Progressive Onboarding.',
      operationId: 'captures.pending.kyc_incomplete.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The ID of the webhook event notification.' }),
              ),
              event_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the event.' }),
              ),
              create_time: Schema.optionalKey(
                DateTimeSchema.annotate({
                  description: 'The date and time when the webhook event notification was created.',
                }),
              ),
              resource_type: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description:
                    'The name of the resource related to the webhook notification event.',
                }),
              ),
              resource_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the resource.' }),
              ),
              event_type: Schema.optionalKey(
                Schema.Literal('PAYMENT.CAPTURE.PENDING').annotate({
                  description: 'The event that triggered the webhook event notification.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ).annotate({ description: 'A summary description for the event notification.' }),
              ),
              resource: Schema.optionalKey(Capture2Schema),
              links: Schema.optionalKey(
                Schema.Array(LinkDescription2Schema)
                  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of request-related HATEOAS links.' }),
              ),
            }).annotate({
              description: 'Webhook event notification for capture pending due to incomplete KYC.',
            }),
            examples: {
              capture_pending_kyc_incomplete: {
                summary: 'Capture pending KYC incomplete event',
                description:
                  'Webhook notification when capture a sale order for a merchant with incomplete KYC status.',
                value: {
                  id: 'WH-36845715LW9646800-7FJ097926K9003132',
                  event_version: '1.0',
                  create_time: '2025-07-08T22:07:56.096Z',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.PENDING',
                  summary: 'Payment pending for $ 80.0 USD',
                  resource: {
                    id: '30N459334R4656637',
                    amount: { currency_code: 'USD', value: '80.00' },
                    final_capture: true,
                    seller_protection: { status: 'NOT_ELIGIBLE' },
                    disbursement_mode: 'INSTANT',
                    status: 'PENDING',
                    status_details: { reason: 'KYC_HOLD' },
                    processor_response: { avs_code: 'A', cvv_code: 'S', response_code: '0000' },
                    supplementary_data: { related_ids: { order_id: '9XF68199B43440616' } },
                    payee: { merchant_id: '972Y8QJUSCK3W' },
                    create_time: '2025-07-08T22:07:50Z',
                    update_time: '2025-07-08T22:07:50Z',
                    links: [
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/payments/captures/30N459334R4656637',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/payments/captures/30N459334R4656637/refund',
                        rel: 'refund',
                        method: 'POST',
                      },
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/checkout/orders/9XF68199B43440616',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                    network_transaction_reference: { id: '752835256460198', network: 'VISA' },
                  },
                  links: [
                    {
                      href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:14084/v1/notifications/webhooks-events/WH-36845715LW9646800-7FJ097926K9003132',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:14084/v1/notifications/webhooks-events/WH-36845715LW9646800-7FJ097926K9003132/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const AuthorizationVoidedCallback = {
  'authorizations/{$request.path.authorization_id}/void': {
    post: {
      summary: 'Authorization voided notification',
      description: 'Notification sent when the authorization is voided.',
      operationId: 'authorizations.voided.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The ID of the webhook event notification.' }),
              ),
              event_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the event.' }),
              ),
              create_time: Schema.optionalKey(
                DateTimeSchema.annotate({
                  description: 'The date and time when the webhook event notification was created.',
                }),
              ),
              resource_type: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description:
                    'The name of the resource related to the webhook notification event.',
                }),
              ),
              resource_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the resource.' }),
              ),
              event_type: Schema.optionalKey(
                Schema.Literal('PAYMENT.AUTHORIZATION.VOIDED').annotate({
                  description: 'The event that triggered the webhook event notification.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ).annotate({ description: 'A summary description for the event notification.' }),
              ),
              resource: Schema.optionalKey(Authorization2Schema),
              links: Schema.optionalKey(
                Schema.Array(LinkDescription2Schema)
                  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of request-related HATEOAS links.' }),
              ),
            }).annotate({ description: 'Webhook event notification for authorization voided.' }),
            examples: {
              authorization_voided: {
                summary: 'Authorization voided event',
                description: 'Webhook notification when the authorization is voided.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972020E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.AUTHORIZATION.VOIDED',
                  event_version: '1.0',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  summary: 'A payment authorization was voided',
                  resource: {
                    id: '3C679366HH908993F',
                    status: 'VOIDED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    supplementary_data: { related_ids: { order_id: '6AY135578D653613P' } },
                    expiration_time: '2022-10-20T18:40:22Z',
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const AuthorizationVoidedExpiredCallback = {
  'authorizations/{$request.path.authorization_id}/void-expired': {
    post: {
      summary: 'Authorization voided due to expiry notification',
      description: 'Notification sent when the authorization is voided due to expiry.',
      operationId: 'authorizations.voided.expired.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The ID of the webhook event notification.' }),
              ),
              event_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the event.' }),
              ),
              create_time: Schema.optionalKey(
                DateTimeSchema.annotate({
                  description: 'The date and time when the webhook event notification was created.',
                }),
              ),
              resource_type: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description:
                    'The name of the resource related to the webhook notification event.',
                }),
              ),
              resource_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the resource.' }),
              ),
              event_type: Schema.optionalKey(
                Schema.Literal('PAYMENT.AUTHORIZATION.VOIDED').annotate({
                  description: 'The event that triggered the webhook event notification.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ).annotate({ description: 'A summary description for the event notification.' }),
              ),
              resource: Schema.optionalKey(Authorization2Schema),
              links: Schema.optionalKey(
                Schema.Array(LinkDescription2Schema)
                  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of request-related HATEOAS links.' }),
              ),
            }).annotate({
              description: 'Webhook event notification for authorization voided due to expiry.',
            }),
            examples: {
              authorization_voided_expired: {
                summary: 'Authorization voided due to expiry event',
                description: 'Webhook notification when the authorization is voided due to expiry.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972020E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.AUTHORIZATION.VOIDED',
                  event_version: '1.0',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  summary: 'A payment authorization was expired',
                  resource: {
                    id: '3C679366HH908993F',
                    status: 'VOIDED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    supplementary_data: { related_ids: { order_id: '6AY135578D653613P' } },
                    expiration_time: '2022-10-20T18:40:22Z',
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CaptureRefundedCallback = {
  'captures/{$request.path.capture_id}/refunds': {
    post: {
      summary: 'Capture refunded notification',
      description: 'Notification sent when a capture is refunded.',
      operationId: 'captures.refunded.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The ID of the webhook event notification.' }),
              ),
              event_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the event.' }),
              ),
              create_time: Schema.optionalKey(
                DateTimeSchema.annotate({
                  description: 'The date and time when the webhook event notification was created.',
                }),
              ),
              resource_type: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description:
                    'The name of the resource related to the webhook notification event.',
                }),
              ),
              resource_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the resource.' }),
              ),
              event_type: Schema.optionalKey(
                Schema.Literal('PAYMENT.CAPTURE.REFUNDED').annotate({
                  description: 'The event that triggered the webhook event notification.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ).annotate({ description: 'A summary description for the event notification.' }),
              ),
              resource: Schema.optionalKey(RefundSchema),
              links: Schema.optionalKey(
                Schema.Array(LinkDescription2Schema)
                  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of request-related HATEOAS links.' }),
              ),
            }).annotate({ description: 'Webhook event notification for capture refunded.' }),
            examples: {
              capture_refunded: {
                summary: 'Capture refunded event',
                description: 'Webhook notification when a capture is refunded.',
                value: {
                  id: 'WH-3UE850097C805102A-18305212AB1299210',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:34:27.088Z',
                  resource_type: 'refund',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.REFUNDED',
                  summary: 'A $ 5.0 USD capture payment was refunded',
                  resource: {
                    seller_payable_breakdown: {
                      total_refunded_amount: { value: '5.00', currency_code: 'USD' },
                      paypal_fee: { value: '0.00', currency_code: 'USD' },
                      gross_amount: { value: '5.00', currency_code: 'USD' },
                      net_amount: { value: '5.00', currency_code: 'USD' },
                    },
                    amount: { value: '5.00', currency_code: 'USD' },
                    update_time: '2022-10-27T15:34:22-07:00',
                    create_time: '2022-10-27T15:34:22-07:00',
                    invoice_id: '1666910062',
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/refunds/3NG36268BJ600681V',
                      },
                      {
                        method: 'GET',
                        rel: 'up',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E',
                      },
                    ],
                    id: '3NG36268BJ600681V',
                    note_to_payer: 'Defective product',
                    status: 'COMPLETED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-3UE850097C805102A-18305212AB1299210',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-3UE850097C805102A-18305212AB1299210/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const RefundCompletedCallback = {
  'refunds/{$request.path.refund_id}': {
    post: {
      summary: 'Refund completed notification',
      description: 'Notification sent when non referenced credit request have been processed.',
      operationId: 'refunds.completed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The ID of the webhook event notification.' }),
              ),
              event_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the event.' }),
              ),
              create_time: Schema.optionalKey(
                DateTimeSchema.annotate({
                  description: 'The date and time when the webhook event notification was created.',
                }),
              ),
              resource_type: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description:
                    'The name of the resource related to the webhook notification event.',
                }),
              ),
              resource_version: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'The version of the resource.' }),
              ),
              event_type: Schema.optionalKey(
                Schema.Literal('PAYMENT.REFUND.COMPLETED').annotate({
                  description: 'The event that triggered the webhook event notification.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ).annotate({ description: 'A summary description for the event notification.' }),
              ),
              resource: Schema.optionalKey(RefundSchema),
              links: Schema.optionalKey(
                Schema.Array(LinkDescription2Schema)
                  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of request-related HATEOAS links.' }),
              ),
            }).annotate({ description: 'Webhook event notification for refund completed.' }),
            examples: {
              refund_completed: {
                summary: 'Refund completed event',
                description:
                  'Webhook notification when non referenced credit request have been processed.',
                value: {
                  id: 'WH-COC11055RA711503B-4YM959094A144403T',
                  create_time: '2019-12-05T21:21:49.000Z',
                  event_type: 'PAYMENT.REFUND.COMPLETED',
                  resource_type: 'refund',
                  resource_version: '2.0',
                  summary: 'Non Referenced Credit Completed',
                  resource: {
                    id: '1JU08902781691411',
                    amount: { value: '10.99', currency_code: 'USD' },
                    status: 'COMPLETED',
                    note_to_payer: 'Defective product',
                    seller_payable_breakdown: {
                      gross_amount: { value: '10.99', currency_code: 'USD' },
                      paypal_fee: { value: '0', currency_code: 'USD' },
                      net_amount: { value: '10.99', currency_code: 'USD' },
                      total_refunded_amount: { value: '10.99', currency_code: 'USD' },
                    },
                    create_time: '2019-11-18T11:24:19Z',
                    update_time: '2018-11-18T11:24:19Z',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api.paypal.com/v2/payments/refunds/1JU08902781691411',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api.paypal.com/v1/notifications/webhooks-events/WH-COC11055RA711503B-4YM959094A144403T',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api.paypal.com/v1/notifications/webhooks-events/WH-COC11055RA711503B-4YM959094A144403T/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                  event_version: '1.0',
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const VerificationVerifiedCallback = {
  'verifications/{$request.path.id}': {
    post: {
      summary: 'Payment verification verified notification',
      description: 'Notification sent when payment verification has been verified.',
      operationId: 'verifications.verified.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              context_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The context ID for the payment verification.' }),
              ),
              idempotent: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if the operation is idempotent.',
                }),
              ),
            }).annotate({
              description: 'Webhook event notification for payment verification verified.',
            }),
            examples: {
              verification_verified: {
                summary: 'Payment verification verified event',
                description: 'Webhook notification when payment verification has been verified.',
                value: {
                  context_id: '50K38686VU458603L',
                  payment: {
                    payment_id: '50K38686VU458603L',
                    status: 'COMPLETED',
                    intent: 'VERIFICATION',
                    payment_source: {
                      card: {
                        name: '**********',
                        expiry: '2029-02',
                        last_digits: '9107',
                        type: 'DEBIT',
                        bin_details: {
                          bin: '41252417',
                          issuing_bank: 'BPCE',
                          bin_country_code: 'FR',
                          products: [
                            'ELECTRONIC',
                            'GOLD',
                            'CONSUMER',
                            'NON_ELECTRONIC',
                            'CASH_WITHDRAWAL',
                          ],
                        },
                        available_networks: ['VISA'],
                        billing_address: {
                          address_line_1: '**********',
                          admin_area_2: '**********',
                          postal_code: '**********',
                          country_code: 'FR',
                        },
                      },
                    },
                    verification: {
                      verification_status: 'VERIFIED',
                      verification_id: '8P908649EK0538737',
                      network_transaction_reference: { id: '385195638562731', network: 'VISA' },
                    },
                    amount: { currency_code: 'EUR', value: '0.00' },
                    transaction_context: {},
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/payment/50K38686VU458603L',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.paypal.com/v2/payments/verification/8P908649EK0538737',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  idempotent: false,
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/payment',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const VerificationFailedCallback = {
  'verifications/{$request.path.id}/failed': {
    post: {
      summary: 'Payment verification failed notification',
      description: 'Notification sent when payment verification has failed.',
      operationId: 'verifications.failed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: Schema.Struct({
              context_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^.*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'The context ID for the payment verification.' }),
              ),
              idempotent: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if the operation is idempotent.',
                }),
              ),
            }).annotate({
              description: 'Webhook event notification for payment verification failed.',
            }),
            examples: {
              verification_failed: {
                summary: 'Payment verification failed event',
                description: 'Webhook notification when payment verification has failed.',
                value: {
                  context_id: '3DT72694M7836131K',
                  payment: {
                    payment_id: '3DT72694M7836131K',
                    status: 'COMPLETED',
                    intent: 'VERIFICATION',
                    payment_source: {
                      card: {
                        name: '**********',
                        expiry: '2029-02',
                        last_digits: '6514',
                        type: 'DEBIT',
                        bin_details: {
                          bin: '47666427',
                          issuing_bank: 'CAIXABANK SA',
                          bin_country_code: 'ES',
                          products: ['CONSUMER'],
                        },
                        available_networks: ['VISA'],
                        billing_address: {
                          address_line_1: '**********',
                          admin_area_2: '**********',
                          postal_code: '**********',
                          country_code: 'FR',
                        },
                      },
                    },
                    verification: {
                      verification_status: 'FAILED',
                      verification_id: '3Y969738N8657733W',
                    },
                    amount: { currency_code: 'EUR', value: '0.00' },
                    transaction_context: {},
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/payment/3DT72694M7836131K',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.paypal.com/v2/payments/verification/3Y969738N8657733W',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  idempotent: false,
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/payment',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}

export const getV2PaymentsAuthorizationsAuthorizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization_id: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Authorization2Schema),
})

export const postV2PaymentsAuthorizationsAuthorizationIdCaptureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization_id: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'paypal-request-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description: 'A unique ID identifying the request header for idempotency purposes.',
        }),
      ),
      prefer: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CaptureRequestSchema),
  response: Schema.toStandardSchemaV1(Capture2Schema),
})

export const postV2PaymentsAuthorizationsAuthorizationIdReauthorizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization_id: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'paypal-request-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description: 'A unique ID identifying the request header for idempotency purposes.',
        }),
      ),
      prefer: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReauthorizeRequestSchema),
  response: Schema.toStandardSchemaV1(Authorization2Schema),
})

export const postV2PaymentsAuthorizationsAuthorizationIdVoidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization_id: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
      'paypal-request-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description: 'A unique ID identifying the request header for idempotency purposes.',
        }),
      ),
      prefer: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Authorization2Schema),
})

export const getV2PaymentsCapturesCaptureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      capture_id: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(StandardHeaderSchemaSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Capture2Schema),
})

export const postV2PaymentsCapturesCaptureIdRefundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      capture_id: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'paypal-request-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description: 'A unique ID identifying the request header for idempotency purposes.',
        }),
      ),
      prefer: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RefundRequestSchema),
  response: Schema.toStandardSchemaV1(RefundSchema),
})

export const postV2PaymentsFindEligibleMethodsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
      'user-agent': Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
    }),
  ),
  json: Schema.toStandardSchemaV1(FindEligibleMethodsRequestSchema),
  response: Schema.toStandardSchemaV1(FindEligibleMethodsResponseSchema),
})

export const getV2PaymentsRefundsRefundIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      refund_id: Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RefundSchema),
})
