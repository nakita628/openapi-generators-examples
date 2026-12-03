import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GooglePlayAnalyticsSchema = v.pipe(
  v.partial(
    v.object({
      gclid: v.pipe(v.string(), v.description('Deprecated; FDL SDK does not process nor log it.')),
      utmCampaign: v.pipe(
        v.string(),
        v.description(
          'Campaign name; used for keyword analysis to identify a specific product promotion or strategic campaign.',
        ),
      ),
      utmContent: v.pipe(
        v.string(),
        v.description(
          'Campaign content; used for A/B testing and content-targeted ads to differentiate ads or links that point to the same URL.',
        ),
      ),
      utmMedium: v.pipe(
        v.string(),
        v.description(
          'Campaign medium; used to identify a medium such as email or cost-per-click.',
        ),
      ),
      utmSource: v.pipe(
        v.string(),
        v.description(
          'Campaign source; used to identify a search engine, newsletter, or other source.',
        ),
      ),
      utmTerm: v.pipe(
        v.string(),
        v.description('Campaign term; used with paid search to supply the keywords for ads.'),
      ),
    }),
  ),
  v.description(
    'Parameters for Google Play Campaign Measurements. [Learn more](https://developers.google.com/analytics/devguides/collection/android/v4/campaigns#campaign-params)',
  ),
)

export type GooglePlayAnalytics = v.InferOutput<typeof GooglePlayAnalyticsSchema>

export const ITunesConnectAnalyticsSchema = v.pipe(
  v.partial(
    v.object({
      at: v.pipe(
        v.string(),
        v.description('Affiliate token used to create affiliate-coded links.'),
      ),
      ct: v.pipe(
        v.string(),
        v.description(
          'Campaign text that developers can optionally add to any link in order to track sales from a specific marketing campaign.',
        ),
      ),
      mt: v.pipe(
        v.string(),
        v.description('iTune media types, including music, podcasts, audiobooks and so on.'),
      ),
      pt: v.pipe(
        v.string(),
        v.description(
          'Provider token that enables analytics for Dynamic Links from within iTunes Connect.',
        ),
      ),
    }),
  ),
  v.description('Parameters for iTunes Connect App Analytics.'),
)

export type ITunesConnectAnalytics = v.InferOutput<typeof ITunesConnectAnalyticsSchema>

export const AnalyticsInfoSchema = v.pipe(
  v.partial(
    v.object({
      googlePlayAnalytics: v.pipe(
        GooglePlayAnalyticsSchema,
        v.description('Google Play Campaign Measurements.'),
      ),
      itunesConnectAnalytics: v.pipe(
        ITunesConnectAnalyticsSchema,
        v.description('iTunes Connect App Analytics.'),
      ),
    }),
  ),
  v.description('Tracking parameters supported by Dynamic Link.'),
)

export type AnalyticsInfo = v.InferOutput<typeof AnalyticsInfoSchema>

export const AndroidInfoSchema = v.pipe(
  v.partial(
    v.object({
      androidFallbackLink: v.pipe(
        v.string(),
        v.description('Link to open on Android if the app is not installed.'),
      ),
      androidLink: v.pipe(
        v.string(),
        v.description('If specified, this overrides the ‘link’ parameter on Android.'),
      ),
      androidMinPackageVersionCode: v.pipe(
        v.string(),
        v.description(
          'Minimum version code for the Android app. If the installed app’s version code is lower, then the user is taken to the Play Store.',
        ),
      ),
      androidPackageName: v.pipe(v.string(), v.description('Android package name of the app.')),
    }),
  ),
  v.description('Android related attributes to the Dynamic Link.'),
)

export type AndroidInfo = v.InferOutput<typeof AndroidInfoSchema>

export const DesktopInfoSchema = v.pipe(
  v.partial(
    v.object({
      desktopFallbackLink: v.pipe(v.string(), v.description('Link to open on desktop.')),
    }),
  ),
  v.description('Desktop related attributes to the Dynamic Link.'),
)

