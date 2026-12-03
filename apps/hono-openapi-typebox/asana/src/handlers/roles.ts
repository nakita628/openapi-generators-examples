import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  NextPageSchema,
  RbacRoleCompactSchema,
  RbacRoleResponseSchema,
  RbacRoleRequestSchema,
  RbacRoleUpdateRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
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

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      summary: 'Get multiple roles',
      description:
        '<b>Required scope: </b><code>roles:read</code>\n\nReturns all RBAC roles for a workspace.',
      tags: ['Roles'],
      operationId: 'getRoles',
      responses: {
        '200': {
          description: 'Successfully retrieved roles.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(RbacRoleCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          workspace: Type.String(),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('base_role_type'),
                Type.Literal('creation_time'),
                Type.Literal('description'),
                Type.Literal('is_standard_role'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('permissions'),
                Type.Literal('permissions.allowed_guest_invites'),
                Type.Literal('permissions.assign_roles'),
                Type.Literal('permissions.create_and_edit_ai_automations'),
                Type.Literal('permissions.create_and_edit_ai_teammates'),
                Type.Literal('permissions.create_app_authorization'),
                Type.Literal('permissions.create_global_custom_fields'),
                Type.Literal('permissions.create_goal'),
                Type.Literal('permissions.create_pat_authorization'),
                Type.Literal('permissions.create_portfolio'),
                Type.Literal('permissions.create_project'),
                Type.Literal('permissions.create_read_only_link'),
                Type.Literal('permissions.create_team'),
                Type.Literal('permissions.download_mobile_attachments'),
                Type.Literal('permissions.export_project_data'),
                Type.Literal('permissions.import_data'),
                Type.Literal('permissions.manage_roles'),
                Type.Literal('permissions.proactive_ai'),
                Type.Literal('permissions.share_goal_with_domain'),
                Type.Literal('permissions.share_portfolios_with_org'),
                Type.Literal('permissions.share_teams_with_org'),
                Type.Literal('permissions.standard_ai'),
                Type.Literal('permissions.task_deletion_policy'),
                Type.Literal('permissions.upload_attachments'),
                Type.Literal('permissions.view_public_teams'),
                Type.Literal('permissions.view_shared_with_org_portfolios'),
                Type.Literal('permissions.view_shared_with_org_projects'),
                Type.Literal('permissions.view_shared_with_org_tasks'),
                Type.Literal('uri'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    describeRoute({
      summary: 'Create a role',
      description:
        '<b>Required scope: </b><code>roles:write</code>\n\nCreates a new RBAC role in the workspace.',
      tags: ['Roles'],
      operationId: 'createRole',
      responses: {
        '201': {
          description: 'Successfully created a new role.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(RbacRoleResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:write'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('base_role_type'),
                Type.Literal('creation_time'),
                Type.Literal('description'),
                Type.Literal('is_standard_role'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('permissions'),
                Type.Literal('permissions.allowed_guest_invites'),
                Type.Literal('permissions.assign_roles'),
                Type.Literal('permissions.create_and_edit_ai_automations'),
                Type.Literal('permissions.create_and_edit_ai_teammates'),
                Type.Literal('permissions.create_app_authorization'),
                Type.Literal('permissions.create_global_custom_fields'),
                Type.Literal('permissions.create_goal'),
                Type.Literal('permissions.create_pat_authorization'),
                Type.Literal('permissions.create_portfolio'),
                Type.Literal('permissions.create_project'),
                Type.Literal('permissions.create_read_only_link'),
                Type.Literal('permissions.create_team'),
                Type.Literal('permissions.download_mobile_attachments'),
                Type.Literal('permissions.export_project_data'),
                Type.Literal('permissions.import_data'),
                Type.Literal('permissions.manage_roles'),
                Type.Literal('permissions.proactive_ai'),
                Type.Literal('permissions.share_goal_with_domain'),
                Type.Literal('permissions.share_portfolios_with_org'),
                Type.Literal('permissions.share_teams_with_org'),
                Type.Literal('permissions.standard_ai'),
                Type.Literal('permissions.task_deletion_policy'),
                Type.Literal('permissions.upload_attachments'),
                Type.Literal('permissions.view_public_teams'),
                Type.Literal('permissions.view_shared_with_org_portfolios'),
                Type.Literal('permissions.view_shared_with_org_projects'),
                Type.Literal('permissions.view_shared_with_org_tasks'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(RbacRoleRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_gid',
    describeRoute({
      summary: 'Get a role',
      description:
        '<b>Required scope: </b><code>roles:read</code>\n\nReturns the complete role record for a single role.',
      tags: ['Roles'],
      operationId: 'getRole',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested role.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(RbacRoleResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('base_role_type'),
                Type.Literal('creation_time'),
                Type.Literal('description'),
                Type.Literal('is_standard_role'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('permissions'),
                Type.Literal('permissions.allowed_guest_invites'),
                Type.Literal('permissions.assign_roles'),
                Type.Literal('permissions.create_and_edit_ai_automations'),
                Type.Literal('permissions.create_and_edit_ai_teammates'),
                Type.Literal('permissions.create_app_authorization'),
                Type.Literal('permissions.create_global_custom_fields'),
                Type.Literal('permissions.create_goal'),
                Type.Literal('permissions.create_pat_authorization'),
                Type.Literal('permissions.create_portfolio'),
                Type.Literal('permissions.create_project'),
                Type.Literal('permissions.create_read_only_link'),
                Type.Literal('permissions.create_team'),
                Type.Literal('permissions.download_mobile_attachments'),
                Type.Literal('permissions.export_project_data'),
                Type.Literal('permissions.import_data'),
                Type.Literal('permissions.manage_roles'),
                Type.Literal('permissions.proactive_ai'),
                Type.Literal('permissions.share_goal_with_domain'),
                Type.Literal('permissions.share_portfolios_with_org'),
                Type.Literal('permissions.share_teams_with_org'),
                Type.Literal('permissions.standard_ai'),
                Type.Literal('permissions.task_deletion_policy'),
                Type.Literal('permissions.upload_attachments'),
                Type.Literal('permissions.view_public_teams'),
                Type.Literal('permissions.view_shared_with_org_portfolios'),
                Type.Literal('permissions.view_shared_with_org_projects'),
                Type.Literal('permissions.view_shared_with_org_tasks'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/roles/:role_gid',
    describeRoute({
      summary: 'Update a role',
      description:
        '<b>Required scope: </b><code>roles:write</code>\n\nUpdates a role in a workspace.',
      tags: ['Roles'],
      operationId: 'updateRole',
      responses: {
        '200': {
          description: 'Successfully updated the role.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(RbacRoleResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('base_role_type'),
                Type.Literal('creation_time'),
                Type.Literal('description'),
                Type.Literal('is_standard_role'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('permissions'),
                Type.Literal('permissions.allowed_guest_invites'),
                Type.Literal('permissions.assign_roles'),
                Type.Literal('permissions.create_and_edit_ai_automations'),
                Type.Literal('permissions.create_and_edit_ai_teammates'),
                Type.Literal('permissions.create_app_authorization'),
                Type.Literal('permissions.create_global_custom_fields'),
                Type.Literal('permissions.create_goal'),
                Type.Literal('permissions.create_pat_authorization'),
                Type.Literal('permissions.create_portfolio'),
                Type.Literal('permissions.create_project'),
                Type.Literal('permissions.create_read_only_link'),
                Type.Literal('permissions.create_team'),
                Type.Literal('permissions.download_mobile_attachments'),
                Type.Literal('permissions.export_project_data'),
                Type.Literal('permissions.import_data'),
                Type.Literal('permissions.manage_roles'),
                Type.Literal('permissions.proactive_ai'),
                Type.Literal('permissions.share_goal_with_domain'),
                Type.Literal('permissions.share_portfolios_with_org'),
                Type.Literal('permissions.share_teams_with_org'),
                Type.Literal('permissions.standard_ai'),
                Type.Literal('permissions.task_deletion_policy'),
                Type.Literal('permissions.upload_attachments'),
                Type.Literal('permissions.view_public_teams'),
                Type.Literal('permissions.view_shared_with_org_portfolios'),
                Type.Literal('permissions.view_shared_with_org_projects'),
                Type.Literal('permissions.view_shared_with_org_tasks'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(RbacRoleUpdateRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_gid',
    describeRoute({
      summary: 'Delete a role',
      description:
        '<b>Required scope: </b><code>roles:delete</code>\n\nDeletes a role from a workspace.',
      tags: ['Roles'],
      operationId: 'deleteRole',
      responses: {
        '200': {
          description: 'Successfully deleted the specified role.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:delete'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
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
