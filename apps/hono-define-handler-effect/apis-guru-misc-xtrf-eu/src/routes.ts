import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessDTOSchema = Schema.Struct({
  change: Schema.optionalKey(Schema.Boolean),
  delete: Schema.optionalKey(Schema.Boolean),
})

export type AccessDTO = Schema.Schema.Type<typeof AccessDTOSchema>

export const AccessTokenDTOSchema = Schema.Struct({
  token: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type AccessTokenDTO = Schema.Schema.Type<typeof AccessTokenDTOSchema>

export const AccessTokenRequestDTOSchema = Schema.Struct({
  loginOrEmail: Schema.optionalKey(Schema.String),
})

export type AccessTokenRequestDTO = Schema.Schema.Type<typeof AccessTokenRequestDTOSchema>

export const ActionDTOSchema = Schema.Struct({
  header: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type ActionDTO = Schema.Schema.Type<typeof ActionDTOSchema>

export const ActionStartedDTOSchema = Schema.Struct({
  actionId: Schema.optionalKey(Schema.String),
  resultUrl: Schema.optionalKey(Schema.String),
  statusUrl: Schema.optionalKey(Schema.String),
})

export type ActionStartedDTO = Schema.Schema.Type<typeof ActionStartedDTOSchema>

export const ActiveSubscriptionDTOSchema = Schema.Struct({
  embed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'additional fields which should be embedded in the event',
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'event to which you want to subscribe' }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: "filter expression in the form 'attribute=value'" }),
  ),
  subscriptionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'subscription identifier' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'url that will be invoked by XTRF on event' }),
  ),
})

export type ActiveSubscriptionDTO = Schema.Schema.Type<typeof ActiveSubscriptionDTOSchema>

export const ExternalInfoSchema = Schema.Struct({
  steps: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
})

export type ExternalInfo = Schema.Schema.Type<typeof ExternalInfoSchema>

export const AddJobToProcessDTOSchema = Schema.Struct({
  externalInfo: Schema.optionalKey(ExternalInfoSchema),
  externalProjectId: Schema.optionalKey(Schema.String),
  previousStepNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stepTypeId: Schema.optionalKey(Schema.String),
})

export type AddJobToProcessDTO = Schema.Schema.Type<typeof AddJobToProcessDTOSchema>

export const AddressDTOSchema = Schema.Struct({
  addressLine1: Schema.optionalKey(
    Schema.String.annotate({ description: 'first line of address' }),
  ),
  addressLine2: Schema.optionalKey(
    Schema.String.annotate({ description: 'second line of address' }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'city' })),
  countryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'country' }),
  ),
  postalCode: Schema.optionalKey(Schema.String.annotate({ description: 'postal code' })),
  provinceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'province' }),
  ),
  sameAsBillingAddress: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'should billing address be used instead of this one' }),
  ),
})

export type AddressDTO = Schema.Schema.Type<typeof AddressDTOSchema>

export const AssignVendorDTOSchema = Schema.Struct({
  recalculateRates: Schema.optionalKey(Schema.Boolean),
  vendorPriceProfileId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AssignVendorDTO = Schema.Schema.Type<typeof AssignVendorDTOSchema>

export const BigDecimalDTOSchema = Schema.Struct({ value: Schema.optionalKey(Schema.Number) })

export type BigDecimalDTO = Schema.Schema.Type<typeof BigDecimalDTOSchema>

export const ContentDispositionSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fileName: Schema.optionalKey(Schema.String),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  readDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: Schema.optionalKey(Schema.String),
})

export type ContentDisposition = Schema.Schema.Type<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = Schema.Struct({})

export type MessageBodyWorkers = Schema.Schema.Type<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = Schema.Struct({
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  value: Schema.optionalKey(Schema.String),
})

export type ParameterizedHeader = Schema.Schema.Type<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition?: Schema.Schema.Type<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: readonly string[] }
  mediaType?: {
    parameters?: { [key: string]: string }
    subtype?: string
    type?: string
    wildcardSubtype?: boolean
    wildcardType?: boolean
  }
  messageBodyWorkers?: Schema.Schema.Type<typeof MessageBodyWorkersSchema>
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: readonly Schema.Schema.Type<typeof ParameterizedHeaderSchema>[]
  }
  parent?: Schema.Schema.Type<typeof MultiPartSchema>
  providers?: { [key: string]: unknown }
}

export const BodyPartSchema: Schema.Codec<BodyPartType, unknown> = Schema.Struct({
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      subtype: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
      wildcardType: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
  parent: Schema.optionalKey(Schema.suspend(() => MultiPartSchema)),
  providers: Schema.optionalKey(Schema.Struct({})),
})

export type BodyPart = Schema.Schema.Type<typeof BodyPartSchema>

type MultiPartType = {
  bodyParts?: readonly Schema.Schema.Type<typeof BodyPartSchema>[]
  contentDisposition?: Schema.Schema.Type<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: readonly string[] }
  mediaType?: {
    parameters?: { [key: string]: string }
    subtype?: string
    type?: string
    wildcardSubtype?: boolean
    wildcardType?: boolean
  }
  messageBodyWorkers?: Schema.Schema.Type<typeof MessageBodyWorkersSchema>
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: readonly Schema.Schema.Type<typeof ParameterizedHeaderSchema>[]
  }
  parent?: MultiPartType
  providers?: { [key: string]: unknown }
}

export const MultiPartSchema: Schema.Codec<MultiPartType, unknown> = Schema.Struct({
  bodyParts: Schema.optionalKey(Schema.Array(Schema.suspend(() => BodyPartSchema))),
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      subtype: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
      wildcardType: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
  parent: Schema.optionalKey(Schema.suspend(() => MultiPartSchema)),
  providers: Schema.optionalKey(Schema.Struct({})),
})

export type MultiPart = Schema.Schema.Type<typeof MultiPartSchema>

export const CATToolProjectDTOSchema = Schema.Struct({
  projectCreatedInCatToolOrCreationIsQueued: Schema.optionalKey(Schema.Boolean),
})

export type CATToolProjectDTO = Schema.Schema.Type<typeof CATToolProjectDTOSchema>

export const CalculationUnitDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  canBeUsedInCatAnalysis: Schema.optionalKey(Schema.Boolean),
  catQuantityConversionExpression: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  exchangeRatio: Schema.optionalKey(Schema.Number),
  fileStatsConversionExpression: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  jobTypeIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  symbol: Schema.optionalKey(Schema.String),
  timeToQuantityConversionExpression: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['TIME', 'VOLUME', 'PERCENT'])),
})

export type CalculationUnitDTO = Schema.Schema.Type<typeof CalculationUnitDTOSchema>

export const CategoriesDTOSchema = Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) })

export type CategoriesDTO = Schema.Schema.Type<typeof CategoriesDTOSchema>

export const CategoryDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  supportedClasses: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'PROJECT',
        'QUOTE',
        'QUOTE_TASK',
        'TASK',
        'PROVIDER',
        'CUSTOMER',
        'CUSTOMER_PERSON',
        'PROVIDER_PERSON',
        'FINANCIAL_REPORT',
        'REMINDER',
        'PROVIDER_INVOICE',
        'CUSTOMER_INVOICE',
        'PROJECT_GROUP',
      ]).annotate({ description: 'set of types for which this category can be selected' }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'set of types for which this category can be selected' }),
  ),
}).annotate({
  description:
    'group of things (ie. customers or projects) similar in some way (ie. VIP customers)',
})

export type CategoryDTO = Schema.Schema.Type<typeof CategoryDTOSchema>

export const ChargeLanguageCombinationDTOSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ChargeLanguageCombinationDTO = Schema.Schema.Type<
  typeof ChargeLanguageCombinationDTOSchema
>

export const ChargeDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currencyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
})

export type ChargeDTO = Schema.Schema.Type<typeof ChargeDTOSchema>

export const ContactsDTOSchema = Schema.Struct({
  additionalIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
  primaryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sendBackToId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ContactsDTO = Schema.Schema.Type<typeof ContactsDTOSchema>

export const ResponsiblePersonsDTOSchema = Schema.Struct({
  projectCoordinatorId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  projectManagerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ResponsiblePersonsDTO = Schema.Schema.Type<typeof ResponsiblePersonsDTOSchema>

export const ClassicPeopleDTOSchema = Schema.Struct({
  customerContacts: Schema.optionalKey(ContactsDTOSchema),
  responsiblePersons: Schema.optionalKey(ResponsiblePersonsDTOSchema),
}).annotate({ description: 'people' })

export type ClassicPeopleDTO = Schema.Schema.Type<typeof ClassicPeopleDTOSchema>

export const TimeDTOSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type TimeDTO = Schema.Schema.Type<typeof TimeDTOSchema>

export const ProjectDatesDTOSchema = Schema.Struct({
  actualDeliveryDate: Schema.optionalKey(TimeDTOSchema),
  actualStartDate: Schema.optionalKey(TimeDTOSchema),
  deadline: Schema.optionalKey(TimeDTOSchema),
  startDate: Schema.optionalKey(TimeDTOSchema),
})

export type ProjectDatesDTO = Schema.Schema.Type<typeof ProjectDatesDTOSchema>

export const TaskFileDTOSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals(['WORKFILE', 'TM', 'DICTIONARY', 'REF', 'LOG_FILE']).annotate({
      description: 'file category',
    }),
  ),
  content: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'describes files; remember that either url, content or token should be filled',
})

export type TaskFileDTO = Schema.Schema.Type<typeof TaskFileDTOSchema>

export const InstructionsDTOSchema = Schema.Struct({
  forProvider: Schema.optionalKey(Schema.String),
  fromCustomer: Schema.optionalKey(Schema.String),
  internal: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  paymentNoteForCustomer: Schema.optionalKey(Schema.String),
  paymentNoteForVendor: Schema.optionalKey(Schema.String),
})

export type InstructionsDTO = Schema.Schema.Type<typeof InstructionsDTOSchema>

export const ClassicProjectCreateDTOSchema = Schema.Struct({
  categoriesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'list of language categories' }),
    ).annotate({ description: 'list of language categories' }),
  ),
  customerId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  dates: Schema.optionalKey(ProjectDatesDTOSchema),
  inputFiles: Schema.optionalKey(
    Schema.Array(TaskFileDTOSchema).annotate({ description: 'input files' }),
  ),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  name: Schema.optionalKey(Schema.String),
  people: Schema.optionalKey(ClassicPeopleDTOSchema),
  serviceId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  specializationId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  targetLanguagesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type ClassicProjectCreateDTO = Schema.Schema.Type<typeof ClassicProjectCreateDTOSchema>

