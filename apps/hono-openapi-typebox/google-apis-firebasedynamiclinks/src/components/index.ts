import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const GooglePlayAnalyticsSchema = Type.Object(
  {
    gclid: Type.Optional(
      Type.String({ description: 'Deprecated; FDL SDK does not process nor log it.' }),
    ),
    utmCampaign: Type.Optional(
      Type.String({
        description:
          'Campaign name; used for keyword analysis to identify a specific product promotion or strategic campaign.',
      }),
    ),
    utmContent: Type.Optional(
      Type.String({
        description:
          'Campaign content; used for A/B testing and content-targeted ads to differentiate ads or links that point to the same URL.',
      }),
    ),
    utmMedium: Type.Optional(
      Type.String({
        description: 'Campaign medium; used to identify a medium such as email or cost-per-click.',
      }),
    ),
    utmSource: Type.Optional(
      Type.String({
        description:
          'Campaign source; used to identify a search engine, newsletter, or other source.',
      }),
    ),
    utmTerm: Type.Optional(
      Type.String({
        description: 'Campaign term; used with paid search to supply the keywords for ads.',
      }),
    ),
  },
  {
    ref: 'GooglePlayAnalytics',
    description:
      'Parameters for Google Play Campaign Measurements. [Learn more](https://developers.google.com/analytics/devguides/collection/android/v4/campaigns#campaign-params)',
  },
)

export type GooglePlayAnalytics = Static<typeof GooglePlayAnalyticsSchema>

export const ITunesConnectAnalyticsSchema = Type.Object(
  {
    at: Type.Optional(
      Type.String({ description: 'Affiliate token used to create affiliate-coded links.' }),
    ),
    ct: Type.Optional(
      Type.String({
        description:
          'Campaign text that developers can optionally add to any link in order to track sales from a specific marketing campaign.',
      }),
    ),
    mt: Type.Optional(
      Type.String({
        description: 'iTune media types, including music, podcasts, audiobooks and so on.',
      }),
    ),
    pt: Type.Optional(
      Type.String({
        description:
          'Provider token that enables analytics for Dynamic Links from within iTunes Connect.',
      }),
    ),
  },
  { ref: 'ITunesConnectAnalytics', description: 'Parameters for iTunes Connect App Analytics.' },
)

export type ITunesConnectAnalytics = Static<typeof ITunesConnectAnalyticsSchema>

export const AnalyticsInfoSchema = Type.Object(
  {
    googlePlayAnalytics: Type.Optional(GooglePlayAnalyticsSchema),
    itunesConnectAnalytics: Type.Optional(ITunesConnectAnalyticsSchema),
  },
  { ref: 'AnalyticsInfo', description: 'Tracking parameters supported by Dynamic Link.' },
)

export type AnalyticsInfo = Static<typeof AnalyticsInfoSchema>

export const AndroidInfoSchema = Type.Object(
  {
    androidFallbackLink: Type.Optional(
      Type.String({ description: 'Link to open on Android if the app is not installed.' }),
    ),
    androidLink: Type.Optional(
      Type.String({ description: 'If specified, this overrides the ‘link’ parameter on Android.' }),
    ),
    androidMinPackageVersionCode: Type.Optional(
      Type.String({
        description:
          'Minimum version code for the Android app. If the installed app’s version code is lower, then the user is taken to the Play Store.',
      }),
    ),
    androidPackageName: Type.Optional(
      Type.String({ description: 'Android package name of the app.' }),
    ),
  },
  { ref: 'AndroidInfo', description: 'Android related attributes to the Dynamic Link.' },
)

export type AndroidInfo = Static<typeof AndroidInfoSchema>

export const DesktopInfoSchema = Type.Object(
  { desktopFallbackLink: Type.Optional(Type.String({ description: 'Link to open on desktop.' })) },
  { ref: 'DesktopInfo', description: 'Desktop related attributes to the Dynamic Link.' },
)

export type DesktopInfo = Static<typeof DesktopInfoSchema>

