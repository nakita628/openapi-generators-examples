import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GooglePlayAnalyticsSchema = type({
  'gclid?': type('string').describe('Deprecated; FDL SDK does not process nor log it.'),
  'utmCampaign?': type('string').describe(
    'Campaign name; used for keyword analysis to identify a specific product promotion or strategic campaign.',
  ),
  'utmContent?': type('string').describe(
    'Campaign content; used for A/B testing and content-targeted ads to differentiate ads or links that point to the same URL.',
  ),
  'utmMedium?': type('string').describe(
    'Campaign medium; used to identify a medium such as email or cost-per-click.',
  ),
  'utmSource?': type('string').describe(
    'Campaign source; used to identify a search engine, newsletter, or other source.',
  ),
  'utmTerm?': type('string').describe(
    'Campaign term; used with paid search to supply the keywords for ads.',
  ),
}).describe(
  'Parameters for Google Play Campaign Measurements. [Learn more](https://developers.google.com/analytics/devguides/collection/android/v4/campaigns#campaign-params)',
)

export type GooglePlayAnalytics = typeof GooglePlayAnalyticsSchema.infer

export const ITunesConnectAnalyticsSchema = type({
  'at?': type('string').describe('Affiliate token used to create affiliate-coded links.'),
  'ct?': type('string').describe(
    'Campaign text that developers can optionally add to any link in order to track sales from a specific marketing campaign.',
  ),
  'mt?': type('string').describe(
    'iTune media types, including music, podcasts, audiobooks and so on.',
  ),
  'pt?': type('string').describe(
    'Provider token that enables analytics for Dynamic Links from within iTunes Connect.',
  ),
}).describe('Parameters for iTunes Connect App Analytics.')

export type ITunesConnectAnalytics = typeof ITunesConnectAnalyticsSchema.infer

export const AnalyticsInfoSchema = type({
  'googlePlayAnalytics?': GooglePlayAnalyticsSchema.describe('Google Play Campaign Measurements.'),
  'itunesConnectAnalytics?': ITunesConnectAnalyticsSchema.describe('iTunes Connect App Analytics.'),
}).describe('Tracking parameters supported by Dynamic Link.')

export type AnalyticsInfo = typeof AnalyticsInfoSchema.infer

export const AndroidInfoSchema = type({
  'androidFallbackLink?': type('string').describe(
    'Link to open on Android if the app is not installed.',
  ),
  'androidLink?': type('string').describe(
    'If specified, this overrides the ‘link’ parameter on Android.',
  ),
  'androidMinPackageVersionCode?': type('string').describe(
    'Minimum version code for the Android app. If the installed app’s version code is lower, then the user is taken to the Play Store.',
  ),
  'androidPackageName?': type('string').describe('Android package name of the app.'),
}).describe('Android related attributes to the Dynamic Link.')

export type AndroidInfo = typeof AndroidInfoSchema.infer

export const DesktopInfoSchema = type({
  'desktopFallbackLink?': type('string').describe('Link to open on desktop.'),
}).describe('Desktop related attributes to the Dynamic Link.')

export type DesktopInfo = typeof DesktopInfoSchema.infer

export const IosInfoSchema = type({
  'iosAppStoreId?': type('string').describe('iOS App Store ID.'),
  'iosBundleId?': type('string').describe('iOS bundle ID of the app.'),
  'iosCustomScheme?': type('string').describe(
    'Custom (destination) scheme to use for iOS. By default, we’ll use the bundle ID as the custom scheme. Developer can override this behavior using this param.',
  ),
  'iosFallbackLink?': type('string').describe('Link to open on iOS if the app is not installed.'),
  'iosIpadBundleId?': type('string').describe('iPad bundle ID of the app.'),
  'iosIpadFallbackLink?': type('string').describe(
    'If specified, this overrides the ios_fallback_link value on iPads.',
  ),
  'iosMinimumVersion?': type('string').describe('iOS minimum version.'),
}).describe('iOS related attributes to the Dynamic Link..')

