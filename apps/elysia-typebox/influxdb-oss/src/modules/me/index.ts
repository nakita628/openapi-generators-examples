import { Elysia, t } from 'elysia'
import { ErrorSchema, PasswordResetBodySchema, UserResponseSchema } from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    Error: ErrorSchema,
    PasswordResetBody: PasswordResetBodySchema,
    UserResponse: UserResponseSchema,
  })
  .get('/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MeModel.GetMeHeaders,
    response: {
      200: 'UserResponse',
      401: MeModel.GetMeResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve the currently authenticated user',
      operationId: 'GetMe',
    },
  })
  .put('/me/password', ({ headers, cookie, body }) => { throw new Error('Not implemented') }, {
    headers: MeModel.PutMePasswordHeaders,
    cookie: MeModel.PutMePasswordCookie,
    body: 'PasswordResetBody',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: MeModel.PutMePasswordResponse401,
      default: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a password',
      description:
        'Updates the password for the signed-in [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\n\nThis endpoint represents the third step in the following three-step process to let a\nuser with a user session update their password:\n  1. Pass the user\'s [Basic authentication credentials](#section/Authentication/BasicAuthentication) to the `POST /api/v2/signin`\n     endpoint to create a user session and generate a session cookie.\n  2. From the response in the first step, extract the session cookie (`Set-Cookie`) header.\n  3. Pass the following in a request to the `PUT /api/v2/me/password` endpoint:\n     - The `Set-Cookie` header from the second step\n     - The `Authorization Basic` header with the user\'s _Basic authentication_ credentials\n     - `{"password": "NEW_PASSWORD"}` in the request body\n\n#### InfluxDB Cloud\n\n- Doesn\'t let you manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update your password.\n\n#### Related endpoints\n\n- [Signin](#tag/Signin)\n- [Signout](#tag/Signout)\n- [Users](#tag/Users)\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n',
      operationId: 'PutMePassword',
      security: [{ BasicAuthentication: [] }],
    },
  })
