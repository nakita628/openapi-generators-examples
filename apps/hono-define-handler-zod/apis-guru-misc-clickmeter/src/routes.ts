import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiCoreDtoAccountingConversionOptionsSchema = z.object({
  hideComCost: z.boolean().exactOptional(),
  hideCost: z.boolean().exactOptional(),
  hideCount: z.boolean().exactOptional(),
  hideParams: z.boolean().exactOptional(),
  hideValue: z.boolean().exactOptional(),
  percentCommission: z.int32().exactOptional(),
  percentValue: z.int32().exactOptional(),
})

export type ApiCoreDtoAccountingConversionOptions = z.infer<
  typeof ApiCoreDtoAccountingConversionOptionsSchema
>

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type ApiCoreDtoAccountingDomainWhitelistEntry = z.infer<
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreDtoAccountingExtendedGrantsSchema = z.object({
  allowAllGrants: z.boolean().exactOptional(),
  allowGroupCreation: z.boolean().exactOptional(),
})

export type ApiCoreDtoAccountingExtendedGrants = z.infer<
  typeof ApiCoreDtoAccountingExtendedGrantsSchema
>

export const ApiCoreResponsesEntityUriSystemInt64Schema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  uri: z.string().exactOptional(),
})

export type ApiCoreResponsesEntityUriSystemInt64 = z.infer<
  typeof ApiCoreResponsesEntityUriSystemInt64Schema
>

export const ApiCoreDtoGrantsGrantSchema = z.object({
  DatapointType: z.string().exactOptional(),
  Entity: ApiCoreResponsesEntityUriSystemInt64Schema.exactOptional(),
  EntityName: z.string().exactOptional(),
  EntityType: z.string().exactOptional(),
  Type: z.string().exactOptional(),
})

export type ApiCoreDtoGrantsGrant = z.infer<typeof ApiCoreDtoGrantsGrantSchema>

export const ApiCoreDtoAccountingHitOptionsSchema = z.object({
  hideReferrer: z.boolean().exactOptional(),
})

export type ApiCoreDtoAccountingHitOptions = z.infer<typeof ApiCoreDtoAccountingHitOptionsSchema>

