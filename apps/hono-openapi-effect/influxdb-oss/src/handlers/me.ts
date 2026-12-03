import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UserResponseSchema,
  ErrorSchema,
  PasswordResetBodySchema,
  AuthorizationErrorResponse,
  GeneralServerErrorResponse,
  InternalServerErrorResponse,
} from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      operationId: 'GetMe',
      tags: ['Users'],
      summary: 'Retrieve the currently authenticated user',
      responses: {
        '200': {
          description: 'Success. The response body contains the currently authenticated user.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
        },
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/password',
    describeRoute({
      operationId: 'PutMePassword',
      tags: ['Users'],
      summary: 'Update a password',
      description:
        'Updates the password for the signed-in [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\n\nThis endpoint represents the third step in the following three-step process to let a\nuser with a user session update their password:\n  1. Pass the user\'s [Basic authentication credentials](#section/Authentication/BasicAuthentication) to the `POST /api/v2/signin`\n     endpoint to create a user session and generate a session cookie.\n  2. From the response in the first step, extract the session cookie (`Set-Cookie`) header.\n  3. Pass the following in a request to the `PUT /api/v2/me/password` endpoint:\n     - The `Set-Cookie` header from the second step\n     - The `Authorization Basic` header with the user\'s _Basic authentication_ credentials\n     - `{"password": "NEW_PASSWORD"}` in the request body\n\n#### InfluxDB Cloud\n\n- Doesn\'t let you manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update your password.\n\n#### Related endpoints\n\n- [Signin](#tag/Signin)\n- [Signout](#tag/Signout)\n- [Users](#tag/Users)\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n',
      security: [{ BasicAuthentication: [] }],
      responses: {
        '204': { description: 'Success. The password is updated.' },
        '400': {
          description:
            "Bad request.\n\n#### InfluxDB Cloud\n\n- Doesn't let you manage user passwords through the API; always responds with this status.\n\n#### InfluxDB OSS\n\n- Doesn't understand a value passed in the request.\n",
        },
        '401': AuthorizationErrorResponse,
        default: {
          description: 'Unsuccessful authentication',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'cookie',
      Schema.toStandardSchemaV1(Schema.Struct({ 'influxdb-oss-session': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PasswordResetBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