export type IosInfo = typeof IosInfoSchema.infer

export const NavigationInfoSchema = type({
  'enableForcedRedirect?': type('boolean').describe(
    'If this option is on, FDL click will be forced to redirect rather than show an interstitial page.',
  ),
}).describe('Information of navigation behavior.')

export type NavigationInfo = typeof NavigationInfoSchema.infer

export const SocialMetaTagInfoSchema = type({
  'socialDescription?': type('string').describe('A short description of the link. Optional.'),
  'socialImageLink?': type('string').describe('An image url string. Optional.'),
  'socialTitle?': type('string').describe('Title to be displayed. Optional.'),
}).describe(
  'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
)

export type SocialMetaTagInfo = typeof SocialMetaTagInfoSchema.infer

export const DynamicLinkInfoSchema = type({
  'analyticsInfo?': AnalyticsInfoSchema.describe(
    'Parameters used for tracking. See all tracking parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
  ),
  'androidInfo?': AndroidInfoSchema.describe(
    'Android related information. See Android related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
  ),
  'desktopInfo?': DesktopInfoSchema.describe(
    'Desktop related information. See desktop related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
  ),
  'domainUriPrefix?': type('string').describe(
    'E.g. https://maps.app.goo.gl, https://maps.page.link, https://g.co/maps More examples can be found in description of getNormalizedUriPrefix in j/c/g/firebase/dynamiclinks/uri/DdlDomain.java Will fallback to dynamic_link_domain is this field is missing',
  ),
  'dynamicLinkDomain?': type('string').describe(
    'Dynamic Links domain that the project owns, e.g. abcd.app.goo.gl [Learn more](https://firebase.google.com/docs/dynamic-links/android/receive) on how to set up Dynamic Link domain associated with your Firebase project. Required if missing domain_uri_prefix.',
  ),
  'iosInfo?': IosInfoSchema.describe(
    'iOS related information. See iOS related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
  ),
  'link?': type('string').describe(
    "The link your app will open, You can specify any URL your app can handle. This link must be a well-formatted URL, be properly URL-encoded, and use the HTTP or HTTPS scheme. See 'link' parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually). Required.",
  ),
  'navigationInfo?': NavigationInfoSchema.describe(
    'Information of navigation behavior of a Firebase Dynamic Links.',
  ),
  'socialMetaTagInfo?': SocialMetaTagInfoSchema.describe(
    'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
  ),
}).describe('Information about a Dynamic Link.')

export type DynamicLinkInfo = typeof DynamicLinkInfoSchema.infer

export const SuffixSchema = type({
  'customSuffix?': type('string').describe('Only applies to Option.CUSTOM.'),
  'option?': type("'OPTION_UNSPECIFIED' | 'UNGUESSABLE' | 'SHORT' | 'CUSTOM'").describe(
    'Suffix option.',
  ),
}).describe('Short Dynamic Link suffix.')

export type Suffix = typeof SuffixSchema.infer

export const CreateManagedShortLinkRequestSchema = type({
  'dynamicLinkInfo?': DynamicLinkInfoSchema.describe(
    'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
  ),
  'longDynamicLink?': type('string').describe(
    'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
  ),
  'name?': type('string').describe(
    "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
  ),
  'sdkVersion?': type('string').describe(
    'Google SDK version. Version takes the form "$major.$minor.$patch"',
  ),
  'suffix?': SuffixSchema.describe('Short Dynamic Link suffix. Optional.'),
}).describe('Request to create a managed Short Dynamic Link.')

export type CreateManagedShortLinkRequest = typeof CreateManagedShortLinkRequestSchema.infer

