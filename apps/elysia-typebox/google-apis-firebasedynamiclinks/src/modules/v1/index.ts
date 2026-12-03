import { Elysia } from 'elysia'
import {
  AnalyticsInfoSchema,
  AndroidInfoSchema,
  CreateManagedShortLinkRequestSchema,
  CreateManagedShortLinkResponseSchema,
  CreateShortDynamicLinkRequestSchema,
  CreateShortDynamicLinkResponseSchema,
  DesktopInfoSchema,
  DeviceInfoSchema,
  DynamicLinkEventStatSchema,
  DynamicLinkInfoSchema,
  DynamicLinkStatsSchema,
  DynamicLinkWarningSchema,
  GetIosPostInstallAttributionRequestSchema,
  GetIosPostInstallAttributionResponseSchema,
  GetIosReopenAttributionRequestSchema,
  GetIosReopenAttributionResponseSchema,
  GooglePlayAnalyticsSchema,
  ITunesConnectAnalyticsSchema,
  IosInfoSchema,
  ManagedShortLinkSchema,
  NavigationInfoSchema,
  SocialMetaTagInfoSchema,
  SuffixSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AnalyticsInfo: AnalyticsInfoSchema,
    AndroidInfo: AndroidInfoSchema,
    CreateManagedShortLinkRequest: CreateManagedShortLinkRequestSchema,
    CreateManagedShortLinkResponse: CreateManagedShortLinkResponseSchema,
    CreateShortDynamicLinkRequest: CreateShortDynamicLinkRequestSchema,
    CreateShortDynamicLinkResponse: CreateShortDynamicLinkResponseSchema,
    DesktopInfo: DesktopInfoSchema,
    DeviceInfo: DeviceInfoSchema,
    DynamicLinkEventStat: DynamicLinkEventStatSchema,
    DynamicLinkInfo: DynamicLinkInfoSchema,
    DynamicLinkStats: DynamicLinkStatsSchema,
    DynamicLinkWarning: DynamicLinkWarningSchema,
    GetIosPostInstallAttributionRequest: GetIosPostInstallAttributionRequestSchema,
    GetIosPostInstallAttributionResponse: GetIosPostInstallAttributionResponseSchema,
    GetIosReopenAttributionRequest: GetIosReopenAttributionRequestSchema,
    GetIosReopenAttributionResponse: GetIosReopenAttributionResponseSchema,
    GooglePlayAnalytics: GooglePlayAnalyticsSchema,
    ITunesConnectAnalytics: ITunesConnectAnalyticsSchema,
    IosInfo: IosInfoSchema,
    ManagedShortLink: ManagedShortLinkSchema,
    NavigationInfo: NavigationInfoSchema,
    SocialMetaTagInfo: SocialMetaTagInfoSchema,
    Suffix: SuffixSchema,
  })
  .post('/v1/installAttribution', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.firebasedynamiclinksInstallAttributionQuery,
    body: 'GetIosPostInstallAttributionRequest',
    response: { 200: 'GetIosPostInstallAttributionResponse' },
    detail: {
      tags: ['v1'],
      description: 'Get iOS strong/weak-match info for post-install attribution.',
      operationId: 'firebasedynamiclinks.installAttribution',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v1/managedShortLinks:create', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.firebasedynamiclinksManagedShortLinksCreateQuery,
    body: 'CreateManagedShortLinkRequest',
    response: { 200: 'CreateManagedShortLinkResponse' },
    detail: {
      tags: ['managedShortLinks'],
      description:
        "Creates a managed short Dynamic Link given either a valid long Dynamic Link or details such as Dynamic Link domain, Android and iOS app information. The created short Dynamic Link will not expire. This differs from CreateShortDynamicLink in the following ways: - The request will also contain a name for the link (non unique name for the front end). - The response must be authenticated with an auth token (generated with the admin service account). - The link will appear in the FDL list of links in the console front end. The Dynamic Link domain in the request must be owned by requester's Firebase project.",
      operationId: 'firebasedynamiclinks.managedShortLinks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v1/reopenAttribution', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.firebasedynamiclinksReopenAttributionQuery,
    body: 'GetIosReopenAttributionRequest',
    response: { 200: 'GetIosReopenAttributionResponse' },
    detail: {
      tags: ['v1'],
      description: 'Get iOS reopen attribution for app universal link open deeplinking.',
      operationId: 'firebasedynamiclinks.reopenAttribution',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v1/shortLinks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.firebasedynamiclinksShortLinksCreateQuery,
    body: 'CreateShortDynamicLinkRequest',
    response: { 200: 'CreateShortDynamicLinkResponse' },
    detail: {
      tags: ['shortLinks'],
      description:
        "Creates a short Dynamic Link given either a valid long Dynamic Link or details such as Dynamic Link domain, Android and iOS app information. The created short Dynamic Link will not expire. Repeated calls with the same long Dynamic Link or Dynamic Link information will produce the same short Dynamic Link. The Dynamic Link domain in the request must be owned by requester's Firebase project.",
      operationId: 'firebasedynamiclinks.shortLinks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:dynamicLink/linkStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebasedynamiclinksGetLinkStatsParams,
    query: V1Model.firebasedynamiclinksGetLinkStatsQuery,
    response: { 200: 'DynamicLinkStats' },
    detail: {
      tags: ['v1'],
      description:
        'Fetches analytics stats of a short Dynamic Link for a given duration. Metrics include number of clicks, redirects, installs, app first opens, and app reopens.',
      operationId: 'firebasedynamiclinks.getLinkStats',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
