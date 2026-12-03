import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ApiCoreDtoAccountingConversionOptionsSchema = Type.Object(
  {
    hideComCost: Type.Optional(Type.Boolean()),
    hideCost: Type.Optional(Type.Boolean()),
    hideCount: Type.Optional(Type.Boolean()),
    hideParams: Type.Optional(Type.Boolean()),
    hideValue: Type.Optional(Type.Boolean()),
    percentCommission: Type.Optional(Type.Integer()),
    percentValue: Type.Optional(Type.Integer()),
  },
  { ref: 'Api.Core.Dto.Accounting.ConversionOptions' },
)

export type ApiCoreDtoAccountingConversionOptions = Static<
  typeof ApiCoreDtoAccountingConversionOptionsSchema
>

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Dto.Accounting.DomainWhitelistEntry' },
)

export type ApiCoreDtoAccountingDomainWhitelistEntry = Static<
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreDtoAccountingExtendedGrantsSchema = Type.Object(
  {
    allowAllGrants: Type.Optional(Type.Boolean()),
    allowGroupCreation: Type.Optional(Type.Boolean()),
  },
  { ref: 'Api.Core.Dto.Accounting.ExtendedGrants' },
)

export type ApiCoreDtoAccountingExtendedGrants = Static<
  typeof ApiCoreDtoAccountingExtendedGrantsSchema
>

