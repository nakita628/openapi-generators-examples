import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  AccountSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceAccessSchema,
  WorkspaceMembershipSchema,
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
      tags: ['Users'],
      description: 'Returns the currently logged in user.',
      summary: 'Get current user',
      responses: {
        '200': {
          description: 'The current user.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
        },
        '401': {
          description: "When the request wasn't authenticated.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/emails',
    describeRoute({
      tags: ['Users'],
      description:
        "Returns all the authenticated user's email addresses. Both\nconfirmed and unconfirmed.",
      summary: 'List email addresses for current user',
      responses: {
        default: {
          description: 'Unexpected error.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['email'] }, { basic: [] }, { api_key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/emails/:email',
    describeRoute({
      tags: ['Users'],
      description:
        "Returns details about a specific one of the authenticated user's\nemail addresses.\n\nDetails describe whether the address has been confirmed by the user and\nwhether it is the user's primary address or not.",
      summary: 'Get an email address for current user',
      responses: {
        default: {
          description: 'Unexpected error.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['email'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces',
    describeRoute({
      tags: ['Workspaces'],
      description:
        'Returns an object for each workspace accessible to the caller. This object\nalso contains details on whether the caller has admin permissions on the workspace\n(`"administrator" = true`) or not (`"administrator" = false`).\n\nQueries support filtering based on administrator permissions,\n[sorting](/cloud/bitbucket/rest/intro/#sorting-query-results) or\n[filtering](/cloud/bitbucket/rest/intro/#filtering) by `slug`. Results can\nbe [paginated](/cloud/bitbucket/rest/intro/#pagination).',
      summary: 'List workspaces for the current user',
      responses: {
        '200': {
          description: 'The list of workspaces accessible by the authenticated user.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedWorkspaceAccessSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 25,
                    page: 1,
                    size: 1,
                    values: [
                      {
                        administrator: true,
                        type: 'workspace_access',
                        workspace: {
                          links: {
                            avatar: {
                              href: 'https://api.bitbucket.org/workspaces/bbworkspace1/avatar/',
                            },
                            self: { href: 'https://api.bitbucket.org/2.0/workspaces/bbworkspace1' },
                          },
                          slug: 'bbworkspace1',
                          type: 'workspace_base',
                          uuid: '{470c176d-3574-44ea-bb41-89e8638bcca4}',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'The request was invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(Type.String()),
          administrator: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces/:workspace/permission',
    describeRoute({
      tags: ['Workspaces'],
      description:
        "Returns the caller's effective role; as in, the highest level of privilege\nthe caller has for the workspace.\nIf the calling user is a member of multiple groups with distinct roles, only the\nhighest level is returned.\n\nPermissions can be:\n\n* `owner`\n* `create-project`\n* `collaborator` (deprecated; see this\n[deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/) for more details)\n* `member`",
      summary: 'Get user permission on a workspace',
      responses: {
        '200': {
          description: 'The user that is part of a workspace.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WorkspaceMembershipSchema)) },
          },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'The requesting user does not have access to the workspace.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces/:workspace/permissions/repositories',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Returns an object for each repository the caller has explicit access to in the\nspecified workspace and their effective permission — the highest level of\npermission the caller has. This does not return public repositories that the\nuser was not granted any specific permission in, and does not distinguish between\nexplicit and implicit privileges.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nrepository or permission by adding the following query string\nparameters:\n\n* `q=repository.name="bits"` or `q=permission>"read"`\n* `sort=repository.name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      summary: 'List repository permissions in a workspace for a user',
      responses: {
        '200': {
          description:
            'The list of repository permissions for the authenticated user in the specified workspace.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedRepositoryPermissionsSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        type: 'repository_permission',
                        user: {
                          type: 'user',
                          nickname: 'jessyeh',
                          display_name: 'Jessica Yeh',
                          uuid: '{d301abfa-d676-4ee0-88be-962ce7443567}',
                        },
                        repository: {
                          type: 'repository',
                          name: 'bits',
                          full_name: 'bitbucket/bits',
                          uuid: '{85d67b4e-571d-44e9-a507-fa476935aa98}',
                        },
                        permission: 'admin',
                      },
                    ],
                    page: 1,
                    size: 1,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'The request was invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'The requesting user does not have access to the workspace.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['account', 'repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
