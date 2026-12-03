import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthorizationSchema,
  AuthorizationsSchema,
  AuthorizationPostRequestSchema,
  AuthorizationUpdateRequestSchema,
  ErrorSchema,
  AuthorizationErrorResponse,
  GeneralServerErrorResponse,
  InternalServerErrorResponse,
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

export const authorizationsHandler = new Hono()
  .get(
    '/authorizations',
    describeRoute({
      operationId: 'GetAuthorizations',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'List authorizations',
      description:
        "Lists authorizations.\n\nTo limit which authorizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all authorizations.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud doesn't expose [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token)\n  values in `GET /api/v2/authorizations` responses;\n  returns `token: redacted` for all authorizations.\n\n#### Required permissions\n\nTo retrieve an authorization, the request must use an API token that has the\nfollowing permissions:\n\n- `read-authorizations`\n- `read-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/latest/security/tokens/view-tokens/)\n",
      responses: {
        '200': {
          description:
            'Success. The response body contains a list of authorizations.\n\nIf the response body is missing authorizations that you expect, check that the API\ntoken used in the request has `read-user` permission for the users (`userID` property value)\nin those authorizations.\n\n#### InfluxDB OSS\n\n- **Warning**: The response body contains authorizations with their\n  [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) values in clear text.\n- If the request uses an  _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_,\n  InfluxDB OSS returns authorizations for all organizations in the instance.\n',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationsSchema)) },
          },
        },
        '400': GeneralServerErrorResponse,
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userID: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          orgID: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorizations',
    describeRoute({
      operationId: 'PostAuthorizations',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Create an authorization',
      description:
        "Creates an authorization and returns the authorization with the\ngenerated API [token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token).\n\nUse this endpoint to create an authorization, which generates an API token\nwith permissions to `read` or `write` to a specific resource or `type` of resource.\nThe API token is the authorization's `token` property value.\n\nTo follow best practices for secure API token generation and retrieval,\nInfluxDB enforces access restrictions on API tokens.\n\n  - InfluxDB allows access to the API token value immediately after the authorization is created.\n  - You can’t change access (read/write) permissions for an API token after it’s created.\n  - Tokens stop working when the user who created the token is deleted.\n\nWe recommend the following for managing your tokens:\n\n  - Create a generic user to create and manage tokens for writing data.\n  - Store your tokens in a secure password vault for future access.\n\n#### Required permissions\n\n- `write-authorizations`\n- `write-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [Create a token](https://docs.influxdata.com/influxdb/latest/security/tokens/create-token/)\n",
      responses: {
        '201': {
          description:
            'Success. The authorization is created. The response body contains the\nauthorization.\n',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationSchema)) },
          },
        },
        '400': GeneralServerErrorResponse,
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AuthorizationPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'GetAuthorizationsID',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Retrieve an authorization',
      description:
        "Retrieves an authorization.\n\nUse this endpoint to retrieve information about an API token, including\nthe token's permissions and the user that the token is scoped to.\n\n#### InfluxDB OSS\n\n- InfluxDB OSS returns\n  [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) values in authorizations.\n- If the request uses an _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_,\n  InfluxDB OSS returns authorizations for all organizations in the instance.\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/latest/security/tokens/view-tokens/)\n",
      externalDocs: {
        url: 'https://docs.influxdata.com/influxdb/latest/security/tokens/view-tokens/',
        description: 'View tokens',
      },
      responses: {
        '200': {
          description: 'Success. The response body contains the authorization.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationSchema)) },
          },
        },
        '400': {
          description: 'Bad request.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: 'The specified resource ID is invalid.\n',
                  value: { code: 'invalid', message: 'id must have a length of 16 bytes' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description: 'Not found.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: "The requested authorization doesn't exist.\n",
                  value: { code: 'not found', message: 'authorization not found' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'DeleteAuthorizationsID',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Delete an authorization',
      description:
        "Deletes an authorization.\n\nUse the endpoint to delete an API token.\n\nIf you want to disable an API token instead of delete it,\n[update the authorization's status to `inactive`](#operation/PatchAuthorizationsID).\n",
      responses: {
        '204': { description: 'Success. The authorization is deleted.' },
        '400': {
          description: 'Bad request.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: 'The specified resource ID is invalid.\n',
                  value: { code: 'invalid', message: 'id must have a length of 16 bytes' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description: 'Not found.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: "The requested authorization doesn't exist.\n",
                  value: { code: 'not found', message: 'authorization not found' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'PatchAuthorizationsID',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Update an API token to be active or inactive',
      description:
        "Updates an authorization.\n\nUse this endpoint to set an API token's status to be _active_ or _inactive_.\nInfluxDB rejects requests that use inactive API tokens.\n",
      responses: {
        '200': {
          description: 'Success. The response body contains the updated authorization.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationSchema)) },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AuthorizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