export const ManagedShortLinkSchema = type({
  'creationTime?': type('string').describe('Creation timestamp of the short link.'),
  'flaggedAttribute?': type("'UNSPECIFIED_ATTRIBUTE' | 'SPAM'")
    .array()
    .describe('Attributes that have been flagged about this short url.'),
  'info?': DynamicLinkInfoSchema.describe('Full Dyamic Link info'),
  'link?': type('string').describe(
    'Short durable link url, for example, "https://sample.app.goo.gl/xyz123". Required.',
  ),
  'linkName?': type('string').describe('Link name defined by the creator. Required.'),
  'visibility?': type(
    "'UNSPECIFIED_VISIBILITY' | 'UNARCHIVED' | 'ARCHIVED' | 'NEVER_SHOWN'",
  ).describe('Visibility status of link.'),
}).describe('Managed Short Link.')

export type ManagedShortLink = typeof ManagedShortLinkSchema.infer

export const DynamicLinkWarningSchema = type({
  'warningCode?': type
    .enumerated(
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
    )
    .describe('The warning code.'),
  'warningDocumentLink?': type('string').describe(
    'The document describing the warning, and helps resolve.',
  ),
  'warningMessage?': type('string').describe(
    'The warning message to help developers improve their requests.',
  ),
}).describe('Dynamic Links warning messages.')

export type DynamicLinkWarning = typeof DynamicLinkWarningSchema.infer

export const CreateManagedShortLinkResponseSchema = type({
  'managedShortLink?': ManagedShortLinkSchema.describe(
    'Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz',
  ),
  'previewLink?': type('string').describe(
    'Preview link to show the link flow chart. (debug info.)',
  ),
  'warning?': type(DynamicLinkWarningSchema)
    .array()
    .describe('Information about potential warnings on link creation.'),
}).describe('Response to create a short Dynamic Link.')

export type CreateManagedShortLinkResponse = typeof CreateManagedShortLinkResponseSchema.infer

export const CreateShortDynamicLinkRequestSchema = type({
  'dynamicLinkInfo?': DynamicLinkInfoSchema.describe(
    'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
  ),
  'longDynamicLink?': type('string').describe(
    'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
  ),
  'sdkVersion?': type('string').describe(
    'Google SDK version. Version takes the form "$major.$minor.$patch"',
  ),
  'suffix?': SuffixSchema.describe('Short Dynamic Link suffix. Optional.'),
}).describe('Request to create a short Dynamic Link.')

export type CreateShortDynamicLinkRequest = typeof CreateShortDynamicLinkRequestSchema.infer

export const CreateShortDynamicLinkResponseSchema = type({
  'previewLink?': type('string').describe(
    'Preview link to show the link flow chart. (debug info.)',
  ),
  'shortLink?': type('string').describe(
    'Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz',
  ),
  'warning?': type(DynamicLinkWarningSchema)
    .array()
    .describe('Information about potential warnings on link creation.'),
}).describe('Response to create a short Dynamic Link.')

export type CreateShortDynamicLinkResponse = typeof CreateShortDynamicLinkResponseSchema.infer

export const DeviceInfoSchema = type({
  'deviceModelName?': type('string').describe('Device model name.'),
  'languageCode?': type('string').describe('Device language code setting.'),
  'languageCodeFromWebview?': type('string').describe(
    'Device language code setting obtained by executing JavaScript code in WebView.',
  ),
  'languageCodeRaw?': type('string').describe(
    'Device language code raw setting. iOS does returns language code in different format than iOS WebView. For example WebView returns en_US, but iOS returns en-US. Field below will return raw value returned by iOS.',
  ),
  'screenResolutionHeight?': type('string').describe('Device display resolution height.'),
  'screenResolutionWidth?': type('string').describe('Device display resolution width.'),
  'timezone?': type('string').describe('Device timezone setting.'),
}).describe('Signals associated with the device making the request.')

export type DeviceInfo = typeof DeviceInfoSchema.infer

export const DynamicLinkEventStatSchema = type({
  'count?': type('string').describe('The number of times this event occurred.'),
  'event?': type(
    "'DYNAMIC_LINK_EVENT_UNSPECIFIED' | 'CLICK' | 'REDIRECT' | 'APP_INSTALL' | 'APP_FIRST_OPEN' | 'APP_RE_OPEN'",
  ).describe('Link event.'),
  'platform?': type(
    "'DYNAMIC_LINK_PLATFORM_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'DESKTOP' | 'OTHER'",
  ).describe('Requested platform.'),
}).describe('Dynamic Link event stat.')

