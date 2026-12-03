import { t } from 'elysia'

export const GooglePlayAnalyticsSchema = t.Object(
  {
    gclid: t.Optional(
      t.String({ description: 'Deprecated; FDL SDK does not process nor log it.' }),
    ),
    utmCampaign: t.Optional(
      t.String({
        description:
          'Campaign name; used for keyword analysis to identify a specific product promotion or strategic campaign.',
      }),
    ),
    utmContent: t.Optional(
      t.String({
        description:
          'Campaign content; used for A/B testing and content-targeted ads to differentiate ads or links that point to the same URL.',
      }),
    ),
    utmMedium: t.Optional(
      t.String({
        description: 'Campaign medium; used to identify a medium such as email or cost-per-click.',
      }),
    ),
    utmSource: t.Optional(
      t.String({
        description:
          'Campaign source; used to identify a search engine, newsletter, or other source.',
      }),
    ),
    utmTerm: t.Optional(
      t.String({
        description: 'Campaign term; used with paid search to supply the keywords for ads.',
      }),
    ),
  },
  {
    description:
      'Parameters for Google Play Campaign Measurements. [Learn more](https://developers.google.com/analytics/devguides/collection/android/v4/campaigns#campaign-params)',
  },
)

export const ITunesConnectAnalyticsSchema = t.Object(
  {
    at: t.Optional(
      t.String({ description: 'Affiliate token used to create affiliate-coded links.' }),
    ),
    ct: t.Optional(
      t.String({
        description:
          'Campaign text that developers can optionally add to any link in order to track sales from a specific marketing campaign.',
      }),
    ),
    mt: t.Optional(
      t.String({
        description: 'iTune media types, including music, podcasts, audiobooks and so on.',
      }),
    ),
    pt: t.Optional(
      t.String({
        description:
          'Provider token that enables analytics for Dynamic Links from within iTunes Connect.',
      }),
    ),
  },
  { description: 'Parameters for iTunes Connect App Analytics.' },
)

export const AnalyticsInfoSchema = t.Object(
  {
    googlePlayAnalytics: t.Optional(GooglePlayAnalyticsSchema),
    itunesConnectAnalytics: t.Optional(ITunesConnectAnalyticsSchema),
  },
  { description: 'Tracking parameters supported by Dynamic Link.' },
)

export const AndroidInfoSchema = t.Object(
  {
    androidFallbackLink: t.Optional(
      t.String({ description: 'Link to open on Android if the app is not installed.' }),
    ),
    androidLink: t.Optional(
      t.String({ description: 'If specified, this overrides the ‘link’ parameter on Android.' }),
    ),
    androidMinPackageVersionCode: t.Optional(
      t.String({
        description:
          'Minimum version code for the Android app. If the installed app’s version code is lower, then the user is taken to the Play Store.',
      }),
    ),
    androidPackageName: t.Optional(t.String({ description: 'Android package name of the app.' })),
  },
  { description: 'Android related attributes to the Dynamic Link.' },
)

export const DesktopInfoSchema = t.Object(
  { desktopFallbackLink: t.Optional(t.String({ description: 'Link to open on desktop.' })) },
  { description: 'Desktop related attributes to the Dynamic Link.' },
)

export const IosInfoSchema = t.Object(
  {
    iosAppStoreId: t.Optional(t.String({ description: 'iOS App Store ID.' })),
    iosBundleId: t.Optional(t.String({ description: 'iOS bundle ID of the app.' })),
    iosCustomScheme: t.Optional(
      t.String({
        description:
          'Custom (destination) scheme to use for iOS. By default, we’ll use the bundle ID as the custom scheme. Developer can override this behavior using this param.',
      }),
    ),
    iosFallbackLink: t.Optional(
      t.String({ description: 'Link to open on iOS if the app is not installed.' }),
    ),
    iosIpadBundleId: t.Optional(t.String({ description: 'iPad bundle ID of the app.' })),
    iosIpadFallbackLink: t.Optional(
      t.String({
        description: 'If specified, this overrides the ios_fallback_link value on iPads.',
      }),
    ),
    iosMinimumVersion: t.Optional(t.String({ description: 'iOS minimum version.' })),
  },
  { description: 'iOS related attributes to the Dynamic Link..' },
)

export const NavigationInfoSchema = t.Object(
  {
    enableForcedRedirect: t.Optional(
      t.Boolean({
        description:
          'If this option is on, FDL click will be forced to redirect rather than show an interstitial page.',
      }),
    ),
  },
  { description: 'Information of navigation behavior.' },
)

export const SocialMetaTagInfoSchema = t.Object(
  {
    socialDescription: t.Optional(
      t.String({ description: 'A short description of the link. Optional.' }),
    ),
    socialImageLink: t.Optional(t.String({ description: 'An image url string. Optional.' })),
    socialTitle: t.Optional(t.String({ description: 'Title to be displayed. Optional.' })),
  },
  {
    description:
      'Parameters for social meta tag params. Used to set meta tag data for link previews on social sites.',
  },
)