export const IosInfoSchema = Type.Object(
  {
    iosAppStoreId: Type.Optional(Type.String({ description: 'iOS App Store ID.' })),
    iosBundleId: Type.Optional(Type.String({ description: 'iOS bundle ID of the app.' })),
    iosCustomScheme: Type.Optional(
      Type.String({
        description:
          'Custom (destination) scheme to use for iOS. By default, we’ll use the bundle ID as the custom scheme. Developer can override this behavior using this param.',
      }),
    ),
    iosFallbackLink: Type.Optional(
      Type.String({ description: 'Link to open on iOS if the app is not installed.' }),
    ),
    iosIpadBundleId: Type.Optional(Type.String({ description: 'iPad bundle ID of the app.' })),
    iosIpadFallbackLink: Type.Optional(
      Type.String({
        description: 'If specified, this overrides the ios_fallback_link value on iPads.',
      }),
    ),
    iosMinimumVersion: Type.Optional(Type.String({ description: 'iOS minimum version.' })),
  },
  { ref: 'IosInfo', description: 'iOS related attributes to the Dynamic Link..' },
)

export type IosInfo = Static<typeof IosInfoSchema>

export const NavigationInfoSchema = Type.Object(
  {
    enableForcedRedirect: Type.Optional(
      Type.Boolean({
        description:
          'If this option is on, FDL click will be forced to redirect rather than show an interstitial page.',
      }),
    ),
  },
  { ref: 'NavigationInfo', description: 'Information of navigation behavior.' },
)

export type NavigationInfo = Static<typeof NavigationInfoSchema>

export const SocialMetaTagInfoSchema = Type.Object(
  {
    socialDescription: Type.Optional(
      Type.String({ description: 'A short description of the link. Optional.' }),
    ),
    socialImageLink: Type.Optional(Type.String({ description: 'An image url string. Optional.' })),
    socialTitle: Type.Optional(Type.String({ description: 'Title to be displayed. Optional.' })),
  },
  {
    ref: 'SocialMetaTagInfo',
    description:
      'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
  },
)

export type SocialMetaTagInfo = Static<typeof SocialMetaTagInfoSchema>

export const DynamicLinkInfoSchema = Type.Object(
  {
    analyticsInfo: Type.Optional(AnalyticsInfoSchema),
    androidInfo: Type.Optional(AndroidInfoSchema),
    desktopInfo: Type.Optional(DesktopInfoSchema),
    domainUriPrefix: Type.Optional(
      Type.String({
        description:
          'E.g. https://maps.app.goo.gl, https://maps.page.link, https://g.co/maps More examples can be found in description of getNormalizedUriPrefix in j/c/g/firebase/dynamiclinks/uri/DdlDomain.java Will fallback to dynamic_link_domain is this field is missing',
      }),
    ),
    dynamicLinkDomain: Type.Optional(
      Type.String({
        description:
          'Dynamic Links domain that the project owns, e.g. abcd.app.goo.gl [Learn more](https://firebase.google.com/docs/dynamic-links/android/receive) on how to set up Dynamic Link domain associated with your Firebase project. Required if missing domain_uri_prefix.',
      }),
    ),
    iosInfo: Type.Optional(IosInfoSchema),
    link: Type.Optional(
      Type.String({
        description:
          "The link your app will open, You can specify any URL your app can handle. This link must be a well-formatted URL, be properly URL-encoded, and use the HTTP or HTTPS scheme. See 'link' parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually). Required.",
      }),
    ),
    navigationInfo: Type.Optional(NavigationInfoSchema),
    socialMetaTagInfo: Type.Optional(SocialMetaTagInfoSchema),
  },
  { ref: 'DynamicLinkInfo', description: 'Information about a Dynamic Link.' },
)

export type DynamicLinkInfo = Static<typeof DynamicLinkInfoSchema>

export const SuffixSchema = Type.Object(
  {
    customSuffix: Type.Optional(Type.String({ description: 'Only applies to Option.CUSTOM.' })),
    option: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPTION_UNSPECIFIED'),
          Type.Literal('UNGUESSABLE'),
          Type.Literal('SHORT'),
          Type.Literal('CUSTOM'),
        ],
        { description: 'Suffix option.' },
      ),
    ),
  },
  { ref: 'Suffix', description: 'Short Dynamic Link suffix.' },
)

export type Suffix = Static<typeof SuffixSchema>

