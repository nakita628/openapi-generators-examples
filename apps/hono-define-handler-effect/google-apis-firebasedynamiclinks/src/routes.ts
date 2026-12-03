import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GooglePlayAnalyticsSchema = Schema.Struct({
  gclid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated; FDL SDK does not process nor log it.' }),
  ),
  utmCampaign: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Campaign name; used for keyword analysis to identify a specific product promotion or strategic campaign.',
    }),
  ),
  utmContent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Campaign content; used for A/B testing and content-targeted ads to differentiate ads or links that point to the same URL.',
    }),
  ),
  utmMedium: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Campaign medium; used to identify a medium such as email or cost-per-click.',
    }),
  ),
  utmSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Campaign source; used to identify a search engine, newsletter, or other source.',
    }),
  ),
  utmTerm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Campaign term; used with paid search to supply the keywords for ads.',
    }),
  ),
}).annotate({
  description:
    'Parameters for Google Play Campaign Measurements. [Learn more](https://developers.google.com/analytics/devguides/collection/android/v4/campaigns#campaign-params)',
})

export type GooglePlayAnalytics = Schema.Schema.Type<typeof GooglePlayAnalyticsSchema>

export const ITunesConnectAnalyticsSchema = Schema.Struct({
  at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Affiliate token used to create affiliate-coded links.',
    }),
  ),
  ct: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Campaign text that developers can optionally add to any link in order to track sales from a specific marketing campaign.',
    }),
  ),
  mt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'iTune media types, including music, podcasts, audiobooks and so on.',
    }),
  ),
  pt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provider token that enables analytics for Dynamic Links from within iTunes Connect.',
    }),
  ),
}).annotate({ description: 'Parameters for iTunes Connect App Analytics.' })

export type ITunesConnectAnalytics = Schema.Schema.Type<typeof ITunesConnectAnalyticsSchema>

export const AnalyticsInfoSchema = Schema.Struct({
  googlePlayAnalytics: Schema.optionalKey(
    GooglePlayAnalyticsSchema.annotate({ description: 'Google Play Campaign Measurements.' }),
  ),
  itunesConnectAnalytics: Schema.optionalKey(
    ITunesConnectAnalyticsSchema.annotate({ description: 'iTunes Connect App Analytics.' }),
  ),
}).annotate({ description: 'Tracking parameters supported by Dynamic Link.' })

export type AnalyticsInfo = Schema.Schema.Type<typeof AnalyticsInfoSchema>

export const AndroidInfoSchema = Schema.Struct({
  androidFallbackLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to open on Android if the app is not installed.' }),
  ),
  androidLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If specified, this overrides the ‘link’ parameter on Android.',
    }),
  ),
  androidMinPackageVersionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Minimum version code for the Android app. If the installed app’s version code is lower, then the user is taken to the Play Store.',
    }),
  ),
  androidPackageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Android package name of the app.' }),
  ),
}).annotate({ description: 'Android related attributes to the Dynamic Link.' })

export type AndroidInfo = Schema.Schema.Type<typeof AndroidInfoSchema>

export const DesktopInfoSchema = Schema.Struct({
  desktopFallbackLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to open on desktop.' }),
  ),
}).annotate({ description: 'Desktop related attributes to the Dynamic Link.' })

export type DesktopInfo = Schema.Schema.Type<typeof DesktopInfoSchema>

export const IosInfoSchema = Schema.Struct({
  iosAppStoreId: Schema.optionalKey(Schema.String.annotate({ description: 'iOS App Store ID.' })),
  iosBundleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'iOS bundle ID of the app.' }),
  ),
  iosCustomScheme: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Custom (destination) scheme to use for iOS. By default, we’ll use the bundle ID as the custom scheme. Developer can override this behavior using this param.',
    }),
  ),
  iosFallbackLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to open on iOS if the app is not installed.' }),
  ),
  iosIpadBundleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'iPad bundle ID of the app.' }),
  ),
  iosIpadFallbackLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If specified, this overrides the ios_fallback_link value on iPads.',
    }),
  ),
  iosMinimumVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'iOS minimum version.' }),
  ),
}).annotate({ description: 'iOS related attributes to the Dynamic Link..' })

export type IosInfo = Schema.Schema.Type<typeof IosInfoSchema>

export const NavigationInfoSchema = Schema.Struct({
  enableForcedRedirect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this option is on, FDL click will be forced to redirect rather than show an interstitial page.',
    }),
  ),
}).annotate({ description: 'Information of navigation behavior.' })