export type DesktopInfo = v.InferOutput<typeof DesktopInfoSchema>

export const IosInfoSchema = v.pipe(
  v.partial(
    v.object({
      iosAppStoreId: v.pipe(v.string(), v.description('iOS App Store ID.')),
      iosBundleId: v.pipe(v.string(), v.description('iOS bundle ID of the app.')),
      iosCustomScheme: v.pipe(
        v.string(),
        v.description(
          'Custom (destination) scheme to use for iOS. By default, we’ll use the bundle ID as the custom scheme. Developer can override this behavior using this param.',
        ),
      ),
      iosFallbackLink: v.pipe(
        v.string(),
        v.description('Link to open on iOS if the app is not installed.'),
      ),
      iosIpadBundleId: v.pipe(v.string(), v.description('iPad bundle ID of the app.')),
      iosIpadFallbackLink: v.pipe(
        v.string(),
        v.description('If specified, this overrides the ios_fallback_link value on iPads.'),
      ),
      iosMinimumVersion: v.pipe(v.string(), v.description('iOS minimum version.')),
    }),
  ),
  v.description('iOS related attributes to the Dynamic Link..'),
)

export type IosInfo = v.InferOutput<typeof IosInfoSchema>

export const NavigationInfoSchema = v.pipe(
  v.partial(
    v.object({
      enableForcedRedirect: v.pipe(
        v.boolean(),
        v.description(
          'If this option is on, FDL click will be forced to redirect rather than show an interstitial page.',
        ),
      ),
    }),
  ),
  v.description('Information of navigation behavior.'),
)

export type NavigationInfo = v.InferOutput<typeof NavigationInfoSchema>

export const SocialMetaTagInfoSchema = v.pipe(
  v.partial(
    v.object({
      socialDescription: v.pipe(
        v.string(),
        v.description('A short description of the link. Optional.'),
      ),
      socialImageLink: v.pipe(v.string(), v.description('An image url string. Optional.')),
      socialTitle: v.pipe(v.string(), v.description('Title to be displayed. Optional.')),
    }),
  ),
  v.description(
    'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
  ),
)

export type SocialMetaTagInfo = v.InferOutput<typeof SocialMetaTagInfoSchema>

export const DynamicLinkInfoSchema = v.pipe(
  v.partial(
    v.object({
      analyticsInfo: v.pipe(
        AnalyticsInfoSchema,
        v.description(
          'Parameters used for tracking. See all tracking parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
        ),
      ),
      androidInfo: v.pipe(
        AndroidInfoSchema,
        v.description(
          'Android related information. See Android related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
        ),
      ),
      desktopInfo: v.pipe(
        DesktopInfoSchema,
        v.description(
          'Desktop related information. See desktop related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
        ),
      ),
      domainUriPrefix: v.pipe(
        v.string(),
        v.description(
          'E.g. https://maps.app.goo.gl, https://maps.page.link, https://g.co/maps More examples can be found in description of getNormalizedUriPrefix in j/c/g/firebase/dynamiclinks/uri/DdlDomain.java Will fallback to dynamic_link_domain is this field is missing',
        ),
      ),
      dynamicLinkDomain: v.pipe(
        v.string(),
        v.description(
          'Dynamic Links domain that the project owns, e.g. abcd.app.goo.gl [Learn more](https://firebase.google.com/docs/dynamic-links/android/receive) on how to set up Dynamic Link domain associated with your Firebase project. Required if missing domain_uri_prefix.',
        ),
      ),
      iosInfo: v.pipe(
        IosInfoSchema,
        v.description(
          'iOS related information. See iOS related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
        ),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          "The link your app will open, You can specify any URL your app can handle. This link must be a well-formatted URL, be properly URL-encoded, and use the HTTP or HTTPS scheme. See 'link' parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually). Required.",
        ),
      ),
      navigationInfo: v.pipe(
        NavigationInfoSchema,
        v.description('Information of navigation behavior of a Firebase Dynamic Links.'),
      ),
      socialMetaTagInfo: v.pipe(
        SocialMetaTagInfoSchema,
        v.description(
          'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
        ),
      ),
    }),
  ),
  v.description('Information about a Dynamic Link.'),
)

