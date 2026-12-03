import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApiCoreDtoAccountingConversionOptionsSchema = Schema.Struct({
  hideComCost: Schema.optionalKey(Schema.Boolean),
  hideCost: Schema.optionalKey(Schema.Boolean),
  hideCount: Schema.optionalKey(Schema.Boolean),
  hideParams: Schema.optionalKey(Schema.Boolean),
  hideValue: Schema.optionalKey(Schema.Boolean),
  percentCommission: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  percentValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ApiCoreDtoAccountingConversionOptions = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingConversionOptionsSchema
>

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoAccountingDomainWhitelistEntry = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreDtoAccountingExtendedGrantsSchema = Schema.Struct({
  allowAllGrants: Schema.optionalKey(Schema.Boolean),
  allowGroupCreation: Schema.optionalKey(Schema.Boolean),
})

export type ApiCoreDtoAccountingExtendedGrants = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingExtendedGrantsSchema
>

export const ApiCoreResponsesEntityUriSystemInt64Schema = Schema.Struct({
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
  uri: Schema.optionalKey(Schema.String),
})

export type ApiCoreResponsesEntityUriSystemInt64 = Schema.Schema.Type<
  typeof ApiCoreResponsesEntityUriSystemInt64Schema
>

export const ApiCoreDtoGrantsGrantSchema = Schema.Struct({
  DatapointType: Schema.optionalKey(Schema.String),
  Entity: Schema.optionalKey(ApiCoreResponsesEntityUriSystemInt64Schema),
  EntityName: Schema.optionalKey(Schema.String),
  EntityType: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoGrantsGrant = Schema.Schema.Type<typeof ApiCoreDtoGrantsGrantSchema>

export const ApiCoreDtoAccountingHitOptionsSchema = Schema.Struct({
  hideReferrer: Schema.optionalKey(Schema.Boolean),
})

export type ApiCoreDtoAccountingHitOptions = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingHitOptionsSchema
>

export const ApiCoreDtoAccountingGuestSchema = Schema.Struct({
  apiKey: Schema.optionalKey(Schema.String),
  conversionOptions: Schema.optionalKey(ApiCoreDtoAccountingConversionOptionsSchema),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  currentGrant: Schema.optionalKey(ApiCoreDtoGrantsGrantSchema),
  dateFormat: Schema.optionalKey(Schema.String),
  decimalSeparator: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  extendedGrants: Schema.optionalKey(ApiCoreDtoAccountingExtendedGrantsSchema),
  groupGrants: Schema.optionalKey(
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
  hitOptions: Schema.optionalKey(ApiCoreDtoAccountingHitOptionsSchema),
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
  key: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  loginCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  numberGroupSeparator: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  timeFormat: Schema.optionalKey(Schema.Literals(['AmPm', 'H24'])),
  timeZone: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  timeframeMinDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  timezonename: Schema.optionalKey(Schema.String),
  tlGrants: Schema.optionalKey(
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
  tpGrants: Schema.optionalKey(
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
  userName: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoAccountingGuest = Schema.Schema.Type<typeof ApiCoreDtoAccountingGuestSchema>

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoAccountingIpBlacklistEntry = Schema.Schema.Type<
  typeof ApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreDtoAccountingPlanSchema = Schema.Struct({
  allowedPersonalDomains: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  allowedPersonalUrls: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  billingPeriodEnd: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  billingPeriodStart: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  bonusMonthlyEvents: Schema.optionalKey(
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
  maximumDatapoints: Schema.optionalKey(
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
  maximumGuests: Schema.optionalKey(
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
  monthlyEvents: Schema.optionalKey(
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
  price: Schema.optionalKey(Schema.Number),
  profileId: Schema.optionalKey(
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
  recurring: Schema.optionalKey(Schema.Boolean),
  recurringPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  usedDatapoints: Schema.optionalKey(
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
  usedMonthlyEvents: Schema.optionalKey(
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

export type ApiCoreDtoAccountingPlan = Schema.Schema.Type<typeof ApiCoreDtoAccountingPlanSchema>

export const ApiCoreDtoAccountingUserSchema = Schema.Struct({
  boGoVal: Schema.optionalKey(Schema.String),
  bonusClicks: Schema.optionalKey(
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
  companyName: Schema.optionalKey(Schema.String),
  companyRole: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  redirectOnly: Schema.optionalKey(Schema.Boolean),
  registrationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  timeframeMinDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  timezone: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  timezonename: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoAccountingUser = Schema.Schema.Type<typeof ApiCoreDtoAccountingUserSchema>

export const SystemObjectSchema = Schema.Struct({})

export type SystemObject = Schema.Schema.Type<typeof SystemObjectSchema>

type ApiCoreDtoAggregatedAggregatedResultType = {
  activityDay?: string
  commissionsCost?: number
  conversionsCost?: number
  conversionsValue?: number
  convertedClicks?: number
  entityData?: Schema.Schema.Type<typeof SystemObjectSchema>
  entityId?: string
  fromDay?: string
  hourlyBreakDown?: { [key: string]: ApiCoreDtoAggregatedAggregatedResultType }
  lastHitDate?: string
  spiderHitsCount?: number
  toDay?: string
  totalClicks?: number
  totalViews?: number
  uniqueClicks?: number
  uniqueConversions?: number
  uniqueViews?: number
}

export const ApiCoreDtoAggregatedAggregatedResultSchema: Schema.Codec<
  ApiCoreDtoAggregatedAggregatedResultType,
  unknown
> = Schema.Struct({
  activityDay: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  commissionsCost: Schema.optionalKey(Schema.Number),
  conversionsCost: Schema.optionalKey(Schema.Number),
  conversionsValue: Schema.optionalKey(Schema.Number),
  convertedClicks: Schema.optionalKey(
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
  entityData: Schema.optionalKey(SystemObjectSchema),
  entityId: Schema.optionalKey(Schema.String),
  fromDay: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  hourlyBreakDown: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => ApiCoreDtoAggregatedAggregatedResultSchema),
    ),
  ),
  lastHitDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  spiderHitsCount: Schema.optionalKey(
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
  toDay: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  totalClicks: Schema.optionalKey(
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
  totalViews: Schema.optionalKey(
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
  uniqueClicks: Schema.optionalKey(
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
  uniqueConversions: Schema.optionalKey(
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
  uniqueViews: Schema.optionalKey(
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

export type ApiCoreDtoAggregatedAggregatedResult = Schema.Schema.Type<
  typeof ApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = Schema.Struct({
  count: Schema.optionalKey(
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
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offset: Schema.optionalKey(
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
  result: Schema.optionalKey(Schema.Array(ApiCoreDtoAggregatedAggregatedResultSchema)),
})

export type ApiCoreDtoAggregatedAggregatedSummaryResult = Schema.Schema.Type<
  typeof ApiCoreDtoAggregatedAggregatedSummaryResultSchema
>

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = Schema.Struct({
  browserType: Schema.optionalKey(Schema.String),
  familyId: Schema.optionalKey(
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
  familyName: Schema.optionalKey(Schema.String),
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

export type ApiCoreDtoClickStreamHitBrowserInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitBrowserInfoSchema
>

export const ApiCoreDtoClickStreamHitConversionInfoSchema = Schema.Struct({
  accessTime: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  comcost: Schema.optionalKey(Schema.Number),
  cost: Schema.optionalKey(Schema.Number),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  deleted: Schema.optionalKey(Schema.Boolean),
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
  parameter: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Number),
})

export type ApiCoreDtoClickStreamHitConversionInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitConversionInfoSchema
>

export const ApiCoreDtoTagsTagSchema = Schema.Struct({
  datapoints: Schema.optionalKey(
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
  groups: Schema.optionalKey(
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

export type ApiCoreDtoTagsTag = Schema.Schema.Type<typeof ApiCoreDtoTagsTagSchema>

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  datapointFavourite: Schema.optionalKey(Schema.Boolean),
  datapointId: Schema.optionalKey(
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
  datapointName: Schema.optionalKey(Schema.String),
  datapointTitle: Schema.optionalKey(Schema.String),
  datapointType: Schema.optionalKey(Schema.String),
  destinationUrl: Schema.optionalKey(Schema.String),
  groupId: Schema.optionalKey(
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
  groupName: Schema.optionalKey(Schema.String),
  isABTest: Schema.optionalKey(Schema.Boolean),
  isPrivateShared: Schema.optionalKey(Schema.Boolean),
  isPublic: Schema.optionalKey(Schema.Boolean),
  notes: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted'])),
  tags: Schema.optionalKey(Schema.Array(ApiCoreDtoTagsTagSchema)),
  trackingCode: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHitDatapointInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitDatapointInfoSchema
>

export const ApiCoreDtoClickStreamHitLocationInfoSchema = Schema.Struct({
  areacode: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  latitude: Schema.optionalKey(Schema.Number),
  longitude: Schema.optionalKey(Schema.Number),
  metrocode: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(Schema.String),
  postalcode: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHitLocationInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitLocationInfoSchema
>

export const ApiCoreDtoClickStreamHitOsInfoSchema = Schema.Struct({
  familyId: Schema.optionalKey(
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
  familyName: Schema.optionalKey(Schema.String),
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

export type ApiCoreDtoClickStreamHitOsInfo = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitOsInfoSchema
>

export const ApiCoreDtoClickStreamHitSourceSchema = Schema.Struct({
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
  param: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHitSource = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitSourceSchema
>

export const ApiCoreDtoClickStreamHitSchema = Schema.Struct({
  accessTime: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  browser: Schema.optionalKey(ApiCoreDtoClickStreamHitBrowserInfoSchema),
  clientLanguage: Schema.optionalKey(Schema.String),
  conversion1: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion2: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion3: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion4: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversion5: Schema.optionalKey(ApiCoreDtoClickStreamHitConversionInfoSchema),
  conversions: Schema.optionalKey(Schema.Array(ApiCoreDtoClickStreamHitConversionInfoSchema)),
  entity: Schema.optionalKey(ApiCoreDtoClickStreamHitDatapointInfoSchema),
  ip: Schema.optionalKey(Schema.String),
  isProxy: Schema.optionalKey(Schema.String),
  isSpider: Schema.optionalKey(Schema.String),
  isUnique: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(ApiCoreDtoClickStreamHitLocationInfoSchema),
  org: Schema.optionalKey(Schema.String),
  os: Schema.optionalKey(ApiCoreDtoClickStreamHitOsInfoSchema),
  queryParams: Schema.optionalKey(Schema.String),
  realDestinationUrl: Schema.optionalKey(Schema.String),
  referer: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(ApiCoreDtoClickStreamHitSourceSchema),
  type: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHit = Schema.Schema.Type<typeof ApiCoreDtoClickStreamHitSchema>

export const ApiCoreDtoClickStreamHitListPageSchema = Schema.Struct({
  hits: Schema.optionalKey(Schema.Array(ApiCoreDtoClickStreamHitSchema)),
  lastKey: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoClickStreamHitListPage = Schema.Schema.Type<
  typeof ApiCoreDtoClickStreamHitListPageSchema
>

export const ApiCoreDtoConversionsConversionSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  deleted: Schema.optionalKey(Schema.Boolean),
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
  name: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.Literals(['Http', 'Https'])),
  value: Schema.optionalKey(Schema.Number),
})

export type ApiCoreDtoConversionsConversion = Schema.Schema.Type<
  typeof ApiCoreDtoConversionsConversionSchema
>

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = Schema.Struct({
  emailDestinationUrl: Schema.optionalKey(Schema.String),
  mobileDestinationUrl: Schema.optionalKey(Schema.String),
  spidersDestinationUrl: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsBrowserBaseDestinationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema
>

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsMultipleDestinationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsMultipleDestinationItemSchema
>

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = Schema.Struct({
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

export type ApiCoreDtoDatapointsDatapointRetargetingInfo = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema
>

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = Schema.Struct({
  firstDestinationUrl: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsUniqueDestinationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema
>

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = Schema.Struct({
  languageCode: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsUrlByLanguageItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema
>

export const ApiCoreDtoDatapointsUrlByNationItemSchema = Schema.Struct({
  nation: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsUrlByNationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema
>

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ApiCoreDtoDatapointsWeightedDestinationItem = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsWeightedDestinationItemSchema
>

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = Schema.Struct({
  appendQuery: Schema.optionalKey(Schema.Boolean),
  browserDestinationItem: Schema.optionalKey(ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema),
  destinationMode: Schema.optionalKey(
    Schema.Literals([
      'Simple',
      'RandomDestination',
      'DestinationByLanguage',
      'SpilloverDestination',
      'DynamicUrl',
      'BrowserDestination',
      'DestinationByNation',
      'UniqueDestination',
      'SequentialDestination',
      'WeightedDestination',
    ]),
  ),
  domainId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  encodeUrl: Schema.optionalKey(Schema.Boolean),
  expirationClicks: Schema.optionalKey(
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
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  firstUrl: Schema.optionalKey(Schema.String),
  goDomainId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  hideUrl: Schema.optionalKey(Schema.Boolean),
  hideUrlTitle: Schema.optionalKey(Schema.String),
  isABTest: Schema.optionalKey(Schema.Boolean),
  password: Schema.optionalKey(Schema.String),
  pauseAfterClicksExpiration: Schema.optionalKey(Schema.Boolean),
  pauseAfterDateExpiration: Schema.optionalKey(Schema.Boolean),
  randomDestinationItems: Schema.optionalKey(
    Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
  ),
  redirectType: Schema.optionalKey(Schema.Literals(['PermanentRedirect', 'TemporaryRedirect'])),
  referrerClean: Schema.optionalKey(Schema.Literals(['None', 'Clean', 'Myself'])),
  scripts: Schema.optionalKey(Schema.Array(ApiCoreDtoDatapointsDatapointRetargetingInfoSchema)),
  sequentialDestinationItems: Schema.optionalKey(
    Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
  ),
  spilloverDestinationItems: Schema.optionalKey(
    Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
  ),
  uniqueDestinationItem: Schema.optionalKey(ApiCoreDtoDatapointsUniqueDestinationItemSchema),
  url: Schema.optionalKey(Schema.String),
  urlAfterClicksExpiration: Schema.optionalKey(Schema.String),
  urlAfterDateExpiration: Schema.optionalKey(Schema.String),
  urlsByLanguage: Schema.optionalKey(Schema.Array(ApiCoreDtoDatapointsUrlByLanguageItemSchema)),
  urlsByNation: Schema.optionalKey(Schema.Array(ApiCoreDtoDatapointsUrlByNationItemSchema)),
  weightedDestinationItems: Schema.optionalKey(
    Schema.Array(ApiCoreDtoDatapointsWeightedDestinationItemSchema),
  ),
})

export type ApiCoreDtoDatapointsTrackingLinkSpecifics = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema
>

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = Schema.Struct({
  parameterNote: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoDatapointsTrackingPixelSpecifics = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsTrackingPixelSpecificsSchema
>

export const ApiCoreDtoDatapointsDatapointSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  encodeIp: Schema.optionalKey(Schema.Boolean),
  fifthConversionId: Schema.optionalKey(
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
  fifthConversionName: Schema.optionalKey(Schema.String),
  firstConversionId: Schema.optionalKey(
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
  firstConversionName: Schema.optionalKey(Schema.String),
  fourthConversionId: Schema.optionalKey(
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
  fourthConversionName: Schema.optionalKey(Schema.String),
  groupId: Schema.optionalKey(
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
  groupName: Schema.optionalKey(Schema.String),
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
  isPublic: Schema.optionalKey(Schema.Boolean),
  isSecured: Schema.optionalKey(Schema.Boolean),
  lightTracking: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  preferred: Schema.optionalKey(Schema.Boolean),
  redirectOnly: Schema.optionalKey(Schema.Boolean),
  secondConversionId: Schema.optionalKey(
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
  secondConversionName: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted'])),
  tags: Schema.optionalKey(Schema.Array(ApiCoreDtoTagsTagSchema)),
  thirdConversionId: Schema.optionalKey(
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
  thirdConversionName: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  trackingCode: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['TrackingLink', 'TrackingPixel'])),
  typeTL: Schema.optionalKey(ApiCoreDtoDatapointsTrackingLinkSpecificsSchema),
  typeTP: Schema.optionalKey(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
  writePermited: Schema.optionalKey(Schema.Boolean),
})

export type ApiCoreDtoDatapointsDatapoint = Schema.Schema.Type<
  typeof ApiCoreDtoDatapointsDatapointSchema
>

export const ApiCoreDtoDomainsDomainSchema = Schema.Struct({
  custom404: Schema.optionalKey(Schema.String),
  customHomepage: Schema.optionalKey(Schema.String),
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
  type: Schema.optionalKey(Schema.Literals(['System', 'Go', 'Dedicated', 'Personal'])),
})

export type ApiCoreDtoDomainsDomain = Schema.Schema.Type<typeof ApiCoreDtoDomainsDomainSchema>

export const ApiCoreDtoEntityUriLongSchema = Schema.Struct({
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
  uri: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoEntityUriLong = Schema.Schema.Type<typeof ApiCoreDtoEntityUriLongSchema>

export const ApiCoreDtoGroupsGroupSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  deleted: Schema.optionalKey(Schema.Boolean),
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
  isPublic: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  preferred: Schema.optionalKey(Schema.Boolean),
  redirectOnly: Schema.optionalKey(Schema.Boolean),
  tags: Schema.optionalKey(Schema.Array(ApiCoreDtoTagsTagSchema)),
  writePermited: Schema.optionalKey(Schema.Boolean),
})

export type ApiCoreDtoGroupsGroup = Schema.Schema.Type<typeof ApiCoreDtoGroupsGroupSchema>

export const ApiCoreDtoRetargetingRetargetingScriptSchema = Schema.Struct({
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
  script: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoRetargetingRetargetingScript = Schema.Schema.Type<
  typeof ApiCoreDtoRetargetingRetargetingScriptSchema
>

export const ApiCoreDtoTopsTopItemSchema = Schema.Struct({
  entityData: Schema.optionalKey(SystemObjectSchema),
  id: Schema.optionalKey(Schema.String),
  lastHitDate: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  spiderClicks: Schema.optionalKey(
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
  spiderHits: Schema.optionalKey(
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
  spiderViews: Schema.optionalKey(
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
  totalClicks: Schema.optionalKey(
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
  totalCommissionsCost: Schema.optionalKey(Schema.Number),
  totalConversions: Schema.optionalKey(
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
  totalConversionsCost: Schema.optionalKey(Schema.Number),
  totalConversionsValue: Schema.optionalKey(Schema.Number),
  totalHits: Schema.optionalKey(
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
  totalViews: Schema.optionalKey(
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
  uniqueClicks: Schema.optionalKey(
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
  uniqueHits: Schema.optionalKey(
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
  uniqueViews: Schema.optionalKey(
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

export type ApiCoreDtoTopsTopItem = Schema.Schema.Type<typeof ApiCoreDtoTopsTopItemSchema>

export const ApiCoreDtoTopsTopSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: ' (A date in "YmdHis" format)',
      jsonSchemaExamples: ['20120203120530'],
    }),
  ),
  data: Schema.optionalKey(Schema.Array(ApiCoreDtoTopsTopItemSchema)),
  key: Schema.optionalKey(Schema.String),
})

export type ApiCoreDtoTopsTop = Schema.Schema.Type<typeof ApiCoreDtoTopsTopSchema>

export const ApiCoreRequestsConversionPatchBodySchema = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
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
  ReplaceId: Schema.optionalKey(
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

export type ApiCoreRequestsConversionPatchBody = Schema.Schema.Type<
  typeof ApiCoreRequestsConversionPatchBodySchema
>

export const ApiCoreRequestsDatapointsBatchSchema = Schema.Struct({
  List: Schema.optionalKey(Schema.Array(ApiCoreDtoDatapointsDatapointSchema)),
})

export type ApiCoreRequestsDatapointsBatch = Schema.Schema.Type<
  typeof ApiCoreRequestsDatapointsBatchSchema
>

export const ApiCoreRequestsDeleteBatchSchema = Schema.Struct({
  Entities: Schema.optionalKey(Schema.Array(ApiCoreDtoEntityUriLongSchema)),
})

export type ApiCoreRequestsDeleteBatch = Schema.Schema.Type<typeof ApiCoreRequestsDeleteBatchSchema>

export const ApiCoreRequestsGenericTextPatchSchema = Schema.Struct({
  Text: Schema.optionalKey(Schema.String),
})

export type ApiCoreRequestsGenericTextPatch = Schema.Schema.Type<
  typeof ApiCoreRequestsGenericTextPatchSchema
>

export const ApiCoreRequestsPatchBodySchema = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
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

export type ApiCoreRequestsPatchBody = Schema.Schema.Type<typeof ApiCoreRequestsPatchBodySchema>

export const ApiCoreRequestsPatchBodyBatchSchema = Schema.Struct({
  PatchRequests: Schema.optionalKey(Schema.Array(ApiCoreRequestsPatchBodySchema)),
})

export type ApiCoreRequestsPatchBodyBatch = Schema.Schema.Type<
  typeof ApiCoreRequestsPatchBodyBatchSchema
>

export const ApiCoreRequestsPermissionPatchRequestSchema = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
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
  Verb: Schema.optionalKey(Schema.String),
})

export type ApiCoreRequestsPermissionPatchRequest = Schema.Schema.Type<
  typeof ApiCoreRequestsPermissionPatchRequestSchema
>

export const ApiCoreResponsesCountResponceSchema = Schema.Struct({
  count: Schema.optionalKey(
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

export type ApiCoreResponsesCountResponce = Schema.Schema.Type<
  typeof ApiCoreResponsesCountResponceSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  Schema.Struct({
    entities: Schema.optionalKey(Schema.Array(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
  })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry =
  Schema.Schema.Type<
    typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema
  >

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema =
  Schema.Struct({
    entities: Schema.optionalKey(Schema.Array(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
  })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry =
  Schema.Schema.Type<
    typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema
  >

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema =
  Schema.Struct({
    entities: Schema.optionalKey(Schema.Array(ApiCoreDtoAggregatedAggregatedResultSchema)),
  })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult =
  Schema.Schema.Type<
    typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema
  >

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(ApiCoreDtoClickStreamHitSchema)),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit = Schema.Schema.Type<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(ApiCoreDtoGrantsGrantSchema)),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant = Schema.Schema.Type<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema =
  Schema.Struct({
    entities: Schema.optionalKey(Schema.Array(ApiCoreResponsesEntityUriSystemInt64Schema)),
  })

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64 =
  Schema.Schema.Type<
    typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema
  >

export const ClickMeterInfrastructureValidationValidationFailureSchema = Schema.Struct({
  code: Schema.optionalKey(SystemObjectSchema),
  errorMessage: Schema.optionalKey(Schema.String),
  errorValue: Schema.optionalKey(SystemObjectSchema),
  property: Schema.optionalKey(Schema.String),
})

export type ClickMeterInfrastructureValidationValidationFailure = Schema.Schema.Type<
  typeof ClickMeterInfrastructureValidationValidationFailureSchema
>

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  Schema.Struct({
    entityData: Schema.optionalKey(ApiCoreDtoDatapointsDatapointSchema),
    errors: Schema.optionalKey(
      Schema.Array(ClickMeterInfrastructureValidationValidationFailureSchema),
    ),
    result: Schema.optionalKey(ApiCoreResponsesEntityUriSystemInt64Schema),
    status: Schema.optionalKey(Schema.String),
  })

export type ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64 =
  Schema.Schema.Type<
    typeof ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema
  >

export const ApiKeySecurityScheme = {
  description: 'API Key Authentication',
  in: 'header',
  name: 'X-Clickmeter-AuthKey',
  type: 'apiKey',
}

export const ApiCoreDtoDatapointsDatapointRequestBody = {
  content: {
    'application/json': { schema: ApiCoreDtoDatapointsDatapointSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreDtoDatapointsDatapointSchema },
    'text/json': { schema: ApiCoreDtoDatapointsDatapointSchema },
  },
  description: 'The body of the datapoint',
  required: true,
}
export const ApiCoreDtoGroupsGroupRequestBody = {
  content: {
    'application/json': { schema: ApiCoreDtoGroupsGroupSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreDtoGroupsGroupSchema },
    'text/json': { schema: ApiCoreDtoGroupsGroupSchema },
  },
  description: 'The body of the group',
  required: true,
}
export const ApiCoreDtoRetargetingRetargetingScriptRequestBody = {
  content: {
    'application/json': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
    'application/xml': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
    'text/json': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
    'text/xml': { schema: ApiCoreDtoRetargetingRetargetingScriptSchema },
  },
  description: 'The body of the retargeting script',
  required: true,
}
export const ApiCoreRequestsGenericTextPatchRequestBody = {
  content: {
    'application/json': { schema: ApiCoreRequestsGenericTextPatchSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreRequestsGenericTextPatchSchema },
    'application/xml': { schema: ApiCoreRequestsGenericTextPatchSchema },
    'text/json': { schema: ApiCoreRequestsGenericTextPatchSchema },
    'text/xml': { schema: ApiCoreRequestsGenericTextPatchSchema },
  },
  description: 'Patch requests',
  required: true,
}
export const ApiCoreRequestsPatchBodyRequestBody = {
  content: {
    'application/json': { schema: ApiCoreRequestsPatchBodySchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreRequestsPatchBodySchema },
    'application/xml': { schema: ApiCoreRequestsPatchBodySchema },
    'text/json': { schema: ApiCoreRequestsPatchBodySchema },
    'text/xml': { schema: ApiCoreRequestsPatchBodySchema },
  },
  description: 'The body patch',
  required: true,
}
export const ApiCoreRequestsPermissionPatchRequestRequestBody = {
  content: {
    'application/json': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
    'application/x-www-form-urlencoded': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
    'application/xml': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
    'text/json': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
    'text/xml': { schema: ApiCoreRequestsPermissionPatchRequestSchema },
  },
  description: 'The patch permission request',
  required: true,
}

export const getAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema),
})

export const postAccountHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      boGoVal: Schema.optionalKey(Schema.String),
      bonusClicks: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      companyName: Schema.optionalKey(Schema.String),
      companyRole: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      firstName: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
      phone: Schema.optionalKey(Schema.String),
      redirectOnly: Schema.optionalKey(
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
      registrationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      timeframeMinDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      timezone: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      timezonename: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema),
})

export const getAccountDomainwhitelistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
  ),
})

export const postAccountDomainwhitelistHandler = defineHandler({
  form: Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
  json: Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
})

export const deleteAccountDomainwhitelistWhitelistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ whitelistId: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
})

export const getAccountGuestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      sortBy: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      textSearch: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const postAccountGuestsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey: Schema.optionalKey(Schema.String),
      conversionOptions: Schema.optionalKey(
        Schema.Struct({
          hideComCost: Schema.optionalKey(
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
          hideCost: Schema.optionalKey(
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
          hideCount: Schema.optionalKey(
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
          hideParams: Schema.optionalKey(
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
          hideValue: Schema.optionalKey(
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
          percentCommission: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          percentValue: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      currentGrant: Schema.optionalKey(
        Schema.Struct({
          DatapointType: Schema.optionalKey(Schema.String),
          Entity: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
              uri: Schema.optionalKey(Schema.String),
            }),
          ),
          EntityName: Schema.optionalKey(Schema.String),
          EntityType: Schema.optionalKey(Schema.String),
          Type: Schema.optionalKey(Schema.String),
        }),
      ),
      dateFormat: Schema.optionalKey(Schema.String),
      decimalSeparator: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      extendedGrants: Schema.optionalKey(
        Schema.Struct({
          allowAllGrants: Schema.optionalKey(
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
          allowGroupCreation: Schema.optionalKey(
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
      groupGrants: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      hitOptions: Schema.optionalKey(
        Schema.Struct({
          hideReferrer: Schema.optionalKey(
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
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      key: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      loginCount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      name: Schema.optionalKey(Schema.String),
      notes: Schema.optionalKey(Schema.String),
      numberGroupSeparator: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
      timeFormat: Schema.optionalKey(Schema.Literals(['AmPm', 'H24'])),
      timeZone: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      timeframeMinDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      timezonename: Schema.optionalKey(Schema.String),
      tlGrants: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      tpGrants: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      userName: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema),
})

export const getAccountGuestsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ textSearch: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const getAccountGuestsGuestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      guestId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema),
})

export const postAccountGuestsGuestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      guestId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey: Schema.optionalKey(Schema.String),
      conversionOptions: Schema.optionalKey(
        Schema.Struct({
          hideComCost: Schema.optionalKey(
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
          hideCost: Schema.optionalKey(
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
          hideCount: Schema.optionalKey(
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
          hideParams: Schema.optionalKey(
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
          hideValue: Schema.optionalKey(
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
          percentCommission: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          percentValue: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      currentGrant: Schema.optionalKey(
        Schema.Struct({
          DatapointType: Schema.optionalKey(Schema.String),
          Entity: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
              uri: Schema.optionalKey(Schema.String),
            }),
          ),
          EntityName: Schema.optionalKey(Schema.String),
          EntityType: Schema.optionalKey(Schema.String),
          Type: Schema.optionalKey(Schema.String),
        }),
      ),
      dateFormat: Schema.optionalKey(Schema.String),
      decimalSeparator: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      extendedGrants: Schema.optionalKey(
        Schema.Struct({
          allowAllGrants: Schema.optionalKey(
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
          allowGroupCreation: Schema.optionalKey(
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
      groupGrants: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      hitOptions: Schema.optionalKey(
        Schema.Struct({
          hideReferrer: Schema.optionalKey(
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
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      key: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      loginCount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      name: Schema.optionalKey(Schema.String),
      notes: Schema.optionalKey(Schema.String),
      numberGroupSeparator: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
      timeFormat: Schema.optionalKey(Schema.Literals(['AmPm', 'H24'])),
      timeZone: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      timeframeMinDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      timezonename: Schema.optionalKey(Schema.String),
      tlGrants: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      tpGrants: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      userName: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema),
})

export const deleteAccountGuestsGuestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      guestId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getAccountGuestsGuestIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      guestId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entityType: Schema.optionalKey(Schema.Literals(['datapoint', 'group'])),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      type: Schema.optionalKey(Schema.Literals(['r', 'w'])),
      entityId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema),
})

export const getAccountGuestsGuestIdPermissionsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      guestId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entityType: Schema.optionalKey(Schema.Literals(['datapoint', 'group'])),
      type: Schema.optionalKey(Schema.Literals(['r', 'w'])),
      entityId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const putAccountGuestsGuestIdTypePermissionsPatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      guestId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      type: Schema.Literals(['datapoint', 'group']),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.optionalKey(Schema.String),
      Id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      Verb: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const postAccountGuestsGuestIdTypePermissionsPatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      guestId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      type: Schema.Literals(['datapoint', 'group']),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.optionalKey(Schema.String),
      Id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      Verb: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getAccountIpblacklistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
  ),
})

export const postAccountIpblacklistHandler = defineHandler({
  form: Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
  json: Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
})

export const deleteAccountIpblacklistBlacklistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ blacklistId: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
})

export const getAccountPlanHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema),
})

export const getAggregatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      hourly: Schema.optionalKey(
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
      onlyFavorites: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema),
})

export const getAggregatedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      groupBy: Schema.optionalKey(Schema.Literals(['week', 'month'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ),
})

export const getAggregatedSummaryConversionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      sortBy: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      textSearch: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
})

export const getAggregatedSummaryDatapointsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      type: Schema.Literals(['tp', 'tl']),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tag: Schema.optionalKey(Schema.String),
      favourite: Schema.optionalKey(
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
      sortBy: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      groupId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      textSearch: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
})

export const getAggregatedSummaryGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      tag: Schema.optionalKey(Schema.String),
      favourite: Schema.optionalKey(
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
      sortBy: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      textSearch: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
})

export const getClickstreamHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      datapoint: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      conversion: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      filter: Schema.optionalKey(
        Schema.Literals(['', 'spiders', 'uniques', 'nonuniques', 'conversions']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema,
  ),
})

export const getConversionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const postConversionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      deleted: Schema.optionalKey(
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
      description: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      protocol: Schema.optionalKey(Schema.Literals(['Http', 'Https'])),
      value: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoConversionsConversionSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getConversionsAggregatedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      groupBy: Schema.optionalKey(Schema.Literals(['week', 'month'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ),
})

export const getConversionsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const getConversionsConversionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoConversionsConversionSchema),
})

export const postConversionsConversionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      deleted: Schema.optionalKey(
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
      description: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      protocol: Schema.optionalKey(Schema.Literals(['Http', 'Https'])),
      value: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoConversionsConversionSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const deleteConversionsConversionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getConversionsConversionIdAggregatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      favourite: Schema.optionalKey(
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
      hourly: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema),
})

export const getConversionsConversionIdAggregatedListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      groupBy: Schema.optionalKey(Schema.Literals(['week', 'month'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ),
})

export const getConversionsConversionIdDatapointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const putConversionsConversionIdDatapointsBatchPatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      PatchRequests: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                Action: Schema.optionalKey(Schema.String),
                Id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsPatchBodyBatchSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getConversionsConversionIdDatapointsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const putConversionsConversionIdDatapointsPatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.optionalKey(Schema.String),
      Id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      ReplaceId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsConversionPatchBodySchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getConversionsConversionIdHitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeframe: Schema.Literals([
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ]),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(Schema.String),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(
        Schema.Literals(['spiders', 'uniques', 'nonuniques', 'conversions']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema),
})

export const putConversionsConversionIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getDatapointsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      onlyFavorites: Schema.optionalKey(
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
      sortBy: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const postDatapointsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      encodeIp: Schema.optionalKey(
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
      fifthConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fifthConversionName: Schema.optionalKey(Schema.String),
      firstConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      firstConversionName: Schema.optionalKey(Schema.String),
      fourthConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fourthConversionName: Schema.optionalKey(Schema.String),
      groupId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      groupName: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      isPublic: Schema.optionalKey(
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
      isSecured: Schema.optionalKey(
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
      lightTracking: Schema.optionalKey(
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
      name: Schema.optionalKey(Schema.String),
      notes: Schema.optionalKey(Schema.String),
      preferred: Schema.optionalKey(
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
      redirectOnly: Schema.optionalKey(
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
      secondConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      secondConversionName: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted'])),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                datapoints: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                groups: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        ),
      ),
      thirdConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      thirdConversionName: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
      trackingCode: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['TrackingLink', 'TrackingPixel'])),
      typeTL: Schema.optionalKey(
        Schema.Struct({
          appendQuery: Schema.optionalKey(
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
          browserDestinationItem: Schema.optionalKey(
            ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
          ),
          destinationMode: Schema.optionalKey(
            Schema.Literals([
              'Simple',
              'RandomDestination',
              'DestinationByLanguage',
              'SpilloverDestination',
              'DynamicUrl',
              'BrowserDestination',
              'DestinationByNation',
              'UniqueDestination',
              'SequentialDestination',
              'WeightedDestination',
            ]),
          ),
          domainId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          encodeUrl: Schema.optionalKey(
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
          expirationClicks: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          expirationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          firstUrl: Schema.optionalKey(Schema.String),
          goDomainId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          hideUrl: Schema.optionalKey(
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
          hideUrlTitle: Schema.optionalKey(Schema.String),
          isABTest: Schema.optionalKey(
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
          password: Schema.optionalKey(Schema.String),
          pauseAfterClicksExpiration: Schema.optionalKey(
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
          pauseAfterDateExpiration: Schema.optionalKey(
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
          randomDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
            ),
          ),
          redirectType: Schema.optionalKey(
            Schema.Literals(['PermanentRedirect', 'TemporaryRedirect']),
          ),
          referrerClean: Schema.optionalKey(Schema.Literals(['None', 'Clean', 'Myself'])),
          scripts: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            ),
          ),
          sequentialDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
            ),
          ),
          spilloverDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
            ),
          ),
          uniqueDestinationItem: Schema.optionalKey(
            ApiCoreDtoDatapointsUniqueDestinationItemSchema,
          ),
          url: Schema.optionalKey(Schema.String),
          urlAfterClicksExpiration: Schema.optionalKey(Schema.String),
          urlAfterDateExpiration: Schema.optionalKey(Schema.String),
          urlsByLanguage: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByLanguageItemSchema)),
            ),
          ),
          urlsByNation: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByNationItemSchema)),
            ),
          ),
          weightedDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    url: Schema.optionalKey(Schema.String),
                    weight: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
      typeTP: Schema.optionalKey(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
      writePermited: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ApiCoreDtoDatapointsDatapointSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getDatapointsAggregatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      hourly: Schema.optionalKey(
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
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tag: Schema.optionalKey(Schema.String),
      favourite: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema),
})

export const getDatapointsAggregatedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['tp', 'tl']),
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tag: Schema.optionalKey(Schema.String),
      favourite: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(Schema.Literals(['week', 'month'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ),
})

export const putDatapointsBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      List: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                creationDate: Schema.optionalKey(
                  Schema.String.annotate({
                    description: ' (A date in "YmdHis" format)',
                    jsonSchemaExamples: ['20120203120530'],
                  }),
                ),
                encodeIp: Schema.optionalKey(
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
                fifthConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                fifthConversionName: Schema.optionalKey(Schema.String),
                firstConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                firstConversionName: Schema.optionalKey(Schema.String),
                fourthConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                fourthConversionName: Schema.optionalKey(Schema.String),
                groupId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                groupName: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                isPublic: Schema.optionalKey(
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
                isSecured: Schema.optionalKey(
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
                lightTracking: Schema.optionalKey(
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
                name: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(Schema.String),
                preferred: Schema.optionalKey(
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
                redirectOnly: Schema.optionalKey(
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
                secondConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                secondConversionName: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(
                  Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted']),
                ),
                tags: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          datapoints: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          groups: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          id: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          name: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  ),
                ),
                thirdConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                thirdConversionName: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                trackingCode: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.Literals(['TrackingLink', 'TrackingPixel'])),
                typeTL: Schema.optionalKey(
                  Schema.Struct({
                    appendQuery: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    browserDestinationItem: Schema.optionalKey(
                      ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
                    ),
                    destinationMode: Schema.optionalKey(
                      Schema.Literals([
                        'Simple',
                        'RandomDestination',
                        'DestinationByLanguage',
                        'SpilloverDestination',
                        'DynamicUrl',
                        'BrowserDestination',
                        'DestinationByNation',
                        'UniqueDestination',
                        'SequentialDestination',
                        'WeightedDestination',
                      ]),
                    ),
                    domainId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    encodeUrl: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    expirationClicks: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                    expirationDate: Schema.optionalKey(
                      Schema.String.annotate({
                        description: ' (A date in "YmdHis" format)',
                        jsonSchemaExamples: ['20120203120530'],
                      }),
                    ),
                    firstUrl: Schema.optionalKey(Schema.String),
                    goDomainId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    hideUrl: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    hideUrlTitle: Schema.optionalKey(Schema.String),
                    isABTest: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    password: Schema.optionalKey(Schema.String),
                    pauseAfterClicksExpiration: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    pauseAfterDateExpiration: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    randomDestinationItems: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                        ),
                      ),
                    ),
                    redirectType: Schema.optionalKey(
                      Schema.Literals(['PermanentRedirect', 'TemporaryRedirect']),
                    ),
                    referrerClean: Schema.optionalKey(Schema.Literals(['None', 'Clean', 'Myself'])),
                    scripts: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                      ),
                    ),
                    sequentialDestinationItems: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                        ),
                      ),
                    ),
                    spilloverDestinationItems: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                        ),
                      ),
                    ),
                    uniqueDestinationItem: Schema.optionalKey(
                      ApiCoreDtoDatapointsUniqueDestinationItemSchema,
                    ),
                    url: Schema.optionalKey(Schema.String),
                    urlAfterClicksExpiration: Schema.optionalKey(Schema.String),
                    urlAfterDateExpiration: Schema.optionalKey(Schema.String),
                    urlsByLanguage: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByLanguageItemSchema)),
                      ),
                    ),
                    urlsByNation: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByNationItemSchema)),
                      ),
                    ),
                    weightedDestinationItems: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              url: Schema.optionalKey(Schema.String),
                              weight: Schema.optionalKey(
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt32()),
                              ),
                            }),
                          ),
                        ),
                      ),
                    ),
                  }),
                ),
                typeTP: Schema.optionalKey(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
                writePermited: Schema.optionalKey(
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
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsDatapointsBatchSchema),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
  ),
})

export const postDatapointsBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      List: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                creationDate: Schema.optionalKey(
                  Schema.String.annotate({
                    description: ' (A date in "YmdHis" format)',
                    jsonSchemaExamples: ['20120203120530'],
                  }),
                ),
                encodeIp: Schema.optionalKey(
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
                fifthConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                fifthConversionName: Schema.optionalKey(Schema.String),
                firstConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                firstConversionName: Schema.optionalKey(Schema.String),
                fourthConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                fourthConversionName: Schema.optionalKey(Schema.String),
                groupId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                groupName: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                isPublic: Schema.optionalKey(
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
                isSecured: Schema.optionalKey(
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
                lightTracking: Schema.optionalKey(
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
                name: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(Schema.String),
                preferred: Schema.optionalKey(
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
                redirectOnly: Schema.optionalKey(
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
                secondConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                secondConversionName: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(
                  Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted']),
                ),
                tags: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          datapoints: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          groups: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          id: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          name: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  ),
                ),
                thirdConversionId: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                thirdConversionName: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                trackingCode: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.Literals(['TrackingLink', 'TrackingPixel'])),
                typeTL: Schema.optionalKey(
                  Schema.Struct({
                    appendQuery: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    browserDestinationItem: Schema.optionalKey(
                      ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
                    ),
                    destinationMode: Schema.optionalKey(
                      Schema.Literals([
                        'Simple',
                        'RandomDestination',
                        'DestinationByLanguage',
                        'SpilloverDestination',
                        'DynamicUrl',
                        'BrowserDestination',
                        'DestinationByNation',
                        'UniqueDestination',
                        'SequentialDestination',
                        'WeightedDestination',
                      ]),
                    ),
                    domainId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    encodeUrl: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    expirationClicks: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                    expirationDate: Schema.optionalKey(
                      Schema.String.annotate({
                        description: ' (A date in "YmdHis" format)',
                        jsonSchemaExamples: ['20120203120530'],
                      }),
                    ),
                    firstUrl: Schema.optionalKey(Schema.String),
                    goDomainId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    hideUrl: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    hideUrlTitle: Schema.optionalKey(Schema.String),
                    isABTest: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    password: Schema.optionalKey(Schema.String),
                    pauseAfterClicksExpiration: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    pauseAfterDateExpiration: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    randomDestinationItems: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                        ),
                      ),
                    ),
                    redirectType: Schema.optionalKey(
                      Schema.Literals(['PermanentRedirect', 'TemporaryRedirect']),
                    ),
                    referrerClean: Schema.optionalKey(Schema.Literals(['None', 'Clean', 'Myself'])),
                    scripts: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                      ),
                    ),
                    sequentialDestinationItems: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                        ),
                      ),
                    ),
                    spilloverDestinationItems: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                        ),
                      ),
                    ),
                    uniqueDestinationItem: Schema.optionalKey(
                      ApiCoreDtoDatapointsUniqueDestinationItemSchema,
                    ),
                    url: Schema.optionalKey(Schema.String),
                    urlAfterClicksExpiration: Schema.optionalKey(Schema.String),
                    urlAfterDateExpiration: Schema.optionalKey(Schema.String),
                    urlsByLanguage: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByLanguageItemSchema)),
                      ),
                    ),
                    urlsByNation: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByNationItemSchema)),
                      ),
                    ),
                    weightedDestinationItems: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              url: Schema.optionalKey(Schema.String),
                              weight: Schema.optionalKey(
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt32()),
                              ),
                            }),
                          ),
                        ),
                      ),
                    ),
                  }),
                ),
                typeTP: Schema.optionalKey(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
                writePermited: Schema.optionalKey(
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
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsDatapointsBatchSchema),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
  ),
})

export const deleteDatapointsBatchHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Entities: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                uri: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsDeleteBatchSchema),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
  ),
})

export const getDatapointsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      onlyFavorites: Schema.optionalKey(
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
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const getDatapointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoDatapointsDatapointSchema),
})

