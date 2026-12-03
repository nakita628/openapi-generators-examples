import { Elysia, t } from 'elysia'
import {
  AccountResponseSchema,
  AppKeyItemsSchema,
  CreateUserRequestSchema,
  CreatenewappkeyRequestSchema,
  CreatenewappkeyResponseSchema,
  GetappkeysfromaccountSchema,
  LicenseItemsSchema,
  ListRolesResponseSchema,
  ListUsersResponseSchema,
  PagingSchema,
  ProductItemsSchema,
  RoleItemsSchema,
  SiteItemsSchema,
  StoreItemsSchema,
  UpdateappkeyRequestSchema,
  UserItemsSchema,
  VLMErrorSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AccountResponse: AccountResponseSchema,
    AppKeyItems: AppKeyItemsSchema,
    CreateUserRequest: CreateUserRequestSchema,
    CreatenewappkeyRequest: CreatenewappkeyRequestSchema,
    CreatenewappkeyResponse: CreatenewappkeyResponseSchema,
    Getappkeysfromaccount: GetappkeysfromaccountSchema,
    LicenseItems: LicenseItemsSchema,
    ListRolesResponse: ListRolesResponseSchema,
    ListUsersResponse: ListUsersResponseSchema,
    Paging: PagingSchema,
    ProductItems: ProductItemsSchema,
    RoleItems: RoleItemsSchema,
    SiteItems: SiteItemsSchema,
    StoreItems: StoreItemsSchema,
    UpdateappkeyRequest: UpdateappkeyRequestSchema,
    UserItems: UserItemsSchema,
    VLMError: VLMErrorSchema,
  })
  .get('/api/license-manager/site/pvt/logins/list/paged', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetListUsersQuery,
    headers: ApiModel.GetListUsersHeaders,
    response: { 200: 'ListUsersResponse' },
    detail: {
      tags: ['User'],
      summary: 'Get List of Users',
      description:
        'Returns a list of registered users. The response is divided in pages. The query parameter `numItems` defines the number of items in each page, and consequently the amount of pages for the whole list.',
      operationId: 'GetListUsers',
    },
  })
  .get('/api/license-manager/site/pvt/roles/list/paged', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetListRolesQuery,
    headers: ApiModel.GetListRolesHeaders,
    response: { 200: 'ListRolesResponse' },
    detail: {
      tags: ['Roles'],
      summary: 'Get List of Roles',
      description:
        'Returns a list of available roles. The response is divided in pages. The query parameter `numItems` defines the number of items in each page, and consequently the amount of pages for the whole list.',
      operationId: 'GetListRoles',
    },
  })
  .post('/api/license-manager/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUserRequest',
    response: { 200: ApiModel.CreateUserResponse200, 400: ApiModel.CreateUserResponse400 },
    detail: {
      tags: ['User'],
      summary: 'Create User',
      description:
        'Allows you to create a user by providing an email (mandatory) and name (optional). The email must be in a valid format. The success response will contain the generated `userId` for that user.',
      operationId: 'CreateUser',
    },
  })
  .get('/api/license-manager/users/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetUserParams,
    headers: ApiModel.GetUserHeaders,
    response: { 200: ApiModel.GetUserResponse200, 400: ApiModel.GetUserResponse400, 405: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Get User',
      description:
        'Allows you to get a user from the database, using the `userId` as the identifier.',
      operationId: 'GetUser',
    },
  })
  .get('/api/license-manager/users/:userId/roles', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetRolesbyUserParams,
    headers: ApiModel.GetRolesbyUserHeaders,
    response: { 200: ApiModel.GetRolesbyUserResponse200 },
    detail: {
      tags: ['Roles'],
      summary: 'Get Roles by User/appKey',
      description: 'Gets roles of a particular user or application key.',
      operationId: 'GetRolesbyUser',
    },
  })
  .put('/api/license-manager/users/:userId/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PutRolesinUserParams,
    body: ApiModel.PutRolesinUserBody,
    response: {
      204: t.Void(),
      400: ApiModel.PutRolesinUserResponse400,
      500: ApiModel.PutRolesinUserResponse500,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Put Roles in User/appKey',
      description:
        "Allows you to add roles to a particular user or application key by specifying the list of roles' IDs on the request's body.",
      operationId: 'PutRolesinUser',
    },
  })
  .delete('/api/license-manager/users/:userId/roles/:roleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RemoveRolefromUserParams,
    headers: ApiModel.RemoveRolefromUserHeaders,
    response: { 204: t.Void(), 400: ApiModel.RemoveRolefromUserResponse400, 405: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Remove Role from User/appKey',
      description:
        "Allows you to remove a role from a specific user or application key. This method only allows the removal of one role per request. The role's ID must be specified on the request path, not on the request body.\n\r\n\r> Note that a successful response returns a `204` response with an empty body. A deletion on a role or user that does not exist will also return a `204`. Thus, this method should not be used to verify the existence of a specific user or role.",
      operationId: 'RemoveRolefromUser',
    },
  })
  .get('/api/vlm/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AccountResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Get information about account',
      description:
        'Retrieves information from an account, such as company and sponsor user details, stores, and appTokens.\n\r\n\rThis endpoint only accepts requests from the host list designated for that store. If you want to try this request from this portal, be sure to add it to the list. Learn how to add hosts to the list in [How to manage accounts](https://help.vtex.com/en/tutorial/how-to-manage-accounts--tutorials_6285#).',
      operationId: 'GetAccount',
    },
  })
  .get('/api/vlm/account/stores', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.GetByAccountResponse200 },
    detail: {
      tags: ['Store'],
      summary: 'Get Stores',
      description: 'Gets the stores and respective hosts of the account',
      operationId: 'GetByAccount',
    },
  })
  .get('/api/vlm/appkeys', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetappkeysfromaccountHeaders,
    response: { 200: ApiModel.GetappkeysfromaccountResponse200 },
    detail: {
      tags: ['App Keys'],
      summary: 'Get appKeys from account',
      description: 'Gets all application keys from an account.',
      operationId: 'Getappkeysfromaccount',
    },
  })
  .post('/api/vlm/appkeys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatenewappkeyRequest',
    response: { 200: 'CreatenewappkeyResponse' },
    detail: {
      tags: ['App Keys'],
      summary: 'Create new appkey',
      description: 'Creates a new pair of `appKey` and `appToken`.',
      operationId: 'Createnewappkey',
    },
  })
  .put('/api/vlm/appkeys/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateappkeyParams,
    body: 'UpdateappkeyRequest',
    response: { 200: t.Void(), 400: 'VLMError' },
    detail: {
      tags: ['App Keys'],
      summary: 'Update appkey',
      description: 'Activates or deactivates an `appKey` by its ID.',
      operationId: 'Updateappkey',
    },
  })