export type NavigationInfo = Schema.Schema.Type<typeof NavigationInfoSchema>

export const SocialMetaTagInfoSchema = Schema.Struct({
  socialDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the link. Optional.' }),
  ),
  socialImageLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'An image url string. Optional.' }),
  ),
  socialTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title to be displayed. Optional.' }),
  ),
}).annotate({
  description:
    'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
})

export type SocialMetaTagInfo = Schema.Schema.Type<typeof SocialMetaTagInfoSchema>

export const DynamicLinkInfoSchema = Schema.Struct({
  analyticsInfo: Schema.optionalKey(
    AnalyticsInfoSchema.annotate({
      description:
        'Parameters used for tracking. See all tracking parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
    }),
  ),
  androidInfo: Schema.optionalKey(
    AndroidInfoSchema.annotate({
      description:
        'Android related information. See Android related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
    }),
  ),
  desktopInfo: Schema.optionalKey(
    DesktopInfoSchema.annotate({
      description:
        'Desktop related information. See desktop related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
    }),
  ),
  domainUriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'E.g. https://maps.app.goo.gl, https://maps.page.link, https://g.co/maps More examples can be found in description of getNormalizedUriPrefix in j/c/g/firebase/dynamiclinks/uri/DdlDomain.java Will fallback to dynamic_link_domain is this field is missing',
    }),
  ),
  dynamicLinkDomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Dynamic Links domain that the project owns, e.g. abcd.app.goo.gl [Learn more](https://firebase.google.com/docs/dynamic-links/android/receive) on how to set up Dynamic Link domain associated with your Firebase project. Required if missing domain_uri_prefix.',
    }),
  ),
  iosInfo: Schema.optionalKey(
    IosInfoSchema.annotate({
      description:
        'iOS related information. See iOS related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The link your app will open, You can specify any URL your app can handle. This link must be a well-formatted URL, be properly URL-encoded, and use the HTTP or HTTPS scheme. See 'link' parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually). Required.",
    }),
  ),
  navigationInfo: Schema.optionalKey(
    NavigationInfoSchema.annotate({
      description: 'Information of navigation behavior of a Firebase Dynamic Links.',
    }),
  ),
  socialMetaTagInfo: Schema.optionalKey(
    SocialMetaTagInfoSchema.annotate({
      description:
        'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
    }),
  ),
}).annotate({ description: 'Information about a Dynamic Link.' })

export type DynamicLinkInfo = Schema.Schema.Type<typeof DynamicLinkInfoSchema>

export const SuffixSchema = Schema.Struct({
  customSuffix: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only applies to Option.CUSTOM.' }),
  ),
  option: Schema.optionalKey(
    Schema.Literals(['OPTION_UNSPECIFIED', 'UNGUESSABLE', 'SHORT', 'CUSTOM']).annotate({
      description: 'Suffix option.',
    }),
  ),
}).annotate({ description: 'Short Dynamic Link suffix.' })

export type Suffix = Schema.Schema.Type<typeof SuffixSchema>

export const CreateManagedShortLinkRequestSchema = Schema.Struct({
  dynamicLinkInfo: Schema.optionalKey(
    DynamicLinkInfoSchema.annotate({
      description:
        'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
    }),
  ),
  longDynamicLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
    }),
  ),
  suffix: Schema.optionalKey(
    SuffixSchema.annotate({ description: 'Short Dynamic Link suffix. Optional.' }),
  ),
}).annotate({ description: 'Request to create a managed Short Dynamic Link.' })

export type CreateManagedShortLinkRequest = Schema.Schema.Type<
  typeof CreateManagedShortLinkRequestSchema
>

export const ManagedShortLinkSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation timestamp of the short link.' }),
  ),
  flaggedAttribute: Schema.optionalKey(
    Schema.Array(Schema.Literals(['UNSPECIFIED_ATTRIBUTE', 'SPAM'])).annotate({
      description: 'Attributes that have been flagged about this short url.',
    }),
  ),
  info: Schema.optionalKey(
    DynamicLinkInfoSchema.annotate({ description: 'Full Dyamic Link info' }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Short durable link url, for example, "https://sample.app.goo.gl/xyz123". Required.',
    }),
  ),
  linkName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link name defined by the creator. Required.' }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED_VISIBILITY', 'UNARCHIVED', 'ARCHIVED', 'NEVER_SHOWN']).annotate({
      description: 'Visibility status of link.',
    }),
  ),
}).annotate({ description: 'Managed Short Link.' })