export const JsonNodeSchema = Schema.Struct({})

export type JsonNode = Schema.Schema.Type<typeof JsonNodeSchema>

export const ColumnDTOSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  settings: Schema.optionalKey(JsonNodeSchema),
})

export type ColumnDTO = Schema.Schema.Type<typeof ColumnDTOSchema>

export const CommonLanguageCombinationDTOSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'language combination (ie. PL -> EN)' })

export type CommonLanguageCombinationDTO = Schema.Schema.Type<
  typeof CommonLanguageCombinationDTOSchema
>

export const CompetenciesDTOSchema = Schema.Struct({
  languageCombinations: Schema.optionalKey(Schema.Array(CommonLanguageCombinationDTOSchema)),
})

export type CompetenciesDTO = Schema.Schema.Type<typeof CompetenciesDTOSchema>

export const CustomerContactEmailsDTOSchema = Schema.Struct({
  additional: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'additional e-mails addresses' })).annotate({
      description: 'additional e-mails addresses',
    }),
  ),
  cc: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'e-mails which will be included in the CC list' }),
    ).annotate({ description: 'e-mails which will be included in the CC list' }),
  ),
  primary: Schema.String.annotate({ description: 'primary e-mail' }),
}).annotate({ description: 'emails' })

export type CustomerContactEmailsDTO = Schema.Schema.Type<typeof CustomerContactEmailsDTOSchema>

export const ContactDTOSchema = Schema.Struct({
  emails: Schema.optionalKey(CustomerContactEmailsDTOSchema),
  fax: Schema.optionalKey(Schema.String.annotate({ description: 'fax number' })),
  phones: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "phones' numbers" })).annotate({
      description: "phones' numbers",
    }),
  ),
  sms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'mobile phone for which SMS notifications will be sent (if configured)',
    }),
  ),
  websites: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'websites' })).annotate({
      description: 'websites',
    }),
  ),
})

export type ContactDTO = Schema.Schema.Type<typeof ContactDTOSchema>

export const CountryDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'specific symbol or abbreviation' }),
  ),
}).annotate({ description: 'distinct entity in political geography (ie. Poland)' })

export type CountryDTO = Schema.Schema.Type<typeof CountryDTOSchema>

export const CurrencyDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  isoCode: Schema.optionalKey(
    Schema.String.annotate({
      description: '<a href="http://en.wikipedia.org/wiki/ISO_4217">ISO 4217 code</a>',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'specific symbol or abbreviation' }),
  ),
}).annotate({ description: 'medium of money exchange (ie. euro or dollar)' })

export type CurrencyDTO = Schema.Schema.Type<typeof CurrencyDTOSchema>

export const CurrencyHistoryDTOSchema = Schema.Struct({
  dateFrom: Schema.optionalKey(TimeDTOSchema),
  exchangeRate: Schema.optionalKey(Schema.String),
  lastModification: Schema.optionalKey(TimeDTOSchema),
  originDetails: Schema.optionalKey(Schema.String),
  publicationDate: Schema.optionalKey(TimeDTOSchema),
})

export type CurrencyHistoryDTO = Schema.Schema.Type<typeof CurrencyHistoryDTOSchema>

export const CustomFieldDTOSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
      'TEXT',
      'DATE',
      'DATE_AND_TIME',
      'NUMBER',
      'CHECKBOX',
      'SELECTION',
      'MULTI_SELECTION',
    ]),
  ),
  value: Schema.optionalKey(Schema.Struct({})),
})

export type CustomFieldDTO = Schema.Schema.Type<typeof CustomFieldDTOSchema>

export const CustomFieldsDTOSchema = Schema.Struct({
  customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
})

export type CustomFieldsDTO = Schema.Schema.Type<typeof CustomFieldsDTOSchema>

export const CustomerTaxNoDTOSchema = Schema.Struct({
  number: Schema.optionalKey(Schema.String.annotate({ description: 'tax number' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'type (ie. NIP, VAT Reg No, P.IVA) or empty value if unknown',
    }),
  ),
})

export type CustomerTaxNoDTO = Schema.Schema.Type<typeof CustomerTaxNoDTOSchema>

export const CustomerAccountingDTOSchema = Schema.Struct({
  taxNumbers: Schema.optionalKey(Schema.Array(CustomerTaxNoDTOSchema)),
})

export type CustomerAccountingDTO = Schema.Schema.Type<typeof CustomerAccountingDTOSchema>

export const PersonContactEmailsDTOSchema = Schema.Struct({
  additional: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'additional e-mails addresses' })).annotate({
      description: 'additional e-mails addresses',
    }),
  ),
  primary: Schema.String.annotate({ description: 'primary e-mail' }),
}).annotate({ description: 'emails' })

export type PersonContactEmailsDTO = Schema.Schema.Type<typeof PersonContactEmailsDTOSchema>

export const PersonContactDTOSchema = Schema.Struct({
  emails: Schema.optionalKey(PersonContactEmailsDTOSchema),
  fax: Schema.optionalKey(Schema.String.annotate({ description: 'fax number' })),
  phones: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "phones' numbers" })).annotate({
      description: "phones' numbers",
    }),
  ),
  sms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'mobile phone for which SMS notifications will be sent (if configured)',
    }),
  ),
})

export type PersonContactDTO = Schema.Schema.Type<typeof PersonContactDTOSchema>

export const CustomerPersonDTOSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  contact: Schema.optionalKey(PersonContactDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  firstProjectDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  firstQuoteDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  gender: Schema.optionalKey(Schema.Literals(['FEMALE', 'MALE'])),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lastName: Schema.optionalKey(Schema.String),
  lastProjectDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastQuoteDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  motherTonguesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
  name: Schema.optionalKey(Schema.String),
  numberOfProjects: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfQuotes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  positionId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'CustomerPerson' })

export type CustomerPersonDTO = Schema.Schema.Type<typeof CustomerPersonDTOSchema>

export const CustomerResponsiblePersonsDTOSchema = Schema.Struct({
  accountManagerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'account manager' }),
  ),
  projectCoordinatorId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'project coordinator' }),
  ),
  projectManagerId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'project manager' }),
  salesPersonId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'sales person' }),
})

export type CustomerResponsiblePersonsDTO = Schema.Schema.Type<
  typeof CustomerResponsiblePersonsDTOSchema
>

export const CustomerDTOSchema = Schema.Struct({
  accountOnCustomerServer: Schema.optionalKey(Schema.String),
  accounting: Schema.optionalKey(CustomerAccountingDTOSchema),
  billingAddress: Schema.optionalKey(AddressDTOSchema),
  branchId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  categoriesIds: Schema.optionalKey(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) })),
  clientFirstProjectDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  clientFirstQuoteDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  clientLastProjectDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  clientLastQuoteDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  clientNumberOfProjects: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clientNumberOfQuotes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  contact: Schema.optionalKey(ContactDTOSchema),
  contractNumber: Schema.optionalKey(Schema.String),
  correspondenceAddress: Schema.optionalKey(AddressDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  fullName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  industriesIds: Schema.optionalKey(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) })),
  leadSourceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  limitAccessToPeopleResponsible: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  persons: Schema.optionalKey(Schema.Array(CustomerPersonDTOSchema)),
  responsiblePersons: Schema.optionalKey(CustomerResponsiblePersonsDTOSchema),
  salesNotes: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['ACTIVE', 'INACTIVE', 'POTENTIAL'])),
})

export type CustomerDTO = Schema.Schema.Type<typeof CustomerDTOSchema>

export const CustomerDetailsDTOSchema = Schema.Struct({
  addressLine: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  countryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  postalCode: Schema.optionalKey(Schema.String),
  vatUE: Schema.optionalKey(Schema.String),
})

export type CustomerDetailsDTO = Schema.Schema.Type<typeof CustomerDetailsDTOSchema>

export const CustomerInvoiceCreateDTOSchema = Schema.Struct({
  prepaymentsIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  tasksIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals(['FINAL', 'DRAFT', 'CREDIT_NOTE'])),
})

export type CustomerInvoiceCreateDTO = Schema.Schema.Type<typeof CustomerInvoiceCreateDTOSchema>