export type DynamicLinkInfo = v.InferOutput<typeof DynamicLinkInfoSchema>

export const SuffixSchema = v.pipe(
  v.partial(
    v.object({
      customSuffix: v.pipe(v.string(), v.description('Only applies to Option.CUSTOM.')),
      option: v.pipe(
        v.picklist(['OPTION_UNSPECIFIED', 'UNGUESSABLE', 'SHORT', 'CUSTOM']),
        v.description('Suffix option.'),
      ),
    }),
  ),
  v.description('Short Dynamic Link suffix.'),
)

export type Suffix = v.InferOutput<typeof SuffixSchema>

export const CreateManagedShortLinkRequestSchema = v.pipe(
  v.partial(
    v.object({
      dynamicLinkInfo: v.pipe(
        DynamicLinkInfoSchema,
        v.description(
          'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        ),
      ),
      longDynamicLink: v.pipe(
        v.string(),
        v.description(
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
        ),
      ),
      sdkVersion: v.pipe(
        v.string(),
        v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
      ),
      suffix: v.pipe(SuffixSchema, v.description('Short Dynamic Link suffix. Optional.')),
    }),
  ),
  v.description('Request to create a managed Short Dynamic Link.'),
)

export type CreateManagedShortLinkRequest = v.InferOutput<
  typeof CreateManagedShortLinkRequestSchema
>

export const ManagedShortLinkSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.pipe(v.string(), v.description('Creation timestamp of the short link.')),
      flaggedAttribute: v.pipe(
        v.array(v.picklist(['UNSPECIFIED_ATTRIBUTE', 'SPAM'])),
        v.description('Attributes that have been flagged about this short url.'),
      ),
      info: v.pipe(DynamicLinkInfoSchema, v.description('Full Dyamic Link info')),
      link: v.pipe(
        v.string(),
        v.description(
          'Short durable link url, for example, "https://sample.app.goo.gl/xyz123". Required.',
        ),
      ),
      linkName: v.pipe(v.string(), v.description('Link name defined by the creator. Required.')),
      visibility: v.pipe(
        v.picklist(['UNSPECIFIED_VISIBILITY', 'UNARCHIVED', 'ARCHIVED', 'NEVER_SHOWN']),
        v.description('Visibility status of link.'),
      ),
    }),
  ),
  v.description('Managed Short Link.'),
)

export type ManagedShortLink = v.InferOutput<typeof ManagedShortLinkSchema>

export const DynamicLinkWarningSchema = v.pipe(
  v.partial(
    v.object({
      warningCode: v.pipe(
        v.picklist([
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
        ]),
        v.description('The warning code.'),
      ),
      warningDocumentLink: v.pipe(
        v.string(),
        v.description('The document describing the warning, and helps resolve.'),
      ),
      warningMessage: v.pipe(
        v.string(),
        v.description('The warning message to help developers improve their requests.'),
      ),
    }),
  ),
  v.description('Dynamic Links warning messages.'),
)

export type DynamicLinkWarning = v.InferOutput<typeof DynamicLinkWarningSchema>

export const CreateManagedShortLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      managedShortLink: v.pipe(
        ManagedShortLinkSchema,
        v.description('Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz'),
      ),
      previewLink: v.pipe(
        v.string(),
        v.description('Preview link to show the link flow chart. (debug info.)'),
      ),
      warning: v.pipe(
        v.array(DynamicLinkWarningSchema),
        v.description('Information about potential warnings on link creation.'),
      ),
    }),
  ),
  v.description('Response to create a short Dynamic Link.'),
)

export type CreateManagedShortLinkResponse = v.InferOutput<
  typeof CreateManagedShortLinkResponseSchema
>