export type ManagedShortLink = Schema.Schema.Type<typeof ManagedShortLinkSchema>

export const DynamicLinkWarningSchema = Schema.Struct({
  warningCode: Schema.optionalKey(
    Schema.Literals([
      'CODE_UNSPECIFIED',
      'NOT_IN_PROJECT_ANDROID_PACKAGE_NAME',
      'NOT_INTEGER_ANDROID_PACKAGE_MIN_VERSION',
      'UNNECESSARY_ANDROID_PACKAGE_MIN_VERSION',
      'NOT_URI_ANDROID_LINK',
      'UNNECESSARY_ANDROID_LINK',
      'NOT_URI_ANDROID_FALLBACK_LINK',
      'BAD_URI_SCHEME_ANDROID_FALLBACK_LINK',
      'NOT_IN_PROJECT_IOS_BUNDLE_ID',
      'NOT_IN_PROJECT_IPAD_BUNDLE_ID',
      'UNNECESSARY_IOS_URL_SCHEME',
      'NOT_NUMERIC_IOS_APP_STORE_ID',
      'UNNECESSARY_IOS_APP_STORE_ID',
      'NOT_URI_IOS_FALLBACK_LINK',
      'BAD_URI_SCHEME_IOS_FALLBACK_LINK',
      'NOT_URI_IPAD_FALLBACK_LINK',
      'BAD_URI_SCHEME_IPAD_FALLBACK_LINK',
      'BAD_DEBUG_PARAM',
      'BAD_AD_PARAM',
      'DEPRECATED_PARAM',
      'UNRECOGNIZED_PARAM',
      'TOO_LONG_PARAM',
      'NOT_URI_SOCIAL_IMAGE_LINK',
      'BAD_URI_SCHEME_SOCIAL_IMAGE_LINK',
      'NOT_URI_SOCIAL_URL',
      'BAD_URI_SCHEME_SOCIAL_URL',
      'LINK_LENGTH_TOO_LONG',
      'LINK_WITH_FRAGMENTS',
      'NOT_MATCHING_IOS_BUNDLE_ID_AND_STORE_ID',
    ]).annotate({ description: 'The warning code.' }),
  ),
  warningDocumentLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The document describing the warning, and helps resolve.',
    }),
  ),
  warningMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The warning message to help developers improve their requests.',
    }),
  ),
}).annotate({ description: 'Dynamic Links warning messages.' })

export type DynamicLinkWarning = Schema.Schema.Type<typeof DynamicLinkWarningSchema>

export const CreateManagedShortLinkResponseSchema = Schema.Struct({
  managedShortLink: Schema.optionalKey(
    ManagedShortLinkSchema.annotate({
      description: 'Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz',
    }),
  ),
  previewLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Preview link to show the link flow chart. (debug info.)',
    }),
  ),
  warning: Schema.optionalKey(
    Schema.Array(DynamicLinkWarningSchema).annotate({
      description: 'Information about potential warnings on link creation.',
    }),
  ),
}).annotate({ description: 'Response to create a short Dynamic Link.' })

export type CreateManagedShortLinkResponse = Schema.Schema.Type<
  typeof CreateManagedShortLinkResponseSchema
>

export const CreateShortDynamicLinkRequestSchema = Schema.Struct({
  dynamicLinkInfo: Schema.optionalKey(
    DynamicLinkInfoSchema.annotate({
      description:
        'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
    }),
  ),
  longDynamicLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
    }),
  ),
  suffix: Schema.optionalKey(
    SuffixSchema.annotate({ description: 'Short Dynamic Link suffix. Optional.' }),
  ),
}).annotate({ description: 'Request to create a short Dynamic Link.' })

export type CreateShortDynamicLinkRequest = Schema.Schema.Type<
  typeof CreateShortDynamicLinkRequestSchema
>

export const CreateShortDynamicLinkResponseSchema = Schema.Struct({
  previewLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Preview link to show the link flow chart. (debug info.)',
    }),
  ),
  shortLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz',
    }),
  ),
  warning: Schema.optionalKey(
    Schema.Array(DynamicLinkWarningSchema).annotate({
      description: 'Information about potential warnings on link creation.',
    }),
  ),
}).annotate({ description: 'Response to create a short Dynamic Link.' })