export const postDatapointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      encodeIp: Schema.optionalKey(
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
      fifthConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fifthConversionName: Schema.optionalKey(Schema.String),
      firstConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      firstConversionName: Schema.optionalKey(Schema.String),
      fourthConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fourthConversionName: Schema.optionalKey(Schema.String),
      groupId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      groupName: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      isPublic: Schema.optionalKey(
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
      isSecured: Schema.optionalKey(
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
      lightTracking: Schema.optionalKey(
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
      name: Schema.optionalKey(Schema.String),
      notes: Schema.optionalKey(Schema.String),
      preferred: Schema.optionalKey(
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
      redirectOnly: Schema.optionalKey(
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
      secondConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      secondConversionName: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted'])),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                datapoints: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                groups: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        ),
      ),
      thirdConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      thirdConversionName: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
      trackingCode: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['TrackingLink', 'TrackingPixel'])),
      typeTL: Schema.optionalKey(
        Schema.Struct({
          appendQuery: Schema.optionalKey(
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
          browserDestinationItem: Schema.optionalKey(
            ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
          ),
          destinationMode: Schema.optionalKey(
            Schema.Literals([
              'Simple',
              'RandomDestination',
              'DestinationByLanguage',
              'SpilloverDestination',
              'DynamicUrl',
              'BrowserDestination',
              'DestinationByNation',
              'UniqueDestination',
              'SequentialDestination',
              'WeightedDestination',
            ]),
          ),
          domainId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          encodeUrl: Schema.optionalKey(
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
          expirationClicks: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          expirationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          firstUrl: Schema.optionalKey(Schema.String),
          goDomainId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          hideUrl: Schema.optionalKey(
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
          hideUrlTitle: Schema.optionalKey(Schema.String),
          isABTest: Schema.optionalKey(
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
          password: Schema.optionalKey(Schema.String),
          pauseAfterClicksExpiration: Schema.optionalKey(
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
          pauseAfterDateExpiration: Schema.optionalKey(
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
          randomDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
            ),
          ),
          redirectType: Schema.optionalKey(
            Schema.Literals(['PermanentRedirect', 'TemporaryRedirect']),
          ),
          referrerClean: Schema.optionalKey(Schema.Literals(['None', 'Clean', 'Myself'])),
          scripts: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            ),
          ),
          sequentialDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
            ),
          ),
          spilloverDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
            ),
          ),
          uniqueDestinationItem: Schema.optionalKey(
            ApiCoreDtoDatapointsUniqueDestinationItemSchema,
          ),
          url: Schema.optionalKey(Schema.String),
          urlAfterClicksExpiration: Schema.optionalKey(Schema.String),
          urlAfterDateExpiration: Schema.optionalKey(Schema.String),
          urlsByLanguage: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByLanguageItemSchema)),
            ),
          ),
          urlsByNation: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByNationItemSchema)),
            ),
          ),
          weightedDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    url: Schema.optionalKey(Schema.String),
                    weight: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
      typeTP: Schema.optionalKey(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
      writePermited: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ApiCoreDtoDatapointsDatapointSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const deleteDatapointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getDatapointsIdAggregatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      hourly: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema),
})

export const getDatapointsIdAggregatedListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      groupBy: Schema.optionalKey(Schema.Literals(['week', 'month'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ),
})

export const putDatapointsIdFavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getDatapointsIdHitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeframe: Schema.Literals([
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ]),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(Schema.String),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(
        Schema.Literals(['spiders', 'uniques', 'nonuniques', 'conversions']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema),
})

export const putDatapointsIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getDomainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      type: Schema.Literals(['system', 'go', 'personal', 'dedicated']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('system')),
      ),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const postDomainsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      custom404: Schema.optionalKey(Schema.String),
      customHomepage: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['System', 'Go', 'Dedicated', 'Personal'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoDomainsDomainSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getDomainsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['system', 'go', 'personal', 'dedicated']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('system')),
      ),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const getDomainsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoDomainsDomainSchema),
})

export const postDomainsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      custom404: Schema.optionalKey(Schema.String),
      customHomepage: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['System', 'Go', 'Dedicated', 'Personal'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoDomainsDomainSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const deleteDomainsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
      write: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const postGroupsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      deleted: Schema.optionalKey(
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
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      isPublic: Schema.optionalKey(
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
      name: Schema.optionalKey(Schema.String),
      notes: Schema.optionalKey(Schema.String),
      preferred: Schema.optionalKey(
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
      redirectOnly: Schema.optionalKey(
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
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                datapoints: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                groups: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        ),
      ),
      writePermited: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ApiCoreDtoGroupsGroupSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getGroupsAggregatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      hourly: Schema.optionalKey(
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
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      tag: Schema.optionalKey(Schema.String),
      favourite: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema),
})

export const getGroupsAggregatedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      favourite: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ),
})

