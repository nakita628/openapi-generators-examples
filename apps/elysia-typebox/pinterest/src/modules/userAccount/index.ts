import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AnalyticsDailyMetricsSchema,
  AnalyticsMetricsResponseSchema,
  AnalyticsResponseSchema,
  BoardSchema,
  BoardBaseSchema,
  BoardMediaSchema,
  BoardOwnerSchema,
  BoardPrivacySchema,
  DataStatusSchema,
  FollowUserSchema,
  FollowUserCreateSchema,
  LinkedBusinessSchema,
  PinterestLibErrorSchema,
  TopPinsAnalyticsResponseSchema,
  TopPinsAnalyticsResponseDateAvailabilitySchema,
  TopPinsAnalyticsResponsePinsItemsSchema,
  TopPinsSortBySchema,
  TopVideoPinsAnalyticsResponseSchema,
  TopVideoPinsAnalyticsResponseDateAvailabilitySchema,
  TopVideoPinsAnalyticsResponsePinsItemsSchema,
  TopVideoPinsSortBySchema,
  UserAccountTypeSchema,
  UserWebsiteSchema,
  UserWebsiteCreateSchema,
  UserWebsiteVerificationSchema,
  WebsiteVerificationMethodSchema,
} from '../../components/schemas'
import { UserAccountModel } from './model'

