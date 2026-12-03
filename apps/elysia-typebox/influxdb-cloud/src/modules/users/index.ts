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
        "Lists [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\nTo limit which users are returned, pass query parameters in your request.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud doesn't allow listing all users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions for InfluxDB Cloud\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| List all users | Operator token | InfluxData internal use only |\n| List a specific user | `read-users` or `read-user USER_ID` |\n\n*`USER_ID`* is the ID of the user that you want to retrieve.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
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
        "(InfluxData internal use only)\n\nCreates and returns a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user)\nthat can access InfluxDB.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud Doesn't let you manage users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions for InfluxDB Cloud\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Create user | Operator token | InfluxData internal use only |\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
      operationId: 'PostUsers',
    },
  })
  .get('/users/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUsersIDParams,
    headers: UsersModel.GetUsersIDHeaders,
    response: { 200: 'UserResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve a user',
      description:
        'Retrieves a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n',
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
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        "(InfluxData internal use only)\n\nDeletes a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\nFor security purposes, once an InfluxDB user account is deleted from an\norganization, the user (and their token) cannot be reactivated.\n\n#### InfluxDB Cloud\n\n- Doesn't let you manage users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Delete user | Operator token | InfluxData internal use only |\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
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
        "(InfluxData internal use only)\n\nUpdates a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) and returns the user.\n\n#### InfluxDB Cloud\n\n- Doesn't let you manage users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions for InfluxDB Cloud\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Update user | Operator token | InfluxData internal use only |\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
      operationId: 'PatchUsersID',
    },
  })
