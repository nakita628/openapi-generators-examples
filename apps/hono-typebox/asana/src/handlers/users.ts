import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MarkNotificationsRequestSchema, UserUpdateRequestSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:user_gid/notifications',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_gid/notifications/markRead',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator('json', Type.Object({ data: MarkNotificationsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_gid/notifications/markUnread',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator('json', Type.Object({ data: MarkNotificationsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/team_memberships',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/teams',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/user_task_list',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_gid',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator('json', Type.Object({ data: Type.Optional(UserUpdateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/favorites',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/workspace_memberships',
    tbValidator('param', Type.Object({ user_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
