import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { SigninModel } from './model'

export const signin = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/signin', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SigninModel.PostSigninHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', default: 'Error' },
    detail: {
      tags: ['Security and access endpoints', 'Signin'],
      summary: 'Create a user session.',
      description:
        "Authenticates [Basic authentication credentials](#section/Authentication/BasicAuthentication)\nfor a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user),\nand then, if successful, generates a user session.\n\nTo authenticate a user, pass the HTTP `Authorization` header with the\n`Basic` scheme and the base64-encoded username and password.\nFor syntax and more information, see [Basic Authentication](#section/Authentication/BasicAuthentication) for\nsyntax and more information.\n\nIf authentication is successful, InfluxDB creates a new session for the user\nand then returns the session cookie in the `Set-Cookie` response header.\n\nInfluxDB stores user sessions in memory only.\nThey expire within ten minutes and during restarts of the InfluxDB instance.\n\n#### User sessions with authorizations\n\n- In InfluxDB Cloud, a user session inherits all the user's permissions for\n  the organization.\n- In InfluxDB OSS, a user session inherits all the user's permissions for all\n  the organizations that the user belongs to.\n\n#### Related endpoints\n\n- [Signout](#tag/Signout)\n",
      operationId: 'PostSignin',
      security: [{ BasicAuthentication: [] }],
    },
  })