export const ApiCoreResponsesEntityUriSystemInt64Schema = Type.Object(
  { id: Type.Optional(Type.Integer()), uri: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Responses.EntityUri_System.Int64_' },
)

export type ApiCoreResponsesEntityUriSystemInt64 = Static<
  typeof ApiCoreResponsesEntityUriSystemInt64Schema
>

export const ApiCoreDtoGrantsGrantSchema = Type.Object(
  {
    DatapointType: Type.Optional(Type.String()),
    Entity: Type.Optional(ApiCoreResponsesEntityUriSystemInt64Schema),
    EntityName: Type.Optional(Type.String()),
    EntityType: Type.Optional(Type.String()),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.Grants.Grant' },
)

export type ApiCoreDtoGrantsGrant = Static<typeof ApiCoreDtoGrantsGrantSchema>

export const ApiCoreDtoAccountingHitOptionsSchema = Type.Object(
  { hideReferrer: Type.Optional(Type.Boolean()) },
  { ref: 'Api.Core.Dto.Accounting.HitOptions' },
)

export type ApiCoreDtoAccountingHitOptions = Static<typeof ApiCoreDtoAccountingHitOptionsSchema>

export const ApiCoreDtoAccountingGuestSchema = Type.Object(
  {
    apiKey: Type.Optional(Type.String()),
    conversionOptions: Type.Optional(ApiCoreDtoAccountingConversionOptionsSchema),
    creationDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    currentGrant: Type.Optional(ApiCoreDtoGrantsGrantSchema),
    dateFormat: Type.Optional(Type.String()),
    decimalSeparator: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    extendedGrants: Type.Optional(ApiCoreDtoAccountingExtendedGrantsSchema),
    groupGrants: Type.Optional(Type.Integer()),
    hitOptions: Type.Optional(ApiCoreDtoAccountingHitOptionsSchema),
    id: Type.Optional(Type.Integer()),
    key: Type.Optional(Type.String()),
    language: Type.Optional(Type.String()),
    loginCount: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    numberGroupSeparator: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    timeFormat: Type.Optional(Type.Union([Type.Literal('AmPm'), Type.Literal('H24')])),
    timeZone: Type.Optional(Type.Integer()),
    timeframeMinDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    timezonename: Type.Optional(Type.String()),
    tlGrants: Type.Optional(Type.Integer()),
    tpGrants: Type.Optional(Type.Integer()),
    userName: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.Accounting.Guest' },
)

export type ApiCoreDtoAccountingGuest = Static<typeof ApiCoreDtoAccountingGuestSchema>

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = Type.Object(
  { id: Type.Optional(Type.String()), ip: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Dto.Accounting.IpBlacklistEntry' },
)

export type ApiCoreDtoAccountingIpBlacklistEntry = Static<
  typeof ApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreDtoAccountingPlanSchema = Type.Object(
  {
    allowedPersonalDomains: Type.Optional(Type.Integer()),
    allowedPersonalUrls: Type.Optional(Type.Integer()),
    billingPeriodEnd: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    billingPeriodStart: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    bonusMonthlyEvents: Type.Optional(Type.Integer()),
    maximumDatapoints: Type.Optional(Type.Integer()),
    maximumGuests: Type.Optional(Type.Integer()),
    monthlyEvents: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    price: Type.Optional(Type.Number()),
    profileId: Type.Optional(Type.Integer()),
    recurring: Type.Optional(Type.Boolean()),
    recurringPeriod: Type.Optional(Type.Integer()),
    usedDatapoints: Type.Optional(Type.Integer()),
    usedMonthlyEvents: Type.Optional(Type.Integer()),
  },
  { ref: 'Api.Core.Dto.Accounting.Plan' },
)

export type ApiCoreDtoAccountingPlan = Static<typeof ApiCoreDtoAccountingPlanSchema>

export const ApiCoreDtoAccountingUserSchema = Type.Object(
  {
    boGoVal: Type.Optional(Type.String()),
    bonusClicks: Type.Optional(Type.Integer()),
    companyName: Type.Optional(Type.String()),
    companyRole: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    redirectOnly: Type.Optional(Type.Boolean()),
    registrationDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    timeframeMinDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    timezone: Type.Optional(Type.Integer()),
    timezonename: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.Accounting.User' },
)

export type ApiCoreDtoAccountingUser = Static<typeof ApiCoreDtoAccountingUserSchema>

export const SystemObjectSchema = Type.Object({}, { ref: 'System.Object' })

export type SystemObject = Static<typeof SystemObjectSchema>

export const ApiCoreDtoAggregatedAggregatedResultSchema = Type.Cyclic(
  {
    ApiCoreDtoAggregatedAggregatedResultSchema: Type.Object({
      activityDay: Type.Optional(
        Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
      ),
      commissionsCost: Type.Optional(Type.Number()),
      conversionsCost: Type.Optional(Type.Number()),
      conversionsValue: Type.Optional(Type.Number()),
      convertedClicks: Type.Optional(Type.Integer()),
      entityData: Type.Optional(SystemObjectSchema),
      entityId: Type.Optional(Type.String()),
      fromDay: Type.Optional(
        Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
      ),
      hourlyBreakDown: Type.Optional(
        Type.Record(Type.String(), Type.Ref('ApiCoreDtoAggregatedAggregatedResultSchema')),
      ),
      lastHitDate: Type.Optional(
        Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
      ),
      spiderHitsCount: Type.Optional(Type.Integer()),
      toDay: Type.Optional(
        Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
      ),
      totalClicks: Type.Optional(Type.Integer()),
      totalViews: Type.Optional(Type.Integer()),
      uniqueClicks: Type.Optional(Type.Integer()),
      uniqueConversions: Type.Optional(Type.Integer()),
      uniqueViews: Type.Optional(Type.Integer()),
    }),
  },
  'ApiCoreDtoAggregatedAggregatedResultSchema',
  { ref: 'Api.Core.Dto.Aggregated.AggregatedResult' },
)

export type ApiCoreDtoAggregatedAggregatedResult = Static<
  typeof ApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Integer()),
    offset: Type.Optional(Type.Integer()),
    result: Type.Optional(Type.Array(ApiCoreDtoAggregatedAggregatedResultSchema)),
  },
  { ref: 'Api.Core.Dto.Aggregated.AggregatedSummaryResult' },
)

export type ApiCoreDtoAggregatedAggregatedSummaryResult = Static<
  typeof ApiCoreDtoAggregatedAggregatedSummaryResultSchema
>

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = Type.Object(
  {
    browserType: Type.Optional(Type.String()),
    familyId: Type.Optional(Type.Integer()),
    familyName: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.ClickStream.HitBrowserInfo' },
)

export type ApiCoreDtoClickStreamHitBrowserInfo = Static<
  typeof ApiCoreDtoClickStreamHitBrowserInfoSchema
>

export const ApiCoreDtoClickStreamHitConversionInfoSchema = Type.Object(
  {
    accessTime: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    comcost: Type.Optional(Type.Number()),
    cost: Type.Optional(Type.Number()),
    date: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    deleted: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    parameter: Type.Optional(Type.String()),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'Api.Core.Dto.ClickStream.HitConversionInfo' },
)

export type ApiCoreDtoClickStreamHitConversionInfo = Static<
  typeof ApiCoreDtoClickStreamHitConversionInfoSchema
>

export const ApiCoreDtoTagsTagSchema = Type.Object(
  {
    datapoints: Type.Optional(Type.Array(Type.Integer())),
    groups: Type.Optional(Type.Array(Type.Integer())),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.Tags.Tag' },
)

export type ApiCoreDtoTagsTag = Static<typeof ApiCoreDtoTagsTagSchema>

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    datapointFavourite: Type.Optional(Type.Boolean()),
    datapointId: Type.Optional(Type.Integer()),
    datapointName: Type.Optional(Type.String()),
    datapointTitle: Type.Optional(Type.String()),
    datapointType: Type.Optional(Type.String()),
    destinationUrl: Type.Optional(Type.String()),
    groupId: Type.Optional(Type.Integer()),
    groupName: Type.Optional(Type.String()),
    isABTest: Type.Optional(Type.Boolean()),
    isPrivateShared: Type.Optional(Type.Boolean()),
    isPublic: Type.Optional(Type.Boolean()),
    notes: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('Active'),
        Type.Literal('Paused'),
        Type.Literal('Abuse'),
        Type.Literal('Deleted'),
      ]),
    ),
    tags: Type.Optional(Type.Array(ApiCoreDtoTagsTagSchema)),
    trackingCode: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.ClickStream.HitDatapointInfo' },
)

