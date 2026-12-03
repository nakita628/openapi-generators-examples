import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CaseTypeSchema = Schema.Literals([
  'LowerCase',
  'UpperCase',
  'SentenceCase',
  'TitleCase',
])

export type CaseType = Schema.Schema.Type<typeof CaseTypeSchema>

export const IdTypeSchema = Schema.Literals(['VAT', 'SSN'])

export type IdType = Schema.Schema.Type<typeof IdTypeSchema>

export const LoremTypeSchema = Schema.Literals(['normal', 'business'])

export type LoremType = Schema.Schema.Type<typeof LoremTypeSchema>

export const NameTypeSchema = Schema.Literals(['firstname', 'surname', 'fullname'])

export type NameType = Schema.Schema.Type<typeof NameTypeSchema>

export const NumberValidationSchema = Schema.StructWithRest(
  Schema.Struct({
    country: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ),
    number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['country', 'number'].includes(key)),
  ),
)

export type NumberValidation = Schema.Schema.Type<typeof NumberValidationSchema>

export const TextActionTypeSchema = Schema.Literals(['Transform', 'Replace'])

export type TextActionType = Schema.Schema.Type<typeof TextActionTypeSchema>

export const TextDtoSchema = Schema.StructWithRest(
  Schema.Struct({ text: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['text'].includes(key))))

export type TextDto = Schema.Schema.Type<typeof TextDtoSchema>

export const TextTypeSchema = Schema.Literals(['paragraphs', 'words'])

export type TextType = Schema.Schema.Type<typeof TextTypeSchema>

export const getApiCardHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiCardTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiFinanceCountriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiFinanceCryptoAddressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cryptoType: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiFinanceCryptoAddressTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiFinanceIbanCountryCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      countryCode: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiFinanceVatValidatorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, vat: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiMiscCulturesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiMiscRandomAddressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1000),
        ),
      culture: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nameType: NameTypeSchema,
      quantity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(5000),
        ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiNameBrandNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startingWords: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiNameBusinessNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1000),
        ),
      cultureCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en_US'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiNameCulturesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiNameSuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startingWords: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiPhoneCountriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiPhoneGenerateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      CountryCode: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
      Quantity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1000),
        ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiPhoneIMEIHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Quantity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1000),
        ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiPhoneValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      telephone: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
      CountryCode: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2, {
            expected: 'a string of at most 2 characters',
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiSocialNumberHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiSocialNumberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ idType: IdTypeSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(NumberValidationSchema),
})

export const postApiTextHumanizeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TextDtoSchema),
})

export const getApiTextLoremIpsumHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      loremType: LoremTypeSchema,
      type: TextTypeSchema,
      number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiTextPasswordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(3), Schema.isLessThanOrEqualTo(250)),
      hasDigits: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      hasUppercase: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      hasSpecial: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiTextReviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      quantity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiTextTransformHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      textActionType: TextActionTypeSchema,
      caseType: Schema.optionalKey(CaseTypeSchema),
      find: Schema.optionalKey(Schema.String),
      replace: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TextDtoSchema),
})