export const CustomerInvoiceCreateResultDTOSchema = Schema.Struct({
  invoiceUrl: Schema.optionalKey(Schema.String),
  invoicesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type CustomerInvoiceCreateResultDTO = Schema.Schema.Type<
  typeof CustomerInvoiceCreateResultDTOSchema
>

export const CustomerInvoiceDatesDTOSchema = Schema.Struct({
  draftDate: Schema.optionalKey(TimeDTOSchema),
  finalDate: Schema.optionalKey(TimeDTOSchema),
  invoiceDate: Schema.optionalKey(TimeDTOSchema),
  paymentDueDate: Schema.optionalKey(TimeDTOSchema),
})

export type CustomerInvoiceDatesDTO = Schema.Schema.Type<typeof CustomerInvoiceDatesDTOSchema>

export const PaymentTermsDTOSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type PaymentTermsDTO = Schema.Schema.Type<typeof PaymentTermsDTOSchema>

export const TaskFinanceDTOSchema = Schema.Struct({
  invoiceable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'is this task invoiceable or not' }),
  ),
}).annotate({ description: 'finance' })

export type TaskFinanceDTO = Schema.Schema.Type<typeof TaskFinanceDTOSchema>

export const TaskJobsDTOSchema = Schema.Struct({
  jobCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  jobIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type TaskJobsDTO = Schema.Schema.Type<typeof TaskJobsDTOSchema>

export const TaskDTOSchema = Schema.Struct({
  clientTaskPONumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'client task PO number' }),
  ),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  dates: Schema.optionalKey(ProjectDatesDTOSchema),
  finance: Schema.optionalKey(TaskFinanceDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  idNumber: Schema.optionalKey(Schema.String.annotate({ description: 'identifier' })),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  jobs: Schema.optionalKey(TaskJobsDTOSchema),
  languageCombination: Schema.optionalKey(CommonLanguageCombinationDTOSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name' })),
  people: Schema.optionalKey(ClassicPeopleDTOSchema),
  projectId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "project's internal identifier" }),
  ),
  quoteId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "quote's internal identifier" }),
  ),
})

export type TaskDTO = Schema.Schema.Type<typeof TaskDTOSchema>

export const CustomerInvoiceDTOSchema = Schema.Struct({
  currencyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customerDetails: Schema.optionalKey(CustomerDetailsDTOSchema),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dates: Schema.optionalKey(CustomerInvoiceDatesDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  invoiceNumber: Schema.optionalKey(Schema.String),
  paymentMethodId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  paymentTerms: Schema.optionalKey(PaymentTermsDTOSchema),
  status: Schema.optionalKey(Schema.Literals(['NOT_READY', 'READY', 'SENT'])),
  tasks: Schema.optionalKey(Schema.Array(TaskDTOSchema)),
  tasksValue: Schema.optionalKey(Schema.Number),
  totalGross: Schema.optionalKey(Schema.Number),
  totalInWords: Schema.optionalKey(Schema.String),
  totalNetto: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['FINAL', 'DRAFT', 'CREDIT_NOTE'])),
  vatCalculationRule: Schema.optionalKey(Schema.Literals(['SUM_ITEMS', 'BY_NET_TOTAL'])),
})

export type CustomerInvoiceDTO = Schema.Schema.Type<typeof CustomerInvoiceDTOSchema>

export const EventSchema = Schema.Struct({
  raiseTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ writeOnly: true }),
  ),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventsQueueSchema = Schema.Struct({
  all: Schema.optionalKey(Schema.Array(EventSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  readyToBeDispatched: Schema.optionalKey(Schema.Boolean),
})

export type EventsQueue = Schema.Schema.Type<typeof EventsQueueSchema>

export const IdentifierSchema = Schema.Struct({
  compoundId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const DictionaryEntitySchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  andClearEventsQueue: Schema.optionalKey(EventsQueueSchema),
  auditDisplayName: Schema.optionalKey(Schema.String),
  auditPath: Schema.optionalKey(Schema.String),
  classNameKey: Schema.optionalKey(Schema.String),
  classSimpleName: Schema.optionalKey(Schema.String),
  compoundId: Schema.optionalKey(Schema.String),
  defaultEntity: Schema.optionalKey(Schema.Boolean),
  displayName: Schema.optionalKey(Schema.String),
  entityMarkedAsNotSupposedToBePersisted: Schema.optionalKey(Schema.Boolean),
  eventsQueueReadyToBeDispatched: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  identifier: Schema.optionalKey(IdentifierSchema),
  internalDescription: Schema.optionalKey(Schema.String),
  lastModificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.String,
  packedCompoundId: Schema.optionalKey(Schema.String),
  preferedEntity: Schema.Boolean,
  preferred: Schema.optionalKey(Schema.Boolean),
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type DictionaryEntity = Schema.Schema.Type<typeof DictionaryEntitySchema>

export const DocumentsDTOSchema = Schema.Struct({
  projectConfirmationStatus: Schema.optionalKey(Schema.String),
})

export type DocumentsDTO = Schema.Schema.Type<typeof DocumentsDTOSchema>

export const DownloadDocumentsRequestDTOSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type DownloadDocumentsRequestDTO = Schema.Schema.Type<
  typeof DownloadDocumentsRequestDTOSchema
>

export const EntityWithNameDTOSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type EntityWithNameDTO = Schema.Schema.Type<typeof EntityWithNameDTOSchema>

export const ExportRequestDTOSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type ExportRequestDTO = Schema.Schema.Type<typeof ExportRequestDTOSchema>

export const LanguageCombinationDtoSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type LanguageCombinationDto = Schema.Schema.Type<typeof LanguageCombinationDtoSchema>

export const ExternalFileDtoSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  externalInfo: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  filename: Schema.optionalKey(Schema.String),
  languageCombinationIds: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
  languageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type ExternalFileDto = Schema.Schema.Type<typeof ExternalFileDtoSchema>

export const FileCategorizationDtoSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  fileId: Schema.optionalKey(Schema.String),
  languageCombinationIds: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
  languageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type FileCategorizationDto = Schema.Schema.Type<typeof FileCategorizationDtoSchema>

export const FileCategorizationsDtoSchema = Schema.Struct({
  files: Schema.optionalKey(Schema.Array(FileCategorizationDtoSchema)),
})

export type FileCategorizationsDto = Schema.Schema.Type<typeof FileCategorizationsDtoSchema>

export const FileDTOSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type FileDTO = Schema.Schema.Type<typeof FileDTOSchema>

export const FileDtoSchema = Schema.Struct({ fileId: Schema.optionalKey(Schema.String) })

export type FileDto = Schema.Schema.Type<typeof FileDtoSchema>

export const FileLinkCategorizationDtoSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  externalInfo: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  filename: Schema.optionalKey(Schema.String),
  languageCombinationIds: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
  languageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  toBeGenerated: Schema.optionalKey(Schema.Boolean),
  url: Schema.optionalKey(Schema.String),
})

export type FileLinkCategorizationDto = Schema.Schema.Type<typeof FileLinkCategorizationDtoSchema>

export const FileLinkCategorizationsDtoSchema = Schema.Struct({
  fileLinks: Schema.optionalKey(Schema.Array(FileLinkCategorizationDtoSchema)),
})

export type FileLinkCategorizationsDto = Schema.Schema.Type<typeof FileLinkCategorizationsDtoSchema>

export const FileMetadataDTOSchema = Schema.Struct({
  categoryKey: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lastModifiedOn: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type FileMetadataDTO = Schema.Schema.Type<typeof FileMetadataDTOSchema>

export const FileShareStatusDtoSchema = Schema.Struct({
  fileId: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  successful: Schema.optionalKey(Schema.Boolean),
})

export type FileShareStatusDto = Schema.Schema.Type<typeof FileShareStatusDtoSchema>

export const FileToUploadDtoSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.instanceOf(File)),
})

export type FileToUploadDto = Schema.Schema.Type<typeof FileToUploadDtoSchema>

export const FilesArchiveDtoSchema = Schema.Struct({
  archiveUrl: Schema.optionalKey(Schema.String),
})

export type FilesArchiveDto = Schema.Schema.Type<typeof FilesArchiveDtoSchema>

export const FilesDtoSchema = Schema.Struct({
  files: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export type FilesDto = Schema.Schema.Type<typeof FilesDtoSchema>

export const FilesShareStatusDtoSchema = Schema.Struct({
  statuses: Schema.optionalKey(Schema.Array(FileShareStatusDtoSchema).check(Schema.isUnique())),
})

export type FilesShareStatusDto = Schema.Schema.Type<typeof FilesShareStatusDtoSchema>

export const FilterDTOSchema = Schema.Struct({
  properties: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
})

export type FilterDTO = Schema.Schema.Type<typeof FilterDTOSchema>

export const FilterPropertyDTOSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  settings: Schema.optionalKey(Schema.Struct({})),
  settingsPresent: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
})

export type FilterPropertyDTO = Schema.Schema.Type<typeof FilterPropertyDTOSchema>

export const FinanceDTOSchema = Schema.Struct({
  ROI: Schema.optionalKey(Schema.Number),
  currencyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  margin: Schema.optionalKey(Schema.Number),
  payables: Schema.optionalKey(Schema.Array(ChargeDTOSchema)),
  profit: Schema.optionalKey(Schema.Number),
  receivables: Schema.optionalKey(Schema.Array(ChargeDTOSchema)),
  totalAgreed: Schema.optionalKey(Schema.Number),
  totalCost: Schema.optionalKey(Schema.Number),
})

export type FinanceDTO = Schema.Schema.Type<typeof FinanceDTOSchema>

export const FormDataContentDispositionSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fileName: Schema.optionalKey(Schema.String),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  readDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: Schema.optionalKey(Schema.String),
})

export type FormDataContentDisposition = Schema.Schema.Type<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = Schema.Struct({
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  formDataContentDisposition: Schema.optionalKey(FormDataContentDispositionSchema),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      subtype: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
      wildcardType: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  name: Schema.optionalKey(Schema.String),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
  parent: Schema.optionalKey(MultiPartSchema),
  providers: Schema.optionalKey(Schema.Struct({})),
  simple: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.String),
})

