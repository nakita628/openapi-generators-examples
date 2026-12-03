import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z.array(RbacRoleCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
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
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        archived: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'base_role_type',
                'creation_time',
                'description',
                'is_standard_role',
                'modified_at',
                'name',
                'offset',
                'path',
                'permissions',
                'permissions.allowed_guest_invites',
                'permissions.assign_roles',
                'permissions.create_and_edit_ai_automations',
                'permissions.create_and_edit_ai_teammates',
                'permissions.create_app_authorization',
                'permissions.create_global_custom_fields',
                'permissions.create_goal',
                'permissions.create_pat_authorization',
                'permissions.create_portfolio',
                'permissions.create_project',
                'permissions.create_read_only_link',
                'permissions.create_team',
                'permissions.download_mobile_attachments',
                'permissions.export_project_data',
                'permissions.import_data',
                'permissions.manage_roles',
                'permissions.proactive_ai',
                'permissions.share_goal_with_domain',
                'permissions.share_portfolios_with_org',
                'permissions.share_teams_with_org',
                'permissions.standard_ai',
                'permissions.task_deletion_policy',
                'permissions.upload_attachments',
                'permissions.view_public_teams',
                'permissions.view_shared_with_org_portfolios',
                'permissions.view_shared_with_org_projects',
                'permissions.view_shared_with_org_tasks',
                'uri',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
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
              schema: resolver(z.object({ data: RbacRoleResponseSchema.exactOptional() })),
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
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'base_role_type',
                'creation_time',
                'description',
                'is_standard_role',
                'modified_at',
                'name',
                'permissions',
                'permissions.allowed_guest_invites',
                'permissions.assign_roles',
                'permissions.create_and_edit_ai_automations',
                'permissions.create_and_edit_ai_teammates',
                'permissions.create_app_authorization',
                'permissions.create_global_custom_fields',
                'permissions.create_goal',
                'permissions.create_pat_authorization',
                'permissions.create_portfolio',
                'permissions.create_project',
                'permissions.create_read_only_link',
                'permissions.create_team',
                'permissions.download_mobile_attachments',
                'permissions.export_project_data',
                'permissions.import_data',
                'permissions.manage_roles',
                'permissions.proactive_ai',
                'permissions.share_goal_with_domain',
                'permissions.share_portfolios_with_org',
                'permissions.share_teams_with_org',
                'permissions.standard_ai',
                'permissions.task_deletion_policy',
                'permissions.upload_attachments',
                'permissions.view_public_teams',
                'permissions.view_shared_with_org_portfolios',
                'permissions.view_shared_with_org_projects',
                'permissions.view_shared_with_org_tasks',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: RbacRoleRequestSchema.exactOptional() })),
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
              schema: resolver(z.object({ data: RbacRoleResponseSchema.exactOptional() })),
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
    validator('param', z.object({ role_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'base_role_type',
                'creation_time',
                'description',
                'is_standard_role',
                'modified_at',
                'name',
                'permissions',
                'permissions.allowed_guest_invites',
                'permissions.assign_roles',
                'permissions.create_and_edit_ai_automations',
                'permissions.create_and_edit_ai_teammates',
                'permissions.create_app_authorization',
                'permissions.create_global_custom_fields',
                'permissions.create_goal',
                'permissions.create_pat_authorization',
                'permissions.create_portfolio',
                'permissions.create_project',
                'permissions.create_read_only_link',
                'permissions.create_team',
                'permissions.download_mobile_attachments',
                'permissions.export_project_data',
                'permissions.import_data',
                'permissions.manage_roles',
                'permissions.proactive_ai',
                'permissions.share_goal_with_domain',
                'permissions.share_portfolios_with_org',
                'permissions.share_teams_with_org',
                'permissions.standard_ai',
                'permissions.task_deletion_policy',
                'permissions.upload_attachments',
                'permissions.view_public_teams',
                'permissions.view_shared_with_org_portfolios',
                'permissions.view_shared_with_org_projects',
                'permissions.view_shared_with_org_tasks',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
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
              schema: resolver(z.object({ data: RbacRoleResponseSchema.exactOptional() })),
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
    validator('param', z.object({ role_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'base_role_type',
                'creation_time',
                'description',
                'is_standard_role',
                'modified_at',
                'name',
                'permissions',
                'permissions.allowed_guest_invites',
                'permissions.assign_roles',
                'permissions.create_and_edit_ai_automations',
                'permissions.create_and_edit_ai_teammates',
                'permissions.create_app_authorization',
                'permissions.create_global_custom_fields',
                'permissions.create_goal',
                'permissions.create_pat_authorization',
                'permissions.create_portfolio',
                'permissions.create_project',
                'permissions.create_read_only_link',
                'permissions.create_team',
                'permissions.download_mobile_attachments',
                'permissions.export_project_data',
                'permissions.import_data',
                'permissions.manage_roles',
                'permissions.proactive_ai',
                'permissions.share_goal_with_domain',
                'permissions.share_portfolios_with_org',
                'permissions.share_teams_with_org',
                'permissions.standard_ai',
                'permissions.task_deletion_policy',
                'permissions.upload_attachments',
                'permissions.view_public_teams',
                'permissions.view_shared_with_org_portfolios',
                'permissions.view_shared_with_org_projects',
                'permissions.view_shared_with_org_tasks',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: RbacRoleUpdateRequestSchema.exactOptional() })),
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
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
    validator('param', z.object({ role_gid: z.string() })),
    validator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