export const CreateShortDynamicLinkRequestSchema = v.pipe(
  v.partial(
    v.object({
      dynamicLinkInfo: v.pipe(
        DynamicLinkInfoSchema,
        v.description(
          'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        ),
      ),
      longDynamicLink: v.pipe(
        v.string(),
        v.description(
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        ),
      ),
      sdkVersion: v.pipe(
        v.string(),
        v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
      ),
      suffix: v.pipe(SuffixSchema, v.description('Short Dynamic Link suffix. Optional.')),
    }),
  ),
  v.description('Request to create a short Dynamic Link.'),
)

export type CreateShortDynamicLinkRequest = v.InferOutput<
  typeof CreateShortDynamicLinkRequestSchema
>

export const CreateShortDynamicLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      previewLink: v.pipe(
        v.string(),
        v.description('Preview link to show the link flow chart. (debug info.)'),
      ),
      shortLink: v.pipe(
        v.string(),
        v.description('Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz'),
      ),
      warning: v.pipe(
        v.array(DynamicLinkWarningSchema),
        v.description('Information about potential warnings on link creation.'),
      ),
    }),
  ),
  v.description('Response to create a short Dynamic Link.'),
)

export type CreateShortDynamicLinkResponse = v.InferOutput<
  typeof CreateShortDynamicLinkResponseSchema
>

export const DeviceInfoSchema = v.pipe(
  v.partial(
    v.object({
      deviceModelName: v.pipe(v.string(), v.description('Device model name.')),
      languageCode: v.pipe(v.string(), v.description('Device language code setting.')),
      languageCodeFromWebview: v.pipe(
        v.string(),
        v.description(
          'Device language code setting obtained by executing JavaScript code in WebView.',
        ),
      ),
      languageCodeRaw: v.pipe(
        v.string(),
        v.description(
          'Device language code raw setting. iOS does returns language code in different format than iOS WebView. For example WebView returns en_US, but iOS returns en-US. Field below will return raw value returned by iOS.',
        ),
      ),
      screenResolutionHeight: v.pipe(
        v.string(),
        v.description('Device display resolution height.'),
      ),
      screenResolutionWidth: v.pipe(v.string(), v.description('Device display resolution width.')),
      timezone: v.pipe(v.string(), v.description('Device timezone setting.')),
    }),
  ),
  v.description('Signals associated with the device making the request.'),
)

export type DeviceInfo = v.InferOutput<typeof DeviceInfoSchema>

export const DynamicLinkEventStatSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.string(), v.description('The number of times this event occurred.')),
      event: v.pipe(
        v.picklist([
          'DYNAMIC_LINK_EVENT_UNSPECIFIED',
          'CLICK',
          'REDIRECT',
          'APP_INSTALL',
          'APP_FIRST_OPEN',
          'APP_RE_OPEN',
        ]),
        v.description('Link event.'),
      ),
      platform: v.pipe(
        v.picklist(['DYNAMIC_LINK_PLATFORM_UNSPECIFIED', 'ANDROID', 'IOS', 'DESKTOP', 'OTHER']),
        v.description('Requested platform.'),
      ),
    }),
  ),
  v.description('Dynamic Link event stat.'),
)

export type DynamicLinkEventStat = v.InferOutput<typeof DynamicLinkEventStatSchema>

export const DynamicLinkStatsSchema = v.pipe(
  v.partial(
    v.object({
      linkEventStats: v.pipe(
        v.array(DynamicLinkEventStatSchema),
        v.description('Dynamic Link event stats.'),
      ),
    }),
  ),
  v.description('Analytics stats of a Dynamic Link for a given timeframe.'),
)

export type DynamicLinkStats = v.InferOutput<typeof DynamicLinkStatsSchema>

