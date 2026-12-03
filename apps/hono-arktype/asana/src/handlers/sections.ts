import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SectionRequestSchema, SectionTaskInsertRequestSchema } from '../components'

export const sectionsHandler = new Hono()
  .get(
    '/sections/:section_gid',
    sValidator('param', type({ section_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_at' | 'name' | 'project' | 'project.name' | 'project.resource_subtype' | 'projects' | 'projects.name' | 'projects.resource_subtype'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sections/:section_gid',
    sValidator('param', type({ section_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_at' | 'name' | 'project' | 'project.name' | 'project.resource_subtype' | 'projects' | 'projects.name' | 'projects.resource_subtype'",
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': SectionRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sections/:section_gid',
    sValidator('param', type({ section_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sections/:section_gid/addTask',
    sValidator('param', type({ section_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': SectionTaskInsertRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sections/:section_gid/tasks',
    sValidator('param', type({ section_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'completed_since?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'actual_time_minutes',
              'approval_status',
              'assigned_by',
              'assigned_by.name',
              'assignee',
              'assignee.name',
              'assignee_section',
              'assignee_section.name',
              'assignee_status',
              'completed',
              'completed_at',
              'completed_by',
              'completed_by.name',
              'created_at',
              'created_by',
              'custom_fields',
              'custom_fields.asana_created_field',
              'custom_fields.created_by',
              'custom_fields.created_by.name',
              'custom_fields.currency_code',
              'custom_fields.custom_label',
              'custom_fields.custom_label_position',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
              'custom_fields.default_access_level',
              'custom_fields.description',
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
              'custom_fields.format',
              'custom_fields.has_notifications_enabled',
              'custom_fields.html_text_value',
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_global_to_workspace',
              'custom_fields.is_lookup_field',
              'custom_fields.is_value_read_only',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.people_value',
              'custom_fields.people_value.name',
              'custom_fields.precision',
              'custom_fields.privacy_setting',
              'custom_fields.reference_value',
              'custom_fields.reference_value.name',
              'custom_fields.representation_type',
              'custom_fields.resource_subtype',
              'custom_fields.text_value',
              'custom_fields.type',
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'custom_type_status_option',
              'custom_type_status_option.name',
              'dependencies',
              'dependents',
              'due_at',
              'due_on',
              'effective_memberships',
              'external',
              'external.data',
              'followers',
              'followers.name',
              'has_subtasks_date_mismatch',
              'hearted',
              'hearts',
              'hearts.user',
              'hearts.user.name',
              'html_notes',
              'is_rendered_as_separator',
              'liked',
              'likes',
              'likes.user',
              'likes.user.name',
              'memberships',
              'memberships.project',
              'memberships.project.name',
              'memberships.project.resource_subtype',
              'memberships.section',
              'memberships.section.name',
              'modified_at',
              'name',
              'notes',
              'num_hearts',
              'num_likes',
              'num_subtasks',
              'offset',
              'parent',
              'parent.created_by',
              'parent.name',
              'parent.resource_subtype',
              'path',
              'permalink_url',
              'projects',
              'projects.name',
              'projects.resource_subtype',
              'resource_subtype',
              'start_at',
              'start_on',
              'tags',
              'tags.name',
              'uri',
              'workspace',
              'workspace.name',
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