export const getGroupsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
      write: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const getGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoGroupsGroupSchema),
})

export const postGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      deleted: Schema.optionalKey(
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
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      isPublic: Schema.optionalKey(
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
      name: Schema.optionalKey(Schema.String),
      notes: Schema.optionalKey(Schema.String),
      preferred: Schema.optionalKey(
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
      redirectOnly: Schema.optionalKey(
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
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                datapoints: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                groups: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        ),
      ),
      writePermited: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ApiCoreDtoGroupsGroupSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const deleteGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getGroupsIdAggregatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      hourly: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema),
})

export const getGroupsIdAggregatedListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      groupBy: Schema.optionalKey(Schema.Literals(['week', 'month'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ),
})

export const getGroupsIdAggregatedSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeFrame: Schema.Literals([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      tag: Schema.optionalKey(Schema.String),
      favourite: Schema.optionalKey(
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
      sortBy: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      textSearch: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
})

export const getGroupsIdDatapointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      onlyFavorites: Schema.optionalKey(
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
      sortBy: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const postGroupsIdDatapointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: ' (A date in "YmdHis" format)',
          jsonSchemaExamples: ['20120203120530'],
        }),
      ),
      encodeIp: Schema.optionalKey(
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
      fifthConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fifthConversionName: Schema.optionalKey(Schema.String),
      firstConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      firstConversionName: Schema.optionalKey(Schema.String),
      fourthConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fourthConversionName: Schema.optionalKey(Schema.String),
      groupId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      groupName: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      isPublic: Schema.optionalKey(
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
      isSecured: Schema.optionalKey(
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
      lightTracking: Schema.optionalKey(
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
      name: Schema.optionalKey(Schema.String),
      notes: Schema.optionalKey(Schema.String),
      preferred: Schema.optionalKey(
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
      redirectOnly: Schema.optionalKey(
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
      secondConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      secondConversionName: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted'])),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                datapoints: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                groups: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        ),
      ),
      thirdConversionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      thirdConversionName: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
      trackingCode: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['TrackingLink', 'TrackingPixel'])),
      typeTL: Schema.optionalKey(
        Schema.Struct({
          appendQuery: Schema.optionalKey(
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
          browserDestinationItem: Schema.optionalKey(
            ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
          ),
          destinationMode: Schema.optionalKey(
            Schema.Literals([
              'Simple',
              'RandomDestination',
              'DestinationByLanguage',
              'SpilloverDestination',
              'DynamicUrl',
              'BrowserDestination',
              'DestinationByNation',
              'UniqueDestination',
              'SequentialDestination',
              'WeightedDestination',
            ]),
          ),
          domainId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          encodeUrl: Schema.optionalKey(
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
          expirationClicks: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          expirationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          firstUrl: Schema.optionalKey(Schema.String),
          goDomainId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          hideUrl: Schema.optionalKey(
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
          hideUrlTitle: Schema.optionalKey(Schema.String),
          isABTest: Schema.optionalKey(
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
          password: Schema.optionalKey(Schema.String),
          pauseAfterClicksExpiration: Schema.optionalKey(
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
          pauseAfterDateExpiration: Schema.optionalKey(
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
          randomDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
            ),
          ),
          redirectType: Schema.optionalKey(
            Schema.Literals(['PermanentRedirect', 'TemporaryRedirect']),
          ),
          referrerClean: Schema.optionalKey(Schema.Literals(['None', 'Clean', 'Myself'])),
          scripts: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            ),
          ),
          sequentialDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
            ),
          ),
          spilloverDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)),
            ),
          ),
          uniqueDestinationItem: Schema.optionalKey(
            ApiCoreDtoDatapointsUniqueDestinationItemSchema,
          ),
          url: Schema.optionalKey(Schema.String),
          urlAfterClicksExpiration: Schema.optionalKey(Schema.String),
          urlAfterDateExpiration: Schema.optionalKey(Schema.String),
          urlsByLanguage: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByLanguageItemSchema)),
            ),
          ),
          urlsByNation: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ApiCoreDtoDatapointsUrlByNationItemSchema)),
            ),
          ),
          weightedDestinationItems: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    url: Schema.optionalKey(Schema.String),
                    weight: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
      typeTP: Schema.optionalKey(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
      writePermited: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ApiCoreDtoDatapointsDatapointSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getGroupsIdDatapointsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      onlyFavorites: Schema.optionalKey(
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
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const putGroupsIdFavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getGroupsIdHitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeframe: Schema.Literals([
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ]),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(Schema.String),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(
        Schema.Literals(['spiders', 'uniques', 'nonuniques', 'conversions']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema),
})

export const putGroupsIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getHitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeframe: Schema.Literals([
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ]),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(Schema.String),
      fromDay: Schema.optionalKey(Schema.String),
      toDay: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(
        Schema.Literals(['spiders', 'uniques', 'nonuniques', 'conversions']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema),
})