export const GetIosPostInstallAttributionRequestSchema = v.pipe(
  v.partial(
    v.object({
      appInstallationTime: v.pipe(
        v.string(),
        v.description(
          'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
        ),
      ),
      bundleId: v.pipe(v.string(), v.description('APP bundle ID.')),
      device: v.pipe(DeviceInfoSchema, v.description('Device information.')),
      iosVersion: v.pipe(
        v.string(),
        v.description('iOS version, ie: 9.3.5. Consider adding "build".'),
      ),
      retrievalMethod: v.pipe(
        v.picklist([
          'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD',
          'IMPLICIT_WEAK_MATCH',
          'EXPLICIT_WEAK_MATCH',
          'EXPLICIT_STRONG_AFTER_WEAK_MATCH',
        ]),
        v.description(
          'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
        ),
      ),
      sdkVersion: v.pipe(
        v.string(),
        v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
      ),
      uniqueMatchLinkToCheck: v.pipe(
        v.string(),
        v.description(
          'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
        ),
      ),
      visualStyle: v.pipe(
        v.picklist(['UNKNOWN_VISUAL_STYLE', 'DEFAULT_STYLE', 'CUSTOM_STYLE']),
        v.description(
          'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
        ),
      ),
    }),
  ),
  v.description(
    'Request for iSDK to execute strong match flow for post-install attribution. This is meant for iOS requests only. Requests from other platforms will not be honored.',
  ),
)

export type GetIosPostInstallAttributionRequest = v.InferOutput<
  typeof GetIosPostInstallAttributionRequestSchema
>

export const GetIosPostInstallAttributionResponseSchema = v.pipe(
  v.partial(
    v.object({
      appMinimumVersion: v.pipe(
        v.string(),
        v.description(
          'The minimum version for app, specified by dev through ?imv= parameter. Return to iSDK to allow app to evaluate if current version meets this.',
        ),
      ),
      attributionConfidence: v.pipe(
        v.picklist(['UNKNOWN_ATTRIBUTION_CONFIDENCE', 'WEAK', 'DEFAULT', 'UNIQUE']),
        v.description('The confidence of the returned attribution.'),
      ),
      deepLink: v.pipe(
        v.string(),
        v.description(
          'The deep-link attributed post-install via one of several techniques (fingerprint, copy unique).',
        ),
      ),
      externalBrowserDestinationLink: v.pipe(
        v.string(),
        v.description(
          'User-agent specific custom-scheme URIs for iSDK to open. This will be set according to the user-agent tha the click was originally made in. There is no Safari-equivalent custom-scheme open URLs. ie: googlechrome://www.example.com ie: firefox://open-url?url=http://www.example.com ie: opera-http://example.com',
        ),
      ),
      fallbackLink: v.pipe(
        v.string(),
        v.description(
          'The link to navigate to update the app if min version is not met. This is either (in order): 1) fallback link (from ?ifl= parameter, if specified by developer) or 2) AppStore URL (from ?isi= parameter, if specified), or 3) the payload link (from required link= parameter).',
        ),
      ),
      invitationId: v.pipe(
        v.string(),
        v.description(
          'Invitation ID attributed post-install via one of several techniques (fingerprint, copy unique).',
        ),
      ),
      isStrongMatchExecutable: v.pipe(
        v.boolean(),
        v.description(
          'Instruction for iSDK to attemmpt to perform strong match. For instance, if browser does not support/allow cookie or outside of support browsers, this will be false.',
        ),
      ),
      matchMessage: v.pipe(
        v.string(),
        v.description(
          'Describes why match failed, ie: "discarded due to low confidence". This message will be publicly visible.',
        ),
      ),
      requestIpVersion: v.pipe(
        v.picklist(['UNKNOWN_IP_VERSION', 'IP_V4', 'IP_V6']),
        v.description('Which IP version the request was made from.'),
      ),
      requestedLink: v.pipe(
        v.string(),
        v.description(
          'Entire FDL (short or long) attributed post-install via one of several techniques (fingerprint, copy unique).',
        ),
      ),
      resolvedLink: v.pipe(
        v.string(),
        v.description(
          'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long. Parameters from this should not be used directly (ie: server can default utm_[campaign|medium|source] to a value when requested_link lack them, server determine the best fallback_link when requested_link specifies >1 fallback links).',
        ),
      ),
      utmCampaign: v.pipe(
        v.string(),
        v.description('Scion campaign value to be propagated by iSDK to Scion at post-install.'),
      ),
      utmContent: v.pipe(
        v.string(),
        v.description('Scion content value to be propagated by iSDK to Scion at app-reopen.'),
      ),
      utmMedium: v.pipe(
        v.string(),
        v.description('Scion medium value to be propagated by iSDK to Scion at post-install.'),
      ),
      utmSource: v.pipe(
        v.string(),
        v.description('Scion source value to be propagated by iSDK to Scion at post-install.'),
      ),
      utmTerm: v.pipe(
        v.string(),
        v.description('Scion term value to be propagated by iSDK to Scion at app-reopen.'),
      ),
    }),
  ),
  v.description('Response for iSDK to execute strong match flow for post-install attribution.'),
)