export type FormDataBodyPart = Schema.Schema.Type<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = Schema.Struct({
  bodyParts: Schema.optionalKey(Schema.Array(BodyPartSchema)),
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(FormDataBodyPartSchema))),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      subtype: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
      wildcardType: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
  parent: Schema.optionalKey(MultiPartSchema),
  providers: Schema.optionalKey(Schema.Struct({})),
})

export type FormDataMultiPart = Schema.Schema.Type<typeof FormDataMultiPartSchema>

export const ParameterSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type Parameter = Schema.Schema.Type<typeof ParameterSchema>

export const GetLicenseResultSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, ParameterSchema)),
})

export type GetLicenseResult = Schema.Schema.Type<typeof GetLicenseResultSchema>

export const ImportRequestDTOSchema = Schema.Struct({
  fileToken: Schema.optionalKey(Schema.String),
})

export type ImportRequestDTO = Schema.Schema.Type<typeof ImportRequestDTOSchema>

export const ImportResultDTOSchema = Schema.Struct({
  currentSystemVersion: Schema.optionalKey(Schema.String),
  importedReportsNames: Schema.optionalKey(Schema.Array(Schema.String)),
  invalidReportsNames: Schema.optionalKey(Schema.Array(Schema.String)),
  targetSystemVersion: Schema.optionalKey(Schema.String),
})

export type ImportResultDTO = Schema.Schema.Type<typeof ImportResultDTOSchema>

export const IndustriesDTOSchema = Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) })

export type IndustriesDTO = Schema.Schema.Type<typeof IndustriesDTOSchema>

export const IndustryDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
}).annotate({ description: 'industry related with translation (ie. biotechnology)' })

export type IndustryDTO = Schema.Schema.Type<typeof IndustryDTOSchema>

export const InputFilesDTOSchema = Schema.Struct({
  logFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  referenceFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  terminology: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  tm: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  workFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
})

export type InputFilesDTO = Schema.Schema.Type<typeof InputFilesDTOSchema>

export const InvitationStatisticsDTOSchema = Schema.Struct({
  alreadyRegisteredPersonsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  invitedPersonsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  providersWithAlreadyRegisteredPersonCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()),
  ),
  providersWithInvitedPersonCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  providersWithoutPersonCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type InvitationStatisticsDTO = Schema.Schema.Type<typeof InvitationStatisticsDTOSchema>

export const JobCommunicationDtoSchema = Schema.Struct({
  instructionsForAllJobs: Schema.optionalKey(Schema.String),
  instructionsForJob: Schema.optionalKey(Schema.String),
  noteFromVendor: Schema.optionalKey(Schema.String),
})

export type JobCommunicationDto = Schema.Schema.Type<typeof JobCommunicationDtoSchema>

export const JobFilesDTOSchema = Schema.Struct({
  inputFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
  outputFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
})

export type JobFilesDTO = Schema.Schema.Type<typeof JobFilesDTOSchema>

export const JobDTOSchema = Schema.Struct({
  files: Schema.optionalKey(JobFilesDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type JobDTO = Schema.Schema.Type<typeof JobDTOSchema>

export const JobDatesDtoSchema = Schema.Struct({
  actualEndDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  actualStartDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  deadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  startDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type JobDatesDto = Schema.Schema.Type<typeof JobDatesDtoSchema>

export const JobDocumentsDtoSchema = Schema.Struct({
  purchaseOrderStatus: Schema.optionalKey(Schema.String),
})

export type JobDocumentsDto = Schema.Schema.Type<typeof JobDocumentsDtoSchema>

export const JobFilesDtoSchema = Schema.Struct({
  deliveredInJobFiles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  sharedReferenceFiles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  sharedWorkFiles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export type JobFilesDto = Schema.Schema.Type<typeof JobFilesDtoSchema>

export const JobLanguageCombinationDtoSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  specializationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type JobLanguageCombinationDto = Schema.Schema.Type<typeof JobLanguageCombinationDtoSchema>

export const StepTypeSemanticsDtoSchema = Schema.Struct({
  canVerifyFiles: Schema.optionalKey(Schema.Boolean),
  isScripted: Schema.optionalKey(Schema.Boolean),
})

export type StepTypeSemanticsDto = Schema.Schema.Type<typeof StepTypeSemanticsDtoSchema>

export const StepTypeDtoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  semantics: Schema.optionalKey(StepTypeSemanticsDtoSchema),
})

export type StepTypeDto = Schema.Schema.Type<typeof StepTypeDtoSchema>

export const JobDtoSchema = Schema.Struct({
  communication: Schema.optionalKey(JobCommunicationDtoSchema),
  dates: Schema.optionalKey(JobDatesDtoSchema),
  documents: Schema.optionalKey(JobDocumentsDtoSchema),
  files: Schema.optionalKey(JobFilesDtoSchema),
  id: Schema.optionalKey(Schema.String),
  idNumber: Schema.optionalKey(Schema.String),
  languages: Schema.optionalKey(Schema.Array(JobLanguageCombinationDtoSchema)),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  stepNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stepType: Schema.optionalKey(StepTypeDtoSchema),
  vendorId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vendorPriceProfileId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type JobDto = Schema.Schema.Type<typeof JobDtoSchema>

export const JobStatusDTOSchema = Schema.Struct({
  externalId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
})

export type JobStatusDTO = Schema.Schema.Type<typeof JobStatusDTOSchema>

export const JobTypeDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  calculationUnitIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  filesNeeded: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  providedByClient: Schema.optionalKey(Schema.Boolean),
  relationToLanguage: Schema.optionalKey(
    Schema.Literals([
      'LANGUAGE_COMBINATION_RELATED',
      'SOURCE_LANGUAGE_RELATED_ONLY',
      'TARGET_LANGUAGE_RELATED_ONLY',
      'LANGUAGE_INDEPENDENT',
    ]),
  ),
  vendorProductivity: Schema.optionalKey(Schema.Number),
  vendorProductivityCalculationUnitId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type JobTypeDTO = Schema.Schema.Type<typeof JobTypeDTOSchema>

export const LanguageCombinationDTOSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  specializationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  targetLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type LanguageCombinationDTO = Schema.Schema.Type<typeof LanguageCombinationDTOSchema>

export const LanguageDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  iso6391: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-1_codes">ISO 639-1 code</a>',
    }),
  ),
  iso6392: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-2_codes">ISO 639-2 code</a>',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'specific symbol or abbreviation' }),
  ),
}).annotate({ description: 'language (ie. Polish)' })

export type LanguageDTO = Schema.Schema.Type<typeof LanguageDTOSchema>

export const LanguageRelationDtoSchema = Schema.Struct({
  languageCombinations: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
  languages: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
})

export type LanguageRelationDto = Schema.Schema.Type<typeof LanguageRelationDtoSchema>

export const LanguageSpecializationDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
}).annotate({ description: 'language specialization (ie. railways)' })

export type LanguageSpecializationDTO = Schema.Schema.Type<typeof LanguageSpecializationDTOSchema>

export const LastModificationDTOSchema = Schema.Struct({
  date: Schema.optionalKey(Schema.String),
  modifier: Schema.optionalKey(Schema.String),
})

export type LastModificationDTO = Schema.Schema.Type<typeof LastModificationDTOSchema>

export const LeadSourceDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  availableForCustomer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'should be available for customer' }),
  ),
  availableForProvider: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'should be available for provider' }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
}).annotate({ description: 'origin of a customer (ie. recomendation from another customer)' })

export type LeadSourceDTO = Schema.Schema.Type<typeof LeadSourceDTOSchema>

export const LocalSettingsDTOSchema = Schema.Struct({
  maxLinesInRow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  maxRows: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type LocalSettingsDTO = Schema.Schema.Type<typeof LocalSettingsDTOSchema>

export const LongDTOSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type LongDTO = Schema.Schema.Type<typeof LongDTOSchema>

export const MacroRequestDTOSchema = Schema.Struct({
  async: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
    }),
  ),
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
        }),
    ).annotate({
      description:
        'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({}).annotate({
        description:
          'map of custom key-value pairs that can optionally parametrize the macro execution',
      }),
    ).annotate({
      description:
        'map of custom key-value pairs that can optionally parametrize the macro execution',
    }),
  ),
})

export type MacroRequestDTO = Schema.Schema.Type<typeof MacroRequestDTOSchema>

export const PersonDepartmentDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
}).annotate({ description: "person's department (ie. human resources)" })

export type PersonDepartmentDTO = Schema.Schema.Type<typeof PersonDepartmentDTOSchema>

export const PersonPositionDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
}).annotate({ description: "person's position (ie. proofreader)" })

export type PersonPositionDTO = Schema.Schema.Type<typeof PersonPositionDTOSchema>

export const ProvinceDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  countryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "country's identifier" }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
}).annotate({ description: 'territorial unit within a country (ie. Nebraska)' })

export type ProvinceDTO = Schema.Schema.Type<typeof ProvinceDTOSchema>

export const ManyValuesPerTypeDTOSchema = Schema.Struct({
  calculationUnit: Schema.optionalKey(Schema.Array(CalculationUnitDTOSchema)),
  category: Schema.optionalKey(Schema.Array(CategoryDTOSchema)),
  country: Schema.optionalKey(Schema.Array(CountryDTOSchema)),
  currency: Schema.optionalKey(Schema.Array(CurrencyDTOSchema)),
  industry: Schema.optionalKey(Schema.Array(IndustryDTOSchema)),
  jobType: Schema.optionalKey(Schema.Array(JobTypeDTOSchema)),
  language: Schema.optionalKey(Schema.Array(LanguageDTOSchema)),
  leadSource: Schema.optionalKey(Schema.Array(LeadSourceDTOSchema)),
  personDepartment: Schema.optionalKey(Schema.Array(PersonDepartmentDTOSchema)),
  personPosition: Schema.optionalKey(Schema.Array(PersonPositionDTOSchema)),
  province: Schema.optionalKey(Schema.Array(ProvinceDTOSchema)),
  specialization: Schema.optionalKey(Schema.Array(LanguageSpecializationDTOSchema)),
})