export const CreateManagedShortLinkRequestSchema = Type.Object(
  {
    dynamicLinkInfo: Type.Optional(DynamicLinkInfoSchema),
    longDynamicLink: Type.Optional(
      Type.String({
        description:
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
      }),
    ),
    sdkVersion: Type.Optional(
      Type.String({
        description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
      }),
    ),
    suffix: Type.Optional(SuffixSchema),
  },
  {
    ref: 'CreateManagedShortLinkRequest',
    description: 'Request to create a managed Short Dynamic Link.',
  },
)

export type CreateManagedShortLinkRequest = Static<typeof CreateManagedShortLinkRequestSchema>

export const ManagedShortLinkSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({ description: 'Creation timestamp of the short link.' }),
    ),
    flaggedAttribute: Type.Optional(
      Type.Array(Type.Union([Type.Literal('UNSPECIFIED_ATTRIBUTE'), Type.Literal('SPAM')]), {
        description: 'Attributes that have been flagged about this short url.',
      }),
    ),
    info: Type.Optional(DynamicLinkInfoSchema),
    link: Type.Optional(
      Type.String({
        description:
          'Short durable link url, for example, "https://sample.app.goo.gl/xyz123". Required.',
      }),
    ),
    linkName: Type.Optional(
      Type.String({ description: 'Link name defined by the creator. Required.' }),
    ),
    visibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_VISIBILITY'),
          Type.Literal('UNARCHIVED'),
          Type.Literal('ARCHIVED'),
          Type.Literal('NEVER_SHOWN'),
        ],
        { description: 'Visibility status of link.' },
      ),
    ),
  },
  { ref: 'ManagedShortLink', description: 'Managed Short Link.' },
)

export type ManagedShortLink = Static<typeof ManagedShortLinkSchema>

export const DynamicLinkWarningSchema = Type.Object(
  {
    warningCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('NOT_IN_PROJECT_ANDROID_PACKAGE_NAME'),
          Type.Literal('NOT_INTEGER_ANDROID_PACKAGE_MIN_VERSION'),
          Type.Literal('UNNECESSARY_ANDROID_PACKAGE_MIN_VERSION'),
          Type.Literal('NOT_URI_ANDROID_LINK'),
          Type.Literal('UNNECESSARY_ANDROID_LINK'),
          Type.Literal('NOT_URI_ANDROID_FALLBACK_LINK'),
          Type.Literal('BAD_URI_SCHEME_ANDROID_FALLBACK_LINK'),
          Type.Literal('NOT_IN_PROJECT_IOS_BUNDLE_ID'),
          Type.Literal('NOT_IN_PROJECT_IPAD_BUNDLE_ID'),
          Type.Literal('UNNECESSARY_IOS_URL_SCHEME'),
          Type.Literal('NOT_NUMERIC_IOS_APP_STORE_ID'),
          Type.Literal('UNNECESSARY_IOS_APP_STORE_ID'),
          Type.Literal('NOT_URI_IOS_FALLBACK_LINK'),
          Type.Literal('BAD_URI_SCHEME_IOS_FALLBACK_LINK'),
          Type.Literal('NOT_URI_IPAD_FALLBACK_LINK'),
          Type.Literal('BAD_URI_SCHEME_IPAD_FALLBACK_LINK'),
          Type.Literal('BAD_DEBUG_PARAM'),
          Type.Literal('BAD_AD_PARAM'),
          Type.Literal('DEPRECATED_PARAM'),
          Type.Literal('UNRECOGNIZED_PARAM'),
          Type.Literal('TOO_LONG_PARAM'),
          Type.Literal('NOT_URI_SOCIAL_IMAGE_LINK'),
          Type.Literal('BAD_URI_SCHEME_SOCIAL_IMAGE_LINK'),
          Type.Literal('NOT_URI_SOCIAL_URL'),
          Type.Literal('BAD_URI_SCHEME_SOCIAL_URL'),
          Type.Literal('LINK_LENGTH_TOO_LONG'),
          Type.Literal('LINK_WITH_FRAGMENTS'),
          Type.Literal('NOT_MATCHING_IOS_BUNDLE_ID_AND_STORE_ID'),
        ],
        { description: 'The warning code.' },
      ),
    ),
    warningDocumentLink: Type.Optional(
      Type.String({ description: 'The document describing the warning, and helps resolve.' }),
    ),
    warningMessage: Type.Optional(
      Type.String({
        description: 'The warning message to help developers improve their requests.',
      }),
    ),
  },
  { ref: 'DynamicLinkWarning', description: 'Dynamic Links warning messages.' },
)