export const ApiCoreDtoAccountingGuestSchema = z.object({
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

export type ApiCoreDtoAccountingGuest = z.infer<typeof ApiCoreDtoAccountingGuestSchema>

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = z.object({
  id: z.string().exactOptional(),
  ip: z.string().exactOptional(),
})

export type ApiCoreDtoAccountingIpBlacklistEntry = z.infer<
  typeof ApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreDtoAccountingPlanSchema = z.object({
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

export type ApiCoreDtoAccountingPlan = z.infer<typeof ApiCoreDtoAccountingPlanSchema>

export const ApiCoreDtoAccountingUserSchema = z.object({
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

export type ApiCoreDtoAccountingUser = z.infer<typeof ApiCoreDtoAccountingUserSchema>

export const SystemObjectSchema = z.object({})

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
  z.object({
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

export type ApiCoreDtoAggregatedAggregatedResult = z.infer<
  typeof ApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = z.object({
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

export type ApiCoreDtoAggregatedAggregatedSummaryResult = z.infer<
  typeof ApiCoreDtoAggregatedAggregatedSummaryResultSchema
>

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = z.object({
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

export type ApiCoreDtoClickStreamHitBrowserInfo = z.infer<
  typeof ApiCoreDtoClickStreamHitBrowserInfoSchema
>

export const ApiCoreDtoClickStreamHitConversionInfoSchema = z.object({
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

export type ApiCoreDtoClickStreamHitConversionInfo = z.infer<
  typeof ApiCoreDtoClickStreamHitConversionInfoSchema
>

export const ApiCoreDtoTagsTagSchema = z.object({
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

export type ApiCoreDtoTagsTag = z.infer<typeof ApiCoreDtoTagsTagSchema>

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = z.object({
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

export type ApiCoreDtoClickStreamHitDatapointInfo = z.infer<
  typeof ApiCoreDtoClickStreamHitDatapointInfoSchema
>

export const ApiCoreDtoClickStreamHitLocationInfoSchema = z.object({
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

export type ApiCoreDtoClickStreamHitLocationInfo = z.infer<
  typeof ApiCoreDtoClickStreamHitLocationInfoSchema
>

export const ApiCoreDtoClickStreamHitOsInfoSchema = z.object({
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

export type ApiCoreDtoClickStreamHitOsInfo = z.infer<typeof ApiCoreDtoClickStreamHitOsInfoSchema>

export const ApiCoreDtoClickStreamHitSourceSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  param: z.string().exactOptional(),
})

export type ApiCoreDtoClickStreamHitSource = z.infer<typeof ApiCoreDtoClickStreamHitSourceSchema>

export const ApiCoreDtoClickStreamHitSchema = z.object({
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

export type ApiCoreDtoClickStreamHit = z.infer<typeof ApiCoreDtoClickStreamHitSchema>

export const ApiCoreDtoClickStreamHitListPageSchema = z.object({
  hits: z.array(ApiCoreDtoClickStreamHitSchema).exactOptional(),
  lastKey: z.string().exactOptional(),
})

export type ApiCoreDtoClickStreamHitListPage = z.infer<
  typeof ApiCoreDtoClickStreamHitListPageSchema
>

export const ApiCoreDtoConversionsConversionSchema = z.object({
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

export type ApiCoreDtoConversionsConversion = z.infer<typeof ApiCoreDtoConversionsConversionSchema>

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = z.object({
  emailDestinationUrl: z.string().exactOptional(),
  mobileDestinationUrl: z.string().exactOptional(),
  spidersDestinationUrl: z.string().exactOptional(),
})

export type ApiCoreDtoDatapointsBrowserBaseDestinationItem = z.infer<
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema
>

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = z.object({
  url: z.string().exactOptional(),
})

export type ApiCoreDtoDatapointsMultipleDestinationItem = z.infer<
  typeof ApiCoreDtoDatapointsMultipleDestinationItemSchema
>

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type ApiCoreDtoDatapointsDatapointRetargetingInfo = z.infer<
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema
>

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = z.object({
  firstDestinationUrl: z.string().exactOptional(),
})

export type ApiCoreDtoDatapointsUniqueDestinationItem = z.infer<
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema
>

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = z.object({
  languageCode: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type ApiCoreDtoDatapointsUrlByLanguageItem = z.infer<
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema
>

export const ApiCoreDtoDatapointsUrlByNationItemSchema = z.object({
  nation: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type ApiCoreDtoDatapointsUrlByNationItem = z.infer<
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema
>

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = z.object({
  url: z.string().exactOptional(),
  weight: z.int32().exactOptional(),
})

export type ApiCoreDtoDatapointsWeightedDestinationItem = z.infer<
  typeof ApiCoreDtoDatapointsWeightedDestinationItemSchema
>

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = z.object({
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

export type ApiCoreDtoDatapointsTrackingLinkSpecifics = z.infer<
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema
>

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = z.object({
  parameterNote: z.string().exactOptional(),
})

export type ApiCoreDtoDatapointsTrackingPixelSpecifics = z.infer<
  typeof ApiCoreDtoDatapointsTrackingPixelSpecificsSchema
>

export const ApiCoreDtoDatapointsDatapointSchema = z.object({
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

export type ApiCoreDtoDatapointsDatapoint = z.infer<typeof ApiCoreDtoDatapointsDatapointSchema>

export const ApiCoreDtoDomainsDomainSchema = z.object({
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

export type ApiCoreDtoDomainsDomain = z.infer<typeof ApiCoreDtoDomainsDomainSchema>

export const ApiCoreDtoEntityUriLongSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  uri: z.string().exactOptional(),
})

export type ApiCoreDtoEntityUriLong = z.infer<typeof ApiCoreDtoEntityUriLongSchema>

export const ApiCoreDtoGroupsGroupSchema = z.object({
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

export type ApiCoreDtoGroupsGroup = z.infer<typeof ApiCoreDtoGroupsGroupSchema>

export const ApiCoreDtoRetargetingRetargetingScriptSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  script: z.string().exactOptional(),
})

export type ApiCoreDtoRetargetingRetargetingScript = z.infer<
  typeof ApiCoreDtoRetargetingRetargetingScriptSchema
>

export const ApiCoreDtoTopsTopItemSchema = z.object({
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

export type ApiCoreDtoTopsTopItem = z.infer<typeof ApiCoreDtoTopsTopItemSchema>

export const ApiCoreDtoTopsTopSchema = z.object({
  createdAt: z
    .string()
    .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
    .exactOptional(),
  data: z.array(ApiCoreDtoTopsTopItemSchema).exactOptional(),
  key: z.string().exactOptional(),
})

export type ApiCoreDtoTopsTop = z.infer<typeof ApiCoreDtoTopsTopSchema>

export const ApiCoreRequestsConversionPatchBodySchema = z.object({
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

export type ApiCoreRequestsConversionPatchBody = z.infer<
  typeof ApiCoreRequestsConversionPatchBodySchema
>

export const ApiCoreRequestsDatapointsBatchSchema = z.object({
  List: z.array(ApiCoreDtoDatapointsDatapointSchema).exactOptional(),
})

export type ApiCoreRequestsDatapointsBatch = z.infer<typeof ApiCoreRequestsDatapointsBatchSchema>

export const ApiCoreRequestsDeleteBatchSchema = z.object({
  Entities: z.array(ApiCoreDtoEntityUriLongSchema).exactOptional(),
})

export type ApiCoreRequestsDeleteBatch = z.infer<typeof ApiCoreRequestsDeleteBatchSchema>

export const ApiCoreRequestsGenericTextPatchSchema = z.object({ Text: z.string().exactOptional() })

export type ApiCoreRequestsGenericTextPatch = z.infer<typeof ApiCoreRequestsGenericTextPatchSchema>

export const ApiCoreRequestsPatchBodySchema = z.object({
  Action: z.string().exactOptional(),
  Id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ApiCoreRequestsPatchBody = z.infer<typeof ApiCoreRequestsPatchBodySchema>

export const ApiCoreRequestsPatchBodyBatchSchema = z.object({
  PatchRequests: z.array(ApiCoreRequestsPatchBodySchema).exactOptional(),
})

export type ApiCoreRequestsPatchBodyBatch = z.infer<typeof ApiCoreRequestsPatchBodyBatchSchema>

export const ApiCoreRequestsPermissionPatchRequestSchema = z.object({
  Action: z.string().exactOptional(),
  Id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Verb: z.string().exactOptional(),
})

export type ApiCoreRequestsPermissionPatchRequest = z.infer<
  typeof ApiCoreRequestsPermissionPatchRequestSchema
>

export const ApiCoreResponsesCountResponceSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ApiCoreResponsesCountResponce = z.infer<typeof ApiCoreResponsesCountResponceSchema>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  z.object({ entities: z.array(ApiCoreDtoAccountingDomainWhitelistEntrySchema).exactOptional() })

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema = z.object({
  entities: z.array(ApiCoreDtoAccountingIpBlacklistEntrySchema).exactOptional(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema = z.object({
  entities: z.array(ApiCoreDtoAggregatedAggregatedResultSchema).exactOptional(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = z.object({
  entities: z.array(ApiCoreDtoClickStreamHitSchema).exactOptional(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = z.object({
  entities: z.array(ApiCoreDtoGrantsGrantSchema).exactOptional(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema = z.object({
  entities: z.array(ApiCoreResponsesEntityUriSystemInt64Schema).exactOptional(),
})

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64 = z.infer<
  typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema
>

export const ClickMeterInfrastructureValidationValidationFailureSchema = z.object({
  code: SystemObjectSchema.exactOptional(),
  errorMessage: z.string().exactOptional(),
  errorValue: SystemObjectSchema.exactOptional(),
  property: z.string().exactOptional(),
})

export type ClickMeterInfrastructureValidationValidationFailure = z.infer<
  typeof ClickMeterInfrastructureValidationValidationFailureSchema
>

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  z.object({
    entityData: ApiCoreDtoDatapointsDatapointSchema.exactOptional(),
    errors: z.array(ClickMeterInfrastructureValidationValidationFailureSchema).exactOptional(),
    result: ApiCoreResponsesEntityUriSystemInt64Schema.exactOptional(),
    status: z.string().exactOptional(),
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

export const getAccountHandler = defineHandler({ response: ApiCoreDtoAccountingUserSchema })

export const postAccountHandler = defineHandler({
  form: z.object({
    boGoVal: z.string().exactOptional(),
    bonusClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    companyName: z.string().exactOptional(),
    companyRole: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    redirectOnly: z.stringbool().exactOptional(),
    registrationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    timeframeMinDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    timezone: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    timezonename: z.string().exactOptional(),
  }),
  json: ApiCoreDtoAccountingUserSchema,
  response: ApiCoreDtoAccountingUserSchema,
})

export const getAccountDomainwhitelistHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
})

export const postAccountDomainwhitelistHandler = defineHandler({
  form: ApiCoreDtoAccountingDomainWhitelistEntrySchema,
  json: ApiCoreDtoAccountingDomainWhitelistEntrySchema,
  response: ApiCoreDtoAccountingDomainWhitelistEntrySchema,
})

export const deleteAccountDomainwhitelistWhitelistIdHandler = defineHandler({
  param: z.object({ whitelistId: z.string() }),
  response: ApiCoreDtoAccountingDomainWhitelistEntrySchema,
})

export const getAccountGuestsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sortBy: z.string().exactOptional(),
    sortDirection: z.enum(['asc', 'desc']).exactOptional(),
    textSearch: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postAccountGuestsHandler = defineHandler({
  form: z.object({
    apiKey: z.string().exactOptional(),
    conversionOptions: z
      .object({
        hideComCost: z.stringbool().exactOptional(),
        hideCost: z.stringbool().exactOptional(),
        hideCount: z.stringbool().exactOptional(),
        hideParams: z.stringbool().exactOptional(),
        hideValue: z.stringbool().exactOptional(),
        percentCommission: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentValue: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      })
      .exactOptional(),
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    currentGrant: z
      .object({
        DatapointType: z.string().exactOptional(),
        Entity: z
          .object({
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            uri: z.string().exactOptional(),
          })
          .exactOptional(),
        EntityName: z.string().exactOptional(),
        EntityType: z.string().exactOptional(),
        Type: z.string().exactOptional(),
      })
      .exactOptional(),
    dateFormat: z.string().exactOptional(),
    decimalSeparator: z.string().exactOptional(),
    email: z.string().exactOptional(),
    extendedGrants: z
      .object({
        allowAllGrants: z.stringbool().exactOptional(),
        allowGroupCreation: z.stringbool().exactOptional(),
      })
      .exactOptional(),
    groupGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    hitOptions: z.object({ hideReferrer: z.stringbool().exactOptional() }).exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    key: z.string().exactOptional(),
    language: z.string().exactOptional(),
    loginCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    numberGroupSeparator: z.string().exactOptional(),
    password: z.string().exactOptional(),
    timeFormat: z.enum(['AmPm', 'H24']).exactOptional(),
    timeZone: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    timeframeMinDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    timezonename: z.string().exactOptional(),
    tlGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    tpGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    userName: z.string().exactOptional(),
  }),
  json: ApiCoreDtoAccountingGuestSchema,
  response: ApiCoreDtoAccountingGuestSchema,
})

export const getAccountGuestsCountHandler = defineHandler({
  query: z.object({ textSearch: z.string().exactOptional() }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getAccountGuestsGuestIdHandler = defineHandler({
  param: z.object({ guestId: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreDtoAccountingGuestSchema,
})

export const postAccountGuestsGuestIdHandler = defineHandler({
  param: z.object({ guestId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    apiKey: z.string().exactOptional(),
    conversionOptions: z
      .object({
        hideComCost: z.stringbool().exactOptional(),
        hideCost: z.stringbool().exactOptional(),
        hideCount: z.stringbool().exactOptional(),
        hideParams: z.stringbool().exactOptional(),
        hideValue: z.stringbool().exactOptional(),
        percentCommission: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentValue: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      })
      .exactOptional(),
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    currentGrant: z
      .object({
        DatapointType: z.string().exactOptional(),
        Entity: z
          .object({
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            uri: z.string().exactOptional(),
          })
          .exactOptional(),
        EntityName: z.string().exactOptional(),
        EntityType: z.string().exactOptional(),
        Type: z.string().exactOptional(),
      })
      .exactOptional(),
    dateFormat: z.string().exactOptional(),
    decimalSeparator: z.string().exactOptional(),
    email: z.string().exactOptional(),
    extendedGrants: z
      .object({
        allowAllGrants: z.stringbool().exactOptional(),
        allowGroupCreation: z.stringbool().exactOptional(),
      })
      .exactOptional(),
    groupGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    hitOptions: z.object({ hideReferrer: z.stringbool().exactOptional() }).exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    key: z.string().exactOptional(),
    language: z.string().exactOptional(),
    loginCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    numberGroupSeparator: z.string().exactOptional(),
    password: z.string().exactOptional(),
    timeFormat: z.enum(['AmPm', 'H24']).exactOptional(),
    timeZone: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    timeframeMinDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    timezonename: z.string().exactOptional(),
    tlGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    tpGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    userName: z.string().exactOptional(),
  }),
  json: ApiCoreDtoAccountingGuestSchema,
  response: ApiCoreDtoAccountingGuestSchema,
})

export const deleteAccountGuestsGuestIdHandler = defineHandler({
  param: z.object({ guestId: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getAccountGuestsGuestIdPermissionsHandler = defineHandler({
  param: z.object({ guestId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    entityType: z.enum(['datapoint', 'group']).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    type: z.enum(['r', 'w']).exactOptional(),
    entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema,
})

export const getAccountGuestsGuestIdPermissionsCountHandler = defineHandler({
  param: z.object({ guestId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    entityType: z.enum(['datapoint', 'group']).exactOptional(),
    type: z.enum(['r', 'w']).exactOptional(),
    entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putAccountGuestsGuestIdTypePermissionsPatchHandler = defineHandler({
  param: z.object({
    guestId: z.coerce.bigint().pipe(z.int64()),
    type: z.enum(['datapoint', 'group']),
  }),
  form: z.object({
    Action: z.string().exactOptional(),
    Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    Verb: z.string().exactOptional(),
  }),
  json: ApiCoreRequestsPermissionPatchRequestSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postAccountGuestsGuestIdTypePermissionsPatchHandler = defineHandler({
  param: z.object({
    guestId: z.coerce.bigint().pipe(z.int64()),
    type: z.enum(['datapoint', 'group']),
  }),
  form: z.object({
    Action: z.string().exactOptional(),
    Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    Verb: z.string().exactOptional(),
  }),
  json: ApiCoreRequestsPermissionPatchRequestSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getAccountIpblacklistHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
})

export const postAccountIpblacklistHandler = defineHandler({
  form: ApiCoreDtoAccountingIpBlacklistEntrySchema,
  json: ApiCoreDtoAccountingIpBlacklistEntrySchema,
  response: ApiCoreDtoAccountingIpBlacklistEntrySchema,
})

export const deleteAccountIpblacklistBlacklistIdHandler = defineHandler({
  param: z.object({ blacklistId: z.string() }),
  response: ApiCoreDtoAccountingIpBlacklistEntrySchema,
})

export const getAccountPlanHandler = defineHandler({ response: ApiCoreDtoAccountingPlanSchema })

export const getAggregatedHandler = defineHandler({
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    hourly: z.stringbool().exactOptional(),
    onlyFavorites: z.string().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getAggregatedListHandler = defineHandler({
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    groupBy: z.enum(['week', 'month']).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getAggregatedSummaryConversionsHandler = defineHandler({
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    status: z.enum(['deleted', 'active']).exactOptional(),
    sortBy: z.string().exactOptional(),
    sortDirection: z.enum(['asc', 'desc']).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    textSearch: z.string().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
})

export const getAggregatedSummaryDatapointsHandler = defineHandler({
  query: z.object({
    timeFrame: z.enum([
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
    type: z.enum(['tp', 'tl']),
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tag: z.string().exactOptional(),
    favourite: z.stringbool().exactOptional(),
    sortBy: z.string().exactOptional(),
    sortDirection: z.enum(['asc', 'desc']).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    textSearch: z.string().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
})

export const getAggregatedSummaryGroupsHandler = defineHandler({
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    status: z.enum(['deleted', 'active']).exactOptional(),
    tag: z.string().exactOptional(),
    favourite: z.stringbool().exactOptional(),
    sortBy: z.string().exactOptional(),
    sortDirection: z.enum(['asc', 'desc']).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    textSearch: z.string().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
})

export const getClickstreamHandler = defineHandler({
  query: z.object({
    group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    datapoint: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    conversion: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    filter: z.enum(['', 'spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema,
})

export const getConversionsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    status: z.enum(['deleted', 'active']).exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postConversionsHandler = defineHandler({
  form: z.object({
    code: z.string().exactOptional(),
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    description: z.string().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().exactOptional(),
    protocol: z.enum(['Http', 'Https']).exactOptional(),
    value: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  json: ApiCoreDtoConversionsConversionSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getConversionsAggregatedListHandler = defineHandler({
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    status: z.enum(['deleted', 'active']).exactOptional(),
    groupBy: z.enum(['week', 'month']).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getConversionsCountHandler = defineHandler({
  query: z.object({
    status: z.enum(['deleted', 'active']).exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getConversionsConversionIdHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreDtoConversionsConversionSchema,
})

export const postConversionsConversionIdHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    code: z.string().exactOptional(),
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    description: z.string().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().exactOptional(),
    protocol: z.enum(['Http', 'Https']).exactOptional(),
    value: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  json: ApiCoreDtoConversionsConversionSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteConversionsConversionIdHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getConversionsConversionIdAggregatedHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    favourite: z.stringbool().exactOptional(),
    hourly: z.stringbool().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getConversionsConversionIdAggregatedListHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    groupBy: z.enum(['week', 'month']).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getConversionsConversionIdDatapointsHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    type: z.enum(['tp', 'tl']).exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const putConversionsConversionIdDatapointsBatchPatchHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    PatchRequests: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Action: z.string().exactOptional(),
            Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
  json: ApiCoreRequestsPatchBodyBatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getConversionsConversionIdDatapointsCountHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    type: z.string().exactOptional(),
    status: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putConversionsConversionIdDatapointsPatchHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    Action: z.string().exactOptional(),
    Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    ReplaceId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  json: ApiCoreRequestsConversionPatchBodySchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getConversionsConversionIdHitsHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeframe: z.enum([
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
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
  }),
  response: ApiCoreDtoClickStreamHitListPageSchema,
})

export const putConversionsConversionIdNotesHandler = defineHandler({
  param: z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }),
  form: ApiCoreRequestsGenericTextPatchSchema,
  json: ApiCoreRequestsGenericTextPatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDatapointsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    type: z.enum(['tp', 'tl']).exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    onlyFavorites: z.stringbool().exactOptional(),
    sortBy: z.string().exactOptional(),
    sortDirection: z.enum(['asc', 'desc']).exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postDatapointsHandler = defineHandler({
  form: z.object({
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    encodeIp: z.stringbool().exactOptional(),
    fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fifthConversionName: z.string().exactOptional(),
    firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    firstConversionName: z.string().exactOptional(),
    fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fourthConversionName: z.string().exactOptional(),
    groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    groupName: z.string().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    isPublic: z.stringbool().exactOptional(),
    isSecured: z.stringbool().exactOptional(),
    lightTracking: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    preferred: z.stringbool().exactOptional(),
    redirectOnly: z.stringbool().exactOptional(),
    secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    secondConversionName: z.string().exactOptional(),
    status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            datapoints: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            groups: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            name: z.string().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    thirdConversionName: z.string().exactOptional(),
    title: z.string().exactOptional(),
    trackingCode: z.string().exactOptional(),
    type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
    typeTL: z
      .object({
        appendQuery: z.stringbool().exactOptional(),
        browserDestinationItem:
          ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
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
        domainId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        encodeUrl: z.stringbool().exactOptional(),
        expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        expirationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        firstUrl: z.string().exactOptional(),
        goDomainId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hideUrl: z.stringbool().exactOptional(),
        hideUrlTitle: z.string().exactOptional(),
        isABTest: z.stringbool().exactOptional(),
        password: z.string().exactOptional(),
        pauseAfterClicksExpiration: z.stringbool().exactOptional(),
        pauseAfterDateExpiration: z.stringbool().exactOptional(),
        randomDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          )
          .exactOptional(),
        redirectType: z.enum(['PermanentRedirect', 'TemporaryRedirect']).exactOptional(),
        referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
        scripts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        sequentialDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          )
          .exactOptional(),
        spilloverDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          )
          .exactOptional(),
        uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
        url: z.string().exactOptional(),
        urlAfterClicksExpiration: z.string().exactOptional(),
        urlAfterDateExpiration: z.string().exactOptional(),
        urlsByLanguage: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
          )
          .exactOptional(),
        urlsByNation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
          )
          .exactOptional(),
        weightedDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                url: z.string().exactOptional(),
                weight: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      })
      .exactOptional(),
    typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
    writePermited: z.stringbool().exactOptional(),
  }),
  json: ApiCoreDtoDatapointsDatapointSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDatapointsAggregatedHandler = defineHandler({
  query: z.object({
    timeFrame: z.enum([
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
    type: z.enum(['tp', 'tl']).exactOptional(),
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    hourly: z.stringbool().exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tag: z.string().exactOptional(),
    favourite: z.stringbool().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getDatapointsAggregatedListHandler = defineHandler({
  query: z.object({
    type: z.enum(['tp', 'tl']),
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tag: z.string().exactOptional(),
    favourite: z.stringbool().exactOptional(),
    groupBy: z.enum(['week', 'month']).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const putDatapointsBatchHandler = defineHandler({
  form: z.object({
    List: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            creationDate: z
              .string()
              .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
              .exactOptional(),
            encodeIp: z.stringbool().exactOptional(),
            fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            fifthConversionName: z.string().exactOptional(),
            firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            firstConversionName: z.string().exactOptional(),
            fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            fourthConversionName: z.string().exactOptional(),
            groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            groupName: z.string().exactOptional(),
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            isPublic: z.stringbool().exactOptional(),
            isSecured: z.stringbool().exactOptional(),
            lightTracking: z.stringbool().exactOptional(),
            name: z.string().exactOptional(),
            notes: z.string().exactOptional(),
            preferred: z.stringbool().exactOptional(),
            redirectOnly: z.stringbool().exactOptional(),
            secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            secondConversionName: z.string().exactOptional(),
            status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
            tags: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    datapoints: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.coerce.bigint().pipe(z.int64())),
                      )
                      .exactOptional(),
                    groups: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.coerce.bigint().pipe(z.int64())),
                      )
                      .exactOptional(),
                    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    name: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            thirdConversionName: z.string().exactOptional(),
            title: z.string().exactOptional(),
            trackingCode: z.string().exactOptional(),
            type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
            typeTL: z
              .object({
                appendQuery: z.stringbool().exactOptional(),
                browserDestinationItem:
                  ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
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
                domainId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                encodeUrl: z.stringbool().exactOptional(),
                expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                expirationDate: z
                  .string()
                  .meta({
                    description: ' (A date in "YmdHis" format)',
                    examples: ['20120203120530'],
                  })
                  .exactOptional(),
                firstUrl: z.string().exactOptional(),
                goDomainId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                hideUrl: z.stringbool().exactOptional(),
                hideUrlTitle: z.string().exactOptional(),
                isABTest: z.stringbool().exactOptional(),
                password: z.string().exactOptional(),
                pauseAfterClicksExpiration: z.stringbool().exactOptional(),
                pauseAfterDateExpiration: z.stringbool().exactOptional(),
                randomDestinationItems: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  )
                  .exactOptional(),
                redirectType: z.enum(['PermanentRedirect', 'TemporaryRedirect']).exactOptional(),
                referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
                scripts: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        name: z.string().exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
                sequentialDestinationItems: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  )
                  .exactOptional(),
                spilloverDestinationItems: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  )
                  .exactOptional(),
                uniqueDestinationItem:
                  ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
                url: z.string().exactOptional(),
                urlAfterClicksExpiration: z.string().exactOptional(),
                urlAfterDateExpiration: z.string().exactOptional(),
                urlsByLanguage: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
                  )
                  .exactOptional(),
                urlsByNation: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
                  )
                  .exactOptional(),
                weightedDestinationItems: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        url: z.string().exactOptional(),
                        weight: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
            writePermited: z.stringbool().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
  json: ApiCoreRequestsDatapointsBatchSchema,
  response: ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
})

export const postDatapointsBatchHandler = defineHandler({
  form: z.object({
    List: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            creationDate: z
              .string()
              .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
              .exactOptional(),
            encodeIp: z.stringbool().exactOptional(),
            fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            fifthConversionName: z.string().exactOptional(),
            firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            firstConversionName: z.string().exactOptional(),
            fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            fourthConversionName: z.string().exactOptional(),
            groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            groupName: z.string().exactOptional(),
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            isPublic: z.stringbool().exactOptional(),
            isSecured: z.stringbool().exactOptional(),
            lightTracking: z.stringbool().exactOptional(),
            name: z.string().exactOptional(),
            notes: z.string().exactOptional(),
            preferred: z.stringbool().exactOptional(),
            redirectOnly: z.stringbool().exactOptional(),
            secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            secondConversionName: z.string().exactOptional(),
            status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
            tags: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    datapoints: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.coerce.bigint().pipe(z.int64())),
                      )
                      .exactOptional(),
                    groups: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.coerce.bigint().pipe(z.int64())),
                      )
                      .exactOptional(),
                    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    name: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            thirdConversionName: z.string().exactOptional(),
            title: z.string().exactOptional(),
            trackingCode: z.string().exactOptional(),
            type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
            typeTL: z
              .object({
                appendQuery: z.stringbool().exactOptional(),
                browserDestinationItem:
                  ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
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
                domainId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                encodeUrl: z.stringbool().exactOptional(),
                expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                expirationDate: z
                  .string()
                  .meta({
                    description: ' (A date in "YmdHis" format)',
                    examples: ['20120203120530'],
                  })
                  .exactOptional(),
                firstUrl: z.string().exactOptional(),
                goDomainId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                hideUrl: z.stringbool().exactOptional(),
                hideUrlTitle: z.string().exactOptional(),
                isABTest: z.stringbool().exactOptional(),
                password: z.string().exactOptional(),
                pauseAfterClicksExpiration: z.stringbool().exactOptional(),
                pauseAfterDateExpiration: z.stringbool().exactOptional(),
                randomDestinationItems: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  )
                  .exactOptional(),
                redirectType: z.enum(['PermanentRedirect', 'TemporaryRedirect']).exactOptional(),
                referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
                scripts: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        name: z.string().exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
                sequentialDestinationItems: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  )
                  .exactOptional(),
                spilloverDestinationItems: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                  )
                  .exactOptional(),
                uniqueDestinationItem:
                  ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
                url: z.string().exactOptional(),
                urlAfterClicksExpiration: z.string().exactOptional(),
                urlAfterDateExpiration: z.string().exactOptional(),
                urlsByLanguage: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
                  )
                  .exactOptional(),
                urlsByNation: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
                  )
                  .exactOptional(),
                weightedDestinationItems: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        url: z.string().exactOptional(),
                        weight: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
            writePermited: z.stringbool().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
  json: ApiCoreRequestsDatapointsBatchSchema,
  response: ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
})

export const deleteDatapointsBatchHandler = defineHandler({
  form: z.object({
    Entities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            uri: z.string().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
  json: ApiCoreRequestsDeleteBatchSchema,
  response: ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
})

export const getDatapointsCountHandler = defineHandler({
  query: z.object({
    type: z.enum(['tp', 'tl']).exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    onlyFavorites: z.stringbool().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getDatapointsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreDtoDatapointsDatapointSchema,
})

export const postDatapointsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    encodeIp: z.stringbool().exactOptional(),
    fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fifthConversionName: z.string().exactOptional(),
    firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    firstConversionName: z.string().exactOptional(),
    fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fourthConversionName: z.string().exactOptional(),
    groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    groupName: z.string().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    isPublic: z.stringbool().exactOptional(),
    isSecured: z.stringbool().exactOptional(),
    lightTracking: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    preferred: z.stringbool().exactOptional(),
    redirectOnly: z.stringbool().exactOptional(),
    secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    secondConversionName: z.string().exactOptional(),
    status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            datapoints: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            groups: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            name: z.string().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    thirdConversionName: z.string().exactOptional(),
    title: z.string().exactOptional(),
    trackingCode: z.string().exactOptional(),
    type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
    typeTL: z
      .object({
        appendQuery: z.stringbool().exactOptional(),
        browserDestinationItem:
          ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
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
        domainId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        encodeUrl: z.stringbool().exactOptional(),
        expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        expirationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        firstUrl: z.string().exactOptional(),
        goDomainId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hideUrl: z.stringbool().exactOptional(),
        hideUrlTitle: z.string().exactOptional(),
        isABTest: z.stringbool().exactOptional(),
        password: z.string().exactOptional(),
        pauseAfterClicksExpiration: z.stringbool().exactOptional(),
        pauseAfterDateExpiration: z.stringbool().exactOptional(),
        randomDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          )
          .exactOptional(),
        redirectType: z.enum(['PermanentRedirect', 'TemporaryRedirect']).exactOptional(),
        referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
        scripts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        sequentialDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          )
          .exactOptional(),
        spilloverDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          )
          .exactOptional(),
        uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
        url: z.string().exactOptional(),
        urlAfterClicksExpiration: z.string().exactOptional(),
        urlAfterDateExpiration: z.string().exactOptional(),
        urlsByLanguage: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
          )
          .exactOptional(),
        urlsByNation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
          )
          .exactOptional(),
        weightedDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                url: z.string().exactOptional(),
                weight: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      })
      .exactOptional(),
    typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
    writePermited: z.stringbool().exactOptional(),
  }),
  json: ApiCoreDtoDatapointsDatapointSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteDatapointsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDatapointsIdAggregatedHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    hourly: z.stringbool().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getDatapointsIdAggregatedListHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    groupBy: z.enum(['week', 'month']).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const putDatapointsIdFavouriteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDatapointsIdHitsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeframe: z.enum([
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
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
  }),
  response: ApiCoreDtoClickStreamHitListPageSchema,
})

export const putDatapointsIdNotesHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: ApiCoreRequestsGenericTextPatchSchema,
  json: ApiCoreRequestsGenericTextPatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDomainsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    type: z.enum(['system', 'go', 'personal', 'dedicated']).default('system').exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postDomainsHandler = defineHandler({
  form: z.object({
    custom404: z.string().exactOptional(),
    customHomepage: z.string().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().exactOptional(),
    type: z.enum(['System', 'Go', 'Dedicated', 'Personal']).exactOptional(),
  }),
  json: ApiCoreDtoDomainsDomainSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getDomainsCountHandler = defineHandler({
  query: z.object({
    type: z.enum(['system', 'go', 'personal', 'dedicated']).default('system').exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getDomainsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreDtoDomainsDomainSchema,
})

export const postDomainsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    custom404: z.string().exactOptional(),
    customHomepage: z.string().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().exactOptional(),
    type: z.enum(['System', 'Go', 'Dedicated', 'Personal']).exactOptional(),
  }),
  json: ApiCoreDtoDomainsDomainSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteDomainsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    status: z.enum(['deleted', 'active']).exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
    write: z.stringbool().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postGroupsHandler = defineHandler({
  form: z.object({
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    isPublic: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    preferred: z.stringbool().exactOptional(),
    redirectOnly: z.stringbool().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            datapoints: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            groups: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            name: z.string().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    writePermited: z.stringbool().exactOptional(),
  }),
  json: ApiCoreDtoGroupsGroupSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsAggregatedHandler = defineHandler({
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    hourly: z.stringbool().exactOptional(),
    status: z.enum(['deleted', 'active']).exactOptional(),
    tag: z.string().exactOptional(),
    favourite: z.stringbool().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getGroupsAggregatedListHandler = defineHandler({
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    status: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    favourite: z.stringbool().exactOptional(),
    groupBy: z.enum(['deleted', 'active']).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getGroupsCountHandler = defineHandler({
  query: z.object({
    status: z.enum(['deleted', 'active']).exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
    write: z.stringbool().exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getGroupsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreDtoGroupsGroupSchema,
})

export const postGroupsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    isPublic: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    preferred: z.stringbool().exactOptional(),
    redirectOnly: z.stringbool().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            datapoints: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            groups: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            name: z.string().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    writePermited: z.stringbool().exactOptional(),
  }),
  json: ApiCoreDtoGroupsGroupSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteGroupsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsIdAggregatedHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    hourly: z.stringbool().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getGroupsIdAggregatedListHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeFrame: z.enum([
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
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    groupBy: z.enum(['week', 'month']).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
})

export const getGroupsIdAggregatedSummaryHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeFrame: z.enum([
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
    type: z.enum(['tp', 'tl']).exactOptional(),
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    status: z.enum(['deleted', 'active']).exactOptional(),
    tag: z.string().exactOptional(),
    favourite: z.stringbool().exactOptional(),
    sortBy: z.string().exactOptional(),
    sortDirection: z.enum(['asc', 'desc']).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    textSearch: z.string().exactOptional(),
  }),
  response: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
})

export const getGroupsIdDatapointsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    type: z.enum(['tp', 'tl']).exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    onlyFavorites: z.stringbool().exactOptional(),
    sortBy: z.string().exactOptional(),
    sortDirection: z.enum(['asc', 'desc']).exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postGroupsIdDatapointsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    creationDate: z
      .string()
      .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
      .exactOptional(),
    encodeIp: z.stringbool().exactOptional(),
    fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fifthConversionName: z.string().exactOptional(),
    firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    firstConversionName: z.string().exactOptional(),
    fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fourthConversionName: z.string().exactOptional(),
    groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    groupName: z.string().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    isPublic: z.stringbool().exactOptional(),
    isSecured: z.stringbool().exactOptional(),
    lightTracking: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    preferred: z.stringbool().exactOptional(),
    redirectOnly: z.stringbool().exactOptional(),
    secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    secondConversionName: z.string().exactOptional(),
    status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            datapoints: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            groups: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64())),
              )
              .exactOptional(),
            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            name: z.string().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    thirdConversionName: z.string().exactOptional(),
    title: z.string().exactOptional(),
    trackingCode: z.string().exactOptional(),
    type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
    typeTL: z
      .object({
        appendQuery: z.stringbool().exactOptional(),
        browserDestinationItem:
          ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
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
        domainId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        encodeUrl: z.stringbool().exactOptional(),
        expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        expirationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        firstUrl: z.string().exactOptional(),
        goDomainId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hideUrl: z.stringbool().exactOptional(),
        hideUrlTitle: z.string().exactOptional(),
        isABTest: z.stringbool().exactOptional(),
        password: z.string().exactOptional(),
        pauseAfterClicksExpiration: z.stringbool().exactOptional(),
        pauseAfterDateExpiration: z.stringbool().exactOptional(),
        randomDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          )
          .exactOptional(),
        redirectType: z.enum(['PermanentRedirect', 'TemporaryRedirect']).exactOptional(),
        referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
        scripts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        sequentialDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          )
          .exactOptional(),
        spilloverDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
          )
          .exactOptional(),
        uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
        url: z.string().exactOptional(),
        urlAfterClicksExpiration: z.string().exactOptional(),
        urlAfterDateExpiration: z.string().exactOptional(),
        urlsByLanguage: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
          )
          .exactOptional(),
        urlsByNation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
          )
          .exactOptional(),
        weightedDestinationItems: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                url: z.string().exactOptional(),
                weight: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      })
      .exactOptional(),
    typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
    writePermited: z.stringbool().exactOptional(),
  }),
  json: ApiCoreDtoDatapointsDatapointSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsIdDatapointsCountHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    type: z.enum(['tp', 'tl']).exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    onlyFavorites: z.stringbool().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putGroupsIdFavouriteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getGroupsIdHitsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    timeframe: z.enum([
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
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
  }),
  response: ApiCoreDtoClickStreamHitListPageSchema,
})

export const putGroupsIdNotesHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: ApiCoreRequestsGenericTextPatchSchema,
  json: ApiCoreRequestsGenericTextPatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getHitsHandler = defineHandler({
  query: z.object({
    timeframe: z.enum([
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
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    fromDay: z.string().exactOptional(),
    toDay: z.string().exactOptional(),
    filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
  }),
  response: ApiCoreDtoClickStreamHitListPageSchema,
})

export const getMeHandler = defineHandler({ response: ApiCoreDtoAccountingUserSchema })

export const getMePlanHandler = defineHandler({ response: ApiCoreDtoAccountingPlanSchema })

export const getRetargetingHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postRetargetingHandler = defineHandler({
  form: z.object({
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().exactOptional(),
    script: z.string().exactOptional(),
  }),
  json: ApiCoreDtoRetargetingRetargetingScriptSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getRetargetingCountHandler = defineHandler({
  response: ApiCoreResponsesCountResponceSchema,
})

export const getRetargetingIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreDtoRetargetingRetargetingScriptSchema,
})

export const postRetargetingIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().exactOptional(),
    script: z.string().exactOptional(),
  }),
  json: ApiCoreDtoRetargetingRetargetingScriptSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteRetargetingIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getRetargetingIdDatapointsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    onlyFavorites: z.stringbool().exactOptional(),
    sortBy: z.string().exactOptional(),
    sortDirection: z.enum(['asc', 'desc']).exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getRetargetingIdDatapointsCountHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    tags: z.string().exactOptional(),
    textSearch: z.string().exactOptional(),
    onlyFavorites: z.stringbool().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const getTagsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    name: z.string().exactOptional(),
    datapoints: z.string().exactOptional(),
    groups: z.string().exactOptional(),
    type: z.enum(['tp', 'tl', 'dp', 'gr']).exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const postTagsHandler = defineHandler({
  form: z.object({
    datapoints: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())),
      )
      .exactOptional(),
    groups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())),
      )
      .exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().exactOptional(),
  }),
  json: ApiCoreDtoTagsTagSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getTagsCountHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    datapoints: z.string().exactOptional(),
    groups: z.string().exactOptional(),
    type: z.enum(['tp', 'tl', 'dp', 'gr']).exactOptional(),
  }),
  response: SystemObjectSchema,
})

export const getTagsTagIdHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreDtoTagsTagSchema,
})

export const deleteTagsTagIdHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  response: SystemObjectSchema,
})

export const getTagsTagIdDatapointsHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    type: z.enum(['tp', 'tl']).exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteTagsTagIdDatapointsHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getTagsTagIdDatapointsCountHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    type: z.enum(['tp', 'tl']).exactOptional(),
    status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putTagsTagIdDatapointsPatchHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    Action: z.string().exactOptional(),
    Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  json: ApiCoreRequestsPatchBodySchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getTagsTagIdGroupsHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    status: z.enum(['deleted', 'active']).exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
})

export const deleteTagsTagIdGroupsHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const getTagsTagIdGroupsCountHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    status: z.enum(['deleted', 'active']).exactOptional(),
    textSearch: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: ApiCoreResponsesCountResponceSchema,
})

export const putTagsTagIdGroupsPatchHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    Action: z.string().exactOptional(),
    Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  json: ApiCoreRequestsPatchBodySchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})

export const putTagsTagIdNameHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  form: ApiCoreRequestsGenericTextPatchSchema,
  json: ApiCoreRequestsGenericTextPatchSchema,
  response: ApiCoreResponsesEntityUriSystemInt64Schema,
})