export type ManyValuesPerTypeDTO = Schema.Schema.Type<typeof ManyValuesPerTypeDTOSchema>

export const OrderDTOSchema = Schema.Struct({
  column: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type OrderDTO = Schema.Schema.Type<typeof OrderDTOSchema>

export const PayableCreateDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  catLogFile: Schema.optionalKey(FileDTOSchema),
  currencyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobId: Schema.optionalKey(Schema.Struct({})),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
})

export type PayableCreateDTO = Schema.Schema.Type<typeof PayableCreateDTOSchema>

export const PayableDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currencyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobId: Schema.optionalKey(Schema.Struct({})),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
})

export type PayableDTO = Schema.Schema.Type<typeof PayableDTOSchema>

export const PaymentDTOSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number),
  notes: Schema.optionalKey(Schema.String),
  paymentDate: Schema.optionalKey(TimeDTOSchema),
  paymentMethodId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PaymentDTO = Schema.Schema.Type<typeof PaymentDTOSchema>

export const PeopleDTOSchema = Schema.Struct({
  projectManagerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PeopleDTO = Schema.Schema.Type<typeof PeopleDTOSchema>

export const PermissionsDTOSchema = Schema.Struct({
  sharedGroups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
})

export type PermissionsDTO = Schema.Schema.Type<typeof PermissionsDTOSchema>

export const PreferredRequestDTOSchema = Schema.Struct({
  preferred: Schema.optionalKey(Schema.Boolean),
})

export type PreferredRequestDTO = Schema.Schema.Type<typeof PreferredRequestDTOSchema>

export const ProjectCreateDTOSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  externalId: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  serviceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ProjectCreateDTO = Schema.Schema.Type<typeof ProjectCreateDTOSchema>

export const ProjectDTOv1Schema = Schema.Struct({
  categoriesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
  contactPersonId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  contacts: Schema.optionalKey(ContactsDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dates: Schema.optionalKey(ProjectDatesDTOSchema),
  finance: Schema.optionalKey(FinanceDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  isClassicProject: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  projectId: Schema.optionalKey(Schema.String),
  projectManagerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  specializationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['REQUESTED_PROJECT', 'OPENED', 'CLOSED', 'CANCELLED', 'CLAIM']),
  ),
  tasks: Schema.optionalKey(Schema.Array(TaskDTOSchema)),
})

export type ProjectDTOv1 = Schema.Schema.Type<typeof ProjectDTOv1Schema>

export const ProjectLanguagesDTOSchema = Schema.Struct({
  languageCombinations: Schema.optionalKey(Schema.Array(LanguageCombinationDTOSchema)),
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  specializationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  targetLanguageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type ProjectLanguagesDTO = Schema.Schema.Type<typeof ProjectLanguagesDTOSchema>

export const VolumeDTOSchema = Schema.Struct({
  unitId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  value: Schema.optionalKey(Schema.Number),
})

export type VolumeDTO = Schema.Schema.Type<typeof VolumeDTOSchema>

export const ProjectDTOv2Schema = Schema.Struct({
  budgetCode: Schema.optionalKey(Schema.String),
  categoryIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
  clientDeadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  clientId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  clientNotes: Schema.optionalKey(Schema.String),
  clientReferenceNumber: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(DocumentsDTOSchema),
  id: Schema.optionalKey(Schema.String),
  instructionsForAllJobs: Schema.optionalKey(Schema.String),
  internalNotes: Schema.optionalKey(Schema.String),
  isClassicProject: Schema.optionalKey(Schema.Boolean),
  languages: Schema.optionalKey(ProjectLanguagesDTOSchema),
  name: Schema.optionalKey(Schema.String),
  orderedOn: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  origin: Schema.optionalKey(Schema.String),
  people: Schema.optionalKey(PeopleDTOSchema),
  projectId: Schema.optionalKey(Schema.String),
  projectIdNumber: Schema.optionalKey(Schema.String),
  quoteIdNumber: Schema.optionalKey(Schema.String),
  serviceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: Schema.optionalKey(Schema.String),
  volume: Schema.optionalKey(VolumeDTOSchema),
})

export type ProjectDTOv2 = Schema.Schema.Type<typeof ProjectDTOv2Schema>

export const ProjectFileAddedByDtoSchema = Schema.Struct({
  userType: Schema.optionalKey(Schema.String),
  vendorId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ProjectFileAddedByDto = Schema.Schema.Type<typeof ProjectFileAddedByDtoSchema>

export const RemoteCATToolReferencesDtoSchema = Schema.Struct({
  catResourceId: Schema.optionalKey(Schema.String),
  catToolDocumentId: Schema.optionalKey(Schema.String),
  editorUrl: Schema.optionalKey(Schema.String),
})

export type RemoteCATToolReferencesDto = Schema.Schema.Type<typeof RemoteCATToolReferencesDtoSchema>

export const ProjectFileDtoSchema = Schema.Struct({
  addedBy: Schema.optionalKey(ProjectFileAddedByDtoSchema),
  addedInJob: Schema.optionalKey(Schema.String),
  addedInLastStep: Schema.optionalKey(Schema.Boolean),
  addedInStep: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  categoryKey: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  isAccepted: Schema.optionalKey(Schema.Boolean),
  isLink: Schema.optionalKey(Schema.Boolean),
  isRemote: Schema.optionalKey(Schema.Boolean),
  languageRelation: Schema.optionalKey(LanguageRelationDtoSchema),
  lastModifiedOn: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  remoteCATToolReferences: Schema.optionalKey(RemoteCATToolReferencesDtoSchema),
  sharedWithJobs: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  url: Schema.optionalKey(Schema.String),
})

export type ProjectFileDto = Schema.Schema.Type<typeof ProjectFileDtoSchema>

export const ProjectStatusDTOSchema = Schema.Struct({ status: Schema.optionalKey(Schema.String) })

export type ProjectStatusDTO = Schema.Schema.Type<typeof ProjectStatusDTOSchema>

export const ProviderPersonDTOSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  contact: Schema.optionalKey(PersonContactDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  gender: Schema.optionalKey(Schema.Literals(['FEMALE', 'MALE'])),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lastName: Schema.optionalKey(Schema.String),
  motherTonguesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
  name: Schema.optionalKey(Schema.String),
  positionId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  providerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ProviderPersonDTO = Schema.Schema.Type<typeof ProviderPersonDTOSchema>

export const ProviderDTOSchema = Schema.Struct({
  billingAddress: Schema.optionalKey(AddressDTOSchema),
  branchId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  competencies: Schema.optionalKey(CompetenciesDTOSchema),
  contact: Schema.optionalKey(ContactDTOSchema),
  correspondenceAddress: Schema.optionalKey(AddressDTOSchema),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  fullName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  leadSourceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  persons: Schema.optionalKey(Schema.Array(ProviderPersonDTOSchema)),
  status: Schema.optionalKey(
    Schema.Literals([
      'ACTIVE',
      'INACTIVE',
      'WAITING_FOR_APPROVAL',
      'REJECTED',
      'TOO_EXPENSIVE',
      'INCOMPLETE_DATA',
      'POTENTIAL',
      'NOT_CONFIRMED',
    ]),
  ),
})

export type ProviderDTO = Schema.Schema.Type<typeof ProviderDTOSchema>

export const ProviderInvoiceCreateDTOSchema = Schema.Struct({
  jobsIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type ProviderInvoiceCreateDTO = Schema.Schema.Type<typeof ProviderInvoiceCreateDTOSchema>

export const ProviderInvoiceCreateResultDTOSchema = Schema.Struct({
  invoiceUrl: Schema.optionalKey(Schema.String),
  invoicesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type ProviderInvoiceCreateResultDTO = Schema.Schema.Type<
  typeof ProviderInvoiceCreateResultDTOSchema
>

export const ProviderInvoiceDatesDTOSchema = Schema.Struct({
  draftDate: Schema.optionalKey(TimeDTOSchema),
  finalDate: Schema.optionalKey(TimeDTOSchema),
  invoiceUploadedDate: Schema.optionalKey(TimeDTOSchema),
  paymentDueDate: Schema.optionalKey(TimeDTOSchema),
})

export type ProviderInvoiceDatesDTO = Schema.Schema.Type<typeof ProviderInvoiceDatesDTOSchema>

export const ProviderInvoiceDTOSchema = Schema.Struct({
  currencyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dates: Schema.optionalKey(ProviderInvoiceDatesDTOSchema),
  draftNumber: Schema.optionalKey(Schema.String),
  finalNumber: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  internalNumber: Schema.optionalKey(Schema.String),
  jobsNetValue: Schema.optionalKey(Schema.Number),
  notesFromProvider: Schema.optionalKey(Schema.String),
  paymentStatus: Schema.optionalKey(
    Schema.Literals(['NOT_PAID', 'FULLY_PAID', 'IRRECOVERABLE', 'PARTIALLY_PAID']),
  ),
  providerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']),
  ),
  totalGross: Schema.optionalKey(Schema.Number),
  totalGrossInWords: Schema.optionalKey(Schema.String),
  totalNetto: Schema.optionalKey(Schema.Number),
})

export type ProviderInvoiceDTO = Schema.Schema.Type<typeof ProviderInvoiceDTOSchema>

export const QuoteCreateDTOSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  opportunityOfferId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  serviceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type QuoteCreateDTO = Schema.Schema.Type<typeof QuoteCreateDTOSchema>

export const QuoteDatesDTOSchema = Schema.Struct({
  createdOn: Schema.optionalKey(TimeDTOSchema),
  deadline: Schema.optionalKey(TimeDTOSchema),
  offerExpiry: Schema.optionalKey(TimeDTOSchema),
  startDate: Schema.optionalKey(TimeDTOSchema),
})

export type QuoteDatesDTO = Schema.Schema.Type<typeof QuoteDatesDTOSchema>

export const QuoteDTOv1Schema = Schema.Struct({
  automaticallyAcceptSentQuote: Schema.optionalKey(Schema.Boolean),
  categoriesIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
  contactPersonId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dates: Schema.optionalKey(QuoteDatesDTOSchema),
  finance: Schema.optionalKey(FinanceDTOSchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  idNumber: Schema.optionalKey(Schema.String),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  isClassicQuote: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  quoteId: Schema.optionalKey(Schema.String),
  salesPersonId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: Schema.optionalKey(Schema.String),
  tasks: Schema.optionalKey(Schema.Array(TaskDTOSchema)),
})

export type QuoteDTOv1 = Schema.Schema.Type<typeof QuoteDTOv1Schema>

export const QuoteDTOv2Schema = Schema.Struct({
  budgetCode: Schema.optionalKey(Schema.String),
  businessDays: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  categoryIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
  clientDeadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  clientId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  clientNotes: Schema.optionalKey(Schema.String),
  clientReferenceNumber: Schema.optionalKey(Schema.String),
  createdOn: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  documents: Schema.optionalKey(DocumentsDTOSchema),
  expectedDeliveryDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(Schema.String),
  instructionsForAllJobs: Schema.optionalKey(Schema.String),
  internalNotes: Schema.optionalKey(Schema.String),
  isClassicQuote: Schema.optionalKey(Schema.Boolean),
  languages: Schema.optionalKey(ProjectLanguagesDTOSchema),
  name: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(Schema.String),
  people: Schema.optionalKey(PeopleDTOSchema),
  quoteExpiry: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  quoteId: Schema.optionalKey(Schema.String),
  quoteIdNumber: Schema.optionalKey(Schema.String),
  serviceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: Schema.optionalKey(Schema.String),
  volume: Schema.optionalKey(VolumeDTOSchema),
})

export type QuoteDTOv2 = Schema.Schema.Type<typeof QuoteDTOv2Schema>

export const ReceivableCreateDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  catLogFile: Schema.optionalKey(FileDTOSchema),
  currencyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  taskId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
})

export type ReceivableCreateDTO = Schema.Schema.Type<typeof ReceivableCreateDTOSchema>

export const ReceivableDTOSchema = Schema.Struct({
  calculationUnitId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currencyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
  invoiceId: Schema.optionalKey(Schema.String),
  jobTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: Schema.optionalKey(Schema.String),
  minimumCharge: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
  rateOrigin: Schema.optionalKey(
    Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
  ),
  taskId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  total: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
})

export type ReceivableDTO = Schema.Schema.Type<typeof ReceivableDTOSchema>

export const ReportResultDTOSchema = Schema.Struct({ url: Schema.optionalKey(Schema.String) })

export type ReportResultDTO = Schema.Schema.Type<typeof ReportResultDTOSchema>

export const SendRemindersRequestDTOSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type SendRemindersRequestDTO = Schema.Schema.Type<typeof SendRemindersRequestDTOSchema>

export const SendRemindersResponseDTOSchema = Schema.Struct({
  numberOfSentEmails: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SendRemindersResponseDTO = Schema.Schema.Type<typeof SendRemindersResponseDTOSchema>

export const ServiceDTOSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be available on the XTRF selection lists',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'should this value be set by default in XTRF selection lists',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'internal identifier' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "localised name (formatted in the current user's locale)",
    }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
})

export type ServiceDTO = Schema.Schema.Type<typeof ServiceDTOSchema>

export const SettingsDTOSchema = Schema.Struct({
  local: Schema.optionalKey(LocalSettingsDTOSchema),
  name: Schema.optionalKey(Schema.String),
})

export type SettingsDTO = Schema.Schema.Type<typeof SettingsDTOSchema>

export const SmartContactsDTOSchema = Schema.Struct({
  additionalIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).check(Schema.isUnique()),
  ),
  primaryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type SmartContactsDTO = Schema.Schema.Type<typeof SmartContactsDTOSchema>

export const SmartCustomFieldDTOSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Struct({})),
})

export type SmartCustomFieldDTO = Schema.Schema.Type<typeof SmartCustomFieldDTOSchema>

export const SourceLanguageDTOSchema = Schema.Struct({
  sourceLanguageId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type SourceLanguageDTO = Schema.Schema.Type<typeof SourceLanguageDTOSchema>

export const SpecializationDTOSchema = Schema.Struct({
  specializationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type SpecializationDTO = Schema.Schema.Type<typeof SpecializationDTOSchema>

export const StatusRequestDTOSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']),
  ),
})

export type StatusRequestDTO = Schema.Schema.Type<typeof StatusRequestDTOSchema>

export const StringDTOSchema = Schema.Struct({ value: Schema.optionalKey(Schema.String) })

export type StringDTO = Schema.Schema.Type<typeof StringDTOSchema>

export const SubscriptionDTOSchema = Schema.Struct({
  embed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'additional fields which should be embedded in the event',
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'event to which you want to subscribe' }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: "filter expression in the form 'attribute=value'" }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'url that will be invoked by XTRF on event' }),
  ),
})