export type DynamicLinkWarning = Static<typeof DynamicLinkWarningSchema>

export const CreateManagedShortLinkResponseSchema = Type.Object(
  {
    managedShortLink: Type.Optional(ManagedShortLinkSchema),
    previewLink: Type.Optional(
      Type.String({ description: 'Preview link to show the link flow chart. (debug info.)' }),
    ),
    warning: Type.Optional(
      Type.Array(DynamicLinkWarningSchema, {
        description: 'Information about potential warnings on link creation.',
      }),
    ),
  },
  {
    ref: 'CreateManagedShortLinkResponse',
    description: 'Response to create a short Dynamic Link.',
  },
)

export type CreateManagedShortLinkResponse = Static<typeof CreateManagedShortLinkResponseSchema>

export const CreateShortDynamicLinkRequestSchema = Type.Object(
  {
    dynamicLinkInfo: Type.Optional(DynamicLinkInfoSchema),
    longDynamicLink: Type.Optional(
      Type.String({
        description:
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
      }),
    ),
    sdkVersion: Type.Optional(
      Type.String({
        description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
      }),
    ),
    suffix: Type.Optional(SuffixSchema),
  },
  { ref: 'CreateShortDynamicLinkRequest', description: 'Request to create a short Dynamic Link.' },
)

export type CreateShortDynamicLinkRequest = Static<typeof CreateShortDynamicLinkRequestSchema>

export const CreateShortDynamicLinkResponseSchema = Type.Object(
  {
    previewLink: Type.Optional(
      Type.String({ description: 'Preview link to show the link flow chart. (debug info.)' }),
    ),
    shortLink: Type.Optional(
      Type.String({ description: 'Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz' }),
    ),
    warning: Type.Optional(
      Type.Array(DynamicLinkWarningSchema, {
        description: 'Information about potential warnings on link creation.',
      }),
    ),
  },
  {
    ref: 'CreateShortDynamicLinkResponse',
    description: 'Response to create a short Dynamic Link.',
  },
)

export type CreateShortDynamicLinkResponse = Static<typeof CreateShortDynamicLinkResponseSchema>

export const DeviceInfoSchema = Type.Object(
  {
    deviceModelName: Type.Optional(Type.String({ description: 'Device model name.' })),
    languageCode: Type.Optional(Type.String({ description: 'Device language code setting.' })),
    languageCodeFromWebview: Type.Optional(
      Type.String({
        description:
          'Device language code setting obtained by executing JavaScript code in WebView.',
      }),
    ),
    languageCodeRaw: Type.Optional(
      Type.String({
        description:
          'Device language code raw setting. iOS does returns language code in different format than iOS WebView. For example WebView returns en_US, but iOS returns en-US. Field below will return raw value returned by iOS.',
      }),
    ),
    screenResolutionHeight: Type.Optional(
      Type.String({ description: 'Device display resolution height.' }),
    ),
    screenResolutionWidth: Type.Optional(
      Type.String({ description: 'Device display resolution width.' }),
    ),
    timezone: Type.Optional(Type.String({ description: 'Device timezone setting.' })),
  },
  { ref: 'DeviceInfo', description: 'Signals associated with the device making the request.' },
)

export type DeviceInfo = Static<typeof DeviceInfoSchema>

