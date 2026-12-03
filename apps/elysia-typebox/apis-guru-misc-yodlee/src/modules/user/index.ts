import { Elysia, t } from 'elysia'
import {
  NameSchema,
  UpdateUserRegistrationSchema,
  UpdateUserRequestSchema,
  UserAddressSchema,
  UserRegistrationSchema,
  UserRequestSchema,
  UserRequestPreferencesSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    Name: NameSchema,
    UpdateUserRegistration: UpdateUserRegistrationSchema,
    UpdateUserRequest: UpdateUserRequestSchema,
    UserAddress: UserAddressSchema,
    UserRegistration: UserRegistrationSchema,
    UserRequest: UserRequestSchema,
    UserRequestPreferences: UserRequestPreferencesSchema,
  })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Get User Details',
      description:
        'The get user details service is used to get the user profile information and the application preferences set at the time of user registration.<br>',
      operationId: 'getUser',
    },
  })
  .put('/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUserRequest',
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Update User Details',
      description:
        'The update user details service is used to update user details like name, address, currency preference, etc.<br>Currency provided in the input will be respected in the <a href="https://developer.yodlee.com/api-reference#tag/Derived">derived</a> services and the amount fields in the response will be provided in the preferred currency.<br>The HTTP response code is 204 (Success without content). <br>',
      operationId: 'updateUser',
    },
  })
  .get('/user/accessTokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getAccessTokensQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Get Access Tokens',
      description:
        'The Get Access Tokens service is used to retrieve the access tokens for the application id(s) provided.<br>URL in the response can be used to launch the application for which token is requested.<br><br><b>Note:</b> <li>This endpoint is deprecated for customers using the API Key-based authentication and is applicable only to customers who use the SAML-based authentication.<br>',
      operationId: 'getAccessTokens',
    },
  })
  .post('/user/logout', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'User Logout',
      description:
        '<b>Deprecated</b>: This endpoint is deprecated for API Key-based authentication. The user logout service allows the user to log out of the application.<br>The service does not return a response body. The HTTP response code is 204 (Success with no content).<br>',
      operationId: 'userLogout',
    },
  })
  .post('/user/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Register User',
      description:
        'The register user service is used to register a user in Yodlee.<br>The loginName cannot include spaces and must be between 3 and 150 characters.<br>locale passed must be one of the supported locales for the customer. <br>Currency provided in the input will be respected in the derived services and the amount fields in the response will be provided in the preferred currency.<br>userParam is accepted as a body parameter. <br><br><b>Note:</b> <li>The content type has to be passed as application/json for the body parameter.</li>',
      operationId: 'registerUser',
    },
  })
  .post('/user/samlLogin', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.samlLoginQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Saml Login',
      description:
        "The SAML login service is used to authenticate system users with a SAML response.<br>A new user will be created with the input provided if that user isn't already in the system.<br>For existing users, the system will make updates based on changes or new information.<br>When authentication is successful, a user session token is returned.<br><br><b>Note:</b> <li>The content type has to be passed as application/x-www-form-urlencoded. <li>issuer, source and samlResponse should be passed as body parameters.</li>",
      operationId: 'samlLogin',
    },
  })
  .delete('/user/unregister', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Delete User',
      description:
        'The delete user service is used to delete or unregister a user from Yodlee. <br>Once deleted, the information related to the users cannot be retrieved. <br>The HTTP response code is 204 (Success without content)<br>',
      operationId: 'unregister',
    },
  })