export type SubscriptionDTO = Schema.Schema.Type<typeof SubscriptionDTOSchema>

export const TargetLanguagesDTOSchema = Schema.Struct({
  targetLanguageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type TargetLanguagesDTO = Schema.Schema.Type<typeof TargetLanguagesDTOSchema>

export const TaskCreateDTOSchema = Schema.Struct({
  clientTaskPONumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'client task PO number' }),
  ),
  dates: Schema.optionalKey(ProjectDatesDTOSchema),
  files: Schema.optionalKey(Schema.Array(TaskFileDTOSchema).annotate({ description: 'files' })),
  instructions: Schema.optionalKey(InstructionsDTOSchema),
  languageCombination: Schema.optionalKey(CommonLanguageCombinationDTOSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name' })),
  people: Schema.optionalKey(ClassicPeopleDTOSchema),
  specializationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'specialization' }),
  ),
  workflowId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'workflow' }),
  ),
})

export type TaskCreateDTO = Schema.Schema.Type<typeof TaskCreateDTOSchema>

export const TaskFilesDTOSchema = Schema.Struct({
  bundles: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(FileDTOSchema))),
  inputFiles: Schema.optionalKey(InputFilesDTOSchema),
  jobs: Schema.optionalKey(Schema.Array(JobDTOSchema)),
  outputFiles: Schema.optionalKey(Schema.Array(FileDTOSchema)),
})

export type TaskFilesDTO = Schema.Schema.Type<typeof TaskFilesDTOSchema>

export const TaskProgressDTOSchema = Schema.Struct({
  phase: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
})

export type TaskProgressDTO = Schema.Schema.Type<typeof TaskProgressDTOSchema>

export const TimeZoneDTOSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TimeZoneDTO = Schema.Schema.Type<typeof TimeZoneDTOSchema>

export const UrlResultDTOSchema = Schema.Struct({ url: Schema.optionalKey(Schema.String) })

export type UrlResultDTO = Schema.Schema.Type<typeof UrlResultDTOSchema>

export const UserDTOSchema = Schema.Struct({
  customFields: Schema.optionalKey(
    Schema.Struct({
      customFields: Schema.optionalKey(Schema.Array(CustomFieldDTOSchema)),
      empty: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lastName: Schema.optionalKey(Schema.String),
  login: Schema.optionalKey(Schema.String),
  mobilePhone: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  positionName: Schema.optionalKey(Schema.String),
  timeZoneId: Schema.optionalKey(Schema.String),
  userGroupName: Schema.optionalKey(Schema.String),
})

export type UserDTO = Schema.Schema.Type<typeof UserDTOSchema>

export const VendorPriceProfileDTOSchema = Schema.Struct({
  vendorPriceProfileId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type VendorPriceProfileDTO = Schema.Schema.Type<typeof VendorPriceProfileDTOSchema>

export const ViewBriefDTOSchema = Schema.Struct({
  access: Schema.optionalKey(AccessDTOSchema),
  current: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lastModification: Schema.optionalKey(LastModificationDTOSchema),
  mine: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
})

export type ViewBriefDTO = Schema.Schema.Type<typeof ViewBriefDTOSchema>

export const ViewDTOSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(ColumnDTOSchema)),
  order: Schema.optionalKey(OrderDTOSchema),
  permissions: Schema.optionalKey(PermissionsDTOSchema),
  settings: Schema.optionalKey(SettingsDTOSchema),
})

export type ViewDTO = Schema.Schema.Type<typeof ViewDTOSchema>

export const ViewDetailsDTOSchema = Schema.Struct({
  access: Schema.optionalKey(AccessDTOSchema),
  actions: Schema.optionalKey(Schema.Array(ActionDTOSchema)),
  filter: Schema.optionalKey(FilterDTOSchema),
  view: Schema.optionalKey(ViewDTOSchema),
  viewId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ViewDetailsDTO = Schema.Schema.Type<typeof ViewDetailsDTOSchema>

export const ViewWithIdDTOSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(ColumnDTOSchema)),
  order: Schema.optionalKey(OrderDTOSchema),
  permissions: Schema.optionalKey(PermissionsDTOSchema),
  settings: Schema.optionalKey(SettingsDTOSchema),
  viewId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ViewWithIdDTO = Schema.Schema.Type<typeof ViewWithIdDTOSchema>

export const ViewsBriefDTOSchema = Schema.Struct({
  access: Schema.optionalKey(AccessDTOSchema),
  list: Schema.optionalKey(Schema.Array(ViewBriefDTOSchema)),
})

export type ViewsBriefDTO = Schema.Schema.Type<typeof ViewsBriefDTOSchema>

export const XAUTHACCESSTOKENSecurityScheme = {
  in: 'header',
  name: 'X-AUTH-ACCESS-TOKEN',
  type: 'apiKey',
}

export const getAccountingCustomersInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const postAccountingCustomersInvoicesHandler = defineHandler({})

export const postAccountingCustomersInvoicesDocumentsHandler = defineHandler({})

export const getAccountingCustomersInvoicesIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const postAccountingCustomersInvoicesSendRemindersHandler = defineHandler({})

export const getAccountingCustomersInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ embed: Schema.optionalKey(Schema.String) })),
})