export type CreateShortDynamicLinkResponse = Schema.Schema.Type<
  typeof CreateShortDynamicLinkResponseSchema
>

export const DeviceInfoSchema = Schema.Struct({
  deviceModelName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device model name.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device language code setting.' }),
  ),
  languageCodeFromWebview: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Device language code setting obtained by executing JavaScript code in WebView.',
    }),
  ),
  languageCodeRaw: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Device language code raw setting. iOS does returns language code in different format than iOS WebView. For example WebView returns en_US, but iOS returns en-US. Field below will return raw value returned by iOS.',
    }),
  ),
  screenResolutionHeight: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device display resolution height.' }),
  ),
  screenResolutionWidth: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device display resolution width.' }),
  ),
  timezone: Schema.optionalKey(Schema.String.annotate({ description: 'Device timezone setting.' })),
}).annotate({ description: 'Signals associated with the device making the request.' })

export type DeviceInfo = Schema.Schema.Type<typeof DeviceInfoSchema>

export const DynamicLinkEventStatSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of times this event occurred.' }),
  ),
  event: Schema.optionalKey(
    Schema.Literals([
      'DYNAMIC_LINK_EVENT_UNSPECIFIED',
      'CLICK',
      'REDIRECT',
      'APP_INSTALL',
      'APP_FIRST_OPEN',
      'APP_RE_OPEN',
    ]).annotate({ description: 'Link event.' }),
  ),
  platform: Schema.optionalKey(
    Schema.Literals([
      'DYNAMIC_LINK_PLATFORM_UNSPECIFIED',
      'ANDROID',
      'IOS',
      'DESKTOP',
      'OTHER',
    ]).annotate({ description: 'Requested platform.' }),
  ),
}).annotate({ description: 'Dynamic Link event stat.' })

export type DynamicLinkEventStat = Schema.Schema.Type<typeof DynamicLinkEventStatSchema>

export const DynamicLinkStatsSchema = Schema.Struct({
  linkEventStats: Schema.optionalKey(
    Schema.Array(DynamicLinkEventStatSchema).annotate({ description: 'Dynamic Link event stats.' }),
  ),
}).annotate({ description: 'Analytics stats of a Dynamic Link for a given timeframe.' })

export type DynamicLinkStats = Schema.Schema.Type<typeof DynamicLinkStatsSchema>

export const GetIosPostInstallAttributionRequestSchema = Schema.Struct({
  appInstallationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
    }),
  ),
  bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'APP bundle ID.' })),
  device: Schema.optionalKey(DeviceInfoSchema.annotate({ description: 'Device information.' })),
  iosVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'iOS version, ie: 9.3.5. Consider adding "build".' }),
  ),
  retrievalMethod: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD',
      'IMPLICIT_WEAK_MATCH',
      'EXPLICIT_WEAK_MATCH',
      'EXPLICIT_STRONG_AFTER_WEAK_MATCH',
    ]).annotate({
      description:
        'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
    }),
  ),
  uniqueMatchLinkToCheck: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
    }),
  ),
  visualStyle: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_VISUAL_STYLE', 'DEFAULT_STYLE', 'CUSTOM_STYLE']).annotate({
      description:
        'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
    }),
  ),
}).annotate({
  description:
    'Request for iSDK to execute strong match flow for post-install attribution. This is meant for iOS requests only. Requests from other platforms will not be honored.',
})

export type GetIosPostInstallAttributionRequest = Schema.Schema.Type<
  typeof GetIosPostInstallAttributionRequestSchema
>

