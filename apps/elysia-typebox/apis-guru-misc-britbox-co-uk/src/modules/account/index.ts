import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountDevicesSchema,
  AccountNonceSchema,
  AccountUpdateRequestSchema,
  AddPaymentMethodRequestSchema,
  AddressSchema,
  BookmarkSchema,
  ChangePasswordRequestSchema,
  ChangePinRequestSchema,
  ClassificationSummarySchema,
  ContinueWatchingListDataSchema,
  ContinueWatchingListDataExpansionSchema,
  CreditSchema,
  DeviceSchema,
  DeviceAuthorizationCodeSchema,
  DeviceRegistrationRequestSchema,
  DeviceRegistrationWindowSchema,
  EntitlementSchema,
  ExclusionRuleSchema,
  ItemCustomMetadataSchema,
  ItemDetailSchema,
  ItemListSchema,
  ItemPurchaseSchema,
  ItemSummarySchema,
  ListDataSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
  OfferSchema,
  OfferRightsSchema,
  PaginationSchema,
  PaginationAuthSchema,
  PaginationOptionsSchema,
  PaymentMethodSchema,
  PersonSchema,
  PlanPurchaseSchema,
  ProfileCreationRequestSchema,
  ProfileDetailSchema,
  ProfileSummarySchema,
  ProfileUpdateRequestSchema,
  PurchaseSchema,
  PurchaseRequestSchema,
  ServiceErrorSchema,
  SubscriptionSchema,
  ThemeSchema,
  ThemeColorSchema,
  UserRatingSchema,
  WatchedSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    Account: AccountSchema,
    AccountDevices: AccountDevicesSchema,
    AccountNonce: AccountNonceSchema,
    AccountUpdateRequest: AccountUpdateRequestSchema,
    AddPaymentMethodRequest: AddPaymentMethodRequestSchema,
    Address: AddressSchema,
    Bookmark: BookmarkSchema,
    ChangePasswordRequest: ChangePasswordRequestSchema,
    ChangePinRequest: ChangePinRequestSchema,
    ClassificationSummary: ClassificationSummarySchema,
    ContinueWatchingListData: ContinueWatchingListDataSchema,
    ContinueWatchingListDataExpansion: ContinueWatchingListDataExpansionSchema,
    Credit: CreditSchema,
    Device: DeviceSchema,
    DeviceAuthorizationCode: DeviceAuthorizationCodeSchema,
    DeviceRegistrationRequest: DeviceRegistrationRequestSchema,
    DeviceRegistrationWindow: DeviceRegistrationWindowSchema,
    Entitlement: EntitlementSchema,
    ExclusionRule: ExclusionRuleSchema,
    ItemCustomMetadata: ItemCustomMetadataSchema,
    ItemDetail: ItemDetailSchema,
    ItemList: ItemListSchema,
    ItemPurchase: ItemPurchaseSchema,
    ItemSummary: ItemSummarySchema,
    ListData: ListDataSchema,
    MediaFile: MediaFileSchema,
    NextPlaybackItem: NextPlaybackItemSchema,
    Offer: OfferSchema,
    OfferRights: OfferRightsSchema,
    Pagination: PaginationSchema,
    PaginationAuth: PaginationAuthSchema,
    PaginationOptions: PaginationOptionsSchema,
    PaymentMethod: PaymentMethodSchema,
    Person: PersonSchema,
    PlanPurchase: PlanPurchaseSchema,
    ProfileCreationRequest: ProfileCreationRequestSchema,
    ProfileDetail: ProfileDetailSchema,
    ProfileSummary: ProfileSummarySchema,
    ProfileUpdateRequest: ProfileUpdateRequestSchema,
    Purchase: PurchaseSchema,
    PurchaseRequest: PurchaseRequestSchema,
    ServiceError: ServiceErrorSchema,
    Subscription: SubscriptionSchema,
    Theme: ThemeSchema,
    ThemeColor: ThemeColorSchema,
    UserRating: UserRatingSchema,
    Watched: WatchedSchema,
  })
  .get('/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getAccountQuery,
    response: {
      200: 'Account',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Get the details of an account along with the profiles and entitlements under it.',
      operationId: 'getAccount',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .patch('/account', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.updateAccountQuery,
    body: 'AccountUpdateRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Update the details of an account.\n\nWith the exception of the address, this supports partial updates, so you can send just the\nproperties you wish to update.\n\nWhen the address is provided any properties which are omitted from the address will be cleared.\n',
      operationId: 'updateAccount',
      security: [{ accountAuth: ['Settings'] }],
    },
  })
  .get('/account/billing/methods', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getPaymentMethodsQuery,
    response: {
      200: AccountModel.getPaymentMethodsResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Get the available payment methods under an account.',
      operationId: 'getPaymentMethods',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/account/billing/methods', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.addPaymentMethodQuery,
    body: 'AddPaymentMethodRequest',
    response: {
      200: 'PaymentMethod',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Add a new payment method to an account.',
      operationId: 'addPaymentMethod',
      security: [{ accountAuth: ['Commerce'] }],
    },
  })
  .get('/account/billing/methods/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getPaymentMethodParams,
    query: AccountModel.getPaymentMethodQuery,
    response: {
      200: 'PaymentMethod',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Get a payment method under an account.',
      operationId: 'getPaymentMethod',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .delete('/account/billing/methods/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.removePaymentMethodParams,
    query: AccountModel.removePaymentMethodQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Remove a payment method from an account.',
      operationId: 'removePaymentMethod',
      security: [{ accountAuth: ['Commerce'] }],
    },
  })
  .get('/account/billing/purchases', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getPurchasesQuery,
    response: {
      200: AccountModel.getPurchasesResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Get a list of all purchases made under an account.',
      operationId: 'getPurchases',
      security: [{ accountAuth: ['Commerce'] }],
    },
  })
  .post('/account/billing/purchases', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.makePurchaseQuery,
    body: 'PurchaseRequest',
    response: {
      200: 'Entitlement',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Purchase a plan or item offer.\nThe result of a successful transaction is a new entitlement.\n',
      operationId: 'makePurchase',
      security: [{ accountAuth: ['Commerce'] }],
    },
  })
  .put('/account/billing/subscriptions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.updateSubscriptionParams,
    query: AccountModel.updateSubscriptionQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Renew a cancelled subscription or switch subscription to a different plan.\n\nWhen renewing a cancelled subscription membership, hit this endpoint with\nthe id of subscription to renew.\n\nTo switch plans provide the id of the current active subscription membership\nof the account, and in the query specify the id of the plan to switch to.\n',
      operationId: 'updateSubscription',
      security: [{ accountAuth: ['Commerce'] }],
    },
  })
  .delete('/account/billing/subscriptions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.cancelSubscriptionParams,
    query: AccountModel.cancelSubscriptionQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Cancel a plan subscription.\n\nA cancelled subscription will continue to be valid until the subscription\nexpiry date or next renewal date.\n',
      operationId: 'cancelSubscription',
      security: [{ accountAuth: ['Commerce'] }],
    },
  })
  .get('/account/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getDevicesQuery,
    response: {
      200: 'AccountDevices',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Get all devices registered under this account.\n\nAlso includes information around device registration and deregistration limits.\n',
      operationId: 'getDevices',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/account/devices', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.registerDeviceQuery,
    body: 'DeviceRegistrationRequest',
    response: {
      200: 'Device',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      409: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Register a playback device under an account.\n\nIf a device with the same id already exists a `409` conflict will be returned.\n',
      operationId: 'registerDevice',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/account/devices/authorization', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.authorizeDeviceQuery,
    body: 'DeviceAuthorizationCode',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Authorize a device from a generated device authorization code.\n\nThis is the second step in the process of authorizing a device by pin code.\n\nFirstly the device must request a generated authorization code via the\n`/authorization/device/code` endpoint.\n\nThis endpoint then authorizes the device associated with the code to sign in\nto a user account. Typically this endpoint will be called from a page\npresented in the web app under the account section.\n\nOnce authorized, the device will then be able to sign in to that account\nvia the `/authorization/device` endpoint, without needing to provide the \ncredentials of the user.\n',
      operationId: 'authorizeDevice',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/account/devices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getDeviceParams,
    query: AccountModel.getDeviceQuery,
    response: {
      200: 'Device',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Get a registered device.',
      operationId: 'getDevice',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .delete('/account/devices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.deregisterDeviceParams,
    query: AccountModel.deregisterDeviceQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Deregister a playback device from an account.',
      operationId: 'deregisterDevice',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .put('/account/devices/:id/name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.renameDeviceParams,
    query: AccountModel.renameDeviceQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Rename a device',
      operationId: 'renameDevice',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/account/entitlements', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getEntitlementsQuery,
    response: {
      200: AccountModel.getEntitlementsResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Get all entitlements under the account.\n\nThis list is returned under the call to get account information so a call here is\nonly required when wishing to refresh a local copy of entitlements.\n',
      operationId: 'getEntitlements',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/account/items/:id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getItemMediaFilesParams,
    query: AccountModel.getItemMediaFilesQuery,
    response: {
      200: AccountModel.getItemMediaFilesResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        "Get the video files associated with an item given maximum resolution, device type\nand one or more delivery types.\n\nThis endpoint accepts an Account Catalog token, however if when requesting\nplayback files you receive an *403 status code with error code 1* then the file\nyou're requesting is classification restricted. This means you should switch\nto target the `/account/items/{id}/videos-guarded` endpoint, passing it an Account\nPlayback token. If not already obtained, this token can be requested via the\n`/itv/pinauthorization` endpoint with an account level pin.\n\nFor convenience you may also access free / public files through this endpoint\ninstead of the /items/{id}/videos endpoint, when authenticated.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n",
      operationId: 'getItemMediaFiles',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/account/items/:id/videos-guarded', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getItemMediaFilesGuardedParams,
    query: AccountModel.getItemMediaFilesGuardedQuery,
    response: {
      200: AccountModel.getItemMediaFilesGuardedResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Get the video files associated with an item given maximum resolution, device type\nand one or more delivery types.\n\nThis endpoint is identical to the `/account/items/{id}/videos` however it expects\nan Account Playback token. This token, and in association this endpoint, is specifically\nfor use when playback files are classification restricted and require an account\nlevel pin to access them.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n',
      operationId: 'getItemMediaFilesGuarded',
      security: [{ accountAuth: ['Playback'] }],
    },
  })
  .get('/account/nonce', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.generateNonceQuery,
    response: {
      200: 'AccountNonce',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Generate a new account nonce.\n\nA nonce may be required to help sign a response from a third party\nservice which will be passed back to these services.\n\nFor example a Facebook single-sign-on request initiated by a client\napplication may first get a nonce from here to include in the request.\nFacebook will then include the nonce in the auth token it issues. This\ntoken can be passed back to our services and the nonce checked for validity.\n',
      operationId: 'generateNonce',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .put('/account/password', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.changePasswordQuery,
    body: 'ChangePasswordRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Change the password of an account.\n\nThe expected token scope is Settings.\n',
      operationId: 'changePassword',
      security: [{ accountAuth: ['Settings'] }],
    },
  })
  .put('/account/pin', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.changePinQuery,
    body: 'ChangePinRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Change the pin of an account.',
      operationId: 'changePin',
      security: [{ accountAuth: ['Settings'] }],
    },
  })
  .get('/account/profile', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getProfileQuery,
    response: {
      200: 'ProfileDetail',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        'Get the details of the active profile, including watched, bookmarked and rated items.',
      operationId: 'getProfile',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/bookmarks', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getBookmarksQuery,
    response: {
      200: AccountModel.getBookmarksResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        'Get the map of bookmarked item ids (itemId => creationDate) under the active profile.',
      operationId: 'getBookmarks',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/bookmarks/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getBookmarkListQuery,
    response: {
      200: 'ItemList',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description: 'Returns the list of bookmarked items under the active profile.',
      operationId: 'getBookmarkList',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/bookmarks/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getItemBookmarkParams,
    query: AccountModel.getItemBookmarkQuery,
    response: {
      200: 'Bookmark',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description: 'Get the bookmark for an item under the active profile.',
      operationId: 'getItemBookmark',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .put('/account/profile/bookmarks/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.bookmarkItemParams,
    query: AccountModel.bookmarkItemQuery,
    response: {
      200: 'Bookmark',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        "Bookmark an item under the active profile.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
      operationId: 'bookmarkItem',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .delete('/account/profile/bookmarks/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.deleteItemBookmarkParams,
    query: AccountModel.deleteItemBookmarkQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description: 'Unbookmark an item under the active profile.',
      operationId: 'deleteItemBookmark',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/continue-watching/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getContinueWatchingListQuery,
    response: {
      200: 'ItemList',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        'Returns a list of items which have been watched but not completed under the active\nprofile.\n\nMultiple episodes under the same show may be watched or in progress, however only a\nsingle item belonging to a particular show will be included in the returned list.\n\nThe next episode to continue watching for a particular show will be the most recent\nincompletely watched episode, or the next episode following the most recently\ncompletely watched episode. Based on the specified `show_item_type` type, either the next\nepisode, the season of the next episode, or the show will be included in the list.\n',
      operationId: 'getContinueWatchingList',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/items/:itemId/next', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getNextPlaybackItemParams,
    query: AccountModel.getNextPlaybackItemQuery,
    response: {
      200: 'NextPlaybackItem',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        'Returns the next item to play given a source item id.\n\nFor an unwatched show it returns the first episode available to the account.\n\nFor a watched show it returns the last incompletely watched episode by the profile,\nor the episode that immediately follows the last completely watched episode \nor nothing.\n\nFor an episode it always returns the immediately following episode, if available to\nthe account, or nothing.\n\nIf the response does not contain a `next` property then no item was found.\n',
      operationId: 'getNextPlaybackItem',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/ratings', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getRatingsQuery,
    response: {
      200: AccountModel.getRatingsResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        'Get the map of rated item ids (itemId => rating out of 10) under the active profile.',
      operationId: 'getRatings',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/ratings/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getRatingsListQuery,
    response: {
      200: 'ItemList',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description: 'Returns the list of rated items under the active profile.',
      operationId: 'getRatingsList',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/ratings/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getItemRatingParams,
    query: AccountModel.getItemRatingQuery,
    response: {
      200: 'UserRating',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description: 'Get the rating info for an item under the active profile.',
      operationId: 'getItemRating',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .put('/account/profile/ratings/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.rateItemParams,
    query: AccountModel.rateItemQuery,
    response: {
      200: 'UserRating',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        "Rate an item under the active profile.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
      operationId: 'rateItem',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/watched', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getWatchedQuery,
    response: {
      200: AccountModel.getWatchedResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        'Get the map of watched item ids (itemId => last playhead position) under the active profile.',
      operationId: 'getWatched',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .delete('/account/profile/watched', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.deleteWatchedQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        'Remove the watched status of items under the active profile. Passing in\nspecific `itemId`s to the `item_ids` query parameter will cause only these\nitems to be removed. **If this list is missing all watched items will be\nremoved**\n',
      operationId: 'deleteWatched',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/watched/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getWatchedListQuery,
    response: {
      200: 'ItemList',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description: 'Returns the list of watched items under the active profile.',
      operationId: 'getWatchedList',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/account/profile/watched/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getItemWatchedStatusParams,
    query: AccountModel.getItemWatchedStatusQuery,
    response: {
      200: 'Watched',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description: 'Get the watched status info for an item under the active profile.',
      operationId: 'getItemWatchedStatus',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .put('/account/profile/watched/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.setItemWatchedStatusParams,
    query: AccountModel.setItemWatchedStatusQuery,
    response: {
      200: 'Watched',
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['profile'],
      description:
        "Record the watched playhead position of a video under the active profile.\n\nCan be used later to resume a video from where it was last watched.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
      operationId: 'setItemWatchedStatus',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .post('/account/profiles', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.createProfileQuery,
    body: 'ProfileCreationRequest',
    response: {
      201: 'ProfileDetail',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Create a new profile under the active account.',
      operationId: 'createProfile',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/account/profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getProfileWithIdParams,
    query: AccountModel.getProfileWithIdQuery,
    response: {
      200: 'ProfileSummary',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description: 'Get the summary of a profile with a specific id under the active account.',
      operationId: 'getProfileWithId',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .delete('/account/profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.deleteProfileWithIdParams,
    query: AccountModel.deleteProfileWithIdQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Delete a profile with a specific id under the active account.\n\nNote that you cannot delete the primary profile.\n',
      operationId: 'deleteProfileWithId',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .patch('/account/profiles/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.updateProfileWithIdParams,
    query: AccountModel.updateProfileWithIdQuery,
    body: 'ProfileUpdateRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        'Update the summary of a profile with a specific id under the active account.\n\nThis supports partial updates so you can send just the properties you wish to update.\n',
      operationId: 'updateProfileWithId',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/account/request-email-verification', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.requestEmailVerificationQuery,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['account'],
      description:
        "Request that the email address tied to an account be verified.\n\nThis will send a verification email to the email address of the primary profile containing\na link which, once clicked, completes the verification process via the /verify-email endpoint.\n\nNote that when an account is created this email is sent automatically so there's no need\nto call this directly.\n\nIf the user doesn't click the link before it expires then this endpoint can be called\nto request a new verification email. In the future it may also be used if we add support\nfor changing an account email address.\n",
      operationId: 'requestEmailVerification',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