export type ApiCoreDtoClickStreamHitDatapointInfo = Static<
  typeof ApiCoreDtoClickStreamHitDatapointInfoSchema
>

export const ApiCoreDtoClickStreamHitLocationInfoSchema = Type.Object(
  {
    areacode: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    latitude: Type.Optional(Type.Number()),
    longitude: Type.Optional(Type.Number()),
    metrocode: Type.Optional(Type.String()),
    organization: Type.Optional(Type.String()),
    postalcode: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.ClickStream.HitLocationInfo' },
)

export type ApiCoreDtoClickStreamHitLocationInfo = Static<
  typeof ApiCoreDtoClickStreamHitLocationInfoSchema
>

export const ApiCoreDtoClickStreamHitOsInfoSchema = Type.Object(
  {
    familyId: Type.Optional(Type.Integer()),
    familyName: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.ClickStream.HitOsInfo' },
)

export type ApiCoreDtoClickStreamHitOsInfo = Static<typeof ApiCoreDtoClickStreamHitOsInfoSchema>

export const ApiCoreDtoClickStreamHitSourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    param: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.ClickStream.HitSource' },
)

export type ApiCoreDtoClickStreamHitSource = Static<typeof ApiCoreDtoClickStreamHitSourceSchema>

export const ApiCoreDtoClickStreamHitSchema = Type.Object(
  {
    accessTime: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    browser: Type.Optional(ApiCoreDtoClickStreamHitBrowserInfoSchema),
    clientLanguage: Type.Optional(Type.String()),
    conversion1: Type.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
    conversion2: Type.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
    conversion3: Type.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
    conversion4: Type.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
    conversion5: Type.Optional(ApiCoreDtoClickStreamHitConversionInfoSchema),
    conversions: Type.Optional(Type.Array(ApiCoreDtoClickStreamHitConversionInfoSchema)),
    entity: Type.Optional(ApiCoreDtoClickStreamHitDatapointInfoSchema),
    ip: Type.Optional(Type.String()),
    isProxy: Type.Optional(Type.String()),
    isSpider: Type.Optional(Type.String()),
    isUnique: Type.Optional(Type.String()),
    location: Type.Optional(ApiCoreDtoClickStreamHitLocationInfoSchema),
    org: Type.Optional(Type.String()),
    os: Type.Optional(ApiCoreDtoClickStreamHitOsInfoSchema),
    queryParams: Type.Optional(Type.String()),
    realDestinationUrl: Type.Optional(Type.String()),
    referer: Type.Optional(Type.String()),
    source: Type.Optional(ApiCoreDtoClickStreamHitSourceSchema),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.ClickStream.Hit' },
)

export type ApiCoreDtoClickStreamHit = Static<typeof ApiCoreDtoClickStreamHitSchema>

export const ApiCoreDtoClickStreamHitListPageSchema = Type.Object(
  {
    hits: Type.Optional(Type.Array(ApiCoreDtoClickStreamHitSchema)),
    lastKey: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.ClickStream.HitListPage' },
)

export type ApiCoreDtoClickStreamHitListPage = Static<typeof ApiCoreDtoClickStreamHitListPageSchema>

export const ApiCoreDtoConversionsConversionSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    creationDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.Union([Type.Literal('Http'), Type.Literal('Https')])),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'Api.Core.Dto.Conversions.Conversion' },
)