export const DynamicLinkInfoSchema = t.Object(
  {
    analyticsInfo: t.Optional(AnalyticsInfoSchema),
    androidInfo: t.Optional(AndroidInfoSchema),
    desktopInfo: t.Optional(DesktopInfoSchema),
    domainUriPrefix: t.Optional(
      t.String({
        description:
          'E.g. https://maps.app.goo.gl, https://maps.page.link, https://g.co/maps More examples can be found in description of getNormalizedUriPrefix in j/c/g/firebase/dynamiclinks/uri/DdlDomain.java Will fallback to dynamic_link_domain is this field is missing',
      }),
    ),
    dynamicLinkDomain: t.Optional(
      t.String({
        description:
          'Dynamic Links domain that the project owns, e.g. abcd.app.goo.gl [Learn more](https://firebase.google.com/docs/dynamic-links/android/receive) on how to set up Dynamic Link domain associated with your Firebase project. Required if missing domain_uri_prefix.',
      }),
    ),
    iosInfo: t.Optional(IosInfoSchema),
    link: t.Optional(
      t.String({
        description:
          "The link your app will open, You can specify any URL your app can handle. This link must be a well-formatted URL, be properly URL-encoded, and use the HTTP or HTTPS scheme. See 'link' parameters in the [documentation](https://firebase.google.com/docs/dynamic-links/create-manually). Required.",
      }),
    ),
    navigationInfo: t.Optional(NavigationInfoSchema),
    socialMetaTagInfo: t.Optional(SocialMetaTagInfoSchema),
  },
  { description: 'Information about a Dynamic Link.' },
)

export const SuffixSchema = t.Object(
  {
    customSuffix: t.Optional(t.String({ description: 'Only applies to Option.CUSTOM.' })),
    option: t.Optional(
      t.UnionEnum(['OPTION_UNSPECIFIED', 'UNGUESSABLE', 'SHORT', 'CUSTOM'], {
        description: 'Suffix option.',
        default: undefined,
      }),
    ),
  },
  { description: 'Short Dynamic Link suffix.' },
)

export const CreateManagedShortLinkRequestSchema = t.Object(
  {
    dynamicLinkInfo: t.Optional(DynamicLinkInfoSchema),
    longDynamicLink: t.Optional(
      t.String({
        description:
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
      }),
    ),
    sdkVersion: t.Optional(
      t.String({
        description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
      }),
    ),
    suffix: t.Optional(SuffixSchema),
  },
  { description: 'Request to create a managed Short Dynamic Link.' },
)

export const ManagedShortLinkSchema = t.Object(
  {
    creationTime: t.Optional(t.String({ description: 'Creation timestamp of the short link.' })),
    flaggedAttribute: t.Optional(
      t.Array(t.UnionEnum(['UNSPECIFIED_ATTRIBUTE', 'SPAM'], { default: undefined }), {
        description: 'Attributes that have been flagged about this short url.',
      }),
    ),
    info: t.Optional(DynamicLinkInfoSchema),
    link: t.Optional(
      t.String({
        description:
          'Short durable link url, for example, "https://sample.app.goo.gl/xyz123". Required.',
      }),
    ),
    linkName: t.Optional(t.String({ description: 'Link name defined by the creator. Required.' })),
    visibility: t.Optional(
      t.UnionEnum(['UNSPECIFIED_VISIBILITY', 'UNARCHIVED', 'ARCHIVED', 'NEVER_SHOWN'], {
        description: 'Visibility status of link.',
        default: undefined,
      }),
    ),
  },
  { description: 'Managed Short Link.' },
)

export const DynamicLinkWarningSchema = t.Object(
  {
    warningCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The warning code.', default: undefined },
      ),
    ),
    warningDocumentLink: t.Optional(
      t.String({ description: 'The document describing the warning, and helps resolve.' }),
    ),
    warningMessage: t.Optional(
      t.String({ description: 'The warning message to help developers improve their requests.' }),
    ),
  },
  { description: 'Dynamic Links warning messages.' },
)

export const CreateManagedShortLinkResponseSchema = t.Object(
  {
    managedShortLink: t.Optional(ManagedShortLinkSchema),
    previewLink: t.Optional(
      t.String({ description: 'Preview link to show the link flow chart. (debug info.)' }),
    ),
    warning: t.Optional(
      t.Array(DynamicLinkWarningSchema, {
        description: 'Information about potential warnings on link creation.',
      }),
    ),
  },
  { description: 'Response to create a short Dynamic Link.' },
)