export type DynamicLinkEventStat = typeof DynamicLinkEventStatSchema.infer

export const DynamicLinkStatsSchema = type({
  'linkEventStats?': type(DynamicLinkEventStatSchema).array().describe('Dynamic Link event stats.'),
}).describe('Analytics stats of a Dynamic Link for a given timeframe.')

export type DynamicLinkStats = typeof DynamicLinkStatsSchema.infer

export const GetIosPostInstallAttributionRequestSchema = type({
  'appInstallationTime?': type('string').describe(
    'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
  ),
  'bundleId?': type('string').describe('APP bundle ID.'),
  'device?': DeviceInfoSchema.describe('Device information.'),
  'iosVersion?': type('string').describe('iOS version, ie: 9.3.5. Consider adding "build".'),
  'retrievalMethod?': type(
    "'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD' | 'IMPLICIT_WEAK_MATCH' | 'EXPLICIT_WEAK_MATCH' | 'EXPLICIT_STRONG_AFTER_WEAK_MATCH'",
  ).describe(
    'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
  ),
  'sdkVersion?': type('string').describe(
    'Google SDK version. Version takes the form "$major.$minor.$patch"',
  ),
  'uniqueMatchLinkToCheck?': type('string').describe(
    'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
  ),
  'visualStyle?': type("'UNKNOWN_VISUAL_STYLE' | 'DEFAULT_STYLE' | 'CUSTOM_STYLE'").describe(
    'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
  ),
}).describe(
  'Request for iSDK to execute strong match flow for post-install attribution. This is meant for iOS requests only. Requests from other platforms will not be honored.',
)

export type GetIosPostInstallAttributionRequest =
  typeof GetIosPostInstallAttributionRequestSchema.infer

export const GetIosPostInstallAttributionResponseSchema = type({
  'appMinimumVersion?': type('string').describe(
    'The minimum version for app, specified by dev through ?imv= parameter. Return to iSDK to allow app to evaluate if current version meets this.',
  ),
  'attributionConfidence?': type(
    "'UNKNOWN_ATTRIBUTION_CONFIDENCE' | 'WEAK' | 'DEFAULT' | 'UNIQUE'",
  ).describe('The confidence of the returned attribution.'),
  'deepLink?': type('string').describe(
    'The deep-link attributed post-install via one of several techniques (fingerprint, copy unique).',
  ),
  'externalBrowserDestinationLink?': type('string').describe(
    'User-agent specific custom-scheme URIs for iSDK to open. This will be set according to the user-agent tha the click was originally made in. There is no Safari-equivalent custom-scheme open URLs. ie: googlechrome://www.example.com ie: firefox://open-url?url=http://www.example.com ie: opera-http://example.com',
  ),
  'fallbackLink?': type('string').describe(
    'The link to navigate to update the app if min version is not met. This is either (in order): 1) fallback link (from ?ifl= parameter, if specified by developer) or 2) AppStore URL (from ?isi= parameter, if specified), or 3) the payload link (from required link= parameter).',
  ),
  'invitationId?': type('string').describe(
    'Invitation ID attributed post-install via one of several techniques (fingerprint, copy unique).',
  ),
  'isStrongMatchExecutable?': type('boolean').describe(
    'Instruction for iSDK to attemmpt to perform strong match. For instance, if browser does not support/allow cookie or outside of support browsers, this will be false.',
  ),
  'matchMessage?': type('string').describe(
    'Describes why match failed, ie: "discarded due to low confidence". This message will be publicly visible.',
  ),
  'requestIpVersion?': type("'UNKNOWN_IP_VERSION' | 'IP_V4' | 'IP_V6'").describe(
    'Which IP version the request was made from.',
  ),
  'requestedLink?': type('string').describe(
    'Entire FDL (short or long) attributed post-install via one of several techniques (fingerprint, copy unique).',
  ),
  'resolvedLink?': type('string').describe(
    'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long. Parameters from this should not be used directly (ie: server can default utm_[campaign|medium|source] to a value when requested_link lack them, server determine the best fallback_link when requested_link specifies >1 fallback links).',
  ),
  'utmCampaign?': type('string').describe(
    'Scion campaign value to be propagated by iSDK to Scion at post-install.',
  ),
  'utmContent?': type('string').describe(
    'Scion content value to be propagated by iSDK to Scion at app-reopen.',
  ),
  'utmMedium?': type('string').describe(
    'Scion medium value to be propagated by iSDK to Scion at post-install.',
  ),
  'utmSource?': type('string').describe(
    'Scion source value to be propagated by iSDK to Scion at post-install.',
  ),
  'utmTerm?': type('string').describe(
    'Scion term value to be propagated by iSDK to Scion at app-reopen.',
  ),
}).describe('Response for iSDK to execute strong match flow for post-install attribution.')