export type ApiCoreDtoConversionsConversion = Static<typeof ApiCoreDtoConversionsConversionSchema>

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = Type.Object(
  {
    emailDestinationUrl: Type.Optional(Type.String()),
    mobileDestinationUrl: Type.Optional(Type.String()),
    spidersDestinationUrl: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.Datapoints.BrowserBaseDestinationItem' },
)

export type ApiCoreDtoDatapointsBrowserBaseDestinationItem = Static<
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema
>

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = Type.Object(
  { url: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Dto.Datapoints.MultipleDestinationItem' },
)

export type ApiCoreDtoDatapointsMultipleDestinationItem = Static<
  typeof ApiCoreDtoDatapointsMultipleDestinationItemSchema
>

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Dto.Datapoints.DatapointRetargetingInfo' },
)

export type ApiCoreDtoDatapointsDatapointRetargetingInfo = Static<
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema
>

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = Type.Object(
  { firstDestinationUrl: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Dto.Datapoints.UniqueDestinationItem' },
)

export type ApiCoreDtoDatapointsUniqueDestinationItem = Static<
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema
>

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = Type.Object(
  { languageCode: Type.Optional(Type.String()), url: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Dto.Datapoints.UrlByLanguageItem' },
)

export type ApiCoreDtoDatapointsUrlByLanguageItem = Static<
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema
>

export const ApiCoreDtoDatapointsUrlByNationItemSchema = Type.Object(
  { nation: Type.Optional(Type.String()), url: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Dto.Datapoints.UrlByNationItem' },
)

export type ApiCoreDtoDatapointsUrlByNationItem = Static<
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema
>

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = Type.Object(
  { url: Type.Optional(Type.String()), weight: Type.Optional(Type.Integer()) },
  { ref: 'Api.Core.Dto.Datapoints.WeightedDestinationItem' },
)

export type ApiCoreDtoDatapointsWeightedDestinationItem = Static<
  typeof ApiCoreDtoDatapointsWeightedDestinationItemSchema
>

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = Type.Object(
  {
    appendQuery: Type.Optional(Type.Boolean()),
    browserDestinationItem: Type.Optional(ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema),
    destinationMode: Type.Optional(
      Type.Union([
        Type.Literal('Simple'),
        Type.Literal('RandomDestination'),
        Type.Literal('DestinationByLanguage'),
        Type.Literal('SpilloverDestination'),
        Type.Literal('DynamicUrl'),
        Type.Literal('BrowserDestination'),
        Type.Literal('DestinationByNation'),
        Type.Literal('UniqueDestination'),
        Type.Literal('SequentialDestination'),
        Type.Literal('WeightedDestination'),
      ]),
    ),
    domainId: Type.Optional(Type.Integer()),
    encodeUrl: Type.Optional(Type.Boolean()),
    expirationClicks: Type.Optional(Type.Integer()),
    expirationDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    firstUrl: Type.Optional(Type.String()),
    goDomainId: Type.Optional(Type.Integer()),
    hideUrl: Type.Optional(Type.Boolean()),
    hideUrlTitle: Type.Optional(Type.String()),
    isABTest: Type.Optional(Type.Boolean()),
    password: Type.Optional(Type.String()),
    pauseAfterClicksExpiration: Type.Optional(Type.Boolean()),
    pauseAfterDateExpiration: Type.Optional(Type.Boolean()),
    randomDestinationItems: Type.Optional(
      Type.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
    ),
    redirectType: Type.Optional(
      Type.Union([Type.Literal('PermanentRedirect'), Type.Literal('TemporaryRedirect')]),
    ),
    referrerClean: Type.Optional(
      Type.Union([Type.Literal('None'), Type.Literal('Clean'), Type.Literal('Myself')]),
    ),
    scripts: Type.Optional(Type.Array(ApiCoreDtoDatapointsDatapointRetargetingInfoSchema)),
    sequentialDestinationItems: Type.Optional(
      Type.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
    ),
    spilloverDestinationItems: Type.Optional(
      Type.Array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
    ),
    uniqueDestinationItem: Type.Optional(ApiCoreDtoDatapointsUniqueDestinationItemSchema),
    url: Type.Optional(Type.String()),
    urlAfterClicksExpiration: Type.Optional(Type.String()),
    urlAfterDateExpiration: Type.Optional(Type.String()),
    urlsByLanguage: Type.Optional(Type.Array(ApiCoreDtoDatapointsUrlByLanguageItemSchema)),
    urlsByNation: Type.Optional(Type.Array(ApiCoreDtoDatapointsUrlByNationItemSchema)),
    weightedDestinationItems: Type.Optional(
      Type.Array(ApiCoreDtoDatapointsWeightedDestinationItemSchema),
    ),
  },
  { ref: 'Api.Core.Dto.Datapoints.TrackingLinkSpecifics' },
)

export type ApiCoreDtoDatapointsTrackingLinkSpecifics = Static<
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema
>

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = Type.Object(
  { parameterNote: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Dto.Datapoints.TrackingPixelSpecifics' },
)

export type ApiCoreDtoDatapointsTrackingPixelSpecifics = Static<
  typeof ApiCoreDtoDatapointsTrackingPixelSpecificsSchema
>

export const ApiCoreDtoDatapointsDatapointSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    encodeIp: Type.Optional(Type.Boolean()),
    fifthConversionId: Type.Optional(Type.Integer()),
    fifthConversionName: Type.Optional(Type.String()),
    firstConversionId: Type.Optional(Type.Integer()),
    firstConversionName: Type.Optional(Type.String()),
    fourthConversionId: Type.Optional(Type.Integer()),
    fourthConversionName: Type.Optional(Type.String()),
    groupId: Type.Optional(Type.Integer()),
    groupName: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    isPublic: Type.Optional(Type.Boolean()),
    isSecured: Type.Optional(Type.Boolean()),
    lightTracking: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    preferred: Type.Optional(Type.Boolean()),
    redirectOnly: Type.Optional(Type.Boolean()),
    secondConversionId: Type.Optional(Type.Integer()),
    secondConversionName: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('Active'),
        Type.Literal('Paused'),
        Type.Literal('Abuse'),
        Type.Literal('Deleted'),
      ]),
    ),
    tags: Type.Optional(Type.Array(ApiCoreDtoTagsTagSchema)),
    thirdConversionId: Type.Optional(Type.Integer()),
    thirdConversionName: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    trackingCode: Type.Optional(Type.String()),
    type: Type.Optional(Type.Union([Type.Literal('TrackingLink'), Type.Literal('TrackingPixel')])),
    typeTL: Type.Optional(ApiCoreDtoDatapointsTrackingLinkSpecificsSchema),
    typeTP: Type.Optional(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
    writePermited: Type.Optional(Type.Boolean()),
  },
  { ref: 'Api.Core.Dto.Datapoints.Datapoint' },
)

export type ApiCoreDtoDatapointsDatapoint = Static<typeof ApiCoreDtoDatapointsDatapointSchema>

export const ApiCoreDtoDomainsDomainSchema = Type.Object(
  {
    custom404: Type.Optional(Type.String()),
    customHomepage: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('System'),
        Type.Literal('Go'),
        Type.Literal('Dedicated'),
        Type.Literal('Personal'),
      ]),
    ),
  },
  { ref: 'Api.Core.Dto.Domains.Domain' },
)