export type GetIosPostInstallAttributionResponse = v.InferOutput<
  typeof GetIosPostInstallAttributionResponseSchema
>

export const GetIosReopenAttributionRequestSchema = v.pipe(
  v.partial(
    v.object({
      bundleId: v.pipe(v.string(), v.description('APP bundle ID.')),
      requestedLink: v.pipe(
        v.string(),
        v.description(
          'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
        ),
      ),
      sdkVersion: v.pipe(
        v.string(),
        v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
      ),
    }),
  ),
  v.description(
    'Request for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
  ),
)

export type GetIosReopenAttributionRequest = v.InferOutput<
  typeof GetIosReopenAttributionRequestSchema
>

export const GetIosReopenAttributionResponseSchema = v.pipe(
  v.partial(
    v.object({
      deepLink: v.pipe(
        v.string(),
        v.description(
          'The deep-link attributed the app universal link open. For both regular FDL links and invite FDL links.',
        ),
      ),
      invitationId: v.pipe(
        v.string(),
        v.description('Optional invitation ID, for only invite typed requested FDL links.'),
      ),
      iosMinAppVersion: v.pipe(
        v.string(),
        v.description(
          'FDL input value of the "&imv=" parameter, minimum app version to be returned to Google Firebase SDK running on iOS-9.',
        ),
      ),
      resolvedLink: v.pipe(
        v.string(),
        v.description(
          'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long.',
        ),
      ),
      utmCampaign: v.pipe(
        v.string(),
        v.description('Scion campaign value to be propagated by iSDK to Scion at app-reopen.'),
      ),
      utmContent: v.pipe(
        v.string(),
        v.description('Scion content value to be propagated by iSDK to Scion at app-reopen.'),
      ),
      utmMedium: v.pipe(
        v.string(),
        v.description('Scion medium value to be propagated by iSDK to Scion at app-reopen.'),
      ),
      utmSource: v.pipe(
        v.string(),
        v.description('Scion source value to be propagated by iSDK to Scion at app-reopen.'),
      ),
      utmTerm: v.pipe(
        v.string(),
        v.description('Scion term value to be propagated by iSDK to Scion at app-reopen.'),
      ),
    }),
  ),
  v.description(
    'Response for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
  ),
)

export type GetIosReopenAttributionResponse = v.InferOutput<
  typeof GetIosReopenAttributionResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GetIosPostInstallAttributionRequestSchema,
  response: GetIosPostInstallAttributionResponseSchema,
})

export const postV1ManagedShortLinksCreateHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateManagedShortLinkRequestSchema,
  response: CreateManagedShortLinkResponseSchema,
})

export const postV1ReopenAttributionHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GetIosReopenAttributionRequestSchema,
  response: GetIosReopenAttributionResponseSchema,
})

export const postV1ShortLinksHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateShortDynamicLinkRequestSchema,
  response: CreateShortDynamicLinkResponseSchema,
})

export const getV1DynamicLinkLinkStatsHandler = defineHandler({
  param: v.object({ dynamicLink: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      durationDays: v.string(),
      sdkVersion: v.string(),
    }),
  ),
  response: DynamicLinkStatsSchema,
})
