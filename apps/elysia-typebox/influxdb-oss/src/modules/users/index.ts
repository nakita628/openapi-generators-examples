import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  PasswordResetBodySchema,
  UserSchema,
  UserResponseSchema,
  UsersSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Error: ErrorSchema,
    PasswordResetBody: PasswordResetBodySchema,
    User: UserSchema,
    UserResponse: UserResponseSchema,
    Users: UsersSchema,
  })
  .put('/users/:userID/password', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PutUsersIDPasswordParams,
    headers: UsersModel.PutUsersIDPasswordHeaders,
    body: 'PasswordResetBody',
    response: { 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Security and access endpoints', 'Users'],
      summary: 'Update a password',
      description:
        "Updates a user password.\n\nUse this endpoint to let a user authenticate with\n[Basic authentication credentials](#section/Authentication/BasicAuthentication)\nand set a new password.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update a password.\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n",
      operationId: 'PutUsersIDPassword',
      security: [{ BasicAuthentication: [] }],
    },
  })
  .post('/users/:userID/password', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PostUsersIDPasswordParams,
    headers: UsersModel.PostUsersIDPasswordHeaders,
    body: 'PasswordResetBody',
    response: { 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Security and access endpoints', 'Users'],
      summary: 'Update a password',
      description:
        "Updates a user password.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update a password.\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n",
      operationId: 'PostUsersIDPassword',
    },
  })
  .get('/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UsersModel.GetUsersQuery,
    headers: UsersModel.GetUsersHeaders,
    response: { 200: 'Users', 401: 'Error', 422: 'Error', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['Security and access endpoints', 'Users'],
      summary: 'List users',
      description:
        'Lists [users](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\nDefault limit is `20`.\n\nTo limit which users are returned, pass query parameters in your request.\n\n#### Required permissions for InfluxDB OSS\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| List all users | _[Operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_  | |\n| List a specific user | `read-users` or `read-user USER_ID` | |\n\n*`USER_ID`* is the ID of the user that you want to retrieve.\n\n#### Related guides\n\n- [View users](https://docs.influxdata.com/influxdb/latest/users/view-users/).\n',
      operationId: 'GetUsers',
    },
  })
  .post('/users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.PostUsersHeaders,
    body: 'User',
    response: { 201: 'UserResponse', 401: 'Error', 422: 'Error', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Create a user',
      description:
        'Creates a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that can access InfluxDB.\nReturns the user.\n\nUse this endpoint to create a user that can sign in to start a user session\nthrough one of the following interfaces:\n\n  - InfluxDB UI\n  - `/api/v2/signin` InfluxDB API endpoint\n  - InfluxDB CLI\n\nThis endpoint represents the first two steps in a four-step process to allow a user\nto authenticate with a username and password, and then access data in an organization:\n\n  1. Create a user: send a `POST` request to `POST /api/v2/users`. The `name` property is required.\n  2. Extract the user ID (`id` property) value from the API response for _step 1_.\n  3. Create an authorization (and API token) for the user: send a `POST` request to [`POST /api/v2/authorizations`](#operation/PostAuthorizations), passing the user ID (`id`) from _step 2_.\n  4. Create a password for the user: send a `POST` request to [`POST /api/v2/users/USER_ID/password`](#operation/PostUsersIDPassword), passing the user ID from _step 2_.\n\n#### Required permissions\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Create a user | _[Operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_  | |\n\n#### Related guides\n\n- [Create a user](https://docs.influxdata.com/influxdb/latest/users/create-user/)\n- [Create an API token scoped to a user](https://docs.influxdata.com/influxdb/latest/security/tokens/create-token/#create-a-token-scoped-to-a-user)\n',
      operationId: 'PostUsers',
    },
  })
  .get('/users/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUsersIDParams,
    headers: UsersModel.GetUsersIDHeaders,
    response: { 200: 'UserResponse', default: 'Error' },
    detail: {
      tags: ['Security and access endpoints', 'Users'],
      summary: 'Retrieve a user',
      description:
        'Retrieves a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/organizations/users/)\n',
      operationId: 'GetUsersID',
    },
  })
  .delete('/users/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUsersIDParams,
    headers: UsersModel.DeleteUsersIDHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: UsersModel.DeleteUsersIDResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Deletes a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\n\n#### Required permissions\n\n| Action      | Permission required |\n|:------------|:-----------------------------------------------|\n| Delete a user | `write-users` or `write-user USER_ID` |\n\n*`USER_ID`* is the ID of the user that you want to delete.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/organizations/users/)\n',
      operationId: 'DeleteUsersID',
    },
  })
  .patch('/users/:userID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PatchUsersIDParams,
    headers: UsersModel.PatchUsersIDHeaders,
    body: 'User',
    response: {
      200: 'UserResponse',
      400: 'Error',
      401: UsersModel.PatchUsersIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'Updates a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) and returns the user.\n\n#### Required permissions\n\n| Action      | Permission required |\n|:------------|:-----------------------------------------------|\n| Update a user | `write-users` or `write-user USER_ID` |\n\n*`USER_ID`* is the ID of the user that you want to update.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/organizations/users/)\n',
      operationId: 'PatchUsersID',
    },
  })