export type ApiCoreDtoDomainsDomain = Static<typeof ApiCoreDtoDomainsDomainSchema>

export const ApiCoreDtoEntityUriLongSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), uri: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Dto.EntityUriLong' },
)

export type ApiCoreDtoEntityUriLong = Static<typeof ApiCoreDtoEntityUriLongSchema>

export const ApiCoreDtoGroupsGroupSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    deleted: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    isPublic: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    preferred: Type.Optional(Type.Boolean()),
    redirectOnly: Type.Optional(Type.Boolean()),
    tags: Type.Optional(Type.Array(ApiCoreDtoTagsTagSchema)),
    writePermited: Type.Optional(Type.Boolean()),
  },
  { ref: 'Api.Core.Dto.Groups.Group' },
)

export type ApiCoreDtoGroupsGroup = Static<typeof ApiCoreDtoGroupsGroupSchema>

export const ApiCoreDtoRetargetingRetargetingScriptSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    script: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.Retargeting.RetargetingScript' },
)

export type ApiCoreDtoRetargetingRetargetingScript = Static<
  typeof ApiCoreDtoRetargetingRetargetingScriptSchema
>

export const ApiCoreDtoTopsTopItemSchema = Type.Object(
  {
    entityData: Type.Optional(SystemObjectSchema),
    id: Type.Optional(Type.String()),
    lastHitDate: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    spiderClicks: Type.Optional(Type.Integer()),
    spiderHits: Type.Optional(Type.Integer()),
    spiderViews: Type.Optional(Type.Integer()),
    totalClicks: Type.Optional(Type.Integer()),
    totalCommissionsCost: Type.Optional(Type.Number()),
    totalConversions: Type.Optional(Type.Integer()),
    totalConversionsCost: Type.Optional(Type.Number()),
    totalConversionsValue: Type.Optional(Type.Number()),
    totalHits: Type.Optional(Type.Integer()),
    totalViews: Type.Optional(Type.Integer()),
    uniqueClicks: Type.Optional(Type.Integer()),
    uniqueHits: Type.Optional(Type.Integer()),
    uniqueViews: Type.Optional(Type.Integer()),
  },
  { ref: 'Api.Core.Dto.Tops.TopItem' },
)

