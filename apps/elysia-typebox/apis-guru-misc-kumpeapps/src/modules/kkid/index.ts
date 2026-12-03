import { Elysia, t } from 'elysia'
import {
  _201ShareSchema,
  _405Schema,
  _412Schema,
  AddUserResponseSchema,
  AllowanceSchema,
  AllowanceAllowanceTransactionSchema,
  ChoreSchema,
  ChorelistSchema,
  NodataSchema,
  SuccessSchema,
  UserSchema,
  UserlistSchema,
  WishSchema,
  WishlistSchema,
} from '../../components/schemas'
import { KkidModel } from './model'

export const kkid = new Elysia()
  .model({
    _201Share: _201ShareSchema,
    _405: _405Schema,
    _412: _412Schema,
    AddUserResponse: AddUserResponseSchema,
    Allowance: AllowanceSchema,
    AllowanceAllowanceTransaction: AllowanceAllowanceTransactionSchema,
    Chore: ChoreSchema,
    Chorelist: ChorelistSchema,
    Nodata: NodataSchema,
    Success: SuccessSchema,
    User: UserSchema,
    Userlist: UserlistSchema,
    Wish: WishSchema,
    Wishlist: WishlistSchema,
  })
  .get('/kkid/allowance', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_allowance_getQuery,
    response: {
      200: 'Allowance',
      202: t.Void(),
      206: 'Nodata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: '_405',
      412: '_412',
    },
    detail: {
      tags: ['KKid'],
      summary: 'returns allowance balance and allowance transactions',
      description:
        'By passing in the appropriate options, you can view allowance balance and allowance transactions for a given user provided that they are within the masterID account of the authenticated user.\n',
      operationId: 'kkid_allowance_get',
      security: [{ auth_key: [] }],
    },
  })
  .post('/kkid/allowance', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_allowance_postQuery,
    response: {
      200: 'Success',
      202: t.Void(),
      206: 'Nodata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: '_405',
      412: '_412',
    },
    detail: {
      tags: ['KKid'],
      summary: 'adds new allowance transaction to kidUserID',
      description:
        'By passing in the appropriate options, you can add an allowance transaction to a given user.\n',
      operationId: 'kkid_allowance_post',
      security: [{ auth_key: [] }],
    },
  })
  .post('/kkid/apns', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_apns_postQuery,
    response: {
      200: 'Success',
      202: t.Void(),
      206: 'Nodata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: '_405',
      412: '_412',
    },
    detail: {
      tags: ['KKid'],
      summary: 'subscribes/unsubscribes/registers for apns push notifications',
      operationId: 'kkid_apns_post',
      security: [{ auth_key: [] }],
    },
  })
  .get('/kkid/chorelist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_chorelist_getQuery,
    response: {
      200: 'Chorelist',
      202: t.Void(),
      206: 'Nodata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: '_405',
      412: '_412',
    },
    detail: {
      tags: ['KKid'],
      summary: 'returns list of chores for given user',
      description:
        "By passing in the appropriate options, you can search for\nchores assigned to a given user within the authenticated user's master account\n",
      operationId: 'kkid_chorelist_get',
      security: [{ auth_key: [] }],
    },
  })
  .put('/kkid/chorelist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_chorelist_putQuery,
    response: {
      200: 'Success',
      202: t.Void(),
      206: 'Nodata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: '_405',
      412: '_412',
    },
    detail: {
      tags: ['KKid'],
      summary: 'updates chore for given chore id',
      description:
        "By passing in the appropriate options, you can update the fields of a specific core within the authenticated user's master account\n",
      operationId: 'kkid_chorelist_put',
      security: [{ auth_key: [] }],
    },
  })
  .post('/kkid/chorelist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_chorelist_postQuery,
    response: {
      200: 'Success',
      202: t.Void(),
      206: 'Nodata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: '_405',
      409: t.Void(),
      412: '_412',
    },
    detail: {
      tags: ['KKid'],
      summary: 'adds chore for given user',
      description:
        "By passing in the appropriate options, you can add a chore to given kid username under authenticated user's master account\n",
      operationId: 'kkid_chorelist_post',
      security: [{ auth_key: [] }],
    },
  })
  .delete('/kkid/chorelist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_chorelist_deleteQuery,
    response: {
      200: 'Success',
      202: t.Void(),
      206: 'Nodata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: '_405',
      409: t.Void(),
      412: '_412',
    },
    detail: {
      tags: ['KKid'],
      summary: 'deletes chore for given chore id',
      description:
        "By passing in the appropriate options, you can delete a chore for the given chore id under authenticated user's master account\n",
      operationId: 'kkid_chorelist_delete',
      security: [{ auth_key: [] }],
    },
  })
  .post('/kkid/masteruser', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_masteruser_postQuery,
    response: { 200: 'AddUserResponse', 202: t.Void(), 405: '_405', 409: t.Void() },
    detail: {
      tags: ['KKid'],
      summary: 'adds new master user account',
      description:
        'By passing in the appropriate variables this method creates a new user with master account access. (The use of this method is restricted to Superusers ONLY)\n',
      operationId: 'kkid_masteruser_post',
      security: [{ app_key: [] }],
    },
  })
  .get('/kkid/share', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_share_getQuery,
    response: { 201: '_201Share' },
    detail: {
      tags: ['KKid'],
      summary: 'Create Share Link',
      description: 'Create share link',
      operationId: 'kkid_share_get',
      security: [{ auth_key: [] }],
    },
  })
  .get('/kkid/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_user_getQuery,
    response: { 200: 'Userlist' },
    detail: {
      tags: ['KKid'],
      summary: 'Gets user info',
      description: 'Gets user info for authenticated user',
      operationId: 'kkid_user_get',
    },
  })
  .get('/kkid/userlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_userlist_getQuery,
    response: {
      200: 'Userlist',
      202: t.Void(),
      204: 'Nodata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: '_405',
      412: '_412',
    },
    detail: {
      tags: ['KKid'],
      summary: 'returns list of users',
      description:
        "By passing in the appropriate options, you can search for\nusers within the authenticated user's master account\n",
      operationId: 'kkid_userlist_get',
    },
  })
  .put('/kkid/userlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_userlist_putQuery,
    response: { 200: 'AddUserResponse', 202: t.Void(), 405: '_405', 409: t.Void(), 412: '_412' },
    detail: {
      tags: ['KKid'],
      summary: 'updates user',
      description:
        "By passing in the appropriate variables this method updates the user's profile\n",
      operationId: 'kkid_userlist_put',
    },
  })
  .post('/kkid/userlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_userlist_postQuery,
    response: { 200: 'AddUserResponse', 202: t.Void(), 405: '_405', 409: t.Void(), 412: '_412' },
    detail: {
      tags: ['KKid'],
      summary: 'adds new child user',
      description:
        'By passing in the appropriate variables this method creates a new user and assigns it to the master account of the authenticated user. By default this user will have chores and allowance access.\n',
      operationId: 'kkid_userlist_post',
      security: [{ auth_key: [] }],
    },
  })
  .delete('/kkid/userlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_userlist_deleteQuery,
    response: { 200: t.Void(), 202: t.Void(), 405: '_405', 409: t.Void(), 412: '_412' },
    detail: {
      tags: ['KKid'],
      summary: 'deletes user',
      description:
        'By passing in the appropriate variables this method deletes the specified user. (This function is restricted to Superusers ONLY)\n',
      operationId: 'kkid_userlist_delete',
      security: [{ auth_key: [] }],
    },
  })
  .get('/kkid/wishlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_wishlist_getQuery,
    response: { 200: 'Wishlist' },
    detail: {
      tags: ['KKid'],
      summary: 'Get list of wishlist items',
      operationId: 'kkid_wishlist_get',
    },
  })
  .put('/kkid/wishlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_wishlist_putQuery,
    response: { 201: 'Success' },
    detail: {
      tags: ['KKid'],
      summary: "Update item on kid's wishlist",
      operationId: 'kkid_wishlist_put',
    },
  })
  .post('/kkid/wishlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_wishlist_postQuery,
    response: { 201: 'Success' },
    detail: {
      tags: ['KKid'],
      summary: "Add item to kid's wishlist",
      operationId: 'kkid_wishlist_post',
    },
  })
  .delete('/kkid/wishlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: KkidModel.kkid_wishlist_deleteQuery,
    response: { 200: 'Success' },
    detail: {
      tags: ['KKid'],
      summary: 'Delete item from wishlist',
      operationId: 'kkid_wishlist_delete',
    },
  })
