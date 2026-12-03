import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AsanaNamedResourceSchema,
  MarkNotificationsRequestSchema,
  MarkNotificationsResponseSchema,
  NextPageSchema,
  NotificationResponseSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserCompactSchema,
  UserUpdateRequestSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  WorkspaceMembershipCompactSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:user_gid/notifications',
    describeRoute({
      summary: 'Get notifications for a user',
      description:
        '<b>Required scope: </b><code>notifications:read</code>\n\nReturns a paginated collection of active, unarchived notifications for the current user in newest-first Inbox order. A user may only list their own notifications. The default page size is 50 notifications.',
      tags: ['Notifications'],
      operationId: 'getNotificationsForUser',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested notifications.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(NotificationResponseSchema).exactOptional(),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['notifications:read'] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        workspace: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'created_by',
                'created_by.name',
                'is_read',
                'offset',
                'path',
                'priority_classification',
                'story',
                'story_resource_subtype',
                'uri',
                'work_objects',
                'work_objects.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_gid/notifications/markRead',
    describeRoute({
      summary: 'Mark notifications as read',
      description:
        "<b>Required scope: </b><code>notifications:write</code>\n\nMarks only the given notifications as read for the authenticated user. A user may only mark their own notifications. GIDs that don't exist, don't belong to the caller, or have been deleted are reported in failed_gids rather than failing the whole request.",
      tags: ['Notifications'],
      operationId: 'markNotificationsReadForUser',
      responses: {
        '200': {
          description:
            'Successfully processed the request. Check failed_gids for any notifications that could not be updated.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: MarkNotificationsResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['notifications:write'] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('failed_gids')),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: MarkNotificationsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_gid/notifications/markUnread',
    describeRoute({
      summary: 'Mark notifications as unread',
      description:
        "<b>Required scope: </b><code>notifications:write</code>\n\nMarks only the given notifications as unread for the authenticated user. A notification that is archived is also unarchived and moves to the top of Inbox, matching the Inbox UI's unarchive action. Notifications already in Inbox keep their existing position. A user may only mark their own notifications. GIDs that don't exist, don't belong to the caller, or have been deleted are reported in failed_gids rather than failing the whole request.",
      tags: ['Notifications'],
      operationId: 'markNotificationsUnreadForUser',
      responses: {
        '200': {
          description:
            'Successfully processed the request. Check failed_gids for any notifications that could not be updated.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: MarkNotificationsResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['notifications:write'] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('failed_gids')),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: MarkNotificationsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/team_memberships',
    describeRoute({
      summary: 'Get memberships from a user',
      description:
        '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns the compact team membership records for the user.',
      tags: ['Team memberships'],
      operationId: 'getTeamMembershipsForUser',
      responses: {
        '200': {
          description: "Successfully retrieved the requested users's memberships.",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(TeamMembershipCompactSchema).exactOptional(),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['team_memberships:read'] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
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
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'is_admin',
                'is_guest',
                'is_limited_access',
                'offset',
                'path',
                'team',
                'team.name',
                'uri',
                'user',
                'user.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/teams',
    describeRoute({
      summary: 'Get teams for a user',
      description:
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns the compact records for all teams to which the given user is assigned.',
      tags: ['Teams'],
      operationId: 'getTeamsForUser',
      responses: {
        '200': {
          description:
            'Returns the team records for all teams in the organization or workspace to which the given user is assigned.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(TeamCompactSchema).exactOptional(),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['teams:read'] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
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
        organization: z.string(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_field_settings',
                'custom_field_settings.custom_field',
                'custom_field_settings.custom_field.asana_created_field',
                'custom_field_settings.custom_field.created_by',
                'custom_field_settings.custom_field.created_by.name',
                'custom_field_settings.custom_field.currency_code',
                'custom_field_settings.custom_field.custom_label',
                'custom_field_settings.custom_field.custom_label_position',
                'custom_field_settings.custom_field.date_value',
                'custom_field_settings.custom_field.date_value.date',
                'custom_field_settings.custom_field.date_value.date_time',
                'custom_field_settings.custom_field.default_access_level',
                'custom_field_settings.custom_field.description',
                'custom_field_settings.custom_field.display_value',
                'custom_field_settings.custom_field.enabled',
                'custom_field_settings.custom_field.enum_options',
                'custom_field_settings.custom_field.enum_options.color',
                'custom_field_settings.custom_field.enum_options.enabled',
                'custom_field_settings.custom_field.enum_options.name',
                'custom_field_settings.custom_field.enum_value',
                'custom_field_settings.custom_field.enum_value.color',
                'custom_field_settings.custom_field.enum_value.enabled',
                'custom_field_settings.custom_field.enum_value.name',
                'custom_field_settings.custom_field.format',
                'custom_field_settings.custom_field.has_notifications_enabled',
                'custom_field_settings.custom_field.html_text_value',
                'custom_field_settings.custom_field.id_prefix',
                'custom_field_settings.custom_field.input_restrictions',
                'custom_field_settings.custom_field.is_formula_field',
                'custom_field_settings.custom_field.is_global_to_workspace',
                'custom_field_settings.custom_field.is_lookup_field',
                'custom_field_settings.custom_field.is_value_read_only',
                'custom_field_settings.custom_field.multi_enum_values',
                'custom_field_settings.custom_field.multi_enum_values.color',
                'custom_field_settings.custom_field.multi_enum_values.enabled',
                'custom_field_settings.custom_field.multi_enum_values.name',
                'custom_field_settings.custom_field.name',
                'custom_field_settings.custom_field.number_value',
                'custom_field_settings.custom_field.people_value',
                'custom_field_settings.custom_field.people_value.name',
                'custom_field_settings.custom_field.precision',
                'custom_field_settings.custom_field.privacy_setting',
                'custom_field_settings.custom_field.reference_value',
                'custom_field_settings.custom_field.reference_value.name',
                'custom_field_settings.custom_field.representation_type',
                'custom_field_settings.custom_field.resource_subtype',
                'custom_field_settings.custom_field.text_value',
                'custom_field_settings.custom_field.type',
                'custom_field_settings.is_important',
                'custom_field_settings.parent',
                'custom_field_settings.parent.name',
                'custom_field_settings.parent.resource_subtype',
                'custom_field_settings.project',
                'custom_field_settings.project.name',
                'custom_field_settings.project.resource_subtype',
                'description',
                'edit_team_name_or_description_access_level',
                'edit_team_visibility_or_trash_team_access_level',
                'endorsed',
                'guest_invite_management_access_level',
                'html_description',
                'join_request_management_access_level',
                'member_invite_management_access_level',
                'name',
                'offset',
                'organization',
                'organization.name',
                'path',
                'permalink_url',
                'team_content_management_access_level',
                'team_member_removal_access_level',
                'uri',
                'visibility',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/user_task_list',
    describeRoute({
      summary: "Get a user's task list",
      description:
        "<b>Required scope: </b><code>tasks:read</code>\n\nReturns the full record for a user's task list.",
      tags: ['User task lists'],
      operationId: 'getUserTaskListForUser',
      responses: {
        '200': {
          description: "Successfully retrieved the user's task list.",
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserTaskListCompactSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        workspace: z.string(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['name', 'owner', 'workspace'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users',
    describeRoute({
      summary: 'Get multiple users',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the user records for all users in all workspaces and organizations accessible to the authenticated user. Accepts an optional workspace ID parameter.\nResults are sorted by user ID.',
      tags: ['Users'],
      operationId: 'getUsers',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested user records.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(UserCompactSchema).exactOptional(),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    }),
    validator(
      'query',
      z.object({
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_fields',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_lookup_field',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.representation_type',
                'custom_fields.text_value',
                'custom_fields.type',
                'email',
                'name',
                'offset',
                'path',
                'photo',
                'photo.image_1024x1024',
                'photo.image_128x128',
                'photo.image_21x21',
                'photo.image_27x27',
                'photo.image_36x36',
                'photo.image_60x60',
                'uri',
                'workspaces',
                'workspaces.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid',
    describeRoute({
      summary: 'Get a user',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the full user record for the single user with the provided ID.',
      tags: ['Users'],
      operationId: 'getUser',
      responses: {
        '200': {
          description: 'Returns the user specified.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        workspace: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_fields',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_lookup_field',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.representation_type',
                'custom_fields.text_value',
                'custom_fields.type',
                'email',
                'name',
                'photo',
                'photo.image_1024x1024',
                'photo.image_128x128',
                'photo.image_21x21',
                'photo.image_27x27',
                'photo.image_36x36',
                'photo.image_60x60',
                'workspaces',
                'workspaces.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_gid',
    describeRoute({
      summary: 'Update a user',
      description:
        'A specific, existing user can be updated by making a PUT request on the\nURL for that user. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nReturns the complete updated user record.',
      tags: ['Users'],
      operationId: 'updateUser',
      responses: {
        '200': {
          description: 'Successfully updated the specified user.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        workspace: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_fields',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_lookup_field',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.representation_type',
                'custom_fields.text_value',
                'custom_fields.type',
                'email',
                'name',
                'photo',
                'photo.image_1024x1024',
                'photo.image_128x128',
                'photo.image_21x21',
                'photo.image_27x27',
                'photo.image_36x36',
                'photo.image_60x60',
                'workspaces',
                'workspaces.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: UserUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/favorites',
    describeRoute({
      summary: "Get a user's favorites",
      description:
        "<b>Required scope: </b><code>users:read</code>\n\nReturns all of a user's favorites within a specified workspace and of a given type. The results are ordered exactly as they appear in the user's Asana sidebar in the web application. Note that this endpoint currently only returns favorites for the current user (i.e., the user associated with the authentication token).",
      tags: ['Users'],
      operationId: 'getFavoritesForUser',
      responses: {
        '200': {
          description: "Returns the specified user's favorites.",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(AsanaNamedResourceSchema).exactOptional(),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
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
        resource_type: z
          .enum(['portfolio', 'project', 'tag', 'task', 'user', 'project_template'])
          .default('project'),
        workspace: z.string(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['name', 'offset', 'path', 'uri'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/workspace_memberships',
    describeRoute({
      summary: 'Get workspace memberships for a user',
      description: 'Returns the compact workspace membership records for the user.',
      tags: ['Workspace memberships'],
      operationId: 'getWorkspaceMembershipsForUser',
      responses: {
        '200': {
          description: "Successfully retrieved the requested user's workspace memberships.",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(WorkspaceMembershipCompactSchema).exactOptional(),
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ user_gid: z.string() })),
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
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'is_active',
                'is_admin',
                'is_guest',
                'is_view_only',
                'offset',
                'path',
                'uri',
                'user',
                'user.name',
                'user_task_list',
                'user_task_list.name',
                'user_task_list.owner',
                'user_task_list.workspace',
                'vacation_dates',
                'vacation_dates.end_on',
                'vacation_dates.start_on',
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