export const userAccount = new Elysia()
  .model({
    Account: AccountSchema,
    AnalyticsDailyMetrics: AnalyticsDailyMetricsSchema,
    AnalyticsMetricsResponse: AnalyticsMetricsResponseSchema,
    AnalyticsResponse: AnalyticsResponseSchema,
    Board: BoardSchema,
    BoardBase: BoardBaseSchema,
    BoardMedia: BoardMediaSchema,
    BoardOwner: BoardOwnerSchema,
    BoardPrivacy: BoardPrivacySchema,
    DataStatus: DataStatusSchema,
    FollowUser: FollowUserSchema,
    FollowUserCreate: FollowUserCreateSchema,
    LinkedBusiness: LinkedBusinessSchema,
    PinterestLibError: PinterestLibErrorSchema,
    TopPinsAnalyticsResponse: TopPinsAnalyticsResponseSchema,
    TopPinsAnalyticsResponseDateAvailability: TopPinsAnalyticsResponseDateAvailabilitySchema,
    TopPinsAnalyticsResponsePinsItems: TopPinsAnalyticsResponsePinsItemsSchema,
    TopPinsSortBy: TopPinsSortBySchema,
    TopVideoPinsAnalyticsResponse: TopVideoPinsAnalyticsResponseSchema,
    TopVideoPinsAnalyticsResponseDateAvailability:
      TopVideoPinsAnalyticsResponseDateAvailabilitySchema,
    TopVideoPinsAnalyticsResponsePinsItems: TopVideoPinsAnalyticsResponsePinsItemsSchema,
    TopVideoPinsSortBy: TopVideoPinsSortBySchema,
    UserAccountType: UserAccountTypeSchema,
    UserWebsite: UserWebsiteSchema,
    UserWebsiteCreate: UserWebsiteCreateSchema,
    UserWebsiteVerification: UserWebsiteVerificationSchema,
    WebsiteVerificationMethod: WebsiteVerificationMethodSchema,
  })
  .get('/user_account', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.userAccountGetQuery,
    response: {
      200: 'Account',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'Get user account',
      description:
        'Get account information for the "operation user_account"\n- By default, the "operation user_account" is the token user_account.\n\n[Understanding Business Access]: https://developers.pinterest.com/docs/getting-started/using-business-access/ "Understanding Business Access"\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access] for more information.',
      operationId: 'user_account/get',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
  .get('/user_account/analytics', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.userAccountAnalyticsQuery,
    response: {
      200: 'AnalyticsResponse',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'Get user account analytics',
      description:
        'Get analytics for the "operation user_account"\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
      operationId: 'user_account/analytics',
      security: [{ pinterest_oauth2: ['user_accounts:read'] }],
    },
  })
  .get('/user_account/analytics/top_pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.userAccountAnalyticsTopPinsQuery,
    response: {
      200: 'TopPinsAnalyticsResponse',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'Get user account top pins analytics',
      description:
        'Gets analytics data about a user\'s top pins (limited to the top 50).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
      operationId: 'user_account/analytics/top_pins',
      security: [
        { pinterest_oauth2: ['pins:read', 'user_accounts:read'] },
        { client_credentials: ['pins:read', 'user_accounts:read'] },
      ],
    },
  })
  .get('/user_account/analytics/top_video_pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.userAccountAnalyticsTopVideoPinsQuery,
    response: {
      200: 'TopVideoPinsAnalyticsResponse',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'Get user account top video pins analytics',
      description:
        'Gets analytics data about a user\'s top video pins (limited to the top 50).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
      operationId: 'user_account/analytics/top_video_pins',
      security: [
        { pinterest_oauth2: ['pins:read', 'user_accounts:read'] },
        { client_credentials: ['pins:read', 'user_accounts:read'] },
      ],
    },
  })
  .get('/user_account/businesses', () => { throw new Error('Not implemented') }, {
    response: {
      200: UserAccountModel.linkedBusinessAccountsGetResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'List linked businesses',
      description: 'Get a list of your linked business accounts.',
      operationId: 'linked_business_accounts/get',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
  .get('/user_account/followers', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.followersListQuery,
    response: {
      200: UserAccountModel.followersListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'List followers',
      description: 'Get a list of your followers.',
      operationId: 'followers/list',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
  .get('/user_account/following', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.userFollowingGetQuery,
    response: {
      200: UserAccountModel.userFollowingGetResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'List following',
      description: 'Get a list of who a certain user follows.',
      operationId: 'user_following/get',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
  .get('/user_account/following/boards', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.boardsUserFollowsListQuery,
    response: {
      200: UserAccountModel.boardsUserFollowsListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'List following boards',
      description:
        'Get a list of the boards a user follows. The request returns a board summary object array.',
      operationId: 'boards_user_follows/list',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
  .post('/user_account/following/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserAccountModel.followUserUpdateParams,
    body: 'FollowUserCreate',
    response: {
      200: 'FollowUser',
      201: 'FollowUser',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'Follow user',
      description: 'Use this request, as a signed-in user, to follow another user.',
      operationId: 'follow_user/update',
      security: [{ pinterest_oauth2: ['user_accounts:write'] }],
    },
  })
  .get('/user_account/websites', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.userWebsitesGetQuery,
    response: {
      200: UserAccountModel.userWebsitesGetResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'Get user websites',
      description: 'Get user websites, claimed or not',
      operationId: 'user_websites/get',
      security: [{ pinterest_oauth2: ['user_accounts:read'] }],
    },
  })
  .post('/user_account/websites', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.verifyWebsiteUpdateQuery,
    body: 'UserWebsiteCreate',
    response: {
      200: 'UserWebsite',
      201: 'UserWebsite',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'Verify website',
      description: 'Verify a website as a signed-in user.',
      operationId: 'verify_website/update',
      security: [{ pinterest_oauth2: ['user_accounts:write'] }],
    },
  })
  .delete('/user_account/websites', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.unverifyWebsiteDeleteQuery,
    response: {
      200: 'UserWebsite',
      204: t.Void(),
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'Unverify website',
      description: 'Unverify a website verified by the signed-in user.',
      operationId: 'unverify_website/delete',
      security: [{ pinterest_oauth2: ['user_accounts:write'] }],
    },
  })
  .get('/user_account/websites/verification', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserAccountModel.websiteVerificationGetQuery,
    response: {
      200: 'UserWebsiteVerification',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'Get user verification code for website claiming',
      description: 'Get verification code for user to install on the website to claim it.',
      operationId: 'website_verification/get',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