export type ApiCoreDtoTopsTopItem = Static<typeof ApiCoreDtoTopsTopItemSchema>

export const ApiCoreDtoTopsTopSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] }),
    ),
    data: Type.Optional(Type.Array(ApiCoreDtoTopsTopItemSchema)),
    key: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Dto.Tops.Top' },
)

export type ApiCoreDtoTopsTop = Static<typeof ApiCoreDtoTopsTopSchema>

export const ApiCoreRequestsConversionPatchBodySchema = Type.Object(
  {
    Action: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer()),
    ReplaceId: Type.Optional(Type.Integer()),
  },
  { ref: 'Api.Core.Requests.ConversionPatchBody' },
)

export type ApiCoreRequestsConversionPatchBody = Static<
  typeof ApiCoreRequestsConversionPatchBodySchema
>

export const ApiCoreRequestsDatapointsBatchSchema = Type.Object(
  { List: Type.Optional(Type.Array(ApiCoreDtoDatapointsDatapointSchema)) },
  { ref: 'Api.Core.Requests.DatapointsBatch' },
)

export type ApiCoreRequestsDatapointsBatch = Static<typeof ApiCoreRequestsDatapointsBatchSchema>

export const ApiCoreRequestsDeleteBatchSchema = Type.Object(
  { Entities: Type.Optional(Type.Array(ApiCoreDtoEntityUriLongSchema)) },
  { ref: 'Api.Core.Requests.DeleteBatch' },
)

export type ApiCoreRequestsDeleteBatch = Static<typeof ApiCoreRequestsDeleteBatchSchema>

export const ApiCoreRequestsGenericTextPatchSchema = Type.Object(
  { Text: Type.Optional(Type.String()) },
  { ref: 'Api.Core.Requests.GenericTextPatch' },
)

export type ApiCoreRequestsGenericTextPatch = Static<typeof ApiCoreRequestsGenericTextPatchSchema>

export const ApiCoreRequestsPatchBodySchema = Type.Object(
  { Action: Type.Optional(Type.String()), Id: Type.Optional(Type.Integer()) },
  { ref: 'Api.Core.Requests.PatchBody' },
)

export type ApiCoreRequestsPatchBody = Static<typeof ApiCoreRequestsPatchBodySchema>

export const ApiCoreRequestsPatchBodyBatchSchema = Type.Object(
  { PatchRequests: Type.Optional(Type.Array(ApiCoreRequestsPatchBodySchema)) },
  { ref: 'Api.Core.Requests.PatchBodyBatch' },
)

export type ApiCoreRequestsPatchBodyBatch = Static<typeof ApiCoreRequestsPatchBodyBatchSchema>

export const ApiCoreRequestsPermissionPatchRequestSchema = Type.Object(
  {
    Action: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer()),
    Verb: Type.Optional(Type.String()),
  },
  { ref: 'Api.Core.Requests.PermissionPatchRequest' },
)

export type ApiCoreRequestsPermissionPatchRequest = Static<
  typeof ApiCoreRequestsPermissionPatchRequestSchema
>

export const ApiCoreResponsesCountResponceSchema = Type.Object(
  { count: Type.Optional(Type.Integer()) },
  { ref: 'Api.Core.Responses.CountResponce' },
)