export type GetIosPostInstallAttributionResponse =
  typeof GetIosPostInstallAttributionResponseSchema.infer

export const GetIosReopenAttributionRequestSchema = type({
  'bundleId?': type('string').describe('APP bundle ID.'),
  'requestedLink?': type('string').describe(
    'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
  ),
  'sdkVersion?': type('string').describe(
    'Google SDK version. Version takes the form "$major.$minor.$patch"',
  ),
}).describe(
  'Request for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
)

export type GetIosReopenAttributionRequest = typeof GetIosReopenAttributionRequestSchema.infer

export const GetIosReopenAttributionResponseSchema = type({
  'deepLink?': type('string').describe(
    'The deep-link attributed the app universal link open. For both regular FDL links and invite FDL links.',
  ),
  'invitationId?': type('string').describe(
    'Optional invitation ID, for only invite typed requested FDL links.',
  ),
  'iosMinAppVersion?': type('string').describe(
    'FDL input value of the "&imv=" parameter, minimum app version to be returned to Google Firebase SDK running on iOS-9.',
  ),
  'resolvedLink?': type('string').describe(
    'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long.',
  ),
  'utmCampaign?': type('string').describe(
    'Scion campaign value to be propagated by iSDK to Scion at app-reopen.',
  ),
  'utmContent?': type('string').describe(
    'Scion content value to be propagated by iSDK to Scion at app-reopen.',
  ),
  'utmMedium?': type('string').describe(
    'Scion medium value to be propagated by iSDK to Scion at app-reopen.',
  ),
  'utmSource?': type('string').describe(
    'Scion source value to be propagated by iSDK to Scion at app-reopen.',
  ),
  'utmTerm?': type('string').describe(
    'Scion term value to be propagated by iSDK to Scion at app-reopen.',
  ),
}).describe(
  'Response for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
)

export type GetIosReopenAttributionResponse = typeof GetIosReopenAttributionResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GetIosPostInstallAttributionRequestSchema['~standard'] },
  response: { '~standard': GetIosPostInstallAttributionResponseSchema['~standard'] },
})

export const postV1ManagedShortLinksCreateHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateManagedShortLinkRequestSchema['~standard'] },
  response: { '~standard': CreateManagedShortLinkResponseSchema['~standard'] },
})

export const postV1ReopenAttributionHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GetIosReopenAttributionRequestSchema['~standard'] },
  response: { '~standard': GetIosReopenAttributionResponseSchema['~standard'] },
})

export const postV1ShortLinksHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateShortDynamicLinkRequestSchema['~standard'] },
  response: { '~standard': CreateShortDynamicLinkResponseSchema['~standard'] },
})

export const getV1DynamicLinkLinkStatsHandler = defineHandler({
  param: { '~standard': type({ dynamicLink: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'durationDays?': 'string',
      'sdkVersion?': 'string',
    })['~standard'],
  },
  response: { '~standard': DynamicLinkStatsSchema['~standard'] },
})
