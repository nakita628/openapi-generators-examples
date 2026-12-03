import { Elysia, t } from 'elysia'
import {
  AlbumsResponseSchema,
  AlbumsUpdateSchema,
  AssetOrderSchema,
  AvatarUpdateSchema,
  CalendarHeatmapResponseDtoSchema,
  CastResponseSchema,
  CastUpdateSchema,
  CreateProfileImageResponseDtoSchema,
  DownloadResponseSchema,
  DownloadUpdateSchema,
  EmailNotificationsResponseSchema,
  EmailNotificationsUpdateSchema,
  FoldersResponseSchema,
  FoldersUpdateSchema,
  LicenseKeyDtoSchema,
  MemoriesResponseSchema,
  MemoriesUpdateSchema,
  OnboardingDtoSchema,
  OnboardingResponseDtoSchema,
  PeopleResponseSchema,
  PeopleUpdateSchema,
  PersonUpdateStrategySchema,
  PurchaseResponseSchema,
  PurchaseUpdateSchema,
  RatingsResponseSchema,
  RatingsUpdateSchema,
  RecentlyAddedResponseSchema,
  RecentlyAddedUpdateSchema,
  SharedLinksResponseSchema,
  SharedLinksUpdateSchema,
  TagsResponseSchema,
  TagsUpdateSchema,
  UserAdminResponseDtoSchema,
  UserAvatarColorSchema,
  UserLicenseSchema,
  UserPreferencesResponseDtoSchema,
  UserPreferencesUpdateDtoSchema,
  UserResponseDtoSchema,
  UserStatusSchema,
  UserUpdateMeDtoSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    AlbumsResponse: AlbumsResponseSchema,
    AlbumsUpdate: AlbumsUpdateSchema,
    AssetOrder: AssetOrderSchema,
    AvatarUpdate: AvatarUpdateSchema,
    CalendarHeatmapResponseDto: CalendarHeatmapResponseDtoSchema,
    CastResponse: CastResponseSchema,
    CastUpdate: CastUpdateSchema,
    CreateProfileImageResponseDto: CreateProfileImageResponseDtoSchema,
    DownloadResponse: DownloadResponseSchema,
    DownloadUpdate: DownloadUpdateSchema,
    EmailNotificationsResponse: EmailNotificationsResponseSchema,
    EmailNotificationsUpdate: EmailNotificationsUpdateSchema,
    FoldersResponse: FoldersResponseSchema,
    FoldersUpdate: FoldersUpdateSchema,
    LicenseKeyDto: LicenseKeyDtoSchema,
    MemoriesResponse: MemoriesResponseSchema,
    MemoriesUpdate: MemoriesUpdateSchema,
    OnboardingDto: OnboardingDtoSchema,
    OnboardingResponseDto: OnboardingResponseDtoSchema,
    PeopleResponse: PeopleResponseSchema,
    PeopleUpdate: PeopleUpdateSchema,
    PersonUpdateStrategy: PersonUpdateStrategySchema,
    PurchaseResponse: PurchaseResponseSchema,
    PurchaseUpdate: PurchaseUpdateSchema,
    RatingsResponse: RatingsResponseSchema,
    RatingsUpdate: RatingsUpdateSchema,
    RecentlyAddedResponse: RecentlyAddedResponseSchema,
    RecentlyAddedUpdate: RecentlyAddedUpdateSchema,
    SharedLinksResponse: SharedLinksResponseSchema,
    SharedLinksUpdate: SharedLinksUpdateSchema,
    TagsResponse: TagsResponseSchema,
    TagsUpdate: TagsUpdateSchema,
    UserAdminResponseDto: UserAdminResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserLicense: UserLicenseSchema,
    UserPreferencesResponseDto: UserPreferencesResponseDtoSchema,
    UserPreferencesUpdateDto: UserPreferencesUpdateDtoSchema,
    UserResponseDto: UserResponseDtoSchema,
    UserStatus: UserStatusSchema,
    UserUpdateMeDto: UserUpdateMeDtoSchema,
  })
  .get('/users', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.searchUsersResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Get all users',
      description: 'Retrieve a list of all users on the server.',
      operationId: 'searchUsers',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserAdminResponseDto' },
    detail: {
      tags: ['Users'],
      summary: 'Get current user',
      description: 'Retrieve information about the user making the API request.',
      operationId: 'getMyUser',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/users/me', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserUpdateMeDto',
    response: { 200: 'UserAdminResponseDto' },
    detail: {
      tags: ['Users'],
      summary: 'Update current user',
      description: 'Update the current user making the API request.',
      operationId: 'updateMyUser',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/users/me/calendar-heatmap', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getMyCalendarHeatmapQuery,
    response: { 200: 'CalendarHeatmapResponseDto' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve calendar heatmap activity',
      description: 'Retrieve activity counts for a specified period, in a calendar heatmap format.',
      operationId: 'getMyCalendarHeatmap',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/users/me/license', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserLicense' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve user product key',
      description:
        'Retrieve information about whether the current user has a registered product key.',
      operationId: 'getUserLicense',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/users/me/license', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LicenseKeyDto',
    response: { 200: 'UserLicense' },
    detail: {
      tags: ['Users'],
      summary: 'Set user product key',
      description: 'Register a product key for the current user.',
      operationId: 'setUserLicense',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/users/me/license', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete user product key',
      description: 'Delete the registered product key for the current user.',
      operationId: 'deleteUserLicense',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/users/me/onboarding', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OnboardingResponseDto' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve user onboarding',
      description: 'Retrieve the onboarding status of the current user.',
      operationId: 'getUserOnboarding',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/users/me/onboarding', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OnboardingDto',
    response: { 200: 'OnboardingResponseDto' },
    detail: {
      tags: ['Users'],
      summary: 'Update user onboarding',
      description: 'Update the onboarding status of the current user.',
      operationId: 'setUserOnboarding',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/users/me/onboarding', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete user onboarding',
      description: 'Delete the onboarding status of the current user.',
      operationId: 'deleteUserOnboarding',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/users/me/preferences', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserPreferencesResponseDto' },
    detail: {
      tags: ['Users'],
      summary: 'Get my preferences',
      description: 'Retrieve the preferences for the current user.',
      operationId: 'getMyPreferences',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/users/me/preferences', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserPreferencesUpdateDto',
    response: { 200: 'UserPreferencesResponseDto' },
    detail: {
      tags: ['Users'],
      summary: 'Update my preferences',
      description: 'Update the preferences of the current user.',
      operationId: 'updateMyPreferences',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/users/profile-image', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.createProfileImageBody,
    response: { 201: 'CreateProfileImageResponseDto' },
    detail: {
      tags: ['Users'],
      summary: 'Create user profile image',
      description: 'Upload and set a new profile image for the current user.',
      operationId: 'createProfileImage',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/users/profile-image', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete user profile image',
      description: 'Delete the profile image of the current user.',
      operationId: 'deleteProfileImage',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserParams,
    response: { 200: 'UserResponseDto' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve a user',
      description: 'Retrieve a specific user by their ID.',
      operationId: 'getUser',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/users/:id/profile-image', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getProfileImageParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve user profile image',
      description: 'Retrieve the profile image file for a user.',
      operationId: 'getProfileImage',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
