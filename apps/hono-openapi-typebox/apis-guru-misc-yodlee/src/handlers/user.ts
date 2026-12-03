import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UpdateUserRequestSchema,
  UserAccessTokensResponseSchema,
  UserDetailResponseSchema,
  UserRequestSchema,
  UserResponseSchema,
  YodleeErrorSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const userHandler = new Hono()
  .get(
    '/user',
    describeRoute({
      deprecated: false,
      description:
        'The get user details service is used to get the user profile information and the application preferences set at the time of user registration.<br>',
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(UserDetailResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get User Details',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    describeRoute({
      deprecated: false,
      description:
        'The update user details service is used to update user details like name, address, currency preference, etc.<br>Currency provided in the input will be respected in the <a href="https://developer.yodlee.com/api-reference#tag/Derived">derived</a> services and the amount fields in the response will be provided in the preferred currency.<br>The HTTP response code is 204 (Success without content). <br>',
      operationId: 'updateUser',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Update User Details',
      tags: ['User'],
    }),
    validator('json', toStandardSchemaV1(UpdateUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/accessTokens',
    describeRoute({
      deprecated: false,
      description:
        'The Get Access Tokens service is used to retrieve the access tokens for the application id(s) provided.<br>URL in the response can be used to launch the application for which token is requested.<br><br><b>Note:</b> <li>This endpoint is deprecated for customers using the API Key-based authentication and is applicable only to customers who use the SAML-based authentication.<br>',
      operationId: 'getAccessTokens',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(UserAccessTokensResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Access Tokens',
      tags: ['User'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ appIds: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/logout',
    describeRoute({
      deprecated: false,
      description:
        '<b>Deprecated</b>: This endpoint is deprecated for API Key-based authentication. The user logout service allows the user to log out of the application.<br>The service does not return a response body. The HTTP response code is 204 (Success with no content).<br>',
      operationId: 'userLogout',
      responses: {
        '204': { content: {}, description: 'Logout successful' },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'User Logout',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/register',
    describeRoute({
      deprecated: false,
      description:
        'The register user service is used to register a user in Yodlee.<br>The loginName cannot include spaces and must be between 3 and 150 characters.<br>locale passed must be one of the supported locales for the customer. <br>Currency provided in the input will be respected in the derived services and the amount fields in the response will be provided in the preferred currency.<br>userParam is accepted as a body parameter. <br><br><b>Note:</b> <li>The content type has to be passed as application/json for the body parameter.</li>',
      operationId: 'registerUser',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(UserResponseSchema)),
            },
          },
          description: 'Login Successful',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y800 : Invalid value for loginName<br>Y800 : Invalid value for email<br>Y801 : Invalid length for loginName<br>',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Register User',
      tags: ['User'],
    }),
    validator('json', toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/samlLogin',
    describeRoute({
      deprecated: false,
      description:
        "The SAML login service is used to authenticate system users with a SAML response.<br>A new user will be created with the input provided if that user isn't already in the system.<br>For existing users, the system will make updates based on changes or new information.<br>When authentication is successful, a user session token is returned.<br><br><b>Note:</b> <li>The content type has to be passed as application/x-www-form-urlencoded. <li>issuer, source and samlResponse should be passed as body parameters.</li>",
      operationId: 'samlLogin',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(UserResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description: 'Y013 : Invalid value for samlResponse<br>Y013 : Invalid value for issuer',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Saml Login',
      tags: ['User'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          issuer: Type.String(),
          samlResponse: Type.String(),
          source: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/unregister',
    describeRoute({
      deprecated: false,
      description:
        'The delete user service is used to delete or unregister a user from Yodlee. <br>Once deleted, the information related to the users cannot be retrieved. <br>The HTTP response code is 204 (Success without content)<br>',
      operationId: 'unregister',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Delete User',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
