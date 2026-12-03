import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(NotificationResponseSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['notifications:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          workspace: Type.String(),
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
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('is_read'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('priority_classification'),
                Type.Literal('story'),
                Type.Literal('story_resource_subtype'),
                Type.Literal('uri'),
                Type.Literal('work_objects'),
                Type.Literal('work_objects.name'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(MarkNotificationsResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['notifications:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          opt_fields: Type.Optional(Type.Array(Type.Literal('failed_gids'))),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ data: MarkNotificationsRequestSchema }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(MarkNotificationsResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['notifications:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          opt_fields: Type.Optional(Type.Array(Type.Literal('failed_gids'))),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ data: MarkNotificationsRequestSchema }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TeamMembershipCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['team_memberships:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('is_admin'),
                Type.Literal('is_guest'),
                Type.Literal('is_limited_access'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('team'),
                Type.Literal('team.name'),
                Type.Literal('uri'),
                Type.Literal('user'),
                Type.Literal('user.name'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TeamCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['teams:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          organization: Type.String(),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_field_settings'),
                Type.Literal('custom_field_settings.custom_field'),
                Type.Literal('custom_field_settings.custom_field.asana_created_field'),
                Type.Literal('custom_field_settings.custom_field.created_by'),
                Type.Literal('custom_field_settings.custom_field.created_by.name'),
                Type.Literal('custom_field_settings.custom_field.currency_code'),
                Type.Literal('custom_field_settings.custom_field.custom_label'),
                Type.Literal('custom_field_settings.custom_field.custom_label_position'),
                Type.Literal('custom_field_settings.custom_field.date_value'),
                Type.Literal('custom_field_settings.custom_field.date_value.date'),
                Type.Literal('custom_field_settings.custom_field.date_value.date_time'),
                Type.Literal('custom_field_settings.custom_field.default_access_level'),
                Type.Literal('custom_field_settings.custom_field.description'),
                Type.Literal('custom_field_settings.custom_field.display_value'),
                Type.Literal('custom_field_settings.custom_field.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options'),
                Type.Literal('custom_field_settings.custom_field.enum_options.color'),
                Type.Literal('custom_field_settings.custom_field.enum_options.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options.name'),
                Type.Literal('custom_field_settings.custom_field.enum_value'),
                Type.Literal('custom_field_settings.custom_field.enum_value.color'),
                Type.Literal('custom_field_settings.custom_field.enum_value.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_value.name'),
                Type.Literal('custom_field_settings.custom_field.format'),
                Type.Literal('custom_field_settings.custom_field.has_notifications_enabled'),
                Type.Literal('custom_field_settings.custom_field.html_text_value'),
                Type.Literal('custom_field_settings.custom_field.id_prefix'),
                Type.Literal('custom_field_settings.custom_field.input_restrictions'),
                Type.Literal('custom_field_settings.custom_field.is_formula_field'),
                Type.Literal('custom_field_settings.custom_field.is_global_to_workspace'),
                Type.Literal('custom_field_settings.custom_field.is_lookup_field'),
                Type.Literal('custom_field_settings.custom_field.is_value_read_only'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.color'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.name'),
                Type.Literal('custom_field_settings.custom_field.name'),
                Type.Literal('custom_field_settings.custom_field.number_value'),
                Type.Literal('custom_field_settings.custom_field.people_value'),
                Type.Literal('custom_field_settings.custom_field.people_value.name'),
                Type.Literal('custom_field_settings.custom_field.precision'),
                Type.Literal('custom_field_settings.custom_field.privacy_setting'),
                Type.Literal('custom_field_settings.custom_field.reference_value'),
                Type.Literal('custom_field_settings.custom_field.reference_value.name'),
                Type.Literal('custom_field_settings.custom_field.representation_type'),
                Type.Literal('custom_field_settings.custom_field.resource_subtype'),
                Type.Literal('custom_field_settings.custom_field.text_value'),
                Type.Literal('custom_field_settings.custom_field.type'),
                Type.Literal('custom_field_settings.is_important'),
                Type.Literal('custom_field_settings.parent'),
                Type.Literal('custom_field_settings.parent.name'),
                Type.Literal('custom_field_settings.parent.resource_subtype'),
                Type.Literal('custom_field_settings.project'),
                Type.Literal('custom_field_settings.project.name'),
                Type.Literal('custom_field_settings.project.resource_subtype'),
                Type.Literal('description'),
                Type.Literal('edit_team_name_or_description_access_level'),
                Type.Literal('edit_team_visibility_or_trash_team_access_level'),
                Type.Literal('endorsed'),
                Type.Literal('guest_invite_management_access_level'),
                Type.Literal('html_description'),
                Type.Literal('join_request_management_access_level'),
                Type.Literal('member_invite_management_access_level'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('organization'),
                Type.Literal('organization.name'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('team_content_management_access_level'),
                Type.Literal('team_member_removal_access_level'),
                Type.Literal('uri'),
                Type.Literal('visibility'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserTaskListCompactSchema) })),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          workspace: Type.String(),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('name'), Type.Literal('owner'), Type.Literal('workspace')]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(UserCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.Optional(Type.String()),
          team: Type.Optional(Type.String()),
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
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('email'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('photo'),
                Type.Literal('photo.image_1024x1024'),
                Type.Literal('photo.image_128x128'),
                Type.Literal('photo.image_21x21'),
                Type.Literal('photo.image_27x27'),
                Type.Literal('photo.image_36x36'),
                Type.Literal('photo.image_60x60'),
                Type.Literal('uri'),
                Type.Literal('workspaces'),
                Type.Literal('workspaces.name'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          workspace: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('email'),
                Type.Literal('name'),
                Type.Literal('photo'),
                Type.Literal('photo.image_1024x1024'),
                Type.Literal('photo.image_128x128'),
                Type.Literal('photo.image_21x21'),
                Type.Literal('photo.image_27x27'),
                Type.Literal('photo.image_36x36'),
                Type.Literal('photo.image_60x60'),
                Type.Literal('workspaces'),
                Type.Literal('workspaces.name'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          workspace: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('email'),
                Type.Literal('name'),
                Type.Literal('photo'),
                Type.Literal('photo.image_1024x1024'),
                Type.Literal('photo.image_128x128'),
                Type.Literal('photo.image_21x21'),
                Type.Literal('photo.image_27x27'),
                Type.Literal('photo.image_36x36'),
                Type.Literal('photo.image_60x60'),
                Type.Literal('workspaces'),
                Type.Literal('workspaces.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(UserUpdateRequestSchema) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(AsanaNamedResourceSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          resource_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('portfolio'),
                Type.Literal('project'),
                Type.Literal('tag'),
                Type.Literal('task'),
                Type.Literal('user'),
                Type.Literal('project_template'),
              ],
              { default: 'project' },
            ),
          ),
          workspace: Type.String(),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(WorkspaceMembershipCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_gid: Type.String() }))),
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
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('is_active'),
                Type.Literal('is_admin'),
                Type.Literal('is_guest'),
                Type.Literal('is_view_only'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('uri'),
                Type.Literal('user'),
                Type.Literal('user.name'),
                Type.Literal('user_task_list'),
                Type.Literal('user_task_list.name'),
                Type.Literal('user_task_list.owner'),
                Type.Literal('user_task_list.workspace'),
                Type.Literal('vacation_dates'),
                Type.Literal('vacation_dates.end_on'),
                Type.Literal('vacation_dates.start_on'),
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
