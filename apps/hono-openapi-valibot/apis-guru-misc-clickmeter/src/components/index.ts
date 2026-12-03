import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApiCoreDtoAccountingConversionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      hideComCost: v.boolean(),
      hideCost: v.boolean(),
      hideCount: v.boolean(),
      hideParams: v.boolean(),
      hideValue: v.boolean(),
      percentCommission: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentValue: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Accounting.ConversionOptions' }),
)

export type ApiCoreDtoAccountingConversionOptions = v.InferOutput<
  typeof ApiCoreDtoAccountingConversionOptionsSchema
>

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string() })),
  v.metadata({ ref: 'Api.Core.Dto.Accounting.DomainWhitelistEntry' }),
)

export type ApiCoreDtoAccountingDomainWhitelistEntry = v.InferOutput<
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreDtoAccountingExtendedGrantsSchema = v.pipe(
  v.partial(v.object({ allowAllGrants: v.boolean(), allowGroupCreation: v.boolean() })),
  v.metadata({ ref: 'Api.Core.Dto.Accounting.ExtendedGrants' }),
)

export type ApiCoreDtoAccountingExtendedGrants = v.InferOutput<
  typeof ApiCoreDtoAccountingExtendedGrantsSchema
>

export const ApiCoreResponsesEntityUriSystemInt64Schema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uri: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Responses.EntityUri_System.Int64_' }),
)

export type ApiCoreResponsesEntityUriSystemInt64 = v.InferOutput<
  typeof ApiCoreResponsesEntityUriSystemInt64Schema
>