export const CreateShortDynamicLinkRequestSchema = t.Object(
  {
    dynamicLinkInfo: t.Optional(DynamicLinkInfoSchema),
    longDynamicLink: t.Optional(
      t.String({
        description:
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
      }),
    ),
    sdkVersion: t.Optional(
      t.String({
        description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
      }),
    ),
    suffix: t.Optional(SuffixSchema),
  },
  { description: 'Request to create a short Dynamic Link.' },
)

export const CreateShortDynamicLinkResponseSchema = t.Object(
  {
    previewLink: t.Optional(
      t.String({ description: 'Preview link to show the link flow chart. (debug info.)' }),
    ),
    shortLink: t.Optional(
      t.String({ description: 'Short Dynamic Link value. e.g. https://abcd.app.goo.gl/wxyz' }),
    ),
    warning: t.Optional(
      t.Array(DynamicLinkWarningSchema, {
        description: 'Information about potential warnings on link creation.',
      }),
    ),
  },
  { description: 'Response to create a short Dynamic Link.' },
)

export const DeviceInfoSchema = t.Object(
  {
    deviceModelName: t.Optional(t.String({ description: 'Device model name.' })),
    languageCode: t.Optional(t.String({ description: 'Device language code setting.' })),
    languageCodeFromWebview: t.Optional(
      t.String({
        description:
          'Device language code setting obtained by executing JavaScript code in WebView.',
      }),
    ),
    languageCodeRaw: t.Optional(
      t.String({
        description:
          'Device language code raw setting. iOS does returns language code in different format than iOS WebView. For example WebView returns en_US, but iOS returns en-US. Field below will return raw value returned by iOS.',
      }),
    ),
    screenResolutionHeight: t.Optional(
      t.String({ description: 'Device display resolution height.' }),
    ),
    screenResolutionWidth: t.Optional(
      t.String({ description: 'Device display resolution width.' }),
    ),
    timezone: t.Optional(t.String({ description: 'Device timezone setting.' })),
  },
  { description: 'Signals associated with the device making the request.' },
)

export const DynamicLinkEventStatSchema = t.Object(
  {
    count: t.Optional(t.String({ description: 'The number of times this event occurred.' })),
    event: t.Optional(
      t.UnionEnum(
        [
          'DYNAMIC_LINK_EVENT_UNSPECIFIED',
          'CLICK',
          'REDIRECT',
          'APP_INSTALL',
          'APP_FIRST_OPEN',
          'APP_RE_OPEN',
        ],
        { description: 'Link event.', default: undefined },
      ),
    ),
    platform: t.Optional(
      t.UnionEnum(['DYNAMIC_LINK_PLATFORM_UNSPECIFIED', 'ANDROID', 'IOS', 'DESKTOP', 'OTHER'], {
        description: 'Requested platform.',
        default: undefined,
      }),
    ),
  },
  { description: 'Dynamic Link event stat.' },
)

export const DynamicLinkStatsSchema = t.Object(
  {
    linkEventStats: t.Optional(
      t.Array(DynamicLinkEventStatSchema, { description: 'Dynamic Link event stats.' }),
    ),
  },
  { description: 'Analytics stats of a Dynamic Link for a given timeframe.' },
)

