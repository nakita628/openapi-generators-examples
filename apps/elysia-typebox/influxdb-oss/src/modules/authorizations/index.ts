import { Elysia, t } from 'elysia'
import {
  AuthorizationSchema,
  AuthorizationPostRequestSchema,
  AuthorizationUpdateRequestSchema,
  AuthorizationsSchema,
  ErrorSchema,
  LinkSchema,
  LinksSchema,
  PermissionSchema,
  ResourceSchema,
} from '../../components/schemas'
import { AuthorizationsModel } from './model'

export const authorizations = new Elysia()
  .model({
    Authorization: AuthorizationSchema,
    AuthorizationPostRequest: AuthorizationPostRequestSchema,
    AuthorizationUpdateRequest: AuthorizationUpdateRequestSchema,
    Authorizations: AuthorizationsSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    Permission: PermissionSchema,
    Resource: ResourceSchema,
  })
  .get('/authorizations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AuthorizationsModel.GetAuthorizationsQuery,
    headers: AuthorizationsModel.GetAuthorizationsHeaders,
    response: {
      200: 'Authorizations',
      400: 'Error',
      401: AuthorizationsModel.GetAuthorizationsResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'List authorizations',
      description:
        "Lists authorizations.\n\nTo limit which authorizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all authorizations.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud doesn't expose [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token)\n  values in `GET /api/v2/authorizations` responses;\n  returns `token: redacted` for all authorizations.\n\n#### Required permissions\n\nTo retrieve an authorization, the request must use an API token that has the\nfollowing permissions:\n\n- `read-authorizations`\n- `read-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/latest/security/tokens/view-tokens/)\n",
      operationId: 'GetAuthorizations',
    },
  })
  .post('/authorizations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuthorizationsModel.PostAuthorizationsHeaders,
    body: 'AuthorizationPostRequest',
    response: {
      201: 'Authorization',
      400: 'Error',
      401: AuthorizationsModel.PostAuthorizationsResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Create an authorization',
      description:
        "Creates an authorization and returns the authorization with the\ngenerated API [token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token).\n\nUse this endpoint to create an authorization, which generates an API token\nwith permissions to `read` or `write` to a specific resource or `type` of resource.\nThe API token is the authorization's `token` property value.\n\nTo follow best practices for secure API token generation and retrieval,\nInfluxDB enforces access restrictions on API tokens.\n\n  - InfluxDB allows access to the API token value immediately after the authorization is created.\n  - You can’t change access (read/write) permissions for an API token after it’s created.\n  - Tokens stop working when the user who created the token is deleted.\n\nWe recommend the following for managing your tokens:\n\n  - Create a generic user to create and manage tokens for writing data.\n  - Store your tokens in a secure password vault for future access.\n\n#### Required permissions\n\n- `write-authorizations`\n- `write-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [Create a token](https://docs.influxdata.com/influxdb/latest/security/tokens/create-token/)\n",
      operationId: 'PostAuthorizations',
    },
  })
  .get('/authorizations/:authID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthorizationsModel.GetAuthorizationsIDParams,
    headers: AuthorizationsModel.GetAuthorizationsIDHeaders,
    response: {
      200: 'Authorization',
      400: 'Error',
      401: AuthorizationsModel.GetAuthorizationsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Retrieve an authorization',
      description:
        "Retrieves an authorization.\n\nUse this endpoint to retrieve information about an API token, including\nthe token's permissions and the user that the token is scoped to.\n\n#### InfluxDB OSS\n\n- InfluxDB OSS returns\n  [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) values in authorizations.\n- If the request uses an _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_,\n  InfluxDB OSS returns authorizations for all organizations in the instance.\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/latest/security/tokens/view-tokens/)\n",
      operationId: 'GetAuthorizationsID',
    },
  })
  .delete('/authorizations/:authID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthorizationsModel.DeleteAuthorizationsIDParams,
    headers: AuthorizationsModel.DeleteAuthorizationsIDHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: AuthorizationsModel.DeleteAuthorizationsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Delete an authorization',
      description:
        "Deletes an authorization.\n\nUse the endpoint to delete an API token.\n\nIf you want to disable an API token instead of delete it,\n[update the authorization's status to `inactive`](#operation/PatchAuthorizationsID).\n",
      operationId: 'DeleteAuthorizationsID',
    },
  })
  .patch('/authorizations/:authID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuthorizationsModel.PatchAuthorizationsIDParams,
    headers: AuthorizationsModel.PatchAuthorizationsIDHeaders,
    body: 'AuthorizationUpdateRequest',
    response: { 200: 'Authorization', default: 'Error' },
    detail: {
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Update an API token to be active or inactive',
      description:
        "Updates an authorization.\n\nUse this endpoint to set an API token's status to be _active_ or _inactive_.\nInfluxDB rejects requests that use inactive API tokens.\n",
      operationId: 'PatchAuthorizationsID',
    },
  })