export const ApiCoreDtoGrantsGrantSchema = v.pipe(
  v.partial(
    v.object({
      DatapointType: v.string(),
      Entity: ApiCoreResponsesEntityUriSystemInt64Schema,
      EntityName: v.string(),
      EntityType: v.string(),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Grants.Grant' }),
)

export type ApiCoreDtoGrantsGrant = v.InferOutput<typeof ApiCoreDtoGrantsGrantSchema>

export const ApiCoreDtoAccountingHitOptionsSchema = v.pipe(
  v.partial(v.object({ hideReferrer: v.boolean() })),
  v.metadata({ ref: 'Api.Core.Dto.Accounting.HitOptions' }),
)

export type ApiCoreDtoAccountingHitOptions = v.InferOutput<
  typeof ApiCoreDtoAccountingHitOptionsSchema
>

export const ApiCoreDtoAccountingGuestSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.string(),
      conversionOptions: ApiCoreDtoAccountingConversionOptionsSchema,
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      currentGrant: ApiCoreDtoGrantsGrantSchema,
      dateFormat: v.string(),
      decimalSeparator: v.string(),
      email: v.string(),
      extendedGrants: ApiCoreDtoAccountingExtendedGrantsSchema,
      groupGrants: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      hitOptions: ApiCoreDtoAccountingHitOptionsSchema,
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      key: v.string(),
      language: v.string(),
      loginCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.string(),
      notes: v.string(),
      numberGroupSeparator: v.string(),
      password: v.string(),
      timeFormat: v.picklist(['AmPm', 'H24']),
      timeZone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      timeframeMinDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      timezonename: v.string(),
      tlGrants: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tpGrants: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      userName: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Accounting.Guest' }),
)

export type ApiCoreDtoAccountingGuest = v.InferOutput<typeof ApiCoreDtoAccountingGuestSchema>

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = v.pipe(
  v.partial(v.object({ id: v.string(), ip: v.string() })),
  v.metadata({ ref: 'Api.Core.Dto.Accounting.IpBlacklistEntry' }),
)

export type ApiCoreDtoAccountingIpBlacklistEntry = v.InferOutput<
  typeof ApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreDtoAccountingPlanSchema = v.pipe(
  v.partial(
    v.object({
      allowedPersonalDomains: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      allowedPersonalUrls: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      billingPeriodEnd: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      billingPeriodStart: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      bonusMonthlyEvents: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maximumDatapoints: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maximumGuests: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      monthlyEvents: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      price: v.number(),
      profileId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      recurring: v.boolean(),
      recurringPeriod: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      usedDatapoints: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      usedMonthlyEvents: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Accounting.Plan' }),
)

export type ApiCoreDtoAccountingPlan = v.InferOutput<typeof ApiCoreDtoAccountingPlanSchema>

export const ApiCoreDtoAccountingUserSchema = v.pipe(
  v.partial(
    v.object({
      boGoVal: v.string(),
      bonusClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      companyName: v.string(),
      companyRole: v.string(),
      email: v.string(),
      firstName: v.string(),
      lastName: v.string(),
      phone: v.string(),
      redirectOnly: v.boolean(),
      registrationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      timeframeMinDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      timezone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      timezonename: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Accounting.User' }),
)

export type ApiCoreDtoAccountingUser = v.InferOutput<typeof ApiCoreDtoAccountingUserSchema>

export const SystemObjectSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'System.Object' }),
)

export type SystemObject = v.InferOutput<typeof SystemObjectSchema>

type ApiCoreDtoAggregatedAggregatedResultType = {
  activityDay?: string | undefined
  commissionsCost?: number | undefined
  conversionsCost?: number | undefined
  conversionsValue?: number | undefined
  convertedClicks?: number | undefined
  entityData?: v.InferOutput<typeof SystemObjectSchema> | undefined
  entityId?: string | undefined
  fromDay?: string | undefined
  hourlyBreakDown?: { [key: string]: ApiCoreDtoAggregatedAggregatedResultType } | undefined
  lastHitDate?: string | undefined
  spiderHitsCount?: number | undefined
  toDay?: string | undefined
  totalClicks?: number | undefined
  totalViews?: number | undefined
  uniqueClicks?: number | undefined
  uniqueConversions?: number | undefined
  uniqueViews?: number | undefined
}

export const ApiCoreDtoAggregatedAggregatedResultSchema: v.GenericSchema<ApiCoreDtoAggregatedAggregatedResultType> =
  v.pipe(
    v.partial(
      v.object({
        activityDay: v.pipe(
          v.string(),
          v.description(' (A date in "YmdHis" format)'),
          v.metadata({ examples: ['20120203120530'] }),
        ),
        commissionsCost: v.number(),
        conversionsCost: v.number(),
        conversionsValue: v.number(),
        convertedClicks: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        entityData: SystemObjectSchema,
        entityId: v.string(),
        fromDay: v.pipe(
          v.string(),
          v.description(' (A date in "YmdHis" format)'),
          v.metadata({ examples: ['20120203120530'] }),
        ),
        hourlyBreakDown: v.record(
          v.string(),
          v.lazy(() => ApiCoreDtoAggregatedAggregatedResultSchema),
        ),
        lastHitDate: v.pipe(
          v.string(),
          v.description(' (A date in "YmdHis" format)'),
          v.metadata({ examples: ['20120203120530'] }),
        ),
        spiderHitsCount: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        toDay: v.pipe(
          v.string(),
          v.description(' (A date in "YmdHis" format)'),
          v.metadata({ examples: ['20120203120530'] }),
        ),
        totalClicks: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        totalViews: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        uniqueClicks: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        uniqueConversions: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        uniqueViews: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    v.metadata({ ref: 'Api.Core.Dto.Aggregated.AggregatedResult' }),
  )

export type ApiCoreDtoAggregatedAggregatedResult = v.InferOutput<
  typeof ApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      offset: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      result: v.array(ApiCoreDtoAggregatedAggregatedResultSchema),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Aggregated.AggregatedSummaryResult' }),
)

export type ApiCoreDtoAggregatedAggregatedSummaryResult = v.InferOutput<
  typeof ApiCoreDtoAggregatedAggregatedSummaryResultSchema
>

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = v.pipe(
  v.partial(
    v.object({
      browserType: v.string(),
      familyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      familyName: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.ClickStream.HitBrowserInfo' }),
)

export type ApiCoreDtoClickStreamHitBrowserInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitBrowserInfoSchema
>

export const ApiCoreDtoClickStreamHitConversionInfoSchema = v.pipe(
  v.partial(
    v.object({
      accessTime: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      comcost: v.number(),
      cost: v.number(),
      date: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      deleted: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      parameter: v.string(),
      value: v.number(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.ClickStream.HitConversionInfo' }),
)

export type ApiCoreDtoClickStreamHitConversionInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitConversionInfoSchema
>

export const ApiCoreDtoTagsTagSchema = v.pipe(
  v.partial(
    v.object({
      datapoints: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      groups: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Tags.Tag' }),
)

export type ApiCoreDtoTagsTag = v.InferOutput<typeof ApiCoreDtoTagsTagSchema>

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      datapointFavourite: v.boolean(),
      datapointId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      datapointName: v.string(),
      datapointTitle: v.string(),
      datapointType: v.string(),
      destinationUrl: v.string(),
      groupId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupName: v.string(),
      isABTest: v.boolean(),
      isPrivateShared: v.boolean(),
      isPublic: v.boolean(),
      notes: v.string(),
      status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
      tags: v.array(ApiCoreDtoTagsTagSchema),
      trackingCode: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.ClickStream.HitDatapointInfo' }),
)

export type ApiCoreDtoClickStreamHitDatapointInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitDatapointInfoSchema
>

export const ApiCoreDtoClickStreamHitLocationInfoSchema = v.pipe(
  v.partial(
    v.object({
      areacode: v.string(),
      city: v.string(),
      country: v.string(),
      latitude: v.number(),
      longitude: v.number(),
      metrocode: v.string(),
      organization: v.string(),
      postalcode: v.string(),
      region: v.string(),
      regionName: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.ClickStream.HitLocationInfo' }),
)

export type ApiCoreDtoClickStreamHitLocationInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitLocationInfoSchema
>

export const ApiCoreDtoClickStreamHitOsInfoSchema = v.pipe(
  v.partial(
    v.object({
      familyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      familyName: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.ClickStream.HitOsInfo' }),
)

export type ApiCoreDtoClickStreamHitOsInfo = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitOsInfoSchema
>

export const ApiCoreDtoClickStreamHitSourceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      param: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.ClickStream.HitSource' }),
)

export type ApiCoreDtoClickStreamHitSource = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitSourceSchema
>

export const ApiCoreDtoClickStreamHitSchema = v.pipe(
  v.partial(
    v.object({
      accessTime: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      browser: ApiCoreDtoClickStreamHitBrowserInfoSchema,
      clientLanguage: v.string(),
      conversion1: ApiCoreDtoClickStreamHitConversionInfoSchema,
      conversion2: ApiCoreDtoClickStreamHitConversionInfoSchema,
      conversion3: ApiCoreDtoClickStreamHitConversionInfoSchema,
      conversion4: ApiCoreDtoClickStreamHitConversionInfoSchema,
      conversion5: ApiCoreDtoClickStreamHitConversionInfoSchema,
      conversions: v.array(ApiCoreDtoClickStreamHitConversionInfoSchema),
      entity: ApiCoreDtoClickStreamHitDatapointInfoSchema,
      ip: v.string(),
      isProxy: v.string(),
      isSpider: v.string(),
      isUnique: v.string(),
      location: ApiCoreDtoClickStreamHitLocationInfoSchema,
      org: v.string(),
      os: ApiCoreDtoClickStreamHitOsInfoSchema,
      queryParams: v.string(),
      realDestinationUrl: v.string(),
      referer: v.string(),
      source: ApiCoreDtoClickStreamHitSourceSchema,
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.ClickStream.Hit' }),
)

export type ApiCoreDtoClickStreamHit = v.InferOutput<typeof ApiCoreDtoClickStreamHitSchema>

export const ApiCoreDtoClickStreamHitListPageSchema = v.pipe(
  v.partial(v.object({ hits: v.array(ApiCoreDtoClickStreamHitSchema), lastKey: v.string() })),
  v.metadata({ ref: 'Api.Core.Dto.ClickStream.HitListPage' }),
)

export type ApiCoreDtoClickStreamHitListPage = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitListPageSchema
>

export const ApiCoreDtoConversionsConversionSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      deleted: v.boolean(),
      description: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      protocol: v.picklist(['Http', 'Https']),
      value: v.number(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Conversions.Conversion' }),
)

export type ApiCoreDtoConversionsConversion = v.InferOutput<
  typeof ApiCoreDtoConversionsConversionSchema
>

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = v.pipe(
  v.partial(
    v.object({
      emailDestinationUrl: v.string(),
      mobileDestinationUrl: v.string(),
      spidersDestinationUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.BrowserBaseDestinationItem' }),
)

export type ApiCoreDtoDatapointsBrowserBaseDestinationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema
>

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = v.pipe(
  v.partial(v.object({ url: v.string() })),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.MultipleDestinationItem' }),
)

export type ApiCoreDtoDatapointsMultipleDestinationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsMultipleDestinationItemSchema
>

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.DatapointRetargetingInfo' }),
)

export type ApiCoreDtoDatapointsDatapointRetargetingInfo = v.InferOutput<
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema
>

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = v.pipe(
  v.partial(v.object({ firstDestinationUrl: v.string() })),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.UniqueDestinationItem' }),
)

export type ApiCoreDtoDatapointsUniqueDestinationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema
>

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = v.pipe(
  v.partial(v.object({ languageCode: v.string(), url: v.string() })),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.UrlByLanguageItem' }),
)

export type ApiCoreDtoDatapointsUrlByLanguageItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema
>

export const ApiCoreDtoDatapointsUrlByNationItemSchema = v.pipe(
  v.partial(v.object({ nation: v.string(), url: v.string() })),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.UrlByNationItem' }),
)

export type ApiCoreDtoDatapointsUrlByNationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema
>

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = v.pipe(
  v.partial(
    v.object({
      url: v.string(),
      weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.WeightedDestinationItem' }),
)

export type ApiCoreDtoDatapointsWeightedDestinationItem = v.InferOutput<
  typeof ApiCoreDtoDatapointsWeightedDestinationItemSchema
>

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = v.pipe(
  v.partial(
    v.object({
      appendQuery: v.boolean(),
      browserDestinationItem: ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
      destinationMode: v.picklist([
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
      domainId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      encodeUrl: v.boolean(),
      expirationClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      expirationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      firstUrl: v.string(),
      goDomainId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      hideUrl: v.boolean(),
      hideUrlTitle: v.string(),
      isABTest: v.boolean(),
      password: v.string(),
      pauseAfterClicksExpiration: v.boolean(),
      pauseAfterDateExpiration: v.boolean(),
      randomDestinationItems: v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
      redirectType: v.picklist(['PermanentRedirect', 'TemporaryRedirect']),
      referrerClean: v.picklist(['None', 'Clean', 'Myself']),
      scripts: v.array(ApiCoreDtoDatapointsDatapointRetargetingInfoSchema),
      sequentialDestinationItems: v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
      spilloverDestinationItems: v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
      uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema,
      url: v.string(),
      urlAfterClicksExpiration: v.string(),
      urlAfterDateExpiration: v.string(),
      urlsByLanguage: v.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
      urlsByNation: v.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
      weightedDestinationItems: v.array(ApiCoreDtoDatapointsWeightedDestinationItemSchema),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.TrackingLinkSpecifics' }),
)

export type ApiCoreDtoDatapointsTrackingLinkSpecifics = v.InferOutput<
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema
>

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = v.pipe(
  v.partial(v.object({ parameterNote: v.string() })),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.TrackingPixelSpecifics' }),
)

export type ApiCoreDtoDatapointsTrackingPixelSpecifics = v.InferOutput<
  typeof ApiCoreDtoDatapointsTrackingPixelSpecificsSchema
>

export const ApiCoreDtoDatapointsDatapointSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      encodeIp: v.boolean(),
      fifthConversionId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fifthConversionName: v.string(),
      firstConversionId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      firstConversionName: v.string(),
      fourthConversionId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fourthConversionName: v.string(),
      groupId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupName: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isPublic: v.boolean(),
      isSecured: v.boolean(),
      lightTracking: v.boolean(),
      name: v.string(),
      notes: v.string(),
      preferred: v.boolean(),
      redirectOnly: v.boolean(),
      secondConversionId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      secondConversionName: v.string(),
      status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
      tags: v.array(ApiCoreDtoTagsTagSchema),
      thirdConversionId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      thirdConversionName: v.string(),
      title: v.string(),
      trackingCode: v.string(),
      type: v.picklist(['TrackingLink', 'TrackingPixel']),
      typeTL: ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
      typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
      writePermited: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Datapoints.Datapoint' }),
)

export type ApiCoreDtoDatapointsDatapoint = v.InferOutput<
  typeof ApiCoreDtoDatapointsDatapointSchema
>

export const ApiCoreDtoDomainsDomainSchema = v.pipe(
  v.partial(
    v.object({
      custom404: v.string(),
      customHomepage: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      type: v.picklist(['System', 'Go', 'Dedicated', 'Personal']),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Domains.Domain' }),
)

export type ApiCoreDtoDomainsDomain = v.InferOutput<typeof ApiCoreDtoDomainsDomainSchema>

export const ApiCoreDtoEntityUriLongSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uri: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.EntityUriLong' }),
)

export type ApiCoreDtoEntityUriLong = v.InferOutput<typeof ApiCoreDtoEntityUriLongSchema>

export const ApiCoreDtoGroupsGroupSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      deleted: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isPublic: v.boolean(),
      name: v.string(),
      notes: v.string(),
      preferred: v.boolean(),
      redirectOnly: v.boolean(),
      tags: v.array(ApiCoreDtoTagsTagSchema),
      writePermited: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Groups.Group' }),
)

export type ApiCoreDtoGroupsGroup = v.InferOutput<typeof ApiCoreDtoGroupsGroupSchema>

export const ApiCoreDtoRetargetingRetargetingScriptSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      script: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Retargeting.RetargetingScript' }),
)

export type ApiCoreDtoRetargetingRetargetingScript = v.InferOutput<
  typeof ApiCoreDtoRetargetingRetargetingScriptSchema
>

export const ApiCoreDtoTopsTopItemSchema = v.pipe(
  v.partial(
    v.object({
      entityData: SystemObjectSchema,
      id: v.string(),
      lastHitDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      spiderClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      spiderHits: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      spiderViews: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      totalClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      totalCommissionsCost: v.number(),
      totalConversions: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      totalConversionsCost: v.number(),
      totalConversionsValue: v.number(),
      totalHits: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      totalViews: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uniqueClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uniqueHits: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uniqueViews: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Tops.TopItem' }),
)

export type ApiCoreDtoTopsTopItem = v.InferOutput<typeof ApiCoreDtoTopsTopItemSchema>

export const ApiCoreDtoTopsTopSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      data: v.array(ApiCoreDtoTopsTopItemSchema),
      key: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Dto.Tops.Top' }),
)

export type ApiCoreDtoTopsTop = v.InferOutput<typeof ApiCoreDtoTopsTopSchema>

export const ApiCoreRequestsConversionPatchBodySchema = v.pipe(
  v.partial(
    v.object({
      Action: v.string(),
      Id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ReplaceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Requests.ConversionPatchBody' }),
)

export type ApiCoreRequestsConversionPatchBody = v.InferOutput<
  typeof ApiCoreRequestsConversionPatchBodySchema
>

export const ApiCoreRequestsDatapointsBatchSchema = v.pipe(
  v.partial(v.object({ List: v.array(ApiCoreDtoDatapointsDatapointSchema) })),
  v.metadata({ ref: 'Api.Core.Requests.DatapointsBatch' }),
)

export type ApiCoreRequestsDatapointsBatch = v.InferOutput<
  typeof ApiCoreRequestsDatapointsBatchSchema
>

export const ApiCoreRequestsDeleteBatchSchema = v.pipe(
  v.partial(v.object({ Entities: v.array(ApiCoreDtoEntityUriLongSchema) })),
  v.metadata({ ref: 'Api.Core.Requests.DeleteBatch' }),
)

export type ApiCoreRequestsDeleteBatch = v.InferOutput<typeof ApiCoreRequestsDeleteBatchSchema>

export const ApiCoreRequestsGenericTextPatchSchema = v.pipe(
  v.partial(v.object({ Text: v.string() })),
  v.metadata({ ref: 'Api.Core.Requests.GenericTextPatch' }),
)

export type ApiCoreRequestsGenericTextPatch = v.InferOutput<
  typeof ApiCoreRequestsGenericTextPatchSchema
>

export const ApiCoreRequestsPatchBodySchema = v.pipe(
  v.partial(
    v.object({
      Action: v.string(),
      Id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Requests.PatchBody' }),
)

export type ApiCoreRequestsPatchBody = v.InferOutput<typeof ApiCoreRequestsPatchBodySchema>

export const ApiCoreRequestsPatchBodyBatchSchema = v.pipe(
  v.partial(v.object({ PatchRequests: v.array(ApiCoreRequestsPatchBodySchema) })),
  v.metadata({ ref: 'Api.Core.Requests.PatchBodyBatch' }),
)

export type ApiCoreRequestsPatchBodyBatch = v.InferOutput<
  typeof ApiCoreRequestsPatchBodyBatchSchema
>

export const ApiCoreRequestsPermissionPatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.string(),
      Id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Verb: v.string(),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Requests.PermissionPatchRequest' }),
)

export type ApiCoreRequestsPermissionPatchRequest = v.InferOutput<
  typeof ApiCoreRequestsPermissionPatchRequestSchema
>

export const ApiCoreResponsesCountResponceSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Api.Core.Responses.CountResponce' }),
)

export type ApiCoreResponsesCountResponce = v.InferOutput<
  typeof ApiCoreResponsesCountResponceSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  v.pipe(
    v.partial(v.object({ entities: v.array(ApiCoreDtoAccountingDomainWhitelistEntrySchema) })),
    v.metadata({
      ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Accounting.DomainWhitelistEntry_',
    }),
  )

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry =
  v.InferOutput<
    typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema
  >

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema = v.pipe(
  v.partial(v.object({ entities: v.array(ApiCoreDtoAccountingIpBlacklistEntrySchema) })),
  v.metadata({
    ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Accounting.IpBlacklistEntry_',
  }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema = v.pipe(
  v.partial(v.object({ entities: v.array(ApiCoreDtoAggregatedAggregatedResultSchema) })),
  v.metadata({
    ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Aggregated.AggregatedResult_',
  }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = v.pipe(
  v.partial(v.object({ entities: v.array(ApiCoreDtoClickStreamHitSchema) })),
  v.metadata({ ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.ClickStream.Hit_' }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = v.pipe(
  v.partial(v.object({ entities: v.array(ApiCoreDtoGrantsGrantSchema) })),
  v.metadata({ ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Grants.Grant_' }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema = v.pipe(
  v.partial(v.object({ entities: v.array(ApiCoreResponsesEntityUriSystemInt64Schema) })),
  v.metadata({
    ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Responses.EntityUri_System.Int64_',
  }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64 = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema
>

export const ClickMeterInfrastructureValidationValidationFailureSchema = v.pipe(
  v.partial(
    v.object({
      code: SystemObjectSchema,
      errorMessage: v.string(),
      errorValue: SystemObjectSchema,
      property: v.string(),
    }),
  ),
  v.metadata({ ref: 'ClickMeter.Infrastructure.Validation.ValidationFailure' }),
)

export type ClickMeterInfrastructureValidationValidationFailure = v.InferOutput<
  typeof ClickMeterInfrastructureValidationValidationFailureSchema
>

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  v.pipe(
    v.partial(
      v.object({
        entityData: ApiCoreDtoDatapointsDatapointSchema,
        errors: v.array(ClickMeterInfrastructureValidationValidationFailureSchema),
        result: ApiCoreResponsesEntityUriSystemInt64Schema,
        status: v.string(),
      }),
    ),
    v.metadata({
      ref: 'Api.Core.Responses.ModifyBatchItemResponce_Api.Core.Dto.Datapoints.Datapoint_System.Int64_',
    }),
  )

export type ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64 =
  v.InferOutput<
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
    'application/json': { schema: resolver(ApiCoreDtoDatapointsDatapointSchema) },
    'application/x-www-form-urlencoded': { schema: resolver(ApiCoreDtoDatapointsDatapointSchema) },
    'text/json': { schema: resolver(ApiCoreDtoDatapointsDatapointSchema) },
  },
  description: 'The body of the datapoint',
  required: true,
}
export const ApiCoreDtoGroupsGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(ApiCoreDtoGroupsGroupSchema) },
    'application/x-www-form-urlencoded': { schema: resolver(ApiCoreDtoGroupsGroupSchema) },
    'text/json': { schema: resolver(ApiCoreDtoGroupsGroupSchema) },
  },
  description: 'The body of the group',
  required: true,
}
export const ApiCoreDtoRetargetingRetargetingScriptRequestBody = {
  content: {
    'application/json': { schema: resolver(ApiCoreDtoRetargetingRetargetingScriptSchema) },
    'application/x-www-form-urlencoded': {
      schema: resolver(ApiCoreDtoRetargetingRetargetingScriptSchema),
    },
    'application/xml': { schema: resolver(ApiCoreDtoRetargetingRetargetingScriptSchema) },
    'text/json': { schema: resolver(ApiCoreDtoRetargetingRetargetingScriptSchema) },
    'text/xml': { schema: resolver(ApiCoreDtoRetargetingRetargetingScriptSchema) },
  },
  description: 'The body of the retargeting script',
  required: true,
}
export const ApiCoreRequestsGenericTextPatchRequestBody = {
  content: {
    'application/json': { schema: resolver(ApiCoreRequestsGenericTextPatchSchema) },
    'application/x-www-form-urlencoded': {
      schema: resolver(ApiCoreRequestsGenericTextPatchSchema),
    },
    'application/xml': { schema: resolver(ApiCoreRequestsGenericTextPatchSchema) },
    'text/json': { schema: resolver(ApiCoreRequestsGenericTextPatchSchema) },
    'text/xml': { schema: resolver(ApiCoreRequestsGenericTextPatchSchema) },
  },
  description: 'Patch requests',
  required: true,
}
export const ApiCoreRequestsPatchBodyRequestBody = {
  content: {
    'application/json': { schema: resolver(ApiCoreRequestsPatchBodySchema) },
    'application/x-www-form-urlencoded': { schema: resolver(ApiCoreRequestsPatchBodySchema) },
    'application/xml': { schema: resolver(ApiCoreRequestsPatchBodySchema) },
    'text/json': { schema: resolver(ApiCoreRequestsPatchBodySchema) },
    'text/xml': { schema: resolver(ApiCoreRequestsPatchBodySchema) },
  },
  description: 'The body patch',
  required: true,
}
export const ApiCoreRequestsPermissionPatchRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(ApiCoreRequestsPermissionPatchRequestSchema) },
    'application/x-www-form-urlencoded': {
      schema: resolver(ApiCoreRequestsPermissionPatchRequestSchema),
    },
    'application/xml': { schema: resolver(ApiCoreRequestsPermissionPatchRequestSchema) },
    'text/json': { schema: resolver(ApiCoreRequestsPermissionPatchRequestSchema) },
    'text/xml': { schema: resolver(ApiCoreRequestsPermissionPatchRequestSchema) },
  },
  description: 'The patch permission request',
  required: true,
}