export const GetIosPostInstallAttributionResponseSchema = Schema.Struct({
  appMinimumVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum version for app, specified by dev through ?imv= parameter. Return to iSDK to allow app to evaluate if current version meets this.',
    }),
  ),
  attributionConfidence: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_ATTRIBUTION_CONFIDENCE', 'WEAK', 'DEFAULT', 'UNIQUE']).annotate({
      description: 'The confidence of the returned attribution.',
    }),
  ),
  deepLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The deep-link attributed post-install via one of several techniques (fingerprint, copy unique).',
    }),
  ),
  externalBrowserDestinationLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-agent specific custom-scheme URIs for iSDK to open. This will be set according to the user-agent tha the click was originally made in. There is no Safari-equivalent custom-scheme open URLs. ie: googlechrome://www.example.com ie: firefox://open-url?url=http://www.example.com ie: opera-http://example.com',
    }),
  ),
  fallbackLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link to navigate to update the app if min version is not met. This is either (in order): 1) fallback link (from ?ifl= parameter, if specified by developer) or 2) AppStore URL (from ?isi= parameter, if specified), or 3) the payload link (from required link= parameter).',
    }),
  ),
  invitationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Invitation ID attributed post-install via one of several techniques (fingerprint, copy unique).',
    }),
  ),
  isStrongMatchExecutable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Instruction for iSDK to attemmpt to perform strong match. For instance, if browser does not support/allow cookie or outside of support browsers, this will be false.',
    }),
  ),
  matchMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes why match failed, ie: "discarded due to low confidence". This message will be publicly visible.',
    }),
  ),
  requestIpVersion: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_IP_VERSION', 'IP_V4', 'IP_V6']).annotate({
      description: 'Which IP version the request was made from.',
    }),
  ),
  requestedLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Entire FDL (short or long) attributed post-install via one of several techniques (fingerprint, copy unique).',
    }),
  ),
  resolvedLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long. Parameters from this should not be used directly (ie: server can default utm_[campaign|medium|source] to a value when requested_link lack them, server determine the best fallback_link when requested_link specifies >1 fallback links).',
    }),
  ),
  utmCampaign: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion campaign value to be propagated by iSDK to Scion at post-install.',
    }),
  ),
  utmContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion content value to be propagated by iSDK to Scion at app-reopen.',
    }),
  ),
  utmMedium: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion medium value to be propagated by iSDK to Scion at post-install.',
    }),
  ),
  utmSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion source value to be propagated by iSDK to Scion at post-install.',
    }),
  ),
  utmTerm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion term value to be propagated by iSDK to Scion at app-reopen.',
    }),
  ),
}).annotate({
  description: 'Response for iSDK to execute strong match flow for post-install attribution.',
})

export type GetIosPostInstallAttributionResponse = Schema.Schema.Type<
  typeof GetIosPostInstallAttributionResponseSchema
>

export const GetIosReopenAttributionRequestSchema = Schema.Struct({
  bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'APP bundle ID.' })),
  requestedLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
    }),
  ),
}).annotate({
  description:
    'Request for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
})

export type GetIosReopenAttributionRequest = Schema.Schema.Type<
  typeof GetIosReopenAttributionRequestSchema
>

export const GetIosReopenAttributionResponseSchema = Schema.Struct({
  deepLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The deep-link attributed the app universal link open. For both regular FDL links and invite FDL links.',
    }),
  ),
  invitationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional invitation ID, for only invite typed requested FDL links.',
    }),
  ),
  iosMinAppVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'FDL input value of the "&imv=" parameter, minimum app version to be returned to Google Firebase SDK running on iOS-9.',
    }),
  ),
  resolvedLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long.',
    }),
  ),
  utmCampaign: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion campaign value to be propagated by iSDK to Scion at app-reopen.',
    }),
  ),
  utmContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion content value to be propagated by iSDK to Scion at app-reopen.',
    }),
  ),
  utmMedium: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion medium value to be propagated by iSDK to Scion at app-reopen.',
    }),
  ),
  utmSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion source value to be propagated by iSDK to Scion at app-reopen.',
    }),
  ),
  utmTerm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scion term value to be propagated by iSDK to Scion at app-reopen.',
    }),
  ),
}).annotate({
  description:
    'Response for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
})

export type GetIosReopenAttributionResponse = Schema.Schema.Type<
  typeof GetIosReopenAttributionResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const postV1InstallAttributionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetIosPostInstallAttributionRequestSchema),
  response: Schema.toStandardSchemaV1(GetIosPostInstallAttributionResponseSchema),
})

export const postV1ManagedShortLinksCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateManagedShortLinkRequestSchema),
  response: Schema.toStandardSchemaV1(CreateManagedShortLinkResponseSchema),
})

export const postV1ReopenAttributionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetIosReopenAttributionRequestSchema),
  response: Schema.toStandardSchemaV1(GetIosReopenAttributionResponseSchema),
})

export const postV1ShortLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateShortDynamicLinkRequestSchema),
  response: Schema.toStandardSchemaV1(CreateShortDynamicLinkResponseSchema),
})

export const getV1DynamicLinkLinkStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dynamicLink: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      durationDays: Schema.optionalKey(Schema.String),
      sdkVersion: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DynamicLinkStatsSchema),
})