export const DynamicLinkEventStatSchema = Type.Object(
  {
    count: Type.Optional(Type.String({ description: 'The number of times this event occurred.' })),
    event: Type.Optional(
      Type.Union(
        [
          Type.Literal('DYNAMIC_LINK_EVENT_UNSPECIFIED'),
          Type.Literal('CLICK'),
          Type.Literal('REDIRECT'),
          Type.Literal('APP_INSTALL'),
          Type.Literal('APP_FIRST_OPEN'),
          Type.Literal('APP_RE_OPEN'),
        ],
        { description: 'Link event.' },
      ),
    ),
    platform: Type.Optional(
      Type.Union(
        [
          Type.Literal('DYNAMIC_LINK_PLATFORM_UNSPECIFIED'),
          Type.Literal('ANDROID'),
          Type.Literal('IOS'),
          Type.Literal('DESKTOP'),
          Type.Literal('OTHER'),
        ],
        { description: 'Requested platform.' },
      ),
    ),
  },
  { ref: 'DynamicLinkEventStat', description: 'Dynamic Link event stat.' },
)

export type DynamicLinkEventStat = Static<typeof DynamicLinkEventStatSchema>

export const DynamicLinkStatsSchema = Type.Object(
  {
    linkEventStats: Type.Optional(
      Type.Array(DynamicLinkEventStatSchema, { description: 'Dynamic Link event stats.' }),
    ),
  },
  {
    ref: 'DynamicLinkStats',
    description: 'Analytics stats of a Dynamic Link for a given timeframe.',
  },
)

export type DynamicLinkStats = Static<typeof DynamicLinkStatsSchema>

export const GetIosPostInstallAttributionRequestSchema = Type.Object(
  {
    appInstallationTime: Type.Optional(
      Type.String({
        description:
          'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
      }),
    ),
    bundleId: Type.Optional(Type.String({ description: 'APP bundle ID.' })),
    device: Type.Optional(DeviceInfoSchema),
    iosVersion: Type.Optional(
      Type.String({ description: 'iOS version, ie: 9.3.5. Consider adding "build".' }),
    ),
    retrievalMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_PAYLOAD_RETRIEVAL_METHOD'),
          Type.Literal('IMPLICIT_WEAK_MATCH'),
          Type.Literal('EXPLICIT_WEAK_MATCH'),
          Type.Literal('EXPLICIT_STRONG_AFTER_WEAK_MATCH'),
        ],
        {
          description:
            'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
        },
      ),
    ),
    sdkVersion: Type.Optional(
      Type.String({
        description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
      }),
    ),
    uniqueMatchLinkToCheck: Type.Optional(
      Type.String({
        description:
          'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
      }),
    ),
    visualStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_VISUAL_STYLE'),
          Type.Literal('DEFAULT_STYLE'),
          Type.Literal('CUSTOM_STYLE'),
        ],
        {
          description:
            'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
        },
      ),
    ),
  },
  {
    ref: 'GetIosPostInstallAttributionRequest',
    description:
      'Request for iSDK to execute strong match flow for post-install attribution. This is meant for iOS requests only. Requests from other platforms will not be honored.',
  },
)

export type GetIosPostInstallAttributionRequest = Static<
  typeof GetIosPostInstallAttributionRequestSchema
>

