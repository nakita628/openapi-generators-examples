import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GooglePlayAnalyticsSchema = z
  .object({
    gclid: z
      .string()
      .meta({ description: 'Deprecated; FDL SDK does not process nor log it.' })
      .exactOptional(),
    utmCampaign: z
      .string()
      .meta({
        description:
          'Campaign name; used for keyword analysis to identify a specific product promotion or strategic campaign.',
      })
      .exactOptional(),
    utmContent: z
      .string()
      .meta({
        description:
          'Campaign content; used for A/B testing and content-targeted ads to differentiate ads or links that point to the same URL.',
      })
      .exactOptional(),
    utmMedium: z
      .string()
      .meta({
        description: 'Campaign medium; used to identify a medium such as email or cost-per-click.',
      })
      .exactOptional(),
    utmSource: z
      .string()
      .meta({
        description:
          'Campaign source; used to identify a search engine, newsletter, or other source.',
      })
      .exactOptional(),
    utmTerm: z
      .string()
      .meta({ description: 'Campaign term; used with paid search to supply the keywords for ads.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters for Google Play Campaign Measurements. [Learn more](https://developers.google.com/analytics/devguides/collection/android/v4/campaigns#campaign-params)',
  })

export type GooglePlayAnalytics = z.infer<typeof GooglePlayAnalyticsSchema>

export const ITunesConnectAnalyticsSchema = z
  .object({
    at: z
      .string()
      .meta({ description: 'Affiliate token used to create affiliate-coded links.' })
      .exactOptional(),
    ct: z
      .string()
      .meta({
        description:
          'Campaign text that developers can optionally add to any link in order to track sales from a specific marketing campaign.',
      })
      .exactOptional(),
    mt: z
      .string()
      .meta({ description: 'iTune media types, including music, podcasts, audiobooks and so on.' })
      .exactOptional(),
    pt: z
      .string()
      .meta({
        description:
          'Provider token that enables analytics for Dynamic Links from within iTunes Connect.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for iTunes Connect App Analytics.' })

export type ITunesConnectAnalytics = z.infer<typeof ITunesConnectAnalyticsSchema>

export const AnalyticsInfoSchema = z
  .object({
    googlePlayAnalytics: GooglePlayAnalyticsSchema.meta({
      description: 'Google Play Campaign Measurements.',
    }).exactOptional(),
    itunesConnectAnalytics: ITunesConnectAnalyticsSchema.meta({
      description: 'iTunes Connect App Analytics.',
    }).exactOptional(),
  })
  .meta({ description: 'Tracking parameters supported by Dynamic Link.' })

export type AnalyticsInfo = z.infer<typeof AnalyticsInfoSchema>

export const AndroidInfoSchema = z
  .object({
    androidFallbackLink: z
      .string()
      .meta({ description: 'Link to open on Android if the app is not installed.' })
      .exactOptional(),
    androidLink: z
      .string()
      .meta({ description: 'If specified, this overrides the ‘link’ parameter on Android.' })
      .exactOptional(),
    androidMinPackageVersionCode: z
      .string()
      .meta({
        description:
          'Minimum version code for the Android app. If the installed app’s version code is lower, then the user is taken to the Play Store.',
      })
      .exactOptional(),
    androidPackageName: z
      .string()
      .meta({ description: 'Android package name of the app.' })
      .exactOptional(),
  })
  .meta({ description: 'Android related attributes to the Dynamic Link.' })

export type AndroidInfo = z.infer<typeof AndroidInfoSchema>

export const DesktopInfoSchema = z
  .object({
    desktopFallbackLink: z
      .string()
      .meta({ description: 'Link to open on desktop.' })
      .exactOptional(),
  })
  .meta({ description: 'Desktop related attributes to the Dynamic Link.' })

export type DesktopInfo = z.infer<typeof DesktopInfoSchema>

export const IosInfoSchema = z
  .object({
    iosAppStoreId: z.string().meta({ description: 'iOS App Store ID.' }).exactOptional(),
    iosBundleId: z.string().meta({ description: 'iOS bundle ID of the app.' }).exactOptional(),
    iosCustomScheme: z
      .string()
      .meta({
        description:
          'Custom (destination) scheme to use for iOS. By default, we’ll use the bundle ID as the custom scheme. Developer can override this behavior using this param.',
      })
      .exactOptional(),
    iosFallbackLink: z
      .string()
      .meta({ description: 'Link to open on iOS if the app is not installed.' })
      .exactOptional(),
    iosIpadBundleId: z.string().meta({ description: 'iPad bundle ID of the app.' }).exactOptional(),
    iosIpadFallbackLink: z
      .string()
      .meta({ description: 'If specified, this overrides the ios_fallback_link value on iPads.' })
      .exactOptional(),
    iosMinimumVersion: z.string().meta({ description: 'iOS minimum version.' }).exactOptional(),
  })
  .meta({ description: 'iOS related attributes to the Dynamic Link..' })

export type IosInfo = z.infer<typeof IosInfoSchema>

export const NavigationInfoSchema = z
  .object({
    enableForcedRedirect: z
      .boolean()
      .meta({
        description:
          'If this option is on, FDL click will be forced to redirect rather than show an interstitial page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information of navigation behavior.' })

export type NavigationInfo = z.infer<typeof NavigationInfoSchema>

export const SocialMetaTagInfoSchema = z
  .object({
    socialDescription: z
      .string()
      .meta({ description: 'A short description of the link. Optional.' })
      .exactOptional(),
    socialImageLink: z
      .string()
      .meta({ description: 'An image url string. Optional.' })
      .exactOptional(),
    socialTitle: z
      .string()
      .meta({ description: 'Title to be displayed. Optional.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
  })

export type SocialMetaTagInfo = z.infer<typeof SocialMetaTagInfoSchema>

export const DynamicLinkInfoSchema = z
  .object({
    analyticsInfo: AnalyticsInfoSchema.meta({
      description:
        'Parameters used for tracking. See all tracking parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
    }).exactOptional(),
    androidInfo: AndroidInfoSchema.meta({
      description:
        'Android related information. See Android related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
    }).exactOptional(),
    desktopInfo: DesktopInfoSchema.meta({
      description:
        'Desktop related information. See desktop related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
    }).exactOptional(),
    domainUriPrefix: z
      .string()
      .meta({
        description:
          'E.g. https://maps.app.goo.gl, https://maps.page.link, https://g.co/maps More examples can be found in description of getNormalizedUriPrefix in j/c/g/firebase/dynamiclinks/uri/DdlDomain.java Will fallback to dynamic_link_domain is this field is missing',
      })
      .exactOptional(),
    dynamicLinkDomain: z
      .string()
      .meta({
        description:
          'Dynamic Links domain that the project owns, e.g. abcd.app.goo.gl [Learn more](https://firebase.google.com/docs/dynamic-links/android/receive) on how to set up Dynamic Link domain associated with your Firebase project. Required if missing domain_uri_prefix.',
      })
      .exactOptional(),
    iosInfo: IosInfoSchema.meta({
      description:
        'iOS related information. See iOS related parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually).',
    }).exactOptional(),
    link: z
      .string()
      .meta({
        description:
          "The link your app will open, You can specify any URL your app can handle. This link must be a well-formatted URL, be properly URL-encoded, and use the HTTP or HTTPS scheme. See 'link' parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually). Required.",
      })
      .exactOptional(),
    navigationInfo: NavigationInfoSchema.meta({
      description: 'Information of navigation behavior of a Firebase Dynamic Links.',
    }).exactOptional(),
    socialMetaTagInfo: SocialMetaTagInfoSchema.meta({
      description:
        'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a Dynamic Link.' })

export type DynamicLinkInfo = z.infer<typeof DynamicLinkInfoSchema>

export const SuffixSchema = z
  .object({
    customSuffix: z
      .string()
      .meta({ description: 'Only applies to Option.CUSTOM.' })
      .exactOptional(),
    option: z
      .enum(['OPTION_UNSPECIFIED', 'UNGUESSABLE', 'SHORT', 'CUSTOM'])
      .meta({ description: 'Suffix option.' })
      .exactOptional(),
  })
  .meta({ description: 'Short Dynamic Link suffix.' })

export type Suffix = z.infer<typeof SuffixSchema>

export const CreateManagedShortLinkRequestSchema = z
  .object({
    dynamicLinkInfo: DynamicLinkInfoSchema.meta({
      description:
        'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
    }).exactOptional(),
    longDynamicLink: z
      .string()
      .meta({
        description:
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
      })
      .exactOptional(),
    sdkVersion: z
      .string()
      .meta({ description: 'Google SDK version. Version takes the form "$major.$minor.$patch"' })
      .exactOptional(),
    suffix: SuffixSchema.meta({
      description: 'Short Dynamic Link suffix. Optional.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to create a managed Short Dynamic Link.' })

export type CreateManagedShortLinkRequest = z.infer<typeof CreateManagedShortLinkRequestSchema>

export const ManagedShortLinkSchema = z
  .object({
    creationTime: z
      .string()
      .meta({ description: 'Creation timestamp of the short link.' })
      .exactOptional(),
    flaggedAttribute: z
      .array(z.enum(['UNSPECIFIED_ATTRIBUTE', 'SPAM']))
      .meta({ description: 'Attributes that have been flagged about this short url.' })
      .exactOptional(),
    info: DynamicLinkInfoSchema.meta({ description: 'Full Dyamic Link info' }).exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'Short durable link url, for example, "https://sample.app.goo.gl/xyz123". Required.',
      })
      .exactOptional(),
    linkName: z
      .string()
      .meta({ description: 'Link name defined by the creator. Required.' })
      .exactOptional(),
    visibility: z
      .enum(['UNSPECIFIED_VISIBILITY', 'UNARCHIVED', 'ARCHIVED', 'NEVER_SHOWN'])
      .meta({ description: 'Visibility status of link.' })
      .exactOptional(),
  })
  .meta({ description: 'Managed Short Link.' })

export type ManagedShortLink = z.infer<typeof ManagedShortLinkSchema>

export const DynamicLinkWarningSchema = z
  .object({
    warningCode: z
      .enum([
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
      ])
      .meta({ description: 'The warning code.' })
      .exactOptional(),
    warningDocumentLink: z
      .string()
      .meta({ description: 'The document describing the warning, and helps resolve.' })
      .exactOptional(),
    warningMessage: z
      .string()
      .meta({ description: 'The warning message to help developers improve their requests.' })
      .exactOptional(),
  })
  .meta({ description: 'Dynamic Links warning messages.' })

export type DynamicLinkWarning = z.infer<typeof DynamicLinkWarningSchema>

export const CreateManagedShortLinkResponseSchema = z
  .object({
    managedShortLink: ManagedShortLinkSchema.meta({
      description: 'Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz',
    }).exactOptional(),
    previewLink: z
      .string()
      .meta({ description: 'Preview link to show the link flow chart. (debug info.)' })
      .exactOptional(),
    warning: z
      .array(DynamicLinkWarningSchema)
      .meta({ description: 'Information about potential warnings on link creation.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to create a short Dynamic Link.' })

export type CreateManagedShortLinkResponse = z.infer<typeof CreateManagedShortLinkResponseSchema>

export const CreateShortDynamicLinkRequestSchema = z
  .object({
    dynamicLinkInfo: DynamicLinkInfoSchema.meta({
      description:
        'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
    }).exactOptional(),
    longDynamicLink: z
      .string()
      .meta({
        description:
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
      })
      .exactOptional(),
    sdkVersion: z
      .string()
      .meta({ description: 'Google SDK version. Version takes the form "$major.$minor.$patch"' })
      .exactOptional(),
    suffix: SuffixSchema.meta({
      description: 'Short Dynamic Link suffix. Optional.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to create a short Dynamic Link.' })

export type CreateShortDynamicLinkRequest = z.infer<typeof CreateShortDynamicLinkRequestSchema>

export const CreateShortDynamicLinkResponseSchema = z
  .object({
    previewLink: z
      .string()
      .meta({ description: 'Preview link to show the link flow chart. (debug info.)' })
      .exactOptional(),
    shortLink: z
      .string()
      .meta({ description: 'Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz' })
      .exactOptional(),
    warning: z
      .array(DynamicLinkWarningSchema)
      .meta({ description: 'Information about potential warnings on link creation.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to create a short Dynamic Link.' })

export type CreateShortDynamicLinkResponse = z.infer<typeof CreateShortDynamicLinkResponseSchema>

export const DeviceInfoSchema = z
  .object({
    deviceModelName: z.string().meta({ description: 'Device model name.' }).exactOptional(),
    languageCode: z.string().meta({ description: 'Device language code setting.' }).exactOptional(),
    languageCodeFromWebview: z
      .string()
      .meta({
        description:
          'Device language code setting obtained by executing JavaScript code in WebView.',
      })
      .exactOptional(),
    languageCodeRaw: z
      .string()
      .meta({
        description:
          'Device language code raw setting. iOS does returns language code in different format than iOS WebView. For example WebView returns en_US, but iOS returns en-US. Field below will return raw value returned by iOS.',
      })
      .exactOptional(),
    screenResolutionHeight: z
      .string()
      .meta({ description: 'Device display resolution height.' })
      .exactOptional(),
    screenResolutionWidth: z
      .string()
      .meta({ description: 'Device display resolution width.' })
      .exactOptional(),
    timezone: z.string().meta({ description: 'Device timezone setting.' }).exactOptional(),
  })
  .meta({ description: 'Signals associated with the device making the request.' })

export type DeviceInfo = z.infer<typeof DeviceInfoSchema>

export const DynamicLinkEventStatSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'The number of times this event occurred.' })
      .exactOptional(),
    event: z
      .enum([
        'DYNAMIC_LINK_EVENT_UNSPECIFIED',
        'CLICK',
        'REDIRECT',
        'APP_INSTALL',
        'APP_FIRST_OPEN',
        'APP_RE_OPEN',
      ])
      .meta({ description: 'Link event.' })
      .exactOptional(),
    platform: z
      .enum(['DYNAMIC_LINK_PLATFORM_UNSPECIFIED', 'ANDROID', 'IOS', 'DESKTOP', 'OTHER'])
      .meta({ description: 'Requested platform.' })
      .exactOptional(),
  })
  .meta({ description: 'Dynamic Link event stat.' })

export type DynamicLinkEventStat = z.infer<typeof DynamicLinkEventStatSchema>

export const DynamicLinkStatsSchema = z
  .object({
    linkEventStats: z
      .array(DynamicLinkEventStatSchema)
      .meta({ description: 'Dynamic Link event stats.' })
      .exactOptional(),
  })
  .meta({ description: 'Analytics stats of a Dynamic Link for a given timeframe.' })

export type DynamicLinkStats = z.infer<typeof DynamicLinkStatsSchema>

export const GetIosPostInstallAttributionRequestSchema = z
  .object({
    appInstallationTime: z
      .string()
      .meta({
        description:
          'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
      })
      .exactOptional(),
    bundleId: z.string().meta({ description: 'APP bundle ID.' }).exactOptional(),
    device: DeviceInfoSchema.meta({ description: 'Device information.' }).exactOptional(),
    iosVersion: z
      .string()
      .meta({ description: 'iOS version, ie: 9.3.5. Consider adding "build".' })
      .exactOptional(),
    retrievalMethod: z
      .enum([
        'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD',
        'IMPLICIT_WEAK_MATCH',
        'EXPLICIT_WEAK_MATCH',
        'EXPLICIT_STRONG_AFTER_WEAK_MATCH',
      ])
      .meta({
        description:
          'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
      })
      .exactOptional(),
    sdkVersion: z
      .string()
      .meta({ description: 'Google SDK version. Version takes the form "$major.$minor.$patch"' })
      .exactOptional(),
    uniqueMatchLinkToCheck: z
      .string()
      .meta({
        description:
          'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
      })
      .exactOptional(),
    visualStyle: z
      .enum(['UNKNOWN_VISUAL_STYLE', 'DEFAULT_STYLE', 'CUSTOM_STYLE'])
      .meta({
        description:
          'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request for iSDK to execute strong match flow for post-install attribution. This is meant for iOS requests only. Requests from other platforms will not be honored.',
  })

export type GetIosPostInstallAttributionRequest = z.infer<
  typeof GetIosPostInstallAttributionRequestSchema
>

export const GetIosPostInstallAttributionResponseSchema = z
  .object({
    appMinimumVersion: z
      .string()
      .meta({
        description:
          'The minimum version for app, specified by dev through ?imv= parameter. Return to iSDK to allow app to evaluate if current version meets this.',
      })
      .exactOptional(),
    attributionConfidence: z
      .enum(['UNKNOWN_ATTRIBUTION_CONFIDENCE', 'WEAK', 'DEFAULT', 'UNIQUE'])
      .meta({ description: 'The confidence of the returned attribution.' })
      .exactOptional(),
    deepLink: z
      .string()
      .meta({
        description:
          'The deep-link attributed post-install via one of several techniques (fingerprint, copy unique).',
      })
      .exactOptional(),
    externalBrowserDestinationLink: z
      .string()
      .meta({
        description:
          'User-agent specific custom-scheme URIs for iSDK to open. This will be set according to the user-agent tha the click was originally made in. There is no Safari-equivalent custom-scheme open URLs. ie: googlechrome://www.example.com ie: firefox://open-url?url=http://www.example.com ie: opera-http://example.com',
      })
      .exactOptional(),
    fallbackLink: z
      .string()
      .meta({
        description:
          'The link to navigate to update the app if min version is not met. This is either (in order): 1) fallback link (from ?ifl= parameter, if specified by developer) or 2) AppStore URL (from ?isi= parameter, if specified), or 3) the payload link (from required link= parameter).',
      })
      .exactOptional(),
    invitationId: z
      .string()
      .meta({
        description:
          'Invitation ID attributed post-install via one of several techniques (fingerprint, copy unique).',
      })
      .exactOptional(),
    isStrongMatchExecutable: z
      .boolean()
      .meta({
        description:
          'Instruction for iSDK to attemmpt to perform strong match. For instance, if browser does not support/allow cookie or outside of support browsers, this will be false.',
      })
      .exactOptional(),
    matchMessage: z
      .string()
      .meta({
        description:
          'Describes why match failed, ie: "discarded due to low confidence". This message will be publicly visible.',
      })
      .exactOptional(),
    requestIpVersion: z
      .enum(['UNKNOWN_IP_VERSION', 'IP_V4', 'IP_V6'])
      .meta({ description: 'Which IP version the request was made from.' })
      .exactOptional(),
    requestedLink: z
      .string()
      .meta({
        description:
          'Entire FDL (short or long) attributed post-install via one of several techniques (fingerprint, copy unique).',
      })
      .exactOptional(),
    resolvedLink: z
      .string()
      .meta({
        description:
          'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long. Parameters from this should not be used directly (ie: server can default utm_[campaign|medium|source] to a value when requested_link lack them, server determine the best fallback_link when requested_link specifies >1 fallback links).',
      })
      .exactOptional(),
    utmCampaign: z
      .string()
      .meta({
        description: 'Scion campaign value to be propagated by iSDK to Scion at post-install.',
      })
      .exactOptional(),
    utmContent: z
      .string()
      .meta({ description: 'Scion content value to be propagated by iSDK to Scion at app-reopen.' })
      .exactOptional(),
    utmMedium: z
      .string()
      .meta({
        description: 'Scion medium value to be propagated by iSDK to Scion at post-install.',
      })
      .exactOptional(),
    utmSource: z
      .string()
      .meta({
        description: 'Scion source value to be propagated by iSDK to Scion at post-install.',
      })
      .exactOptional(),
    utmTerm: z
      .string()
      .meta({ description: 'Scion term value to be propagated by iSDK to Scion at app-reopen.' })
      .exactOptional(),
  })
  .meta({
    description: 'Response for iSDK to execute strong match flow for post-install attribution.',
  })

export type GetIosPostInstallAttributionResponse = z.infer<
  typeof GetIosPostInstallAttributionResponseSchema
>

export const GetIosReopenAttributionRequestSchema = z
  .object({
    bundleId: z.string().meta({ description: 'APP bundle ID.' }).exactOptional(),
    requestedLink: z
      .string()
      .meta({
        description:
          'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
      })
      .exactOptional(),
    sdkVersion: z
      .string()
      .meta({ description: 'Google SDK version. Version takes the form "$major.$minor.$patch"' })
      .exactOptional(),
  })
  .meta({
    description:
      'Request for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
  })

export type GetIosReopenAttributionRequest = z.infer<typeof GetIosReopenAttributionRequestSchema>

export const GetIosReopenAttributionResponseSchema = z
  .object({
    deepLink: z
      .string()
      .meta({
        description:
          'The deep-link attributed the app universal link open. For both regular FDL links and invite FDL links.',
      })
      .exactOptional(),
    invitationId: z
      .string()
      .meta({ description: 'Optional invitation ID, for only invite typed requested FDL links.' })
      .exactOptional(),
    iosMinAppVersion: z
      .string()
      .meta({
        description:
          'FDL input value of the "&imv=" parameter, minimum app version to be returned to Google Firebase SDK running on iOS-9.',
      })
      .exactOptional(),
    resolvedLink: z
      .string()
      .meta({
        description:
          'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long.',
      })
      .exactOptional(),
    utmCampaign: z
      .string()
      .meta({
        description: 'Scion campaign value to be propagated by iSDK to Scion at app-reopen.',
      })
      .exactOptional(),
    utmContent: z
      .string()
      .meta({ description: 'Scion content value to be propagated by iSDK to Scion at app-reopen.' })
      .exactOptional(),
    utmMedium: z
      .string()
      .meta({ description: 'Scion medium value to be propagated by iSDK to Scion at app-reopen.' })
      .exactOptional(),
    utmSource: z
      .string()
      .meta({ description: 'Scion source value to be propagated by iSDK to Scion at app-reopen.' })
      .exactOptional(),
    utmTerm: z
      .string()
      .meta({ description: 'Scion term value to be propagated by iSDK to Scion at app-reopen.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
  })

export type GetIosReopenAttributionResponse = z.infer<typeof GetIosReopenAttributionResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GetIosPostInstallAttributionRequestSchema,
  response: GetIosPostInstallAttributionResponseSchema,
})

export const postV1ManagedShortLinksCreateHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateManagedShortLinkRequestSchema,
  response: CreateManagedShortLinkResponseSchema,
})

export const postV1ReopenAttributionHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GetIosReopenAttributionRequestSchema,
  response: GetIosReopenAttributionResponseSchema,
})

export const postV1ShortLinksHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateShortDynamicLinkRequestSchema,
  response: CreateShortDynamicLinkResponseSchema,
})

export const getV1DynamicLinkLinkStatsHandler = defineHandler({
  param: z.object({ dynamicLink: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    durationDays: z.string().exactOptional(),
    sdkVersion: z.string().exactOptional(),
  }),
  response: DynamicLinkStatsSchema,
})
