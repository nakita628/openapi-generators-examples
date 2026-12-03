import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ApiCoreDtoAccountingConversionOptionsSchema = z
  .object({
    hideComCost: z.boolean().exactOptional(),
    hideCost: z.boolean().exactOptional(),
    hideCount: z.boolean().exactOptional(),
    hideParams: z.boolean().exactOptional(),
    hideValue: z.boolean().exactOptional(),
    percentCommission: z.int32().exactOptional(),
    percentValue: z.int32().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Accounting.ConversionOptions' })

export type ApiCoreDtoAccountingConversionOptions = z.infer<
  typeof ApiCoreDtoAccountingConversionOptionsSchema
>

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = z
  .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'Api.Core.Dto.Accounting.DomainWhitelistEntry' })

export type ApiCoreDtoAccountingDomainWhitelistEntry = z.infer<
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreDtoAccountingExtendedGrantsSchema = z
  .object({
    allowAllGrants: z.boolean().exactOptional(),
    allowGroupCreation: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Accounting.ExtendedGrants' })

export type ApiCoreDtoAccountingExtendedGrants = z.infer<
  typeof ApiCoreDtoAccountingExtendedGrantsSchema
>

export const ApiCoreResponsesEntityUriSystemInt64Schema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    uri: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Responses.EntityUri_System.Int64_' })

export type ApiCoreResponsesEntityUriSystemInt64 = z.infer<
  typeof ApiCoreResponsesEntityUriSystemInt64Schema
>

export const ApiCoreDtoGrantsGrantSchema = z
  .object({
    DatapointType: z.string().exactOptional(),
    Entity: ApiCoreResponsesEntityUriSystemInt64Schema.exactOptional(),
    EntityName: z.string().exactOptional(),
    EntityType: z.string().exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Grants.Grant' })

export type ApiCoreDtoGrantsGrant = z.infer<typeof ApiCoreDtoGrantsGrantSchema>

export const ApiCoreDtoAccountingHitOptionsSchema = z
  .object({ hideReferrer: z.boolean().exactOptional() })
  .meta({ ref: 'Api.Core.Dto.Accounting.HitOptions' })

export type ApiCoreDtoAccountingHitOptions = z.infer<typeof ApiCoreDtoAccountingHitOptionsSchema>

export const ApiCoreDtoAccountingGuestSchema = z
  .object({
    apiKey: z.string().exactOptional(),
    conversionOptions: ApiCoreDtoAccountingConversionOptionsSchema.exactOptional(),
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    currentGrant: ApiCoreDtoGrantsGrantSchema.exactOptional(),
    dateFormat: z.string().exactOptional(),
    decimalSeparator: z.string().exactOptional(),
    email: z.string().exactOptional(),
    extendedGrants: ApiCoreDtoAccountingExtendedGrantsSchema.exactOptional(),
    groupGrants: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hitOptions: ApiCoreDtoAccountingHitOptionsSchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    key: z.string().exactOptional(),
    language: z.string().exactOptional(),
    loginCount: z.int32().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    numberGroupSeparator: z.string().exactOptional(),
    password: z.string().exactOptional(),
    timeFormat: z.enum(['AmPm', 'H24']).exactOptional(),
    timeZone: z.int32().exactOptional(),
    timeframeMinDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    timezonename: z.string().exactOptional(),
    tlGrants: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    tpGrants: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    userName: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Accounting.Guest' })

export type ApiCoreDtoAccountingGuest = z.infer<typeof ApiCoreDtoAccountingGuestSchema>

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = z
  .object({ id: z.string().exactOptional(), ip: z.string().exactOptional() })
  .meta({ ref: 'Api.Core.Dto.Accounting.IpBlacklistEntry' })

export type ApiCoreDtoAccountingIpBlacklistEntry = z.infer<
  typeof ApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreDtoAccountingPlanSchema = z
  .object({
    allowedPersonalDomains: z.int32().exactOptional(),
    allowedPersonalUrls: z.int32().exactOptional(),
    billingPeriodEnd: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    billingPeriodStart: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    bonusMonthlyEvents: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maximumDatapoints: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maximumGuests: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    monthlyEvents: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    price: z.number().exactOptional(),
    profileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    recurring: z.boolean().exactOptional(),
    recurringPeriod: z.int32().exactOptional(),
    usedDatapoints: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    usedMonthlyEvents: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Accounting.Plan' })

export type ApiCoreDtoAccountingPlan = z.infer<typeof ApiCoreDtoAccountingPlanSchema>

export const ApiCoreDtoAccountingUserSchema = z
  .object({
    boGoVal: z.string().exactOptional(),
    bonusClicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    companyName: z.string().exactOptional(),
    companyRole: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    redirectOnly: z.boolean().exactOptional(),
    registrationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    timeframeMinDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    timezone: z.int32().exactOptional(),
    timezonename: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Accounting.User' })

export type ApiCoreDtoAccountingUser = z.infer<typeof ApiCoreDtoAccountingUserSchema>

export const SystemObjectSchema = z.object({}).meta({ ref: 'System.Object' })

export type SystemObject = z.infer<typeof SystemObjectSchema>

type ApiCoreDtoAggregatedAggregatedResultType = {
  activityDay?: string
  commissionsCost?: number
  conversionsCost?: number
  conversionsValue?: number
  convertedClicks?: number
  entityData?: z.infer<typeof SystemObjectSchema>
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

export const ApiCoreDtoAggregatedAggregatedResultSchema: z.ZodType<ApiCoreDtoAggregatedAggregatedResultType> =
  z
    .object({
      activityDay: z
        .string()
        .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
        .exactOptional(),
      commissionsCost: z.number().exactOptional(),
      conversionsCost: z.number().exactOptional(),
      conversionsValue: z.number().exactOptional(),
      convertedClicks: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      entityData: SystemObjectSchema.exactOptional(),
      entityId: z.string().exactOptional(),
      fromDay: z
        .string()
        .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
        .exactOptional(),
      hourlyBreakDown: z
        .record(
          z.string(),
          z.lazy(() => ApiCoreDtoAggregatedAggregatedResultSchema),
        )
        .exactOptional(),
      lastHitDate: z
        .string()
        .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
        .exactOptional(),
      spiderHitsCount: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      toDay: z
        .string()
        .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
        .exactOptional(),
      totalClicks: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      totalViews: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      uniqueClicks: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      uniqueConversions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      uniqueViews: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .meta({ ref: 'Api.Core.Dto.Aggregated.AggregatedResult' })

export type ApiCoreDtoAggregatedAggregatedResult = z.infer<
  typeof ApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    limit: z.int32().exactOptional(),
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    result: z.array(ApiCoreDtoAggregatedAggregatedResultSchema).exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Aggregated.AggregatedSummaryResult' })

export type ApiCoreDtoAggregatedAggregatedSummaryResult = z.infer<
  typeof ApiCoreDtoAggregatedAggregatedSummaryResultSchema
>

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = z
  .object({
    browserType: z.string().exactOptional(),
    familyId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    familyName: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.ClickStream.HitBrowserInfo' })

export type ApiCoreDtoClickStreamHitBrowserInfo = z.infer<
  typeof ApiCoreDtoClickStreamHitBrowserInfoSchema
>

export const ApiCoreDtoClickStreamHitConversionInfoSchema = z
  .object({
    accessTime: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    comcost: z.number().exactOptional(),
    cost: z.number().exactOptional(),
    date: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    deleted: z.boolean().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    parameter: z.string().exactOptional(),
    value: z.number().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.ClickStream.HitConversionInfo' })

export type ApiCoreDtoClickStreamHitConversionInfo = z.infer<
  typeof ApiCoreDtoClickStreamHitConversionInfoSchema
>

export const ApiCoreDtoTagsTagSchema = z
  .object({
    datapoints: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    groups: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Tags.Tag' })

export type ApiCoreDtoTagsTag = z.infer<typeof ApiCoreDtoTagsTagSchema>

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = z
  .object({
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    datapointFavourite: z.boolean().exactOptional(),
    datapointId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    datapointName: z.string().exactOptional(),
    datapointTitle: z.string().exactOptional(),
    datapointType: z.string().exactOptional(),
    destinationUrl: z.string().exactOptional(),
    groupId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    groupName: z.string().exactOptional(),
    isABTest: z.boolean().exactOptional(),
    isPrivateShared: z.boolean().exactOptional(),
    isPublic: z.boolean().exactOptional(),
    notes: z.string().exactOptional(),
    status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
    tags: z.array(ApiCoreDtoTagsTagSchema).exactOptional(),
    trackingCode: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.ClickStream.HitDatapointInfo' })

export type ApiCoreDtoClickStreamHitDatapointInfo = z.infer<
  typeof ApiCoreDtoClickStreamHitDatapointInfoSchema
>

export const ApiCoreDtoClickStreamHitLocationInfoSchema = z
  .object({
    areacode: z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    latitude: z.number().exactOptional(),
    longitude: z.number().exactOptional(),
    metrocode: z.string().exactOptional(),
    organization: z.string().exactOptional(),
    postalcode: z.string().exactOptional(),
    region: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.ClickStream.HitLocationInfo' })

export type ApiCoreDtoClickStreamHitLocationInfo = z.infer<
  typeof ApiCoreDtoClickStreamHitLocationInfoSchema
>

export const ApiCoreDtoClickStreamHitOsInfoSchema = z
  .object({
    familyId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    familyName: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.ClickStream.HitOsInfo' })

export type ApiCoreDtoClickStreamHitOsInfo = z.infer<typeof ApiCoreDtoClickStreamHitOsInfoSchema>

export const ApiCoreDtoClickStreamHitSourceSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    param: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.ClickStream.HitSource' })

export type ApiCoreDtoClickStreamHitSource = z.infer<typeof ApiCoreDtoClickStreamHitSourceSchema>

export const ApiCoreDtoClickStreamHitSchema = z
  .object({
    accessTime: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    browser: ApiCoreDtoClickStreamHitBrowserInfoSchema.exactOptional(),
    clientLanguage: z.string().exactOptional(),
    conversion1: ApiCoreDtoClickStreamHitConversionInfoSchema.exactOptional(),
    conversion2: ApiCoreDtoClickStreamHitConversionInfoSchema.exactOptional(),
    conversion3: ApiCoreDtoClickStreamHitConversionInfoSchema.exactOptional(),
    conversion4: ApiCoreDtoClickStreamHitConversionInfoSchema.exactOptional(),
    conversion5: ApiCoreDtoClickStreamHitConversionInfoSchema.exactOptional(),
    conversions: z.array(ApiCoreDtoClickStreamHitConversionInfoSchema).exactOptional(),
    entity: ApiCoreDtoClickStreamHitDatapointInfoSchema.exactOptional(),
    ip: z.string().exactOptional(),
    isProxy: z.string().exactOptional(),
    isSpider: z.string().exactOptional(),
    isUnique: z.string().exactOptional(),
    location: ApiCoreDtoClickStreamHitLocationInfoSchema.exactOptional(),
    org: z.string().exactOptional(),
    os: ApiCoreDtoClickStreamHitOsInfoSchema.exactOptional(),
    queryParams: z.string().exactOptional(),
    realDestinationUrl: z.string().exactOptional(),
    referer: z.string().exactOptional(),
    source: ApiCoreDtoClickStreamHitSourceSchema.exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.ClickStream.Hit' })

export type ApiCoreDtoClickStreamHit = z.infer<typeof ApiCoreDtoClickStreamHitSchema>

export const ApiCoreDtoClickStreamHitListPageSchema = z
  .object({
    hits: z.array(ApiCoreDtoClickStreamHitSchema).exactOptional(),
    lastKey: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.ClickStream.HitListPage' })

export type ApiCoreDtoClickStreamHitListPage = z.infer<
  typeof ApiCoreDtoClickStreamHitListPageSchema
>

export const ApiCoreDtoConversionsConversionSchema = z
  .object({
    code: z.string().exactOptional(),
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    deleted: z.boolean().exactOptional(),
    description: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    protocol: z.enum(['Http', 'Https']).exactOptional(),
    value: z.number().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Conversions.Conversion' })

export type ApiCoreDtoConversionsConversion = z.infer<typeof ApiCoreDtoConversionsConversionSchema>

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = z
  .object({
    emailDestinationUrl: z.string().exactOptional(),
    mobileDestinationUrl: z.string().exactOptional(),
    spidersDestinationUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Datapoints.BrowserBaseDestinationItem' })

export type ApiCoreDtoDatapointsBrowserBaseDestinationItem = z.infer<
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema
>

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = z
  .object({ url: z.string().exactOptional() })
  .meta({ ref: 'Api.Core.Dto.Datapoints.MultipleDestinationItem' })

export type ApiCoreDtoDatapointsMultipleDestinationItem = z.infer<
  typeof ApiCoreDtoDatapointsMultipleDestinationItemSchema
>

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Datapoints.DatapointRetargetingInfo' })

export type ApiCoreDtoDatapointsDatapointRetargetingInfo = z.infer<
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema
>

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = z
  .object({ firstDestinationUrl: z.string().exactOptional() })
  .meta({ ref: 'Api.Core.Dto.Datapoints.UniqueDestinationItem' })

export type ApiCoreDtoDatapointsUniqueDestinationItem = z.infer<
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema
>

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = z
  .object({ languageCode: z.string().exactOptional(), url: z.string().exactOptional() })
  .meta({ ref: 'Api.Core.Dto.Datapoints.UrlByLanguageItem' })

export type ApiCoreDtoDatapointsUrlByLanguageItem = z.infer<
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema
>

export const ApiCoreDtoDatapointsUrlByNationItemSchema = z
  .object({ nation: z.string().exactOptional(), url: z.string().exactOptional() })
  .meta({ ref: 'Api.Core.Dto.Datapoints.UrlByNationItem' })

export type ApiCoreDtoDatapointsUrlByNationItem = z.infer<
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema
>

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = z
  .object({ url: z.string().exactOptional(), weight: z.int32().exactOptional() })
  .meta({ ref: 'Api.Core.Dto.Datapoints.WeightedDestinationItem' })

export type ApiCoreDtoDatapointsWeightedDestinationItem = z.infer<
  typeof ApiCoreDtoDatapointsWeightedDestinationItemSchema
>

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = z
  .object({
    appendQuery: z.boolean().exactOptional(),
    browserDestinationItem: ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
    destinationMode: z
      .enum([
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
      ])
      .exactOptional(),
    domainId: z.int32().exactOptional(),
    encodeUrl: z.boolean().exactOptional(),
    expirationClicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    expirationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    firstUrl: z.string().exactOptional(),
    goDomainId: z.int32().exactOptional(),
    hideUrl: z.boolean().exactOptional(),
    hideUrlTitle: z.string().exactOptional(),
    isABTest: z.boolean().exactOptional(),
    password: z.string().exactOptional(),
    pauseAfterClicksExpiration: z.boolean().exactOptional(),
    pauseAfterDateExpiration: z.boolean().exactOptional(),
    randomDestinationItems: z
      .array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)
      .exactOptional(),
    redirectType: z.enum(['PermanentRedirect', 'TemporaryRedirect']).exactOptional(),
    referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
    scripts: z.array(ApiCoreDtoDatapointsDatapointRetargetingInfoSchema).exactOptional(),
    sequentialDestinationItems: z
      .array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)
      .exactOptional(),
    spilloverDestinationItems: z
      .array(ApiCoreDtoDatapointsMultipleDestinationItemSchema)
      .exactOptional(),
    uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
    url: z.string().exactOptional(),
    urlAfterClicksExpiration: z.string().exactOptional(),
    urlAfterDateExpiration: z.string().exactOptional(),
    urlsByLanguage: z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema).exactOptional(),
    urlsByNation: z.array(ApiCoreDtoDatapointsUrlByNationItemSchema).exactOptional(),
    weightedDestinationItems: z
      .array(ApiCoreDtoDatapointsWeightedDestinationItemSchema)
      .exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Datapoints.TrackingLinkSpecifics' })

export type ApiCoreDtoDatapointsTrackingLinkSpecifics = z.infer<
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema
>

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = z
  .object({ parameterNote: z.string().exactOptional() })
  .meta({ ref: 'Api.Core.Dto.Datapoints.TrackingPixelSpecifics' })

export type ApiCoreDtoDatapointsTrackingPixelSpecifics = z.infer<
  typeof ApiCoreDtoDatapointsTrackingPixelSpecificsSchema
>

export const ApiCoreDtoDatapointsDatapointSchema = z
  .object({
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    encodeIp: z.boolean().exactOptional(),
    fifthConversionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    fifthConversionName: z.string().exactOptional(),
    firstConversionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    firstConversionName: z.string().exactOptional(),
    fourthConversionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    fourthConversionName: z.string().exactOptional(),
    groupId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    groupName: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    isPublic: z.boolean().exactOptional(),
    isSecured: z.boolean().exactOptional(),
    lightTracking: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    preferred: z.boolean().exactOptional(),
    redirectOnly: z.boolean().exactOptional(),
    secondConversionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    secondConversionName: z.string().exactOptional(),
    status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
    tags: z.array(ApiCoreDtoTagsTagSchema).exactOptional(),
    thirdConversionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    thirdConversionName: z.string().exactOptional(),
    title: z.string().exactOptional(),
    trackingCode: z.string().exactOptional(),
    type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
    typeTL: ApiCoreDtoDatapointsTrackingLinkSpecificsSchema.exactOptional(),
    typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
    writePermited: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Datapoints.Datapoint' })

export type ApiCoreDtoDatapointsDatapoint = z.infer<typeof ApiCoreDtoDatapointsDatapointSchema>

export const ApiCoreDtoDomainsDomainSchema = z
  .object({
    custom404: z.string().exactOptional(),
    customHomepage: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    type: z.enum(['System', 'Go', 'Dedicated', 'Personal']).exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Domains.Domain' })

export type ApiCoreDtoDomainsDomain = z.infer<typeof ApiCoreDtoDomainsDomainSchema>

export const ApiCoreDtoEntityUriLongSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    uri: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.EntityUriLong' })

export type ApiCoreDtoEntityUriLong = z.infer<typeof ApiCoreDtoEntityUriLongSchema>

export const ApiCoreDtoGroupsGroupSchema = z
  .object({
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    deleted: z.boolean().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    isPublic: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    preferred: z.boolean().exactOptional(),
    redirectOnly: z.boolean().exactOptional(),
    tags: z.array(ApiCoreDtoTagsTagSchema).exactOptional(),
    writePermited: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Groups.Group' })

export type ApiCoreDtoGroupsGroup = z.infer<typeof ApiCoreDtoGroupsGroupSchema>

export const ApiCoreDtoRetargetingRetargetingScriptSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Retargeting.RetargetingScript' })

export type ApiCoreDtoRetargetingRetargetingScript = z.infer<
  typeof ApiCoreDtoRetargetingRetargetingScriptSchema
>

export const ApiCoreDtoTopsTopItemSchema = z
  .object({
    entityData: SystemObjectSchema.exactOptional(),
    id: z.string().exactOptional(),
    lastHitDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    spiderClicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    spiderHits: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    spiderViews: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalClicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalCommissionsCost: z.number().exactOptional(),
    totalConversions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalConversionsCost: z.number().exactOptional(),
    totalConversionsValue: z.number().exactOptional(),
    totalHits: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalViews: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    uniqueClicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    uniqueHits: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    uniqueViews: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Tops.TopItem' })

export type ApiCoreDtoTopsTopItem = z.infer<typeof ApiCoreDtoTopsTopItemSchema>

export const ApiCoreDtoTopsTopSchema = z
  .object({
    createdAt: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    data: z.array(ApiCoreDtoTopsTopItemSchema).exactOptional(),
    key: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Dto.Tops.Top' })

export type ApiCoreDtoTopsTop = z.infer<typeof ApiCoreDtoTopsTopSchema>

export const ApiCoreRequestsConversionPatchBodySchema = z
  .object({
    Action: z.string().exactOptional(),
    Id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ReplaceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Api.Core.Requests.ConversionPatchBody' })

export type ApiCoreRequestsConversionPatchBody = z.infer<
  typeof ApiCoreRequestsConversionPatchBodySchema
>

export const ApiCoreRequestsDatapointsBatchSchema = z
  .object({ List: z.array(ApiCoreDtoDatapointsDatapointSchema).exactOptional() })
  .meta({ ref: 'Api.Core.Requests.DatapointsBatch' })

export type ApiCoreRequestsDatapointsBatch = z.infer<typeof ApiCoreRequestsDatapointsBatchSchema>

export const ApiCoreRequestsDeleteBatchSchema = z
  .object({ Entities: z.array(ApiCoreDtoEntityUriLongSchema).exactOptional() })
  .meta({ ref: 'Api.Core.Requests.DeleteBatch' })

export type ApiCoreRequestsDeleteBatch = z.infer<typeof ApiCoreRequestsDeleteBatchSchema>

export const ApiCoreRequestsGenericTextPatchSchema = z
  .object({ Text: z.string().exactOptional() })
  .meta({ ref: 'Api.Core.Requests.GenericTextPatch' })

export type ApiCoreRequestsGenericTextPatch = z.infer<typeof ApiCoreRequestsGenericTextPatchSchema>

export const ApiCoreRequestsPatchBodySchema = z
  .object({
    Action: z.string().exactOptional(),
    Id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Api.Core.Requests.PatchBody' })

export type ApiCoreRequestsPatchBody = z.infer<typeof ApiCoreRequestsPatchBodySchema>

export const ApiCoreRequestsPatchBodyBatchSchema = z
  .object({ PatchRequests: z.array(ApiCoreRequestsPatchBodySchema).exactOptional() })
  .meta({ ref: 'Api.Core.Requests.PatchBodyBatch' })

export type ApiCoreRequestsPatchBodyBatch = z.infer<typeof ApiCoreRequestsPatchBodyBatchSchema>

export const ApiCoreRequestsPermissionPatchRequestSchema = z
  .object({
    Action: z.string().exactOptional(),
    Id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Verb: z.string().exactOptional(),
  })
  .meta({ ref: 'Api.Core.Requests.PermissionPatchRequest' })

export type ApiCoreRequestsPermissionPatchRequest = z.infer<
  typeof ApiCoreRequestsPermissionPatchRequestSchema
>

export const ApiCoreResponsesCountResponceSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Api.Core.Responses.CountResponce' })

export type ApiCoreResponsesCountResponce = z.infer<typeof ApiCoreResponsesCountResponceSchema>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema = z
  .object({ entities: z.array(ApiCoreDtoAccountingDomainWhitelistEntrySchema).exactOptional() })
  .meta({
    ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Accounting.DomainWhitelistEntry_',
  })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema = z
  .object({ entities: z.array(ApiCoreDtoAccountingIpBlacklistEntrySchema).exactOptional() })
  .meta({ ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Accounting.IpBlacklistEntry_' })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema = z
  .object({ entities: z.array(ApiCoreDtoAggregatedAggregatedResultSchema).exactOptional() })
  .meta({ ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Aggregated.AggregatedResult_' })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = z
  .object({ entities: z.array(ApiCoreDtoClickStreamHitSchema).exactOptional() })
  .meta({ ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.ClickStream.Hit_' })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = z
  .object({ entities: z.array(ApiCoreDtoGrantsGrantSchema).exactOptional() })
  .meta({ ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Grants.Grant_' })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema = z
  .object({ entities: z.array(ApiCoreResponsesEntityUriSystemInt64Schema).exactOptional() })
  .meta({ ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Responses.EntityUri_System.Int64_' })

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64 = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema
>

export const ClickMeterInfrastructureValidationValidationFailureSchema = z
  .object({
    code: SystemObjectSchema.exactOptional(),
    errorMessage: z.string().exactOptional(),
    errorValue: SystemObjectSchema.exactOptional(),
    property: z.string().exactOptional(),
  })
  .meta({ ref: 'ClickMeter.Infrastructure.Validation.ValidationFailure' })

export type ClickMeterInfrastructureValidationValidationFailure = z.infer<
  typeof ClickMeterInfrastructureValidationValidationFailureSchema
>

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  z
    .object({
      entityData: ApiCoreDtoDatapointsDatapointSchema.exactOptional(),
      errors: z.array(ClickMeterInfrastructureValidationValidationFailureSchema).exactOptional(),
      result: ApiCoreResponsesEntityUriSystemInt64Schema.exactOptional(),
      status: z.string().exactOptional(),
    })
    .meta({
      ref: 'Api.Core.Responses.ModifyBatchItemResponce_Api.Core.Dto.Datapoints.Datapoint_System.Int64_',
    })

export type ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64 =
  z.infer<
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