export const getMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema),
})

export const getMePlanHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema),
})

export const getRetargetingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const postRetargetingHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      script: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getRetargetingCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const getRetargetingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema),
})

export const postRetargetingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      script: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const deleteRetargetingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getRetargetingIdDatapointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      onlyFavorites: Schema.optionalKey(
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
      sortBy: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const getRetargetingIdDatapointsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      tags: Schema.optionalKey(Schema.String),
      textSearch: Schema.optionalKey(Schema.String),
      onlyFavorites: Schema.optionalKey(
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
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const getTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      name: Schema.optionalKey(Schema.String),
      datapoints: Schema.optionalKey(Schema.String),
      groups: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl', 'dp', 'gr'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const postTagsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      datapoints: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      groups: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreDtoTagsTagSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getTagsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      datapoints: Schema.optionalKey(Schema.String),
      groups: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl', 'dp', 'gr'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreDtoTagsTagSchema),
})

export const deleteTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getTagsTagIdDatapointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const deleteTagsTagIdDatapointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getTagsTagIdDatapointsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const putTagsTagIdDatapointsPatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.optionalKey(Schema.String),
      Id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsPatchBodySchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getTagsTagIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ),
})

export const deleteTagsTagIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const getTagsTagIdGroupsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
      textSearch: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema),
})

export const putTagsTagIdGroupsPatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.optionalKey(Schema.String),
      Id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsPatchBodySchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})

export const putTagsTagIdNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema),
  json: Schema.toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema),
  response: Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
})