export const GetIosPostInstallAttributionResponseSchema = Type.Object(
  {
    appMinimumVersion: Type.Optional(
      Type.String({
        description:
          'The minimum version for app, specified by dev through ?imv= parameter. Return to iSDK to allow app to evaluate if current version meets this.',
      }),
    ),
    attributionConfidence: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_ATTRIBUTION_CONFIDENCE'),
          Type.Literal('WEAK'),
          Type.Literal('DEFAULT'),
          Type.Literal('UNIQUE'),
        ],
        { description: 'The confidence of the returned attribution.' },
      ),
    ),
    deepLink: Type.Optional(
      Type.String({
        description:
          'The deep-link attributed post-install via one of several techniques (fingerprint, copy unique).',
      }),
    ),
    externalBrowserDestinationLink: Type.Optional(
      Type.String({
        description:
          'User-agent specific custom-scheme URIs for iSDK to open. This will be set according to the user-agent tha the click was originally made in. There is no Safari-equivalent custom-scheme open URLs. ie: googlechrome://www.example.com ie: firefox://open-url?url=http://www.example.com ie: opera-http://example.com',
      }),
    ),
    fallbackLink: Type.Optional(
      Type.String({
        description:
          'The link to navigate to update the app if min version is not met. This is either (in order): 1) fallback link (from ?ifl= parameter, if specified by developer) or 2) AppStore URL (from ?isi= parameter, if specified), or 3) the payload link (from required link= parameter).',
      }),
    ),
    invitationId: Type.Optional(
      Type.String({
        description:
          'Invitation ID attributed post-install via one of several techniques (fingerprint, copy unique).',
      }),
    ),
    isStrongMatchExecutable: Type.Optional(
      Type.Boolean({
        description:
          'Instruction for iSDK to attemmpt to perform strong match. For instance, if browser does not support/allow cookie or outside of support browsers, this will be false.',
      }),
    ),
    matchMessage: Type.Optional(
      Type.String({
        description:
          'Describes why match failed, ie: "discarded due to low confidence". This message will be publicly visible.',
      }),
    ),
    requestIpVersion: Type.Optional(
      Type.Union(
        [Type.Literal('UNKNOWN_IP_VERSION'), Type.Literal('IP_V4'), Type.Literal('IP_V6')],
        { description: 'Which IP version the request was made from.' },
      ),
    ),
    requestedLink: Type.Optional(
      Type.String({
        description:
          'Entire FDL (short or long) attributed post-install via one of several techniques (fingerprint, copy unique).',
      }),
    ),
    resolvedLink: Type.Optional(
      Type.String({
        description:
          'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long. Parameters from this should not be used directly (ie: server can default utm_[campaign|medium|source] to a value when requested_link lack them, server determine the best fallback_link when requested_link specifies >1 fallback links).',
      }),
    ),
    utmCampaign: Type.Optional(
      Type.String({
        description: 'Scion campaign value to be propagated by iSDK to Scion at post-install.',
      }),
    ),
    utmContent: Type.Optional(
      Type.String({
        description: 'Scion content value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmMedium: Type.Optional(
      Type.String({
        description: 'Scion medium value to be propagated by iSDK to Scion at post-install.',
      }),
    ),
    utmSource: Type.Optional(
      Type.String({
        description: 'Scion source value to be propagated by iSDK to Scion at post-install.',
      }),
    ),
    utmTerm: Type.Optional(
      Type.String({
        description: 'Scion term value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
  },
  {
    ref: 'GetIosPostInstallAttributionResponse',
    description: 'Response for iSDK to execute strong match flow for post-install attribution.',
  },
)

export type GetIosPostInstallAttributionResponse = Static<
  typeof GetIosPostInstallAttributionResponseSchema
>

export const GetIosReopenAttributionRequestSchema = Type.Object(
  {
    bundleId: Type.Optional(Type.String({ description: 'APP bundle ID.' })),
    requestedLink: Type.Optional(
      Type.String({
        description:
          'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
      }),
    ),
    sdkVersion: Type.Optional(
      Type.String({
        description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
      }),
    ),
  },
  {
    ref: 'GetIosReopenAttributionRequest',
    description:
      'Request for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
  },
)

export type GetIosReopenAttributionRequest = Static<typeof GetIosReopenAttributionRequestSchema>

export const GetIosReopenAttributionResponseSchema = Type.Object(
  {
    deepLink: Type.Optional(
      Type.String({
        description:
          'The deep-link attributed the app universal link open. For both regular FDL links and invite FDL links.',
      }),
    ),
    invitationId: Type.Optional(
      Type.String({
        description: 'Optional invitation ID, for only invite typed requested FDL links.',
      }),
    ),
    iosMinAppVersion: Type.Optional(
      Type.String({
        description:
          'FDL input value of the "&imv=" parameter, minimum app version to be returned to Google Firebase SDK running on iOS-9.',
      }),
    ),
    resolvedLink: Type.Optional(
      Type.String({
        description:
          'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long.',
      }),
    ),
    utmCampaign: Type.Optional(
      Type.String({
        description: 'Scion campaign value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmContent: Type.Optional(
      Type.String({
        description: 'Scion content value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmMedium: Type.Optional(
      Type.String({
        description: 'Scion medium value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmSource: Type.Optional(
      Type.String({
        description: 'Scion source value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmTerm: Type.Optional(
      Type.String({
        description: 'Scion term value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
  },
  {
    ref: 'GetIosReopenAttributionResponse',
    description:
      'Response for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
  },
)

export type GetIosReopenAttributionResponse = Static<typeof GetIosReopenAttributionResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
