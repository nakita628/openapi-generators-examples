import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  ErrorSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceMembershipsSchema,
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
      description: 'Returns the currently logged in user.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'The current user.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "When the request wasn't authenticated.",
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get current user',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/emails',
    describeRoute({
      description:
        "Returns all the authenticated user's email addresses. Both\nconfirmed and unconfirmed.",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error.',
        },
      },
      security: [{ oauth2: ['email'] }, { basic: [] }, { api_key: [] }],
      summary: 'List email addresses for current user',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/emails/:email',
    describeRoute({
      description:
        "Returns details about a specific one of the authenticated user's\nemail addresses.\n\nDetails describe whether the address has been confirmed by the user and\nwhether it is the user's primary address or not.",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error.',
        },
      },
      security: [{ oauth2: ['email'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get an email address for current user',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/permissions/repositories',
    describeRoute({
      description:
        'Returns an object for each repository the caller has explicit access\nto and their effective permission — the highest level of permission the\ncaller has. This does not return public repositories that the user was\nnot granted any specific permission in, and does not distinguish between\nexplicit and implicit privileges.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/user/permissions/repositories\n\n{\n  "pagelen": 10,\n  "values": [\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "nickname": "evzijst",\n        "display_name": "Erik van Zijst",\n        "uuid": "{d301aafa-d676-4ee0-88be-962be7417567}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "bitbucket/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "admin"\n    }\n  ],\n  "page": 1,\n  "size": 1\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nrepository or permission by adding the following query string\nparameters:\n\n* `q=repository.name="geordi"` or `q=permission>"read"`\n* `sort=repository.name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedRepositoryPermissionsSchema)),
            },
          },
          description:
            'Repository permissions for the repositories a caller has explicit access to.',
        },
      },
      security: [{ oauth2: ['account', 'repository'] }, { basic: [] }, { api_key: [] }],
      summary: 'List repository permissions for a user',
      tags: ['Repositories'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/permissions/workspaces',
    describeRoute({
      description:
        'Returns an object for each workspace the caller is a member of, and\ntheir effective role - the highest level of privilege the caller has.\nIf a user is a member of multiple groups with distinct roles, only the\nhighest level is returned.\n\nPermissions can be:\n\n* `owner`\n* `collaborator`\n* `member`\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/user/permissions/workspaces\n\n{\n  "pagelen": 10,\n  "page": 1,\n  "size": 1,\n  "values": [\n    {\n      "type": "workspace_membership",\n      "permission": "owner",\n      "last_accessed": "2019-03-07T12:35:02.900024+00:00",\n      "added_on": "2018-10-11T17:42:02.961424+00:00",\n      "user": {\n        "type": "user",\n        "uuid": "{470c176d-3574-44ea-bb41-89e8638bcca4}",\n        "nickname": "evzijst",\n        "display_name": "Erik van Zijst",\n      },\n      "workspace": {\n        "type": "workspace",\n        "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n        "slug": "bbworkspace1",\n        "name": "Atlassian Bitbucket",\n      }\n    }\n  ]\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nworkspace or permission by adding the following query string parameters:\n\n* `q=workspace.slug="bbworkspace1"` or `q=permission="owner"`\n* `sort=workspace.slug`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedWorkspaceMembershipsSchema)),
            },
          },
          description: 'All of the workspace memberships for the authenticated user.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "The request wasn't authenticated.",
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
      summary: 'List workspaces for the current user',
      tags: ['Workspaces'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