export const deleteAccountingCustomersInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getAccountingCustomersInvoicesInvoiceIdDatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getAccountingCustomersInvoicesInvoiceIdDocumentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postAccountingCustomersInvoicesInvoiceIdDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postAccountingCustomersInvoicesInvoiceIdDuplicateProFormaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getAccountingCustomersInvoicesInvoiceIdPaymentTermsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getAccountingCustomersInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postAccountingCustomersInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postAccountingCustomersInvoicesInvoiceIdSendReminderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteAccountingCustomersPaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getAccountingProvidersInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const postAccountingProvidersInvoicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProviderInvoiceCreateDTOSchema),
})

export const getAccountingProvidersInvoicesIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const getAccountingProvidersInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteAccountingProvidersInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getAccountingProvidersInvoicesInvoiceIdDocumentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getAccountingProvidersInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postAccountingProvidersInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postAccountingProvidersInvoicesInvoiceIdSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postAccountingProvidersInvoicesInvoiceIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(StatusRequestDTOSchema),
})

export const deleteAccountingProvidersPaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getBrowserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      additionalOrder: Schema.optionalKey(Schema.String),
      useDeferredColumns: Schema.optionalKey(Schema.String),
      maxRows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getBrowserCsvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      separator: Schema.optionalKey(Schema.String),
      secondarySeparator: Schema.optionalKey(Schema.String),
      additionalOrder: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getBrowserViewsDetailsForClassNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ className: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      placeName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getBrowserViewsDetailsForClassNameViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      className: Schema.String,
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      placeName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const postBrowserViewsDetailsForClassNameViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      className: Schema.String,
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'place name (denotes specific place in system with the table)': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('default')),
      ),
    }),
  ),
})

export const getBrowserViewsForClassNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ className: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      placeName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const postBrowserViewsForClassNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ className: Schema.String })),
})

export const getBrowserViewsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putBrowserViewsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteBrowserViewsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getBrowserViewsViewIdColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putBrowserViewsViewIdColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteBrowserViewsViewIdColumnsColumnNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      columnName: Schema.String,
    }),
  ),
})

export const getBrowserViewsViewIdColumnsColumnNameSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      columnName: Schema.String,
    }),
  ),
})

export const putBrowserViewsViewIdColumnsColumnNameSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      columnName: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getBrowserViewsViewIdFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putBrowserViewsViewIdFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putBrowserViewsViewIdFilterFilterPropertyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      filterProperty: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(FilterPropertyDTOSchema),
})

export const getBrowserViewsViewIdOrderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putBrowserViewsViewIdOrderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getBrowserViewsViewIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putBrowserViewsViewIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PermissionsDTOSchema),
})

export const getBrowserViewsViewIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putBrowserViewsViewIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsDTOSchema),
})

export const getBrowserViewsViewIdSettingsLocalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putBrowserViewsViewIdSettingsLocalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      viewId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LocalSettingsDTOSchema),
})

export const getCustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const postCustomersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomerDTOSchema),
})

export const getCustomersIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      nameEquals: Schema.optionalKey(Schema.String),
      emailEquals: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCustomersPersonsHandler = defineHandler({})

export const postCustomersPersonsAccessTokenHandler = defineHandler({})

export const getCustomersPersonsIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const getCustomersPersonsPersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putCustomersPersonsPersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteCustomersPersonsPersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getCustomersPersonsPersonIdContactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putCustomersPersonsPersonIdContactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getCustomersPersonsPersonIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putCustomersPersonsPersonIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteCustomersPriceListsPriceListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceListId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ embed: Schema.optionalKey(Schema.String) })),
})

export const putCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomerDTOSchema),
})

export const deleteCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getCustomersCustomerIdAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putCustomersCustomerIdAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddressDTOSchema),
})

export const getCustomersCustomerIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putCustomersCustomerIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CategoriesDTOSchema),
})

export const getCustomersCustomerIdContactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putCustomersCustomerIdContactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContactDTOSchema),
})

export const getCustomersCustomerIdCorrespondenceAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putCustomersCustomerIdCorrespondenceAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddressDTOSchema),
})

export const getCustomersCustomerIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putCustomersCustomerIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomFieldsDTOSchema),
})

export const getCustomersCustomerIdCustomFieldsCustomFieldKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      customFieldKey: Schema.String,
    }),
  ),
})

export const putCustomersCustomerIdCustomFieldsCustomFieldKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      customFieldKey: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomFieldDTOSchema),
})

export const getCustomersCustomerIdIndustriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putCustomersCustomerIdIndustriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CategoriesDTOSchema),
})

export const getDictionariesActiveHandler = defineHandler({})

export const getDictionariesAllHandler = defineHandler({})

export const getDictionariesCurrencyIsoCodeExchangeRateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ isoCode: Schema.String })),
})

export const postDictionariesCurrencyIsoCodeExchangeRateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ isoCode: Schema.String })),
  json: Schema.toStandardSchemaV1(CurrencyHistoryDTOSchema),
})

export const getDictionariesTypeActiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) }),
  ),
})

export const getDictionariesTypeAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) }),
  ),
})

export const getDictionariesTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postFilesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(FileToUploadDtoSchema),
})

export const getJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const putJobsJobIdDatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(JobDatesDtoSchema),
})

export const getJobsJobIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const postJobsJobIdFilesOutputHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const getJobsJobIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      jobId: Schema.String,
      fileId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putJobsJobIdInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(InstructionsDTOSchema),
})

export const putJobsJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(JobStatusDTOSchema),
})

export const putJobsJobIdVendorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(AssignVendorDTOSchema),
})

export const getLicenseHandler = defineHandler({})

export const postLicenseRefreshHandler = defineHandler({})

export const postMacrosMacroIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      macroId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postProjectsHandler = defineHandler({})

export const getProjectsFilesFileIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
})

export const getProjectsIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ embed: Schema.optionalKey(Schema.String) })),
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const getProjectsProjectIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putProjectsProjectIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ContactsDTOSchema),
})

export const getProjectsProjectIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putProjectsProjectIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomFieldsDTOSchema),
})

export const getProjectsProjectIdDatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putProjectsProjectIdDatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ProjectDatesDTOSchema),
})

export const getProjectsProjectIdFinanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const postProjectsProjectIdFinancePayablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(PayableCreateDTOSchema),
})

export const putProjectsProjectIdFinancePayablesPayableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      payableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayableDTOSchema),
})

export const deleteProjectsProjectIdFinancePayablesPayableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      payableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postProjectsProjectIdFinanceReceivablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ReceivableCreateDTOSchema),
})

export const putProjectsProjectIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      receivableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReceivableDTOSchema),
})

export const deleteProjectsProjectIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      receivableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProjectsProjectIdInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putProjectsProjectIdInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(InstructionsDTOSchema),
})

export const postProjectsProjectIdLanguageCombinationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(CommonLanguageCombinationDTOSchema),
})

export const postProjectsProjectIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(TaskCreateDTOSchema),
})

export const getProvidersIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const getProvidersPersonsIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const getProvidersPersonsPersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteProvidersPersonsPersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProvidersPersonsPersonIdContactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProvidersPersonsPersonIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postProvidersPersonsPersonIdNotificationInvitationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteProvidersPriceListsPriceListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceListId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProvidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ embed: Schema.optionalKey(Schema.String) })),
})

export const deleteProvidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProvidersProviderIdAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProvidersProviderIdCompetenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProvidersProviderIdContactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProvidersProviderIdCorrespondenceAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProvidersProviderIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postProvidersProviderIdNotificationInvitationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getQuotesIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const getQuotesQuoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ embed: Schema.optionalKey(Schema.String) })),
})

export const deleteQuotesQuoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const postQuotesQuoteIdConfirmationSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const getQuotesQuoteIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const putQuotesQuoteIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomFieldsDTOSchema),
})

export const getQuotesQuoteIdDatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const getQuotesQuoteIdFinanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const postQuotesQuoteIdFinancePayablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(PayableCreateDTOSchema),
})

export const putQuotesQuoteIdFinancePayablesPayableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      quoteId: Schema.String,
      payableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayableDTOSchema),
})

export const deleteQuotesQuoteIdFinancePayablesPayableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      quoteId: Schema.String,
      payableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postQuotesQuoteIdFinanceReceivablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(ReceivableCreateDTOSchema),
})