export type ApiCoreResponsesCountResponce = Static<typeof ApiCoreResponsesCountResponceSchema>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  Type.Object(
    { entities: Type.Optional(Type.Array(ApiCoreDtoAccountingDomainWhitelistEntrySchema)) },
    { ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Accounting.DomainWhitelistEntry_' },
  )

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry = Static<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema =
  Type.Object(
    { entities: Type.Optional(Type.Array(ApiCoreDtoAccountingIpBlacklistEntrySchema)) },
    { ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Accounting.IpBlacklistEntry_' },
  )

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry = Static<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema =
  Type.Object(
    { entities: Type.Optional(Type.Array(ApiCoreDtoAggregatedAggregatedResultSchema)) },
    { ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Aggregated.AggregatedResult_' },
  )

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult = Static<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = Type.Object(
  { entities: Type.Optional(Type.Array(ApiCoreDtoClickStreamHitSchema)) },
  { ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.ClickStream.Hit_' },
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit = Static<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = Type.Object(
  { entities: Type.Optional(Type.Array(ApiCoreDtoGrantsGrantSchema)) },
  { ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Dto.Grants.Grant_' },
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant = Static<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema =
  Type.Object(
    { entities: Type.Optional(Type.Array(ApiCoreResponsesEntityUriSystemInt64Schema)) },
    { ref: 'Api.Core.Responses.EntitiesResponse_Api.Core.Responses.EntityUri_System.Int64_' },
  )

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64 = Static<
  typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema
>

export const ClickMeterInfrastructureValidationValidationFailureSchema = Type.Object(
  {
    code: Type.Optional(SystemObjectSchema),
    errorMessage: Type.Optional(Type.String()),
    errorValue: Type.Optional(SystemObjectSchema),
    property: Type.Optional(Type.String()),
  },
  { ref: 'ClickMeter.Infrastructure.Validation.ValidationFailure' },
)

export type ClickMeterInfrastructureValidationValidationFailure = Static<
  typeof ClickMeterInfrastructureValidationValidationFailureSchema
>

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  Type.Object(
    {
      entityData: Type.Optional(ApiCoreDtoDatapointsDatapointSchema),
      errors: Type.Optional(Type.Array(ClickMeterInfrastructureValidationValidationFailureSchema)),
      result: Type.Optional(ApiCoreResponsesEntityUriSystemInt64Schema),
      status: Type.Optional(Type.String()),
    },
    {
      ref: 'Api.Core.Responses.ModifyBatchItemResponce_Api.Core.Dto.Datapoints.Datapoint_System.Int64_',
    },
  )

export type ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64 =
  Static<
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
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiCoreDtoDatapointsDatapointSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(ApiCoreDtoDatapointsDatapointSchema)),
    },
    'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoDatapointsDatapointSchema)) },
  },
  description: 'The body of the datapoint',
  required: true,
}
export const ApiCoreDtoGroupsGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoGroupsGroupSchema)) },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(ApiCoreDtoGroupsGroupSchema)),
    },
    'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoGroupsGroupSchema)) },
  },
  description: 'The body of the group',
  required: true,
}
export const ApiCoreDtoRetargetingRetargetingScriptRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema)),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema)),
    },
    'text/json': {
      schema: resolver(toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema)),
    },
    'text/xml': {
      schema: resolver(toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema)),
    },
  },
  description: 'The body of the retargeting script',
  required: true,
}
export const ApiCoreRequestsGenericTextPatchRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema)),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema)),
    },
    'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema)) },
  },
  description: 'Patch requests',
  required: true,
}
export const ApiCoreRequestsPatchBodyRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApiCoreRequestsPatchBodySchema)) },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(ApiCoreRequestsPatchBodySchema)),
    },
    'application/xml': { schema: resolver(toStandardSchemaV1(ApiCoreRequestsPatchBodySchema)) },
    'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreRequestsPatchBodySchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreRequestsPatchBodySchema)) },
  },
  description: 'The body patch',
  required: true,
}
export const ApiCoreRequestsPermissionPatchRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema)),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema)),
    },
    'text/json': {
      schema: resolver(toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema)),
    },
    'text/xml': {
      schema: resolver(toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema)),
    },
  },
  description: 'The patch permission request',
  required: true,
}