export const GetIosPostInstallAttributionRequestSchema = t.Object(
  {
    appInstallationTime: t.Optional(
      t.String({
        description:
          'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
      }),
    ),
    bundleId: t.Optional(t.String({ description: 'APP bundle ID.' })),
    device: t.Optional(DeviceInfoSchema),
    iosVersion: t.Optional(
      t.String({ description: 'iOS version, ie: 9.3.5. Consider adding "build".' }),
    ),
    retrievalMethod: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD',
          'IMPLICIT_WEAK_MATCH',
          'EXPLICIT_WEAK_MATCH',
          'EXPLICIT_STRONG_AFTER_WEAK_MATCH',
        ],
        {
          description:
            'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
          default: undefined,
        },
      ),
    ),
    sdkVersion: t.Optional(
      t.String({
        description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
      }),
    ),
    uniqueMatchLinkToCheck: t.Optional(
      t.String({
        description:
          'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
      }),
    ),
    visualStyle: t.Optional(
      t.UnionEnum(['UNKNOWN_VISUAL_STYLE', 'DEFAULT_STYLE', 'CUSTOM_STYLE'], {
        description:
          'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Request for iSDK to execute strong match flow for post-install attribution. This is meant for iOS requests only. Requests from other platforms will not be honored.',
  },
)

export const GetIosPostInstallAttributionResponseSchema = t.Object(
  {
    appMinimumVersion: t.Optional(
      t.String({
        description:
          'The minimum version for app, specified by dev through ?imv= parameter. Return to iSDK to allow app to evaluate if current version meets this.',
      }),
    ),
    attributionConfidence: t.Optional(
      t.UnionEnum(['UNKNOWN_ATTRIBUTION_CONFIDENCE', 'WEAK', 'DEFAULT', 'UNIQUE'], {
        description: 'The confidence of the returned attribution.',
        default: undefined,
      }),
    ),
    deepLink: t.Optional(
      t.String({
        description:
          'The deep-link attributed post-install via one of several techniques (fingerprint, copy unique).',
      }),
    ),
    externalBrowserDestinationLink: t.Optional(
      t.String({
        description:
          'User-agent specific custom-scheme URIs for iSDK to open. This will be set according to the user-agent tha the click was originally made in. There is no Safari-equivalent custom-scheme open URLs. ie: googlechrome://www.example.com ie: firefox://open-url?url=http://www.example.com ie: opera-http://example.com',
      }),
    ),
    fallbackLink: t.Optional(
      t.String({
        description:
          'The link to navigate to update the app if min version is not met. This is either (in order): 1) fallback link (from ?ifl= parameter, if specified by developer) or 2) AppStore URL (from ?isi= parameter, if specified), or 3) the payload link (from required link= parameter).',
      }),
    ),
    invitationId: t.Optional(
      t.String({
        description:
          'Invitation ID attributed post-install via one of several techniques (fingerprint, copy unique).',
      }),
    ),
    isStrongMatchExecutable: t.Optional(
      t.Boolean({
        description:
          'Instruction for iSDK to attemmpt to perform strong match. For instance, if browser does not support/allow cookie or outside of support browsers, this will be false.',
      }),
    ),
    matchMessage: t.Optional(
      t.String({
        description:
          'Describes why match failed, ie: "discarded due to low confidence". This message will be publicly visible.',
      }),
    ),
    requestIpVersion: t.Optional(
      t.UnionEnum(['UNKNOWN_IP_VERSION', 'IP_V4', 'IP_V6'], {
        description: 'Which IP version the request was made from.',
        default: undefined,
      }),
    ),
    requestedLink: t.Optional(
      t.String({
        description:
          'Entire FDL (short or long) attributed post-install via one of several techniques (fingerprint, copy unique).',
      }),
    ),
    resolvedLink: t.Optional(
      t.String({
        description:
          'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long. Parameters from this should not be used directly (ie: server can default utm_[campaign|medium|source] to a value when requested_link lack them, server determine the best fallback_link when requested_link specifies >1 fallback links).',
      }),
    ),
    utmCampaign: t.Optional(
      t.String({
        description: 'Scion campaign value to be propagated by iSDK to Scion at post-install.',
      }),
    ),
    utmContent: t.Optional(
      t.String({
        description: 'Scion content value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmMedium: t.Optional(
      t.String({
        description: 'Scion medium value to be propagated by iSDK to Scion at post-install.',
      }),
    ),
    utmSource: t.Optional(
      t.String({
        description: 'Scion source value to be propagated by iSDK to Scion at post-install.',
      }),
    ),
    utmTerm: t.Optional(
      t.String({
        description: 'Scion term value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
  },
  { description: 'Response for iSDK to execute strong match flow for post-install attribution.' },
)

export const GetIosReopenAttributionRequestSchema = t.Object(
  {
    bundleId: t.Optional(t.String({ description: 'APP bundle ID.' })),
    requestedLink: t.Optional(
      t.String({
        description:
          'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
      }),
    ),
    sdkVersion: t.Optional(
      t.String({
        description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
      }),
    ),
  },
  {
    description:
      'Request for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
  },
)

export const GetIosReopenAttributionResponseSchema = t.Object(
  {
    deepLink: t.Optional(
      t.String({
        description:
          'The deep-link attributed the app universal link open. For both regular FDL links and invite FDL links.',
      }),
    ),
    invitationId: t.Optional(
      t.String({
        description: 'Optional invitation ID, for only invite typed requested FDL links.',
      }),
    ),
    iosMinAppVersion: t.Optional(
      t.String({
        description:
          'FDL input value of the "&imv=" parameter, minimum app version to be returned to Google Firebase SDK running on iOS-9.',
      }),
    ),
    resolvedLink: t.Optional(
      t.String({
        description:
          'The entire FDL, expanded from a short link. It is the same as the requested_link, if it is long.',
      }),
    ),
    utmCampaign: t.Optional(
      t.String({
        description: 'Scion campaign value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmContent: t.Optional(
      t.String({
        description: 'Scion content value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmMedium: t.Optional(
      t.String({
        description: 'Scion medium value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmSource: t.Optional(
      t.String({
        description: 'Scion source value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
    utmTerm: t.Optional(
      t.String({
        description: 'Scion term value to be propagated by iSDK to Scion at app-reopen.',
      }),
    ),
  },
  {
    description:
      'Response for iSDK to get reopen attribution for app universal link open deeplinking. This endpoint is meant for only iOS requests.',
  },
)