export const putQuotesQuoteIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      quoteId: Schema.String,
      receivableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReceivableDTOSchema),
})

export const deleteQuotesQuoteIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      quoteId: Schema.String,
      receivableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getQuotesQuoteIdInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const putQuotesQuoteIdInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(InstructionsDTOSchema),
})

export const postQuotesQuoteIdLanguageCombinationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(CommonLanguageCombinationDTOSchema),
})

export const postQuotesQuoteIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const postQuotesQuoteIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(TaskDTOSchema),
})

export const postReportsExportXmlHandler = defineHandler({})

export const postReportsImportXmlHandler = defineHandler({})

export const deleteReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postReportsReportIdDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putReportsReportIdPreferredHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReportsReportIdResultCsvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReportsReportIdResultPrinterFriendlyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getServicesActiveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) }),
  ),
})

export const getServicesAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) }),
  ),
})

export const getSubscriptionHandler = defineHandler({})

export const postSubscriptionHandler = defineHandler({})

export const getSubscriptionSupportsHandler = defineHandler({})

export const deleteSubscriptionSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
})

export const deleteTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      removeFilesFromDisc: Schema.optionalKey(
        Schema.String.check(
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
      ),
      removeExternalProjects: Schema.optionalKey(
        Schema.String.check(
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
      ),
      forceJobsRemoval: Schema.optionalKey(
        Schema.String.check(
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
      ),
    }),
  ),
})

export const putTasksTaskIdClientTaskPONumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const getTasksTaskIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
})

export const putTasksTaskIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
  json: Schema.toStandardSchemaV1(ContactsDTOSchema),
})

export const getTasksTaskIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
})

export const putTasksTaskIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomFieldsDTOSchema),
})

export const getTasksTaskIdDatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
})

export const putTasksTaskIdDatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
  json: Schema.toStandardSchemaV1(ProjectDatesDTOSchema),
})

export const getTasksTaskIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
})

export const postTasksTaskIdFilesInputHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
  json: Schema.toStandardSchemaV1(FileDTOSchema),
})

export const getTasksTaskIdInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
})

export const putTasksTaskIdInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
  json: Schema.toStandardSchemaV1(InstructionsDTOSchema),
})

export const putTasksTaskIdNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const getTasksTaskIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
})

export const postTasksTaskIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
})

export const getUsersHandler = defineHandler({})

export const getUsersMeHandler = defineHandler({})

export const getUsersMeTimeZoneHandler = defineHandler({})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserDTOSchema),
})

export const getUsersUserIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putUsersUserIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomFieldsDTOSchema),
})

export const getUsersUserIdCustomFieldsCustomFieldKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      customFieldKey: Schema.String,
    }),
  ),
})

export const putUsersUserIdCustomFieldsCustomFieldKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      customFieldKey: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomFieldDTOSchema),
})

export const putUsersUserIdPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      newPassword: Schema.optionalKey(Schema.String.annotate({ description: 'new password' })),
      oldPassword: Schema.optionalKey(Schema.String.annotate({ description: 'old password' })),
    }),
  ),
})

export const getV2JobsForExternalIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      externalProjectId: Schema.optionalKey(Schema.String),
      externalId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getV2JobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const putV2JobsJobIdDatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(JobDatesDtoSchema),
})

export const postV2JobsJobIdFilesAddExternalLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(ExternalFileDtoSchema),
})

export const getV2JobsJobIdFilesDeliveredHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const putV2JobsJobIdFilesDeliveredAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(FileCategorizationsDtoSchema),
})

export const postV2JobsJobIdFilesDeliveredAddLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(FileLinkCategorizationsDtoSchema),
})

export const postV2JobsJobIdFilesDeliveredUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  form: Schema.toStandardSchemaV1(FileToUploadDtoSchema),
})

export const getV2JobsJobIdFilesSharedReferenceFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const putV2JobsJobIdFilesSharedReferenceFilesShareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const getV2JobsJobIdFilesSharedWorkFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const putV2JobsJobIdFilesSharedWorkFilesShareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const putV2JobsJobIdFilesStopSharingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const putV2JobsJobIdInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const putV2JobsJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(JobStatusDTOSchema),
})

export const putV2JobsJobIdVendorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(VendorPriceProfileDTOSchema),
})

export const postV2ProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProjectCreateDTOSchema),
})

export const postV2ProjectsFilesArchiveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FilesDtoSchema),
})

export const getV2ProjectsFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
})

export const getV2ProjectsFilesFileIdDownloadFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, fileName: Schema.String }),
  ),
})

export const getV2ProjectsForExternalIdExternalProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ externalProjectId: Schema.String })),
})

export const getV2ProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const postV2ProjectsProjectIdAddJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const getV2ProjectsProjectIdCatToolProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const getV2ProjectsProjectIdClientContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putV2ProjectsProjectIdClientContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(SmartContactsDTOSchema),
})

export const putV2ProjectsProjectIdClientDeadlineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(TimeDTOSchema),
})

export const putV2ProjectsProjectIdClientNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const putV2ProjectsProjectIdClientReferenceNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const getV2ProjectsProjectIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putV2ProjectsProjectIdCustomFieldsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, key: Schema.String })),
  json: Schema.toStandardSchemaV1(SmartCustomFieldDTOSchema),
})

export const getV2ProjectsProjectIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putV2ProjectsProjectIdFilesAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(FileCategorizationsDtoSchema),
})

export const postV2ProjectsProjectIdFilesAddExternalLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ExternalFileDtoSchema),
})

export const postV2ProjectsProjectIdFilesAddLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(FileLinkCategorizationsDtoSchema),
})

export const getV2ProjectsProjectIdFilesDeliverableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const postV2ProjectsProjectIdFilesUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  form: Schema.toStandardSchemaV1(FileToUploadDtoSchema),
})

export const getV2ProjectsProjectIdFinanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const postV2ProjectsProjectIdFinancePayablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(PayableCreateDTOSchema),
})

export const putV2ProjectsProjectIdFinancePayablesPayableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      payableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayableDTOSchema),
})

export const deleteV2ProjectsProjectIdFinancePayablesPayableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      payableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postV2ProjectsProjectIdFinanceReceivablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ReceivableCreateDTOSchema),
})

export const putV2ProjectsProjectIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      receivableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReceivableDTOSchema),
})

export const deleteV2ProjectsProjectIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      receivableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putV2ProjectsProjectIdInternalNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const getV2ProjectsProjectIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putV2ProjectsProjectIdOrderDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(TimeDTOSchema),
})

export const getV2ProjectsProjectIdProcessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putV2ProjectsProjectIdSourceLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(SourceLanguageDTOSchema),
})

export const putV2ProjectsProjectIdSpecializationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(SpecializationDTOSchema),
})

export const putV2ProjectsProjectIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ProjectStatusDTOSchema),
})

export const putV2ProjectsProjectIdTargetLanguagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(TargetLanguagesDTOSchema),
})

export const putV2ProjectsProjectIdVendorInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const putV2ProjectsProjectIdVolumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(BigDecimalDTOSchema),
})

export const postV2QuotesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QuoteCreateDTOSchema),
})

export const postV2QuotesFilesArchiveHandler = defineHandler({})

export const getV2QuotesFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
})

export const getV2QuotesFilesFileIdDownloadFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, fileName: Schema.String }),
  ),
})

export const getV2QuotesQuoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const putV2QuotesQuoteIdBusinessDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getV2QuotesQuoteIdClientContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const putV2QuotesQuoteIdClientContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const putV2QuotesQuoteIdClientNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const putV2QuotesQuoteIdClientReferenceNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const getV2QuotesQuoteIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const putV2QuotesQuoteIdCustomFieldsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String, key: Schema.String })),
  json: Schema.toStandardSchemaV1(SmartCustomFieldDTOSchema),
})

export const putV2QuotesQuoteIdExpectedDeliveryDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(TimeDTOSchema),
})

export const getV2QuotesQuoteIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const putV2QuotesQuoteIdFilesAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(TimeDTOSchema),
})

export const postV2QuotesQuoteIdFilesUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  form: Schema.toStandardSchemaV1(FileToUploadDtoSchema),
})

export const getV2QuotesQuoteIdFinanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const postV2QuotesQuoteIdFinancePayablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(PayableCreateDTOSchema),
})

export const putV2QuotesQuoteIdFinancePayablesPayableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      quoteId: Schema.String,
      payableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayableDTOSchema),
})

export const deleteV2QuotesQuoteIdFinancePayablesPayableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      quoteId: Schema.String,
      payableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postV2QuotesQuoteIdFinanceReceivablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(ReceivableCreateDTOSchema),
})

export const putV2QuotesQuoteIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      quoteId: Schema.String,
      receivableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReceivableDTOSchema),
})

export const deleteV2QuotesQuoteIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      quoteId: Schema.String,
      receivableId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putV2QuotesQuoteIdInternalNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const getV2QuotesQuoteIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
})

export const putV2QuotesQuoteIdQuoteExpiryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(TimeDTOSchema),
})

export const putV2QuotesQuoteIdSourceLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(SourceLanguageDTOSchema),
})

export const putV2QuotesQuoteIdSpecializationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(SpecializationDTOSchema),
})

export const putV2QuotesQuoteIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(ProjectStatusDTOSchema),
})

export const putV2QuotesQuoteIdTargetLanguagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(TargetLanguagesDTOSchema),
})

export const putV2QuotesQuoteIdVendorInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(StringDTOSchema),
})

export const putV2QuotesQuoteIdVolumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })),
  json: Schema.toStandardSchemaV1(BigDecimalDTOSchema),
})
