import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AgentCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['agent'], readOnly: true })
      .exactOptional(),
    resource_subtype: z
      .literal('asana_teammate')
      .meta({
        description: 'The subtype of the agent. `asana_teammate` is an Asana-built teammate.',
        examples: ['asana_teammate'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The display name of the agent.',
        examples: ['Developer Blog Writer'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'AgentCompact' })

export type AgentCompact = z.infer<typeof AgentCompactSchema>

export const WorkspaceCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['workspace'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the workspace.', examples: ['My Company Workspace'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
  })
  .meta({ ref: 'WorkspaceCompact' })

export type WorkspaceCompact = z.infer<typeof WorkspaceCompactSchema>

export const AgentResponseSchema = z
  .intersection(
    AgentCompactSchema,
    z.object({
      description: z
        .string()
        .nullable()
        .meta({ description: 'A brief description of what the agent does.', readOnly: true })
        .exactOptional(),
      behavior_guidance: z
        .string()
        .nullable()
        .meta({ description: "A description of the agent's behavior.", readOnly: true })
        .exactOptional(),
      workspace: z
        .intersection(WorkspaceCompactSchema, z.object({}))
        .meta({ description: 'The workspace this agent is instantiated within.', readOnly: true }),
      photo: z
        .object({
          image_21x21: z.url().meta({ description: 'PNG image at 21x21 pixels.' }).exactOptional(),
          image_27x27: z.url().meta({ description: 'PNG image at 27x27 pixels.' }).exactOptional(),
          image_36x36: z.url().meta({ description: 'PNG image at 36x36 pixels.' }).exactOptional(),
          image_60x60: z.url().meta({ description: 'PNG image at 60x60 pixels.' }).exactOptional(),
          image_128x128: z
            .url()
            .meta({ description: 'PNG image at 128x128 pixels.' })
            .exactOptional(),
          image_1024x1024: z
            .url()
            .meta({ description: 'JPEG image at 1024x1024 pixels.' })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            "A map of the agent's avatar image in various sizes, or null if no photo is set.",
          examples: [
            {
              image_21x21: 'https://...',
              image_27x27: 'https://...',
              image_36x36: 'https://...',
              image_60x60: 'https://...',
              image_128x128: 'https://...',
              image_1024x1024: 'https://...',
            },
          ],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'AgentResponse' })

export type AgentResponse = z.infer<typeof AgentResponseSchema>

export const AllocationBaseSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['allocation'],
        readOnly: true,
      })
      .exactOptional(),
    start_date: z.iso
      .date()
      .meta({
        description: 'The localized day on which the allocation starts.',
        examples: ['2024-02-28'],
      })
      .exactOptional(),
    end_date: z.iso
      .date()
      .meta({
        description: 'The localized day on which the allocation ends.',
        examples: ['2024-02-28'],
      })
      .exactOptional(),
    effort: z
      .object({
        type: z
          .enum(['hours', 'percent'])
          .meta({
            description:
              'The units used for tracking effort on an allocation, either "hours" or "percent".',
          })
          .exactOptional(),
        value: z
          .number()
          .meta({ description: 'The numeric effort value on the allocation.', examples: [50] })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'The amount of time associated with the allocation, represented as a percentage or number of hours.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'AllocationBase' })

export type AllocationBase = z.infer<typeof AllocationBaseSchema>

export const UserCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['user'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: "*Read-only except when same user as requester*. The user's name.",
        examples: ['Greg Sanchez'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
  })
  .meta({ ref: 'UserCompact' })

export type UserCompact = z.infer<typeof UserCompactSchema>

export const ProjectCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['project'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
        examples: ['Stuff to buy'],
      })
      .exactOptional(),
    resource_subtype: z
      .enum(['default_project', 'custom'])
      .meta({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['default_project'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
  })
  .meta({ ref: 'ProjectCompact' })

export type ProjectCompact = z.infer<typeof ProjectCompactSchema>

export const AllocationResponseSchema = z
  .intersection(
    AllocationBaseSchema,
    z.object({
      assignee: z
        .intersection(
          UserCompactSchema,
          z
            .object({
              name: z
                .string()
                .meta({
                  description: 'The name of allocation resource.',
                  examples: ['Greg Sanchez'],
                })
                .exactOptional(),
            })
            .meta({ description: 'The user or placeholder assigned to the allocation.' }),
        )
        .exactOptional(),
      created_by: UserCompactSchema.meta({
        description: 'The user who created the allocation.',
      }).exactOptional(),
      parent: ProjectCompactSchema.meta({
        description: 'The project the allocation is on.',
      }).exactOptional(),
      resource_subtype: z
        .string()
        .meta({ description: 'The subtype of the allocation.', examples: ['project_allocation'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'AllocationResponse' })

export type AllocationResponse = z.infer<typeof AllocationResponseSchema>

export const AllocationRequestSchema = z
  .intersection(
    AllocationBaseSchema,
    z.object({
      assignee: z
        .string()
        .meta({
          description:
            'Globally unique identifier for the user or placeholder assigned to the allocation.',
        })
        .exactOptional(),
      parent: z
        .string()
        .meta({ description: 'Globally unique identifier for the project the allocation is on.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'AllocationRequest' })

export type AllocationRequest = z.infer<typeof AllocationRequestSchema>

export const EnumOptionSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['enum_option'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the enum option.', examples: ['Low'] })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description: 'Whether or not the enum option is a selectable value for the custom field.',
        examples: [true],
      })
      .exactOptional(),
    color: z
      .string()
      .meta({
        description: 'The color of the enum option. Defaults to `none`.',
        examples: ['blue'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
  })
  .meta({ ref: 'EnumOption' })

export type EnumOption = z.infer<typeof EnumOptionSchema>

export const CustomFieldCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['custom_field'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the custom field.', examples: ['Status'] })
      .exactOptional(),
    type: z
      .enum(['text', 'enum', 'multi_enum', 'number', 'date', 'people', 'reference'])
      .meta({
        description:
          '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
        readOnly: true,
      })
      .exactOptional(),
    enum_options: z
      .array(EnumOptionSchema)
      .meta({
        description:
          '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          '*Conditional*. This field applies only to [custom field values](/docs/custom-fields-guide#/accessing-custom-field-values-on-tasks-or-projects) and is not available for [custom field definitions](/docs/custom-fields-guide#/accessing-custom-field-definitions).\nDetermines if the custom field is enabled or not. For more details, see the [Custom Fields documentation](/docs/custom-fields-guide#/enabled-and-disabled-values).',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    representation_type: z
      .enum([
        'text',
        'enum',
        'multi_enum',
        'number',
        'date',
        'people',
        'formula',
        'custom_id',
        'reference',
      ])
      .meta({
        description: 'This field tells the type of the custom field.',
        examples: ['number'],
        readOnly: true,
      })
      .exactOptional(),
    id_prefix: z
      .string()
      .nullable()
      .meta({
        description: 'This field is the unique custom ID string for the custom field.',
        examples: ['ID'],
      })
      .exactOptional(),
    input_restrictions: z
      .array(
        z
          .enum(['task', 'project', 'portfolio', 'goal', 'team', 'record'])
          .meta({
            description:
              '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
          }),
      )
      .meta({ examples: [['task']] })
      .exactOptional(),
    is_formula_field: z
      .boolean()
      .meta({
        description:
          '*Conditional*. This flag describes whether a custom field is a formula custom field.',
        examples: [false],
      })
      .exactOptional(),
    is_lookup_field: z
      .boolean()
      .meta({
        description:
          '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
        examples: [false],
      })
      .exactOptional(),
    date_value: z
      .object({
        date: z
          .string()
          .meta({
            description: 'A string representing the date in YYYY-MM-DD format.',
            examples: ['2024-08-23'],
          })
          .exactOptional(),
        date_time: z
          .string()
          .meta({
            description:
              'A string representing the date in ISO 8601 format. If no time value is selected, the value of `date-time` will be `null`.',
            examples: ['2024-08-23T22:00:00.000Z'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
      })
      .exactOptional(),
    enum_value: z
      .intersection(
        EnumOptionSchema,
        z
          .object({})
          .nullable()
          .meta({
            description:
              '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
          }),
      )
      .exactOptional(),
    multi_enum_values: z
      .array(EnumOptionSchema)
      .meta({
        description:
          '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
      })
      .exactOptional(),
    number_value: z
      .number()
      .nullable()
      .meta({
        description: '*Conditional*. This number is the value of a `number` custom field.',
        examples: [5.2],
      })
      .exactOptional(),
    text_value: z
      .string()
      .nullable()
      .meta({
        description: '*Conditional*. This string is the value of a `text` custom field.',
        examples: ['Some Value'],
      })
      .exactOptional(),
    display_value: z
      .string()
      .nullable()
      .meta({
        description:
          "A string representation for the value of the custom field. Integrations that don't require the underlying type should use this field to read values. Using this field will future-proof an app against new custom field types.",
        examples: ['blue'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [custom fields](/reference/custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
  })
  .meta({ ref: 'CustomFieldCompact' })

export type CustomFieldCompact = z.infer<typeof CustomFieldCompactSchema>

export const CustomFieldBaseSchema = z
  .intersection(
    CustomFieldCompactSchema,
    z.object({
      description: z
        .string()
        .meta({
          description: '[Opt In](/docs/inputoutput-options). The description of the custom field.',
          examples: ['Development team priority'],
        })
        .exactOptional(),
      enum_options: z
        .array(EnumOptionSchema)
        .meta({
          description:
            '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
        })
        .exactOptional(),
      precision: z
        .int()
        .meta({
          description:
            'Only relevant for custom fields of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
          examples: [2],
        })
        .exactOptional(),
      format: z
        .enum(['currency', 'identifier', 'percentage', 'custom', 'duration', 'none'])
        .meta({ description: 'The format of this custom field.', examples: ['custom'] })
        .exactOptional(),
      currency_code: z
        .string()
        .nullable()
        .meta({
          description:
            'ISO 4217 currency code to format this custom field. This will be null if the `format` is not `currency`.',
          examples: ['EUR'],
        })
        .exactOptional(),
      custom_label: z
        .string()
        .nullable()
        .meta({
          description:
            'This is the string that appears next to the custom field value. This will be null if the `format` is not `custom`.',
          examples: ['gold pieces'],
        })
        .exactOptional(),
      custom_label_position: z
        .enum(['prefix', 'suffix'])
        .nullable()
        .meta({
          description:
            'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
          examples: ['suffix'],
        })
        .exactOptional(),
      is_global_to_workspace: z
        .boolean()
        .meta({
          description:
            'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      has_notifications_enabled: z
        .boolean()
        .meta({
          description:
            '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
          examples: [true],
        })
        .exactOptional(),
      asana_created_field: z
        .enum([
          'a_v_requirements',
          'account_name',
          'actionable',
          'align_shipping_link',
          'align_status',
          'allotted_time',
          'appointment',
          'approval_stage',
          'approved',
          'article_series',
          'board_committee',
          'browser',
          'campaign_audience',
          'campaign_project_status',
          'campaign_regions',
          'channel_primary',
          'client_topic_type',
          'complete_by',
          'contact',
          'contact_email_address',
          'content_channels',
          'content_channels_needed',
          'content_stage',
          'content_type',
          'contract',
          'contract_status',
          'cost',
          'creation_stage',
          'creative_channel',
          'creative_needed',
          'creative_needs',
          'data_sensitivity',
          'deal_size',
          'delivery_appt',
          'delivery_appt_date',
          'department',
          'department_responsible',
          'design_request_needed',
          'design_request_type',
          'discussion_category',
          'do_this_task',
          'editorial_content_status',
          'editorial_content_tag',
          'editorial_content_type',
          'effort',
          'effort_level',
          'est_completion_date',
          'estimated_time',
          'estimated_value',
          'expected_cost',
          'external_steps_needed',
          'favorite_idea',
          'feedback_type',
          'financial',
          'funding_amount',
          'grant_application_process',
          'hiring_candidate_status',
          'idea_status',
          'ids_link',
          'ids_patient_link',
          'implementation_stage',
          'insurance',
          'interview_area',
          'interview_question_score',
          'itero_scan_link',
          'job_s_applied_to',
          'lab',
          'launch_status',
          'lead_status',
          'localization_language',
          'localization_market_team',
          'localization_status',
          'meeting_minutes',
          'meeting_needed',
          'minutes',
          'mrr',
          'must_localize',
          'name_of_foundation',
          'need_to_follow_up',
          'next_appointment',
          'next_steps_sales',
          'num_people',
          'number_of_user_reports',
          'office_location',
          'onboarding_activity',
          'owner',
          'participants_needed',
          'patient_date_of_birth',
          'patient_email',
          'patient_phone',
          'patient_status',
          'phone_number',
          'planning_category',
          'point_of_contact',
          'position',
          'post_format',
          'prescription',
          'priority',
          'priority_level',
          'product',
          'product_stage',
          'progress',
          'project_size',
          'project_status',
          'proposed_budget',
          'publish_status',
          'reason_for_scan',
          'referral',
          'request_type',
          'research_status',
          'responsible_department',
          'responsible_team',
          'risk_assessment_status',
          'room_name',
          'sales_counterpart',
          'sentiment',
          'shipping_link',
          'social_channels',
          'stage',
          'status',
          'status_design',
          'status_of_initiative',
          'system_setup',
          'task_progress',
          'team',
          'team_marketing',
          'team_responsible',
          'time_it_takes_to_complete_tasks',
          'timeframe',
          'treatment_type',
          'type_work_requests_it',
          'use_agency',
          'user_name',
          'vendor_category',
          'vendor_type',
          'word_count',
        ])
        .nullable()
        .meta({
          description:
            '*Conditional*. A unique identifier to associate this field with the template source of truth.',
          examples: ['priority'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CustomFieldBase' })

export type CustomFieldBase = z.infer<typeof CustomFieldBaseSchema>

export const CustomFieldRequestSchema = z
  .intersection(
    CustomFieldBaseSchema,
    z.object({
      workspace: z
        .string()
        .meta({
          description: '*Create-Only* The workspace to create a custom field in.',
          examples: ['1331'],
        }),
      owned_by_app: z
        .boolean()
        .meta({
          description:
            '*Allow-listed*. Instructs the API that this Custom Field is app-owned. This parameter is allow-listed to specific apps at this point in time. For apps that are not allow-listed, providing this parameter will result in a `403 Forbidden`.',
        })
        .exactOptional(),
      people_value: z
        .array(
          z
            .string()
            .meta({
              description:
                'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
            }),
        )
        .meta({
          description:
            '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs, emails, or the string "me", reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
          examples: [['12345']],
        })
        .exactOptional(),
      reference_value: z
        .array(z.string().meta({ description: 'The GID of an object.' }))
        .meta({
          description:
            '*Conditional*. Only relevant for custom fields of type `reference`. This array of GIDs reflects the objects to be written to a `reference` custom field. Note that *write* operations will replace existing objects (if any) in the custom field with the objects specified in this array.',
          examples: [['12345']],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CustomFieldRequest' })

export type CustomFieldRequest = z.infer<typeof CustomFieldRequestSchema>

export const CustomFieldCreateRequestSchema = z
  .intersection(
    CustomFieldRequestSchema,
    z.object({
      resource_subtype: z
        .enum(['text', 'enum', 'multi_enum', 'number', 'date', 'people', 'reference'])
        .meta({
          description: 'The type of the custom field. Must be one of the given values.',
          examples: ['text'],
        }),
    }),
  )
  .meta({ ref: 'CustomFieldCreateRequest' })

export type CustomFieldCreateRequest = z.infer<typeof CustomFieldCreateRequestSchema>

export const AddCustomFieldSettingRequestSchema = z
  .object({
    custom_field: z.xor([
      z
        .string()
        .meta({
          description: 'The custom field to associate with this container.',
          examples: ['14916'],
        }),
      CustomFieldCreateRequestSchema,
    ]),
    is_important: z
      .boolean()
      .meta({
        description:
          'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
        examples: [true],
      })
      .exactOptional(),
    insert_before: z
      .string()
      .meta({
        description:
          'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      })
      .exactOptional(),
    insert_after: z
      .string()
      .meta({
        description:
          'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AddCustomFieldSettingRequest' })

export type AddCustomFieldSettingRequest = z.infer<typeof AddCustomFieldSettingRequestSchema>

export const AddFollowersRequestSchema = z
  .object({
    followers: z
      .string()
      .meta({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        examples: ['521621,621373'],
      }),
  })
  .meta({ ref: 'AddFollowersRequest' })

export type AddFollowersRequest = z.infer<typeof AddFollowersRequestSchema>

export const AddMembersRequestSchema = z
  .object({
    members: z
      .string()
      .meta({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        examples: ['521621,621373'],
      }),
  })
  .meta({ ref: 'AddMembersRequest' })

export type AddMembersRequest = z.infer<typeof AddMembersRequestSchema>

export const AsanaNamedResourceSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['task'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the object.', examples: ['Bug Task'] })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'AsanaNamedResource' })

export type AsanaNamedResource = z.infer<typeof AsanaNamedResourceSchema>

export const AsanaResourceSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['task'], readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'AsanaResource' })

export type AsanaResource = z.infer<typeof AsanaResourceSchema>

export const AttachmentCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['attachment'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the file.', examples: ['Screenshot.png'], readOnly: true })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description:
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
        examples: ['dropbox'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An *attachment* object represents any file attached to a task in Asana, whether it's an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.",
  })
  .meta({ ref: 'AttachmentCompact' })

export type AttachmentCompact = z.infer<typeof AttachmentCompactSchema>

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = z.infer<typeof AttachmentBaseSchema>

export const AttachmentRequestSchema = z
  .object({
    resource_subtype: z
      .enum(['asana', 'external'])
      .meta({
        description:
          'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
        examples: ['external'],
      })
      .exactOptional(),
    file: z.file().meta({ description: 'Required for `asana` attachments.\n' }).exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Required identifier of the parent task, project, or project_brief, as a string.\n',
      }),
    url: z
      .string()
      .meta({
        description:
          'The URL of the external resource being attached. Required for attachments of type `external`.\n',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the external resource being attached. Required for attachments of type `external`.\n',
      })
      .exactOptional(),
    connect_to_app: z
      .boolean()
      .meta({
        description:
          '*Optional*. Only relevant for external attachments with a parent task.\nA boolean indicating whether the current app should be connected with\nthe attachment for the purposes of showing an app components widget.\nRequires the app to have been added to a project the parent task is in.\nThis property can only be set if an OAuth token is used to authenticate the request.\n\nCriteria for displaying app widget:\n1. An OAuth token must be used to authenticate the request\n2. The app needs to have its `widget_metadata_url` configured in the developer console\n3. The task the attachment is being attached to must be in a project with the app installed',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttachmentRequest' })

export type AttachmentRequest = z.infer<typeof AttachmentRequestSchema>

export const TaskCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['task'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the task.', examples: ['Bug Task'] })
      .exactOptional(),
    resource_subtype: z
      .enum(['default_task', 'milestone', 'approval', 'custom'])
      .meta({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
        examples: ['default_task'],
      })
      .exactOptional(),
    created_by: z
      .object({
        gid: z
          .string()
          .meta({ description: 'Globally unique identifier of the resource.', examples: ['1111'] })
          .exactOptional(),
        resource_type: z
          .string()
          .meta({ description: 'The type of resource.', examples: ['user'] })
          .exactOptional(),
      })
      .meta({
        description:
          '[Opt In](/docs/inputoutput-options). A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The *task* is the basic object around which many operations in Asana are centered.',
  })
  .meta({ ref: 'TaskCompact' })

export type TaskCompact = z.infer<typeof TaskCompactSchema>

export const AttachmentResponseSchema = z
  .intersection(
    AttachmentCompactSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      download_url: z
        .url()
        .nullable()
        .meta({
          description:
            'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
          examples: ['https://s3.amazonaws.com/assets/1234/Screenshot.png'],
          readOnly: true,
        })
        .exactOptional(),
      permanent_url: z
        .url()
        .nullable()
        .meta({
          description:
            'A stable URL for accessing the attachment through the Asana web application. This URL redirects to the file download location (e.g., an S3 link) if the user is authenticated and authorized to view the parent object (e.g., a task). Unauthorized users will receive a `403 Forbidden` response. This link is persistent and does not expire, but requires an active session to resolve.',
          examples: ['https://app.asana.com/app/asana/-/get_asset?asset_id=1234567890'],
          readOnly: true,
        })
        .exactOptional(),
      host: z
        .string()
        .meta({
          description:
            'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
          examples: ['dropbox'],
          readOnly: true,
        })
        .exactOptional(),
      parent: z
        .intersection(
          TaskCompactSchema,
          z
            .object({
              resource_subtype: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The resource subtype of the parent resource that the filter applies to.',
                  examples: ['default_task'],
                })
                .exactOptional(),
            })
            .nullable()
            .meta({ description: 'The task this attachment is attached to.', readOnly: true }),
        )
        .exactOptional(),
      size: z
        .int()
        .meta({
          description:
            'The size of the attachment in bytes. Only present when the `resource_subtype` is `asana`.',
          examples: [12345],
          readOnly: true,
        })
        .exactOptional(),
      view_url: z
        .url()
        .nullable()
        .meta({
          description:
            'The URL where the attachment can be viewed, which may be friendlier to users in a browser than just directing them to a raw file. May be null if no view URL exists for the service.',
          examples: ['https://www.dropbox.com/s/123/Screenshot.png'],
          readOnly: true,
        })
        .exactOptional(),
      connected_to_app: z
        .boolean()
        .meta({
          description:
            'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'AttachmentResponse' })

export type AttachmentResponse = z.infer<typeof AttachmentResponseSchema>

export const AuditLogEventActorSchema = z
  .object({
    actor_type: z
      .enum([
        'user',
        'asana',
        'asana_support',
        'anonymous',
        'external_administrator',
        'data_retention_policy',
      ])
      .meta({
        description:
          'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, `external_administrator`, or `data_retention_policy`.',
        examples: ['user'],
      })
      .exactOptional(),
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the actor, if it is a user.',
        examples: ['1111'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the actor, if it is a user.', examples: ['Greg Sanchez'] })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'The email of the actor, if it is a user.',
        examples: ['gregsanchez@example.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The entity that triggered the event. Will typically be a user.' })
  .meta({ ref: 'AuditLogEventActor' })

export type AuditLogEventActor = z.infer<typeof AuditLogEventActorSchema>

export const AuditLogEventResourceSchema = z
  .object({
    resource_type: z
      .string()
      .meta({ description: 'The type of resource.', examples: ['task'] })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description: 'The subtype of resource. Most resources will not have a subtype.',
        examples: ['milestone'],
      })
      .exactOptional(),
    gid: z
      .string()
      .meta({ description: 'Globally unique identifier of the resource.', examples: ['1111'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the resource.', examples: ['Example Task'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email of the resource, if applicable.' })
      .exactOptional(),
  })
  .meta({ description: 'The primary object that was affected by this event.' })
  .meta({ ref: 'AuditLogEventResource' })

export type AuditLogEventResource = z.infer<typeof AuditLogEventResourceSchema>

export const AuditLogEventDetailsSchema = z
  .looseObject({
    old_value: z
      .string()
      .nullable()
      .meta({
        description: 'The previous value of the field that was modified in the audited event.',
      })
      .exactOptional(),
    new_value: z
      .string()
      .nullable()
      .meta({ description: 'The new value after the modification in the audited event.' })
      .exactOptional(),
    group: z
      .any()
      .meta({
        description:
          'The division or organizational unit where the event occurred. Primarily used to scope role change events (e.g., `user_division_admin_role_changed`), but may appear in other contexts involving group-level changes.',
      })
      .exactOptional(),
    saml_response: z
      .string()
      .nullable()
      .meta({
        description:
          'The response received from the IdP when a user logs in with SAML SSO. Present on `user_login_failed` and `user_login_succeeded` events.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Event specific details. The schema will vary depending on the `event_type`.',
  })
  .meta({ ref: 'AuditLogEventDetails' })

export type AuditLogEventDetails = z.infer<typeof AuditLogEventDetailsSchema>

export const AuditLogEventContextSchema = z
  .object({
    context_type: z
      .enum(['web', 'desktop', 'mobile', 'asana_support', 'asana', 'email', 'api'])
      .meta({
        description:
          'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
        examples: ['web'],
      })
      .exactOptional(),
    api_authentication_method: z
      .enum(['cookie', 'oauth', 'personal_access_token', 'service_account'])
      .meta({
        description:
          'The authentication method used in the context of an API request.\nOnly present if the `context_type` is `api`. Can be one of `cookie`, `oauth`, `personal_access_token`, or `service_account`.',
      })
      .exactOptional(),
    client_ip_address: z
      .string()
      .meta({
        description: 'The IP address of the client that initiated the event, if applicable.',
        examples: ['1.1.1.1'],
      })
      .exactOptional(),
    user_agent: z
      .string()
      .meta({
        description: 'The user agent of the client that initiated the event, if applicable.',
        examples: [
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
        ],
      })
      .exactOptional(),
    oauth_app_name: z
      .string()
      .meta({
        description:
          'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
      })
      .exactOptional(),
    rule_name: z
      .string()
      .meta({
        description: 'The name of the automation rule that initiated the event.',
        examples: ['When Task is added to this project'],
      })
      .exactOptional(),
    on_behalf_of_user_id: z
      .int()
      .meta({
        description: 'The ID of the user who requested a change via support.',
        examples: [12345],
      })
      .exactOptional(),
  })
  .meta({ description: 'The context from which this event originated.' })
  .meta({ ref: 'AuditLogEventContext' })

export type AuditLogEventContext = z.infer<typeof AuditLogEventContextSchema>

export const AuditLogEventSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the `AuditLogEvent`, as a string.',
        examples: ['12345'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the event was created.',
        examples: ['2021-01-01T00:00:00.000Z'],
      })
      .exactOptional(),
    event_type: z
      .string()
      .meta({ description: 'The type of the event.', examples: ['task_deleted'] })
      .exactOptional(),
    event_category: z
      .string()
      .meta({
        description: 'The category that this `event_type` belongs to.',
        examples: ['deletion'],
      })
      .exactOptional(),
    actor: AuditLogEventActorSchema.exactOptional(),
    resource: AuditLogEventResourceSchema.exactOptional(),
    details: AuditLogEventDetailsSchema.exactOptional(),
    context: AuditLogEventContextSchema.exactOptional(),
  })
  .meta({
    description:
      'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/audit-log-events#supported-audit-log-events) for more details.',
  })
  .meta({ ref: 'AuditLogEvent' })

export type AuditLogEvent = z.infer<typeof AuditLogEventSchema>

export const BatchRequestActionSchema = z
  .object({
    relative_path: z
      .string()
      .meta({
        description:
          'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
        examples: ['/tasks/123'],
      }),
    method: z
      .enum(['get', 'post', 'put', 'delete', 'patch', 'head'])
      .meta({
        description: 'The HTTP method you wish to emulate for the action.',
        examples: ['get'],
      }),
    data: z
      .object({})
      .meta({
        description:
          'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
        examples: [{ assignee: 'me', workspace: '1337' }],
      })
      .exactOptional(),
    options: z
      .object({
        limit: z
          .int()
          .meta({ description: 'Pagination limit for the request.', examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .meta({
            description: 'Pagination offset for the request.',
            examples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'],
          })
          .exactOptional(),
        fields: z
          .array(z.string())
          .meta({
            description: 'The fields to retrieve in the request.',
            examples: [['name', 'gid', 'notes', 'completed']],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
        examples: [{ limit: 3, fields: ['name', 'notes', 'completed'] }],
      })
      .exactOptional(),
  })
  .meta({ description: 'An action object for use in a batch request.' })
  .meta({ ref: 'BatchRequestAction' })

export type BatchRequestAction = z.infer<typeof BatchRequestActionSchema>

export const BatchRequestSchema = z
  .object({ actions: z.array(BatchRequestActionSchema).exactOptional() })
  .meta({ description: 'A request object for use in a batch request.' })
  .meta({ ref: 'BatchRequest' })

export type BatchRequest = z.infer<typeof BatchRequestSchema>

export const BatchResponseSchema = z
  .object({
    status_code: z
      .int()
      .meta({
        description: 'The HTTP status code that the invoked endpoint returned.',
        examples: [200],
      })
      .exactOptional(),
    headers: z
      .object({})
      .meta({
        description:
          'A map of HTTP headers specific to this result. This is primarily used for returning a `Location` header to accompany a `201 Created` result.  The parent HTTP response will contain all common headers.',
        examples: [{ location: '/tasks/1234' }],
      })
      .exactOptional(),
    body: z
      .object({})
      .meta({
        description: 'The JSON body that the invoked endpoint returned.',
        examples: [
          {
            data: {
              gid: '1967',
              completed: false,
              name: 'Hello, world!',
              notes: 'How are you today?',
            },
          },
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'A response object returned from a batch request.' })
  .meta({ ref: 'BatchResponse' })

export type BatchResponse = z.infer<typeof BatchResponseSchema>

export const BudgetCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['budget'],
        readOnly: true,
      })
      .exactOptional(),
    budget_type: z
      .enum(['cost', 'time'])
      .meta({
        description:
          'The type of the budget, in "cost" or "time". The value of this property will dictate how the corresponding values for actual, estimate, and total are interpreted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A *budget* object represents a budget for a given parent.' })
  .meta({ ref: 'BudgetCompact' })

export type BudgetCompact = z.infer<typeof BudgetCompactSchema>

export const BudgetEstimateRequestSchema = z
  .object({
    billable_status_filter: z
      .enum(['billable', 'non_billable', 'any'])
      .meta({
        description:
          'Billable status filter applied to the estimate when `source` is `tasks`. Ignored when `source` is `capacity_plans` or `none`. When not provided, defaults to `billable`.',
      })
      .exactOptional(),
    source: z
      .enum(['none', 'tasks', 'capacity_plans'])
      .meta({
        description:
          'The data source for the estimate. `tasks`: use task-level estimated time attributed to the parent. `capacity_plans`: use capacity plan estimates attributed to the parent. `none`: disables the estimate; only valid when `enabled` is `false`. When `enabled` is `true`, `source` must not be `none`.',
        examples: ['tasks'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'Controls whether the estimate is displayed in the budget. This flag primarily affects UI presentation and the response payload. When `false` (and `source` is `none`), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines how the estimate portion of a budget is configured. This object controls whether the estimate is enabled, what data source it uses, and which tasks (by billable status) are included in calculating the estimate value. When disabled (enabled: false and source: none), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
  })
  .meta({ ref: 'BudgetEstimateRequest' })

export type BudgetEstimateRequest = z.infer<typeof BudgetEstimateRequestSchema>

export const BudgetEstimateResponseSchema = z
  .intersection(
    BudgetEstimateRequestSchema,
    z
      .object({
        units: z
          .string()
          .meta({
            description:
              'The units of the estimate value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `source` is `none` and `enabled` is `false`, this field will be `null`.',
            examples: ['USD'],
            readOnly: true,
          })
          .exactOptional(),
        value: z
          .number()
          .meta({
            description:
              'The aggregated estimate value for the budget. This value is computed based on the selected `source` and, when `source` is `tasks`, the specified `billable_status_filter`. When `budget_type` is `time`, represents the aggregated estimated minutes on the parent. When `budget_type` is `cost`, represents the aggregated estimated cost on the parent (estimated time x resource rate). When `source` is `none` and `enabled` is `false`, this field will be `null`.',
            examples: [100],
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Represents the computed estimate portion of a budget. This object includes the calculated estimate value and its corresponding units. The estimate reflects aggregated data from the configured source, and when source is tasks, the specified billable_status_filter determines which tasks contribute. When disabled (enabled: false and source: none), both value and units will be null.',
      }),
  )
  .meta({ ref: 'BudgetEstimateResponse' })

export type BudgetEstimateResponse = z.infer<typeof BudgetEstimateResponseSchema>

export const BudgetActualRequestSchema = z
  .object({
    billable_status_filter: z
      .enum(['billable', 'non_billable', 'any'])
      .meta({
        description:
          'Billable status filter applied to time tracking entries contributing to the actual value. Determines which entries are included in aggregation. When not provided, defaults to `billable`.',
        examples: ['billable'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the configuration of the actual portion of a budget. The actual value represents aggregated time tracking data attributed to the budget’s parent. This object controls which time entries are included based on their billable status. When no entries match the selected filter, the value will be 0.',
  })
  .meta({ ref: 'BudgetActualRequest' })

export type BudgetActualRequest = z.infer<typeof BudgetActualRequestSchema>

export const BudgetActualResponseSchema = z
  .intersection(
    BudgetActualRequestSchema,
    z
      .object({
        value: z
          .number()
          .meta({
            description:
              'The aggregated actual value for the budget. * When `budget_type` is `time`, represents the total actual minutes from time tracking entries. * When `budget_type` is `cost`, represents the total actual cost, computed as (actual time × resource rate).',
            examples: [100],
            readOnly: true,
          })
          .exactOptional(),
        units: z
          .string()
          .meta({
            description:
              'The units of the actual value. * When `budget_type` is `time`, units are `"minutes"`. * When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level.',
            examples: ['USD'],
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Represents the computed actual portion of a budget. The actual value is derived from time tracking entries attributed to the budget’s parent, filtered according to the specified billable_status_filter. When budget_type is time, it represents minutes; when budget_type is cost, it represents total cost (actual time × resource rate). When no applicable entries exist, value will be 0.',
      }),
  )
  .meta({ ref: 'BudgetActualResponse' })

export type BudgetActualResponse = z.infer<typeof BudgetActualResponseSchema>

export const BudgetTotalRequestSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Indicates whether the total value is active and should be displayed in the budget. This flag primarily affects UI presentation and the response payload.',
        examples: [true],
      })
      .exactOptional(),
    value: z
      .number()
      .meta({
        description:
          "The user-set value for the total budget. When `budget_type` is `time`, represents minutes. When `budget_type` is `cost`, represents the monetary amount in the domain's currency. This value is stored separately for each `budget_type`, so switching between types preserves each value.",
        examples: [100],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines how the total portion of a budget is configured. The total represents a user-defined target value, not an aggregated one. This object specifies whether the total is displayed and the current value for the selected budget_type.',
  })
  .meta({ ref: 'BudgetTotalRequest' })

export type BudgetTotalRequest = z.infer<typeof BudgetTotalRequestSchema>

export const BudgetTotalResponseSchema = z
  .intersection(
    BudgetTotalRequestSchema,
    z
      .object({
        units: z
          .string()
          .meta({
            description:
              'The units of the total value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `enabled` is `false`, this field will be `null`.',
            examples: ['USD'],
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Represents the configured total portion of a budget. The total value is user-defined and may differ for each budget_type. When budget_type is time, it is expressed in minutes; when budget_type is cost, it is expressed in the domain’s ISO 4217 currency code. When enabled is false, both value and units will be null.',
      }),
  )
  .meta({ ref: 'BudgetTotalResponse' })

export type BudgetTotalResponse = z.infer<typeof BudgetTotalResponseSchema>

export const BudgetResponseSchema = z
  .intersection(
    BudgetCompactSchema,
    z.object({
      estimate: BudgetEstimateResponseSchema.exactOptional(),
      actual: BudgetActualResponseSchema.exactOptional(),
      total: BudgetTotalResponseSchema.exactOptional(),
      parent: z.intersection(ProjectCompactSchema, z.object({})).exactOptional(),
    }),
  )
  .meta({ ref: 'BudgetResponse' })

export type BudgetResponse = z.infer<typeof BudgetResponseSchema>

export const BudgetRequestSchema = z
  .intersection(
    BudgetCompactSchema,
    z.object({
      estimate: BudgetEstimateRequestSchema.exactOptional(),
      actual: BudgetActualRequestSchema.exactOptional(),
      total: BudgetTotalRequestSchema.exactOptional(),
      parent: z
        .string()
        .meta({
          description:
            'Globally unique ID of the parent object: project. Can only be set on create, immutable thereafter.',
          examples: ['181636'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'BudgetRequest' })

export type BudgetRequest = z.infer<typeof BudgetRequestSchema>

export const CustomFieldResponseSchema = z
  .intersection(
    CustomFieldBaseSchema,
    z.object({
      representation_type: z
        .enum([
          'text',
          'enum',
          'multi_enum',
          'number',
          'date',
          'people',
          'formula',
          'custom_id',
          'reference',
        ])
        .meta({
          description: 'This field tells the type of the custom field.',
          examples: ['number'],
          readOnly: true,
        })
        .exactOptional(),
      id_prefix: z
        .string()
        .nullable()
        .meta({
          description: 'This field is the unique custom ID string for the custom field.',
          examples: ['ID'],
        })
        .exactOptional(),
      input_restrictions: z
        .array(
          z
            .enum(['task', 'project', 'portfolio', 'goal', 'team', 'record'])
            .meta({
              description:
                '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
            }),
        )
        .meta({ examples: [['task']] })
        .exactOptional(),
      is_formula_field: z
        .boolean()
        .meta({
          description:
            '*Conditional*. This flag describes whether a custom field is a formula custom field.',
          examples: [false],
        })
        .exactOptional(),
      is_lookup_field: z
        .boolean()
        .meta({
          description:
            '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
          examples: [false],
        })
        .exactOptional(),
      is_value_read_only: z
        .boolean()
        .meta({
          description: '*Conditional*. This flag describes whether a custom field is read only.',
          examples: [false],
        })
        .exactOptional(),
      created_by: UserCompactSchema.nullable().exactOptional(),
      people_value: z
        .array(UserCompactSchema)
        .meta({
          description:
            '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/reference/users) objects reflects the values of a `people` custom field.',
        })
        .exactOptional(),
      reference_value: z
        .array(AsanaNamedResourceSchema)
        .meta({
          description:
            '*Conditional*. Only relevant for custom fields of type `reference`. This array of objects reflects the values of a `reference` custom field.',
        })
        .exactOptional(),
      html_text_value: z
        .string()
        .nullable()
        .meta({
          description:
            '*Conditional*. Only relevant for custom fields of type `text`. This is the HTML representation of the text value of a custom field, corresponding to the `text_value` plain-text field. See [rich text](/docs/rich-text#reading-rich-text).',
          examples: ['<body>Some Value</body>'],
          readOnly: true,
        })
        .exactOptional(),
      privacy_setting: z
        .enum(['public_with_guests', 'public', 'private'])
        .meta({
          description:
            'The privacy setting of the custom field. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
          examples: ['public_with_guests'],
        })
        .exactOptional(),
      default_access_level: z
        .enum(['admin', 'editor', 'user'])
        .meta({
          description:
            "The default access level when inviting new members to the custom field. This isn't applied when the `privacy_setting` is `private`, or the user is a guest. For local fields in a project or portfolio, the user must additionally have permission to modify the container itself.",
          examples: ['user'],
        })
        .exactOptional(),
      resource_subtype: z
        .enum(['text', 'enum', 'multi_enum', 'number', 'date', 'people', 'reference'])
        .meta({
          description: 'The type of the custom field. Must be one of the given values.\n',
          examples: ['text'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CustomFieldResponse' })

export type CustomFieldResponse = z.infer<typeof CustomFieldResponseSchema>

export const CustomFieldSettingCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['custom_field_setting'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
  })
  .meta({ ref: 'CustomFieldSettingCompact' })

export type CustomFieldSettingCompact = z.infer<typeof CustomFieldSettingCompactSchema>

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = z.infer<typeof CustomFieldSettingBaseSchema>

export const CustomFieldSettingResponseSchema = z
  .intersection(
    CustomFieldSettingCompactSchema,
    z.object({
      project: z
        .intersection(
          ProjectCompactSchema,
          z
            .object({})
            .meta({
              description:
                '*Deprecated: new integrations should prefer the `parent` field.* The id of the project that this custom field settings refers to.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      is_important: z
        .boolean()
        .meta({
          description:
            '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a project or portfolio.',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      parent: z
        .intersection(
          ProjectCompactSchema,
          z
            .object({})
            .meta({
              description:
                'The parent to which the custom field is applied. This can be a project or portfolio and indicates that the tasks or projects that the parent contains may be given custom field values for this custom field.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      custom_field: z
        .intersection(
          CustomFieldResponseSchema,
          z
            .object({})
            .meta({
              description: 'The custom field that is applied to the `parent`.',
              readOnly: true,
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CustomFieldSettingResponse' })

export type CustomFieldSettingResponse = z.infer<typeof CustomFieldSettingResponseSchema>

export const CustomTypeCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['custom_type'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the custom type.', examples: ['Bug ticket'] })
      .exactOptional(),
    asana_created_type_identifier: z
      .enum([
        'COMMAND_TICKET',
        'COMMAND_RELEASE',
        'COMMAND_TEAMSPACE',
        'SERVICE_TICKET',
        'SERVICE_CONVERSATION',
        'SERVICE_QUEUE',
      ])
      .nullable()
      .meta({
        description:
          '*Read-only*. A stable identifier present when this custom type was created by Asana as part of an Asana product (for example, a Command ticket type or a Service queue type). `null` for custom types created by users, and for Asana-created types that do not have a public identifier yet. New values may be added over time as Asana products introduce new types; integrations should tolerate unrecognized values.',
        examples: ['COMMAND_TICKET'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nCustom Types extend the types of Asana Objects.',
  })
  .meta({ ref: 'CustomTypeCompact' })

export type CustomTypeCompact = z.infer<typeof CustomTypeCompactSchema>

export const CustomTypeBaseSchema = CustomTypeCompactSchema

export type CustomTypeBase = z.infer<typeof CustomTypeBaseSchema>

export const CustomTypeStatusOptionCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['custom_type_status_option'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the custom type status option.',
        examples: ['Solution pending'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
  })
  .meta({ ref: 'CustomTypeStatusOptionCompact' })

export type CustomTypeStatusOptionCompact = z.infer<typeof CustomTypeStatusOptionCompactSchema>

export const CustomTypeStatusOptionResponseSchema = z
  .intersection(
    CustomTypeStatusOptionCompactSchema,
    z.object({
      completion_state: z
        .string()
        .nullable()
        .meta({
          description:
            'The completion state the custom type status option corresponds to, all custom types must have one ‘Incomplete’ and ‘Complete’ status option.',
          examples: ['Incomplete'],
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether or not the custom type status option is a selectable value for the custom type.',
          examples: [true],
        })
        .exactOptional(),
      color: z
        .string()
        .nullable()
        .meta({
          description:
            'The color associated with the custom type status option. Defaults to ‘none’.',
          examples: ['blue'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CustomTypeStatusOptionResponse' })

export type CustomTypeStatusOptionResponse = z.infer<typeof CustomTypeStatusOptionResponseSchema>

export const CustomTypeResponseSchema = z
  .intersection(
    CustomTypeCompactSchema,
    z.object({
      status_options: z
        .array(CustomTypeStatusOptionResponseSchema)
        .nullable()
        .meta({ description: 'The available options for the custom type.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CustomTypeResponse' })

export type CustomTypeResponse = z.infer<typeof CustomTypeResponseSchema>

export const CustomTypeStatusOptionBaseSchema = CustomTypeStatusOptionCompactSchema

export type CustomTypeStatusOptionBase = z.infer<typeof CustomTypeStatusOptionBaseSchema>

export const DependencyTypeRequestSchema = z.object({}).meta({ ref: 'DependencyTypeRequest' })

export type DependencyTypeRequest = z.infer<typeof DependencyTypeRequestSchema>

export const SectionCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['section'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the section (i.e. the text displayed as the section header).',
        examples: ['Next Actions'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *section* is a subdivision of a project that groups tasks together. It can either be a header above a list of tasks in a list view or a column in a board view of a project.',
  })
  .meta({ ref: 'SectionCompact' })

export type SectionCompact = z.infer<typeof SectionCompactSchema>

export const TaskMembershipSchema = z
  .object({
    project: ProjectCompactSchema.exactOptional(),
    section: SectionCompactSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'TaskMembership' })

export type TaskMembership = z.infer<typeof TaskMembershipSchema>

export const EffectiveTaskMembershipSchema = z
  .intersection(
    TaskMembershipSchema,
    z.object({
      is_inherited: z
        .boolean()
        .meta({
          description:
            'Whether this membership is inherited from an ancestor task (`true`) or is a direct membership (`false`).',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      "A task's project membership, indicating whether the membership is direct or inherited from an ancestor task.",
  })
  .meta({ ref: 'EffectiveTaskMembership' })

export type EffectiveTaskMembership = z.infer<typeof EffectiveTaskMembershipSchema>

export const EmptyResponseSchema = z
  .object({})
  .meta({
    description:
      'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
  })
  .meta({ ref: 'EmptyResponse' })

export type EmptyResponse = z.infer<typeof EmptyResponseSchema>

export const EnumOptionBaseSchema = EnumOptionSchema

export type EnumOptionBase = z.infer<typeof EnumOptionBaseSchema>

export const EnumOptionInsertRequestSchema = z
  .object({
    enum_option: z
      .string()
      .meta({ description: 'The gid of the enum option to relocate.', examples: ['97285'] }),
    before_enum_option: z
      .string()
      .meta({
        description:
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
        examples: ['12345'],
      })
      .exactOptional(),
    after_enum_option: z
      .string()
      .meta({
        description:
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
        examples: ['12345'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EnumOptionInsertRequest' })

export type EnumOptionInsertRequest = z.infer<typeof EnumOptionInsertRequestSchema>

export const EnumOptionRequestSchema = z
  .intersection(
    EnumOptionSchema,
    z.object({
      insert_before: z
        .string()
        .meta({
          description:
            'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
          examples: ['12345'],
        })
        .exactOptional(),
      insert_after: z
        .string()
        .meta({
          description:
            'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
          examples: ['12345'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'EnumOptionRequest' })

export type EnumOptionRequest = z.infer<typeof EnumOptionRequestSchema>

export const ErrorSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'Message providing more detail about the error that occurred, if available.',
        examples: ['project: Missing input'],
        readOnly: true,
      })
      .exactOptional(),
    help: z
      .string()
      .meta({
        description:
          'Additional information directing developers to resources on how to address and fix the problem, if available.',
        examples: [
          "For more information on API status codes and how to handle them, read the docs on errors: https://asana.github.io/developer-docs/#errors'",
        ],
        readOnly: true,
      })
      .exactOptional(),
    phrase: z
      .string()
      .meta({
        description:
          "*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana's logs.",
        examples: ['6 sad squid snuggle softly'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorResponseSchema = z
  .object({ errors: z.array(ErrorSchema).exactOptional() })
  .meta({
    description:
      'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
  })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const EventResponseSchema = z
  .object({
    user: z
      .intersection(
        UserCompactSchema,
        z.any().meta({ description: 'The user who triggered the event.' }),
      )
      .exactOptional(),
    resource: z
      .intersection(
        AsanaNamedResourceSchema,
        z
          .any()
          .meta({
            description:
              'The resource which has triggered the event by being modified in some way.',
          }),
      )
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          '*Deprecated: Refer to the resource_type of the resource.* The type of the resource that generated the event.',
        examples: ['task'],
        readOnly: true,
      })
      .exactOptional(),
    action: z
      .string()
      .meta({
        description:
          'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
        examples: ['changed'],
        readOnly: true,
      })
      .exactOptional(),
    parent: z
      .intersection(
        AsanaNamedResourceSchema,
        z
          .any()
          .meta({
            description:
              'For added/removed events, the parent object that resource was added to or removed from. The parent will be `null` for other event types.',
          }),
      )
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the event occurred.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
    change: z
      .object({
        field: z
          .string()
          .meta({
            description: 'The name of the field that has changed in the resource.',
            examples: ['assignee'],
            readOnly: true,
          })
          .exactOptional(),
        action: z
          .string()
          .meta({
            description:
              'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
            examples: ['changed'],
            readOnly: true,
          })
          .exactOptional(),
        new_value: z
          .any()
          .meta({
            description:
              "*Conditional.* This property is only present when the value of the event's `change.action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
            examples: [{ gid: '12345', resource_type: 'user' }],
          })
          .exactOptional(),
        added_value: z
          .any()
          .meta({
            description:
              "*Conditional.* This property is only present when the value of the event's `change.action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
            examples: [{ gid: '12345', resource_type: 'user' }],
          })
          .exactOptional(),
        removed_value: z
          .any()
          .meta({
            description:
              "*Conditional.* This property is only present when the value of the event's `change.action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
            examples: [{ gid: '12345', resource_type: 'user' }],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Information about the type of change that has occurred. This field is only present when the value of the property `action`, describing the action taken on the **resource**, is `changed`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event's user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
  })
  .meta({ ref: 'EventResponse' })

export type EventResponse = z.infer<typeof EventResponseSchema>

export const GoalAddSubgoalRequestSchema = z
  .object({
    subgoal: z
      .string()
      .meta({ description: 'The goal gid to add as subgoal to a parent goal', examples: ['1331'] }),
    insert_before: z
      .string()
      .meta({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      })
      .exactOptional(),
    insert_after: z
      .string()
      .meta({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'GoalAddSubgoalRequest' })

export type GoalAddSubgoalRequest = z.infer<typeof GoalAddSubgoalRequestSchema>

export const GoalAddSupportingWorkRequestSchema = z
  .object({
    supporting_work: z
      .string()
      .meta({
        description: 'The project/task/portfolio gid to add as supporting work for a goal',
        examples: ['1331'],
      }),
  })
  .meta({ ref: 'GoalAddSupportingWorkRequest' })

export type GoalAddSupportingWorkRequest = z.infer<typeof GoalAddSupportingWorkRequestSchema>

export const GoalBaseSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['goal'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the goal.', examples: ['Grow web traffic by 30%'] })
      .exactOptional(),
    html_notes: z
      .string()
      .meta({
        description:
          'The notes of the goal with formatting as HTML. See [rich text](/docs/rich-text).',
        examples: ['<body>Start building brand awareness.</body>'],
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          'Free-form textual information associated with the goal (i.e. its description).',
        examples: ['Start building brand awareness.'],
      })
      .exactOptional(),
    due_on: z
      .string()
      .nullable()
      .meta({
        description:
          'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
        examples: ['2019-09-15'],
      })
      .exactOptional(),
    start_on: z
      .string()
      .nullable()
      .meta({
        description:
          'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
        examples: ['2019-09-14'],
      })
      .exactOptional(),
    is_workspace_level: z
      .boolean()
      .meta({
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization. Whether the goal belongs to the `workspace` (and is listed as part of the workspace’s goals) or not. If it isn’t a workspace-level goal, it is a team-level goal, and is associated with the goal’s team.',
        examples: [true],
      })
      .exactOptional(),
    liked: z
      .boolean()
      .meta({
        description: 'True if the goal is liked by the authorized user, false if not.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'GoalBase' })

export type GoalBase = z.infer<typeof GoalBaseSchema>

export const GoalCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['goal'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the goal.', examples: ['Grow web traffic by 30%'] })
      .exactOptional(),
    owner: z.intersection(UserCompactSchema, z.object({}).nullable()).exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'GoalCompact' })

export type GoalCompact = z.infer<typeof GoalCompactSchema>

export const GoalMetricBaseSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['task'], readOnly: true })
      .exactOptional(),
    resource_subtype: z
      .literal('number')
      .meta({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['number'],
        readOnly: true,
      })
      .exactOptional(),
    precision: z
      .int()
      .meta({
        description:
          '*Conditional*. Only relevant for goal metrics of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
        examples: [2],
      })
      .exactOptional(),
    unit: z
      .enum(['none', 'currency', 'percentage'])
      .meta({ description: 'A supported unit of measure for the goal metric, or none.' })
      .exactOptional(),
    currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
        examples: ['EUR'],
      })
      .exactOptional(),
    initial_number_value: z
      .number()
      .meta({
        description: 'This number is the start value of a goal metric of type number.',
        examples: [5.2],
      })
      .exactOptional(),
    target_number_value: z
      .number()
      .meta({
        description:
          'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
        examples: [10.2],
      })
      .exactOptional(),
    current_number_value: z
      .number()
      .meta({
        description: 'This number is the current value of a goal metric of type number.',
        examples: [8.12],
      })
      .exactOptional(),
    current_display_value: z
      .string()
      .meta({
        description: 'This string is the current value of a goal metric of type string.',
        examples: ['8.12'],
        readOnly: true,
      })
      .exactOptional(),
    progress_source: z
      .enum([
        'manual',
        'subgoal_progress',
        'project_task_completion',
        'project_milestone_completion',
        'task_completion',
        'external',
      ])
      .meta({
        description:
          "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals, projects, or tasks, or managed by an integration with an external data source, such as Salesforce.",
        examples: ['manual'],
      })
      .exactOptional(),
    is_custom_weight: z
      .boolean()
      .meta({
        description:
          "*Conditional*. Only relevant if `metric.progress_source` is one of `subgoal_progress`, `project_task_completion`, `project_milestone_completion`, or `task_completion`. If true, we use the supporting object's custom weight to calculate the goal's progress. If false, we treat all supporting objects as equally weighted",
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'GoalMetricBase' })

export type GoalMetricBase = z.infer<typeof GoalMetricBaseSchema>

export const GoalRemoveSupportingRelationshipRequestSchema = z
  .object({
    supporting_resource: z
      .string()
      .meta({
        description:
          'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, task, or portfolio.',
        examples: ['12345'],
      }),
  })
  .meta({ ref: 'GoalRemoveSupportingRelationshipRequest' })

export type GoalRemoveSupportingRelationshipRequest = z.infer<
  typeof GoalRemoveSupportingRelationshipRequestSchema
>

export const GoalAddSupportingRelationshipRequestSchema = z
  .object({
    supporting_resource: z
      .string()
      .meta({
        description:
          'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, task, or portfolio.',
        examples: ['12345'],
      }),
    insert_before: z
      .string()
      .meta({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
        examples: ['1331'],
      })
      .exactOptional(),
    insert_after: z
      .string()
      .meta({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
        examples: ['1331'],
      })
      .exactOptional(),
    contribution_weight: z
      .number()
      .meta({
        description:
          'Defines how much the supporting goal’s progress contributes to the parent goal’s overall progress. When used with automatically calculated [Goal Metrics](/reference/creategoalmetric) (such as `progress_source = subgoal_progress`), this value must be greater than 0 for the subgoal to count toward the parent goal’s progress.\nAccepts a number between 0 and 1 (inclusive). Defaults to `0`.',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({ ref: 'GoalAddSupportingRelationshipRequest' })

export type GoalAddSupportingRelationshipRequest = z.infer<
  typeof GoalAddSupportingRelationshipRequestSchema
>

export const GoalMetricCurrentValueRequestSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['task'], readOnly: true })
      .exactOptional(),
    current_number_value: z
      .number()
      .meta({
        description:
          '*Conditional*. This number is the current value of a goal metric of type number.',
        examples: [8.12],
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'GoalMetricCurrentValueRequest' })

export type GoalMetricCurrentValueRequest = z.infer<typeof GoalMetricCurrentValueRequestSchema>

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = z.infer<typeof GoalMetricRequestSchema>

export const GoalRemoveSubgoalRequestSchema = z
  .object({
    subgoal: z
      .string()
      .meta({
        description: 'The goal gid to remove as subgoal from the parent goal',
        examples: ['1331'],
      }),
  })
  .meta({ ref: 'GoalRemoveSubgoalRequest' })

export type GoalRemoveSubgoalRequest = z.infer<typeof GoalRemoveSubgoalRequestSchema>

export const GoalRequestBaseSchema = z
  .intersection(
    GoalBaseSchema,
    z.object({
      team: z
        .string()
        .nullable()
        .meta({
          description:
            '*Conditional*. This property is only present when the `workspace` provided is an organization.',
          examples: ['12345'],
        })
        .exactOptional(),
      workspace: z
        .string()
        .meta({ description: 'The `gid` of a workspace.', examples: ['12345'] })
        .exactOptional(),
      time_period: z
        .string()
        .nullable()
        .meta({ description: 'The `gid` of a time period.', examples: ['12345'] })
        .exactOptional(),
      owner: z
        .string()
        .nullable()
        .meta({ description: 'The `gid` of a user.', examples: ['12345'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'GoalRequestBase' })

export type GoalRequestBase = z.infer<typeof GoalRequestBaseSchema>

export const GoalRequestSchema = z
  .intersection(
    GoalRequestBaseSchema,
    z.object({
      followers: z
        .array(z.string().meta({ description: 'The `gid` of a user.' }))
        .meta({ examples: [['12345']] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'GoalRequest' })

export type GoalRequest = z.infer<typeof GoalRequestSchema>

export const GoalUpdateRequestSchema = z
  .intersection(
    GoalRequestBaseSchema,
    z.object({
      status: z
        .string()
        .nullable()
        .meta({
          description:
            'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
          examples: ['green'],
        })
        .exactOptional(),
      custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
        })
        .exactOptional(),
      html_custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          examples: [
            {
              '5678904321': '<body><strong>Bold text</strong></body>',
              '4578152156': '<body><code>Code block</code></body>',
            },
          ],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'GoalUpdateRequest' })

export type GoalUpdateRequest = z.infer<typeof GoalUpdateRequestSchema>

export const LikeSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the object, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    user: UserCompactSchema.exactOptional(),
  })
  .meta({ description: "An object to represent a user's like." })
  .meta({ ref: 'Like' })

export type Like = z.infer<typeof LikeSchema>

export const TeamCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['team'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the team.', examples: ['Marketing'] })
      .exactOptional(),
  })
  .meta({
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>teams:read</code></p>\n\nA *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
  })
  .meta({ ref: 'TeamCompact' })

export type TeamCompact = z.infer<typeof TeamCompactSchema>

export const TimePeriodCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['time_period'],
        readOnly: true,
      })
      .exactOptional(),
    end_on: z
      .string()
      .meta({
        description: 'The localized end date of the time period in `YYYY-MM-DD` format.',
        examples: ['2019-09-14'],
      })
      .exactOptional(),
    start_on: z
      .string()
      .meta({
        description: 'The localized start date of the time period in `YYYY-MM-DD` format.',
        examples: ['2019-09-13'],
      })
      .exactOptional(),
    period: z
      .enum(['FY', 'H1', 'H2', 'Q1', 'Q2', 'Q3', 'Q4'])
      .meta({ description: 'The cadence and index of the time period.', examples: ['Q1'] })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'A string representing the cadence code and the fiscal year.',
        examples: ['Q1 FY22'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_periods:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
  })
  .meta({ ref: 'TimePeriodCompact' })

export type TimePeriodCompact = z.infer<typeof TimePeriodCompactSchema>

export const StatusUpdateCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['status_update'],
        readOnly: true,
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the status update.',
        examples: ['Status Update - Jun 15'],
      })
      .exactOptional(),
    resource_subtype: z
      .enum(['project_status_update', 'portfolio_status_update', 'goal_status_update'])
      .meta({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
        examples: ['project_status_update'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the object.",
  })
  .meta({ ref: 'StatusUpdateCompact' })

export type StatusUpdateCompact = z.infer<typeof StatusUpdateCompactSchema>

export const GoalResponseSchema = z
  .intersection(
    GoalBaseSchema,
    z.object({
      likes: z
        .array(LikeSchema)
        .meta({ description: 'Array of likes for users who have liked this goal.', readOnly: true })
        .exactOptional(),
      num_likes: z
        .int()
        .meta({
          description: 'The number of users who have liked this goal.',
          examples: [5],
          readOnly: true,
        })
        .exactOptional(),
      team: z
        .intersection(
          TeamCompactSchema,
          z
            .object({})
            .nullable()
            .meta({
              description:
                '*Conditional*. This property is only present when the `workspace` provided is an organization.',
            }),
        )
        .exactOptional(),
      workspace: z.intersection(WorkspaceCompactSchema, z.object({})).exactOptional(),
      followers: z
        .array(UserCompactSchema)
        .meta({ description: 'Array of users who are members of this goal.' })
        .exactOptional(),
      time_period: z.intersection(TimePeriodCompactSchema, z.object({}).nullable()).exactOptional(),
      metric: z
        .intersection(
          GoalMetricBaseSchema,
          z
            .object({
              can_manage: z
                .boolean()
                .meta({
                  description:
                    '*Conditional*. Only relevant for `progress_source` of type `external`. This boolean indicates whether the requester has the ability to update the current value of this metric. This returns `true` if the external metric was created by the requester, `false` otherwise.',
                  examples: [true],
                  readOnly: true,
                })
                .exactOptional(),
            })
            .nullable(),
        )
        .exactOptional(),
      owner: z.intersection(UserCompactSchema, z.object({}).nullable()).exactOptional(),
      current_status_update: z
        .intersection(
          StatusUpdateCompactSchema,
          z
            .any()
            .nullable()
            .meta({ description: 'The latest `status_update` posted to this goal.' }),
        )
        .exactOptional(),
      status: z
        .string()
        .nullable()
        .meta({
          description:
            'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
          examples: ['green'],
          readOnly: true,
        })
        .exactOptional(),
      privacy_setting: z
        .enum(['public_to_workspace', 'members_only'])
        .meta({
          description: 'The privacy setting of the goal.',
          examples: ['public_to_workspace'],
        })
        .exactOptional(),
      default_access_level: z
        .enum(['admin', 'editor', 'commenter', 'viewer'])
        .meta({
          description: 'The default access level when inviting new members to the goal',
          examples: ['editor'],
        })
        .exactOptional(),
      custom_fields: z
        .array(CustomFieldCompactSchema)
        .meta({
          description:
            'Array of custom field values applied directly to the goal itself. These represent the values set on the goal, not the fields available for items in the goal.',
        })
        .exactOptional(),
      custom_field_settings: z
        .array(CustomFieldSettingResponseSchema)
        .meta({
          description:
            'Array of custom field definitions that are enabled for the goal. These represent which custom fields are available to be used on items within the goal, but do not include any values.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'GoalResponse' })

export type GoalResponse = z.infer<typeof GoalResponseSchema>

export const GoalRelationshipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['goal_relationship'],
        readOnly: true,
      })
      .exactOptional(),
    resource_subtype: z
      .enum(['subgoal', 'supporting_work'])
      .meta({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['subgoal'],
        readOnly: true,
      })
      .exactOptional(),
    supporting_resource: z
      .intersection(
        ProjectCompactSchema,
        z
          .object({})
          .meta({
            description:
              'The supporting resource that supports the goal. This can be either a project, task, portfolio, or goal.',
            readOnly: true,
          }),
      )
      .exactOptional(),
    contribution_weight: z
      .number()
      .meta({
        description:
          "The weight that the supporting resource's progress contributes to the supported goal's progress. This can be 0, 1, or any value in between.",
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, a task, or a portfolio.',
  })
  .meta({ ref: 'GoalRelationshipCompact' })

export type GoalRelationshipCompact = z.infer<typeof GoalRelationshipCompactSchema>

export const GoalRelationshipBaseSchema = z
  .intersection(
    GoalRelationshipCompactSchema,
    z.object({
      supported_goal: z
        .intersection(
          GoalCompactSchema,
          z
            .object({})
            .meta({
              description: 'The goal that the supporting resource supports.',
              readOnly: true,
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'GoalRelationshipBase' })

export type GoalRelationshipBase = z.infer<typeof GoalRelationshipBaseSchema>

export const GoalRelationshipRequestSchema = z
  .intersection(GoalRelationshipBaseSchema, z.object({}))
  .meta({ ref: 'GoalRelationshipRequest' })

export type GoalRelationshipRequest = z.infer<typeof GoalRelationshipRequestSchema>

export const GoalRelationshipResponseSchema = z
  .intersection(GoalRelationshipBaseSchema, z.object({}))
  .meta({ ref: 'GoalRelationshipResponse' })

export type GoalRelationshipResponse = z.infer<typeof GoalRelationshipResponseSchema>

export const PortfolioCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['portfolio'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the portfolio.', examples: ['Bug Portfolio'] })
      .exactOptional(),
    resource_subtype: z
      .enum(['default_portfolio', 'custom'])
      .meta({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['default_portfolio'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/reference/project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 1500 items and, like projects, a max of 20 custom fields.',
  })
  .meta({ ref: 'PortfolioCompact' })

export type PortfolioCompact = z.infer<typeof PortfolioCompactSchema>

export const ProjectTemplateCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['project_template'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the project template.', examples: ['Packing list'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
  })
  .meta({ ref: 'ProjectTemplateCompact' })

export type ProjectTemplateCompact = z.infer<typeof ProjectTemplateCompactSchema>

export const GraphExportCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['graph_export'],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
    download_url: z
      .url()
      .nullable()
      .meta({
        description:
          'Download this URL to retrieve the full export\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
        examples: [
          'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
        ],
        readOnly: true,
      })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which this resource was completed.',
        examples: ['2012-02-22T03:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *graph_export* object represents a request to export the data starting from a parent object',
  })
  .meta({ ref: 'GraphExportCompact' })

export type GraphExportCompact = z.infer<typeof GraphExportCompactSchema>

export const ResourceExportCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['export_request'],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which the resource export object was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
    download_url: z
      .url()
      .nullable()
      .meta({
        description:
          'Download this URL to retrieve the full export\nin [JSON Lines](https://jsonlines.org/) format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or failed.*',
        examples: [
          'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/object_export/7588024658887731/download/ object_export_2563645399633793_7588024658887731_2023018-201726.jsonl.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Credential=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host',
        ],
        readOnly: true,
      })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which this resource was completed. This will be null if the export is still in progress.',
        examples: ['2012-02-22T03:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *resource_export* object represents a request to bulk export objects for one or more resources.',
  })
  .meta({ ref: 'ResourceExportCompact' })

export type ResourceExportCompact = z.infer<typeof ResourceExportCompactSchema>

export const JobCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['job'], readOnly: true })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['duplicate_task'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['not_started', 'in_progress', 'succeeded', 'failed'])
      .meta({
        description: 'The current status of this job.',
        examples: ['in_progress'],
        readOnly: true,
      })
      .exactOptional(),
    dates_rollup_progress: z
      .object({
        updated_tasks: z
          .int()
          .min(0)
          .meta({
            description: 'The number of tasks whose dates have been reconciled so far.',
            examples: [12],
            readOnly: true,
          })
          .exactOptional(),
        total_tasks: z
          .int()
          .min(0)
          .meta({
            description:
              'The total number of tasks discovered for reconciliation so far. This value may increase while the job is running and is final when the job completes.',
            examples: [40],
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Progress of a subtask date rollup job. Only present on project rollup jobs; the object is empty until the job discovers tasks to reconcile.',
        readOnly: true,
      })
      .exactOptional(),
    new_portfolio: PortfolioCompactSchema.exactOptional(),
    new_project: ProjectCompactSchema.exactOptional(),
    new_task: z.intersection(TaskCompactSchema, z.object({}).nullable()).exactOptional(),
    new_project_template: ProjectTemplateCompactSchema.exactOptional(),
    new_graph_export: GraphExportCompactSchema.exactOptional(),
    new_resource_export: ResourceExportCompactSchema.exactOptional(),
  })
  .meta({
    description: 'A *job* is an object representing a process that handles asynchronous work.',
  })
  .meta({ ref: 'JobCompact' })

export type JobCompact = z.infer<typeof JobCompactSchema>

export const JobBaseSchema = JobCompactSchema

export type JobBase = z.infer<typeof JobBaseSchema>

export const JobResponseSchema = JobCompactSchema

export type JobResponse = z.infer<typeof JobResponseSchema>

export const MarkNotificationsRequestSchema = z
  .object({
    workspace: z
      .string()
      .meta({
        description: 'GID of the workspace used to route the request.',
        examples: ['31326'],
      }),
    notification_gids: z
      .array(z.string().meta({ description: 'The `gid` of a notification.' }))
      .min(1)
      .max(50)
      .meta({
        description:
          'The notifications to update. Between 1 and 50 GIDs may be supplied, and duplicate GIDs are ignored.',
        examples: [['1234567890', '1234567891']],
      }),
  })
  .meta({ ref: 'MarkNotificationsRequest' })

export type MarkNotificationsRequest = z.infer<typeof MarkNotificationsRequestSchema>

export const MarkNotificationsResponseSchema = z
  .object({
    failed_gids: z
      .array(z.string().meta({ description: 'The `gid` of a notification that failed to update.' }))
      .meta({
        description:
          'The GIDs from notification_gids that could not be updated, for example because the notification does not exist, does not belong to the caller, or has been deleted. GIDs not listed here were updated successfully. Empty when every GID succeeded.',
        examples: [['1234567891']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'MarkNotificationsResponse' })

export type MarkNotificationsResponse = z.infer<typeof MarkNotificationsResponseSchema>

export const MemberCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The type of the member (team or user)', examples: ['user'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the member', examples: ['Greg Sanchez'] })
      .exactOptional(),
  })
  .meta({ description: 'A *member* object represents either a team or user.' })
  .meta({ ref: 'MemberCompact' })

export type MemberCompact = z.infer<typeof MemberCompactSchema>

export const GoalMembershipBaseSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['membership'] })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description: 'The type of membership.',
        examples: ['goal_membership'],
        readOnly: true,
      })
      .exactOptional(),
    member: MemberCompactSchema.exactOptional(),
    parent: z
      .intersection(GoalCompactSchema, z.object({}).meta({ readOnly: true }))
      .exactOptional(),
    role: z
      .enum(['commenter', 'editor'])
      .meta({
        description: '*Deprecated: Describes if the member is a commenter or editor in goal.*',
        examples: ['editor'],
        deprecated: true,
      })
      .exactOptional(),
    access_level: z
      .enum(['viewer', 'commenter', 'editor', 'admin'])
      .meta({
        description:
          '"Describes the membership access level for the goal. This is preferred over role."',
        examples: ['editor'],
      })
      .exactOptional(),
    goal: z
      .intersection(
        GoalCompactSchema,
        z
          .object({})
          .meta({
            description:
              '*Deprecated: new integrations should prefer the `parent` field.* A *Goal* is an object in the goal-tracking system that helps your organization drive measurable results.',
            deprecated: true,
            readOnly: true,
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "This object represents a user's connection to a goal." })
  .meta({ ref: 'GoalMembershipBase' })

export type GoalMembershipBase = z.infer<typeof GoalMembershipBaseSchema>

export const GoalMembershipCompactSchema = z
  .intersection(
    GoalMembershipBaseSchema,
    z.object({
      is_commenter: z
        .boolean()
        .meta({
          description:
            '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is comment only in goal. This field is deprecated and will always be null.',
          examples: [false],
          deprecated: true,
          readOnly: true,
        })
        .exactOptional(),
      is_editor: z
        .boolean()
        .meta({
          description:
            '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is editor in goal. This field is deprecated and will always be null.',
          examples: [false],
          deprecated: true,
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'GoalMembershipCompact' })

export type GoalMembershipCompact = z.infer<typeof GoalMembershipCompactSchema>

export const ProjectMembershipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['project_membership'],
        readOnly: true,
      })
      .exactOptional(),
    parent: ProjectCompactSchema.meta({
      description: '[Opt In](/docs/inputoutput-options). The project the user is a member of.',
    }).exactOptional(),
    member: MemberCompactSchema.meta({
      description: 'Member can be a user or a team.',
    }).exactOptional(),
    access_level: z
      .enum(['admin', 'editor', 'commenter', 'viewer'])
      .meta({
        description:
          'Whether the member has admin, editor, commenter, or viewer access to the project.',
        examples: ['admin'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This object describes a team or a user's membership to a project including their level of access (Admin, Editor, Commenter, or Viewer).",
  })
  .meta({ ref: 'ProjectMembershipCompact' })

export type ProjectMembershipCompact = z.infer<typeof ProjectMembershipCompactSchema>

export const ProjectMembershipCompactResponseSchema = z
  .intersection(
    ProjectMembershipCompactSchema,
    z.object({
      resource_type: z
        .string()
        .meta({ description: 'The base type of this resource.', examples: ['membership'] })
        .exactOptional(),
      resource_subtype: z
        .string()
        .meta({ description: 'Type of the membership.', examples: ['project_membership'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectMembershipCompactResponse' })

export type ProjectMembershipCompactResponse = z.infer<
  typeof ProjectMembershipCompactResponseSchema
>

export const PortfolioMembershipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['portfolio_membership'],
        readOnly: true,
      })
      .exactOptional(),
    parent: PortfolioCompactSchema.meta({
      description: 'The portfolio the user is a member of.',
    }).exactOptional(),
    member: MemberCompactSchema.meta({
      description: 'Member can be a user or a team.',
    }).exactOptional(),
    access_level: z
      .enum(['admin', 'editor', 'viewer'])
      .meta({
        description:
          'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
        examples: ['admin'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'This object determines if a user is a member of a portfolio.' })
  .meta({ ref: 'PortfolioMembershipCompact' })

export type PortfolioMembershipCompact = z.infer<typeof PortfolioMembershipCompactSchema>

export const PortfolioMembershipCompactResponseSchema = z
  .intersection(
    PortfolioMembershipCompactSchema,
    z.object({
      resource_type: z
        .string()
        .meta({ description: 'The base type of this resource.', examples: ['membership'] })
        .exactOptional(),
      resource_subtype: z
        .string()
        .meta({ description: 'Type of the membership.', examples: ['portfolio_membership'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'PortfolioMembershipCompactResponse' })

export type PortfolioMembershipCompactResponse = z.infer<
  typeof PortfolioMembershipCompactResponseSchema
>

export const CustomFieldMembershipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['custom_field_membership'],
        readOnly: true,
      })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({ description: 'Type of the membership.', examples: ['custom_field_membership'] })
      .exactOptional(),
    parent: CustomFieldCompactSchema.meta({
      description: 'The custom field the user or team is a member of.',
    }).exactOptional(),
    member: MemberCompactSchema.meta({
      description: 'Member can be a user or a team.',
    }).exactOptional(),
    access_level: z
      .enum(['admin', 'editor', 'user'])
      .meta({
        description: 'Whether the member has admin, editor, or user access to the custom field.',
        examples: ['admin'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This object describes a user or team's membership to a custom field including their level of access (Admin, Editor, or User).",
  })
  .meta({ ref: 'CustomFieldMembershipCompact' })

export type CustomFieldMembershipCompact = z.infer<typeof CustomFieldMembershipCompactSchema>

export const CustomTypeMembershipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['custom_type_membership'],
        readOnly: true,
      })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({ description: 'Type of the membership.', examples: ['custom_type_membership'] })
      .exactOptional(),
    parent: CustomTypeCompactSchema.meta({
      description: 'The custom type the user or team is a member of.',
    }).exactOptional(),
    member: MemberCompactSchema.meta({
      description: 'Member can be a user or a team.',
    }).exactOptional(),
    access_level: z
      .enum(['admin', 'editor', 'user', 'viewer'])
      .meta({
        description:
          'Whether the member has admin, editor, user, or viewer access to the custom type.',
        examples: ['admin'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This object describes a user or team's membership to a custom type including their level of access (Admin, Editor, User, or Viewer).",
  })
  .meta({ ref: 'CustomTypeMembershipCompact' })

export type CustomTypeMembershipCompact = z.infer<typeof CustomTypeMembershipCompactSchema>

export const TableCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['table'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the table.', examples: ['Vendor contracts'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A *table* is a container for structured records (rows), with columns defined by custom field settings.',
  })
  .meta({ ref: 'TableCompact' })

export type TableCompact = z.infer<typeof TableCompactSchema>

export const TableMembershipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['membership'],
        readOnly: true,
      })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({ description: 'Type of the membership.', examples: ['table_membership'] })
      .exactOptional(),
    parent: TableCompactSchema.meta({
      description: 'The table the user or team is a member of.',
    }).exactOptional(),
    member: MemberCompactSchema.meta({
      description: 'Member can be a user or a team.',
    }).exactOptional(),
    access_level: z
      .enum(['admin', 'editor', 'commenter', 'viewer'])
      .meta({
        description: "The member's access level in the table.",
        examples: ['viewer'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "A user or team's membership in a table." })
  .meta({ ref: 'TableMembershipCompact' })

export type TableMembershipCompact = z.infer<typeof TableMembershipCompactSchema>

export const RecordItemCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['record'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the record.', examples: ['Q3 renewal'] })
      .exactOptional(),
  })
  .meta({
    description:
      "A *record* is a single row in a table. Fields on a record are backed by the table's custom field settings.",
  })
  .meta({ ref: 'RecordItemCompact' })

export type RecordItemCompact = z.infer<typeof RecordItemCompactSchema>

export const RecordMembershipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['membership'],
        readOnly: true,
      })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({ description: 'Type of the membership.', examples: ['record_membership'] })
      .exactOptional(),
    parent: RecordItemCompactSchema.meta({
      description: 'The record the user or team is a member of.',
    }).exactOptional(),
    member: MemberCompactSchema.meta({
      description: 'Member can be a user or a team.',
    }).exactOptional(),
    access_level: z
      .enum(['admin', 'editor', 'commenter', 'viewer'])
      .meta({
        description: "The member's access level in the record.",
        examples: ['viewer'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "A user or team's membership in a record." })
  .meta({ ref: 'RecordMembershipCompact' })

export type RecordMembershipCompact = z.infer<typeof RecordMembershipCompactSchema>

export const MembershipCompactSchema = z
  .union([
    GoalMembershipCompactSchema,
    ProjectMembershipCompactResponseSchema,
    PortfolioMembershipCompactResponseSchema,
    CustomFieldMembershipCompactSchema,
    CustomTypeMembershipCompactSchema,
    TableMembershipCompactSchema,
    RecordMembershipCompactSchema,
  ])
  .meta({ ref: 'MembershipCompact' })

export type MembershipCompact = z.infer<typeof MembershipCompactSchema>

export const ModifyDependenciesRequestSchema = z
  .object({
    dependencies: z
      .array(z.string())
      .meta({ description: 'An array of task gids that a task depends on.' })
      .exactOptional(),
  })
  .meta({ examples: [{ dependencies: ['133713', '184253'] }] })
  .meta({ ref: 'ModifyDependenciesRequest' })

export type ModifyDependenciesRequest = z.infer<typeof ModifyDependenciesRequestSchema>

export const ModifyDependentsRequestSchema = z
  .object({
    dependents: z
      .array(z.string())
      .meta({ description: 'An array of task gids that are dependents of the given task.' })
      .exactOptional(),
  })
  .meta({
    description: 'A set of dependent tasks.',
    examples: [{ dependents: ['133713', '184253'] }],
  })
  .meta({ ref: 'ModifyDependentsRequest' })

export type ModifyDependentsRequest = z.infer<typeof ModifyDependentsRequestSchema>

export const NextPageSchema = z
  .object({
    offset: z
      .string()
      .meta({
        description: 'Pagination offset for the request.',
        examples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'],
        readOnly: true,
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'A relative path containing the query parameters to fetch for next_page',
        examples: ['/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'],
        readOnly: true,
      })
      .exactOptional(),
    uri: z
      .url()
      .meta({
        description: 'A full uri containing the query parameters to fetch for next_page',
        examples: [
          'https://app.asana.com/api/1.0/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
        ],
        readOnly: true,
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      '*Conditional*. This property is only present when a limit query parameter is provided in the request. When making a paginated request, the API will return a number of results as specified by the limit parameter. If more results exist, then the response will contain a next_page attribute, which will include an offset, a relative path attribute, and a full uri attribute. If there are no more pages available, next_page will be null and no offset will be provided. Note that an offset token will expire after some time, as data may have changed.',
  })
  .meta({ ref: 'NextPage' })

export type NextPage = z.infer<typeof NextPageSchema>

export const NotificationCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['notification'],
        readOnly: true,
      }),
  })
  .meta({
    description:
      'A *notification* is a recipient-specific record generated for the authenticated user when a story they should be notified about occurs in Asana. Multiple notifications can refer to the same underlying story, one per eligible recipient.',
  })
  .meta({ ref: 'NotificationCompact' })

export type NotificationCompact = z.infer<typeof NotificationCompactSchema>

export const NotificationBaseSchema = NotificationCompactSchema

export type NotificationBase = z.infer<typeof NotificationBaseSchema>

export const StoryCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['story'], readOnly: true })
      .exactOptional(),
    comment_gid: z
      .string()
      .nullable()
      .meta({
        description:
          "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    anchor_gid: z
      .string()
      .nullable()
      .meta({
        description:
          "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
    created_by: UserCompactSchema.exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['comment_added'],
        readOnly: true,
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          '*Create-only*. Human-readable text for the story or comment.\nThis will not include the name of the creator.\n*Note: This is not guaranteed to be stable for a given type of story. For example, text for a reassignment may not always say “assigned to …” as the text for a story can both be edited and change based on the language settings of the user making the request.*\nUse the `resource_subtype` property to discover the action that created the story.',
        examples: ['marked today'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A story represents an activity associated with an object in the Asana system.',
  })
  .meta({ ref: 'StoryCompact' })

export type StoryCompact = z.infer<typeof StoryCompactSchema>

export const NotificationResponseSchema = z
  .intersection(
    NotificationBaseSchema,
    z.object({
      priority_classification: z
        .literal('unclassified')
        .meta({
          description: "The notification's Priority classification.",
          examples: ['unclassified'],
          readOnly: true,
        }),
      story_resource_subtype: z
        .string()
        .meta({
          description: 'The stable public subtype of the Story that produced the notification.',
          examples: ['comment_added'],
          readOnly: true,
        }),
      work_objects: z
        .array(AsanaNamedResourceSchema)
        .meta({
          description:
            'Work referenced by the notification. Each entry is a compact representation of the underlying Asana resource.',
          readOnly: true,
        }),
      story: StoryCompactSchema.nullable().meta({
        description:
          'The Story that produced the notification. This is `null` when the activity is not exposed through the Stories API.',
        readOnly: true,
      }),
      created_by: z.intersection(
        AsanaNamedResourceSchema,
        z
          .object({})
          .nullable()
          .meta({
            description:
              'The computed actor responsible for the underlying activity, or `null` when no actor is available.',
            readOnly: true,
          }),
      ),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the notification was created.',
          examples: ['2026-08-20T18:42:31.123Z'],
          readOnly: true,
        }),
      is_read: z
        .boolean()
        .meta({
          description: "Whether the notification is effectively read in the user's Inbox.",
          examples: [false],
          readOnly: true,
        }),
    }),
  )
  .meta({ ref: 'NotificationResponse' })

export type NotificationResponse = z.infer<typeof NotificationResponseSchema>

export const OooEntryBaseSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['ooo_entry'],
        readOnly: true,
      })
      .exactOptional(),
    start_date: z.iso
      .date()
      .meta({ description: 'The day on which the OOO entry starts.', examples: ['2024-01-01'] })
      .exactOptional(),
    end_date: z.iso
      .date()
      .meta({ description: 'The day on which the OOO entry ends.', examples: ['2024-01-15'] })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'OooEntryBase' })

export type OooEntryBase = z.infer<typeof OooEntryBaseSchema>

export const OooEntryResponseSchema = z
  .intersection(
    OooEntryBaseSchema,
    z.object({
      user: UserCompactSchema.meta({
        description: 'The user who is out of office.',
      }).exactOptional(),
      created_by: UserCompactSchema.meta({
        description: 'The user who created the OOO entry.',
      }).exactOptional(),
    }),
  )
  .meta({ ref: 'OooEntryResponse' })

export type OooEntryResponse = z.infer<typeof OooEntryResponseSchema>

export const OooEntryCreateRequestSchema = z
  .intersection(
    OooEntryBaseSchema,
    z.object({
      user: z
        .string()
        .meta({ description: 'Globally unique identifier for the user who is out of office.' })
        .exactOptional(),
      workspace: z
        .string()
        .meta({ description: 'Globally unique identifier for the workspace.', examples: ['98765'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'OooEntryCreateRequest' })

export type OooEntryCreateRequest = z.infer<typeof OooEntryCreateRequestSchema>

export const OooEntryUpdateRequestSchema = OooEntryBaseSchema

export type OooEntryUpdateRequest = z.infer<typeof OooEntryUpdateRequestSchema>

export const OrganizationExportCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['organization_export'],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
    download_url: z
      .url()
      .nullable()
      .meta({
        description:
          'Download this URL to retrieve the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
        examples: [
          'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
        ],
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['pending', 'started', 'finished', 'error'])
      .meta({
        description: 'The current state of the export.',
        examples: ['started'],
        readOnly: true,
      })
      .exactOptional(),
    organization: WorkspaceCompactSchema.exactOptional(),
  })
  .meta({
    description:
      'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
  })
  .meta({ ref: 'OrganizationExportCompact' })

export type OrganizationExportCompact = z.infer<typeof OrganizationExportCompactSchema>

export const OrganizationExportBaseSchema = OrganizationExportCompactSchema

export type OrganizationExportBase = z.infer<typeof OrganizationExportBaseSchema>

export const OrganizationExportRequestSchema = z
  .object({
    organization: z
      .string()
      .meta({
        description: 'Globally unique identifier for the workspace or organization.',
        examples: ['1331'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An *organization_export* request starts a job to export the complete data of the given Organization.',
  })
  .meta({ ref: 'OrganizationExportRequest' })

export type OrganizationExportRequest = z.infer<typeof OrganizationExportRequestSchema>

export const OrganizationExportResponseSchema = OrganizationExportCompactSchema

export type OrganizationExportResponse = z.infer<typeof OrganizationExportResponseSchema>

export const PortfolioAddItemRequestSchema = z
  .object({
    item: z.string().meta({ description: 'The item to add to the portfolio.', examples: ['1331'] }),
    insert_before: z
      .string()
      .meta({
        description:
          'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      })
      .exactOptional(),
    insert_after: z
      .string()
      .meta({
        description:
          'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortfolioAddItemRequest' })

export type PortfolioAddItemRequest = z.infer<typeof PortfolioAddItemRequestSchema>

export const PortfolioBaseSchema = z
  .intersection(
    PortfolioCompactSchema,
    z.object({
      archived: z
        .boolean()
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). True if the portfolio is archived, false if not. Archived portfolios do not show in the UI by default and may be treated differently for queries.',
          examples: [false],
        })
        .exactOptional(),
      color: z
        .enum([
          'dark-pink',
          'dark-green',
          'dark-blue',
          'dark-red',
          'dark-teal',
          'dark-brown',
          'dark-orange',
          'dark-purple',
          'dark-warm-gray',
          'light-pink',
          'light-green',
          'light-blue',
          'light-red',
          'light-teal',
          'light-brown',
          'light-orange',
          'light-purple',
          'light-warm-gray',
        ])
        .meta({ description: 'Color of the portfolio.', examples: ['light-green'] })
        .exactOptional(),
      start_on: z.iso
        .date()
        .nullable()
        .meta({
          description:
            'The day on which work for this portfolio begins, or null if the portfolio has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
          examples: ['2019-09-14'],
        })
        .exactOptional(),
      due_on: z.iso
        .date()
        .nullable()
        .meta({
          description:
            'The day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
          examples: ['2019-09-15'],
        })
        .exactOptional(),
      default_access_level: z
        .enum(['admin', 'editor', 'viewer'])
        .meta({
          description: 'The default access level when inviting new members to the portfolio',
          examples: ['viewer'],
        })
        .exactOptional(),
      public: z
        .boolean()
        .meta({
          description:
            "Defines whether the portfolio is public to its workspace members. `true` if the portfolio is public to workspace members, `false` if it's visible only to members of the portfolio. New portfolios are private by default.",
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'PortfolioBase' })

export type PortfolioBase = z.infer<typeof PortfolioBaseSchema>

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = z.infer<typeof PortfolioMembershipBaseSchema>

export const DeprecatedPortfolioMembershipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['portfolio_membership'],
        readOnly: true,
      })
      .exactOptional(),
    portfolio: PortfolioCompactSchema.meta({
      description: '[Opt In](/docs/inputoutput-options). The portfolio the user is a member of.',
    }).exactOptional(),
    user: UserCompactSchema.exactOptional(),
    access_level: z
      .enum(['admin', 'editor', 'viewer'])
      .meta({
        description:
          'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
        examples: ['admin'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'This object determines if a user is a member of a portfolio.' })
  .meta({ ref: 'DeprecatedPortfolioMembershipCompact' })

export type DeprecatedPortfolioMembershipCompact = z.infer<
  typeof DeprecatedPortfolioMembershipCompactSchema
>

export const DeprecatedPortfolioMembershipBaseSchema = DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipBase = z.infer<
  typeof DeprecatedPortfolioMembershipBaseSchema
>

export const DeprecatedPortfolioMembershipResponseSchema =
  DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipResponse = z.infer<
  typeof DeprecatedPortfolioMembershipResponseSchema
>

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipResponse = z.infer<typeof PortfolioMembershipResponseSchema>

export const PortfolioRemoveItemRequestSchema = z
  .object({
    item: z
      .string()
      .meta({ description: 'The item to remove from the portfolio.', examples: ['1331'] }),
  })
  .meta({ ref: 'PortfolioRemoveItemRequest' })

export type PortfolioRemoveItemRequest = z.infer<typeof PortfolioRemoveItemRequestSchema>

export const PortfolioRequestSchema = z
  .intersection(
    PortfolioBaseSchema,
    z.object({
      workspace: z
        .string()
        .meta({
          description:
            '*Create-only*. The workspace or organization that the portfolio belongs to.',
          examples: ['167589'],
        })
        .exactOptional(),
      custom_type: z
        .string()
        .nullable()
        .meta({
          description:
            "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          examples: ['12345'],
          readOnly: false,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'PortfolioRequest' })

export type PortfolioRequest = z.infer<typeof PortfolioRequestSchema>

export const PortfolioUpdateRequestSchema = z
  .intersection(
    PortfolioBaseSchema,
    z.object({
      custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
        })
        .exactOptional(),
      html_custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          examples: [
            {
              '5678904321': '<body><strong>Bold text</strong></body>',
              '4578152156': '<body><code>Code block</code></body>',
            },
          ],
        })
        .exactOptional(),
      custom_type: z
        .string()
        .nullable()
        .meta({
          description:
            "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          examples: ['12345'],
          readOnly: false,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'PortfolioUpdateRequest' })

export type PortfolioUpdateRequest = z.infer<typeof PortfolioUpdateRequestSchema>

export const PortfolioResponseSchema = z
  .intersection(
    PortfolioBaseSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      created_by: UserCompactSchema.exactOptional(),
      custom_field_settings: z
        .array(CustomFieldSettingResponseSchema)
        .meta({
          description:
            'Array of custom field definitions that are enabled for the portfolio. These represent which custom fields are available to be used on items within the portfolio, but do not include any values.',
        })
        .exactOptional(),
      current_status_update: z
        .intersection(
          StatusUpdateCompactSchema,
          z
            .any()
            .nullable()
            .meta({ description: 'The latest `status_update` posted to this portfolio.' }),
        )
        .exactOptional(),
      custom_fields: z
        .array(CustomFieldCompactSchema)
        .meta({
          description:
            'Array of custom field values applied directly to the portfolio itself. These represent the values set on the portfolio, not the fields available for items in the portfolio.',
        })
        .exactOptional(),
      members: z.array(UserCompactSchema).meta({ readOnly: true }).exactOptional(),
      owner: UserCompactSchema.exactOptional(),
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({
              description:
                '*Create-only*. The workspace or organization that the portfolio belongs to.',
            }),
        )
        .exactOptional(),
      permalink_url: z
        .string()
        .meta({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        })
        .exactOptional(),
      privacy_setting: z
        .enum(['public_to_domain', 'members_only'])
        .meta({
          description:
            'The privacy setting of the portfolio. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
          examples: ['members_only'],
        })
        .exactOptional(),
      project_templates: z
        .array(ProjectTemplateCompactSchema)
        .meta({
          description: 'Array of project templates that are in the portfolio',
          readOnly: true,
        })
        .exactOptional(),
      custom_type: CustomTypeCompactSchema.nullable().exactOptional(),
    }),
  )
  .meta({ ref: 'PortfolioResponse' })

export type PortfolioResponse = z.infer<typeof PortfolioResponseSchema>

export const PortfolioItemCompactSchema = z
  .union([ProjectCompactSchema, PortfolioCompactSchema])
  .meta({ ref: 'PortfolioItemCompact' })

export type PortfolioItemCompact = z.infer<typeof PortfolioItemCompactSchema>

export const PreviewSchema = z
  .object({
    fallback: z
      .string()
      .meta({
        description: 'Some fallback text to display if unable to display the full preview.',
        examples: [
          'Greg: Great! I like this idea.\\n\\nhttps//a_company.slack.com/archives/ABCDEFG/12345678',
        ],
      })
      .exactOptional(),
    footer: z
      .string()
      .meta({ description: 'Text to display in the footer.', examples: ['Mar 17, 2019 1:25 PM'] })
      .exactOptional(),
    header: z
      .string()
      .meta({ description: 'Text to display in the header.', examples: ['Asana for Slack'] })
      .exactOptional(),
    header_link: z
      .string()
      .meta({
        description: 'Where the header will link to.',
        examples: ['https://asana.comn/apps/slack'],
      })
      .exactOptional(),
    html_text: z
      .string()
      .meta({
        description:
          'HTML formatted text for the body of the preview. See [rich text](/docs/rich-text#reading-rich-text).',
        examples: ['<body>Great! I like this idea.</body>'],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Text for the body of the preview.',
        examples: ['Great! I like this idea.'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Text to display as the title.', examples: ['Greg'] })
      .exactOptional(),
    title_link: z
      .string()
      .meta({
        description: 'Where to title will link to.',
        examples: ['https://asana.slack.com/archives/ABCDEFG/12345678'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of rich text that will be displayed as a preview to another app.\n\nThis is read-only except for a small group of whitelisted apps.',
    readOnly: true,
  })
  .meta({ ref: 'Preview' })

export type Preview = z.infer<typeof PreviewSchema>

export const ProjectStatusCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['project_status'],
        readOnly: true,
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the project status update.',
        examples: ['Status Update - Jun 15'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      '*Deprecated: new integrations should prefer the `status_update` resource.*\nA *project status* is an update on the progress of a particular project, and is sent out to all project followers when created. These updates include both text describing the update and a color code intended to represent the overall state of the project: "green" for projects that are on track, "yellow" for projects at risk, and "red" for projects that are behind.',
  })
  .meta({ ref: 'ProjectStatusCompact' })

export type ProjectStatusCompact = z.infer<typeof ProjectStatusCompactSchema>

export const ProjectStatusBaseSchema = z
  .intersection(
    ProjectStatusCompactSchema,
    z.object({
      text: z
        .string()
        .meta({
          description: 'The text content of the status update.',
          examples: ['The project is moving forward according to plan...'],
        })
        .exactOptional(),
      html_text: z
        .string()
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
          examples: [
            '<body>The project <strong>is</strong> moving forward according to plan...</body>',
          ],
        })
        .exactOptional(),
      color: z
        .enum(['green', 'yellow', 'red', 'blue', 'complete'])
        .meta({ description: 'The color associated with the status update.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectStatusBase' })

export type ProjectStatusBase = z.infer<typeof ProjectStatusBaseSchema>

export const ProjectStatusResponseSchema = z
  .intersection(
    ProjectStatusBaseSchema,
    z.object({
      author: UserCompactSchema.exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      created_by: UserCompactSchema.exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the project status.*',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectStatusResponse' })

export type ProjectStatusResponse = z.infer<typeof ProjectStatusResponseSchema>

export const ProjectBaseSchema = z
  .intersection(
    ProjectCompactSchema,
    z.object({
      archived: z
        .boolean()
        .meta({
          description:
            'True if the project is archived, false if not. Archived projects do not show in the UI by default and may be treated differently for queries.',
          examples: [false],
        })
        .exactOptional(),
      color: z
        .enum([
          'dark-pink',
          'dark-green',
          'dark-blue',
          'dark-red',
          'dark-teal',
          'dark-brown',
          'dark-orange',
          'dark-purple',
          'dark-warm-gray',
          'light-pink',
          'light-green',
          'light-blue',
          'light-red',
          'light-teal',
          'light-brown',
          'light-orange',
          'light-purple',
          'light-warm-gray',
          'none',
        ])
        .nullable()
        .meta({ description: 'Color of the project.', examples: ['light-green'] })
        .exactOptional(),
      icon: z
        .enum([
          'list',
          'board',
          'timeline',
          'calendar',
          'rocket',
          'people',
          'graph',
          'star',
          'bug',
          'light_bulb',
          'globe',
          'gear',
          'notebook',
          'computer',
          'check',
          'target',
          'html',
          'megaphone',
          'chat_bubbles',
          'briefcase',
          'page_layout',
          'mountain_flag',
          'puzzle',
          'presentation',
          'line_and_symbols',
          'speed_dial',
          'ribbon',
          'shoe',
          'shopping_basket',
          'map',
          'ticket',
          'coins',
        ])
        .nullable()
        .meta({ description: 'The icon for a project.', examples: ['chat_bubbles'] })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      current_status: z
        .intersection(
          ProjectStatusResponseSchema,
          z
            .object({})
            .nullable()
            .meta({
              description:
                '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
            }),
        )
        .exactOptional(),
      current_status_update: z
        .intersection(
          StatusUpdateCompactSchema,
          z
            .object({})
            .nullable()
            .meta({ description: 'The latest `status_update` posted to this project.' }),
        )
        .exactOptional(),
      custom_field_settings: z
        .array(CustomFieldSettingResponseSchema)
        .meta({
          description:
            'Array of custom field definitions that are enabled for the project. These represent which custom fields are available to be used on tasks within the project, but do not include any values.',
          readOnly: true,
        })
        .exactOptional(),
      default_view: z
        .enum(['list', 'board', 'calendar', 'timeline'])
        .meta({
          description: 'The default view (list, board, calendar, or timeline) of a project.',
          examples: ['calendar'],
        })
        .exactOptional(),
      due_date: z.iso
        .date()
        .nullable()
        .meta({
          description: '*Deprecated: new integrations should prefer the `due_on` field.*',
          examples: ['2019-09-15'],
        })
        .exactOptional(),
      due_on: z.iso
        .date()
        .nullable()
        .meta({
          description:
            'The day on which this project is due. This takes a date with format YYYY-MM-DD.',
          examples: ['2019-09-15'],
        })
        .exactOptional(),
      html_notes: z
        .string()
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). The notes of the project with formatting as HTML. See [rich text](/docs/rich-text).',
          examples: ['<body>These are things we need to purchase.</body>'],
        })
        .exactOptional(),
      members: z
        .array(UserCompactSchema)
        .meta({ description: 'Array of users who are members of this project.', readOnly: true })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The time at which this project was last modified.\n*Note: This does not currently reflect any changes in associations such as tasks or comments that may have been added or removed from the project.*',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      notes: z
        .string()
        .meta({
          description:
            'Free-form textual information associated with the project (ie., its description).',
          examples: ['These are things we need to purchase.'],
        })
        .exactOptional(),
      public: z
        .boolean()
        .meta({
          description: '*Deprecated:* new integrations use `privacy_setting` instead.',
          examples: [false],
          deprecated: true,
        })
        .exactOptional(),
      privacy_setting: z
        .enum(['public_to_workspace', 'private_to_team', 'private'])
        .meta({
          description:
            'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
          examples: ['public_to_workspace'],
        })
        .exactOptional(),
      start_on: z.iso
        .date()
        .nullable()
        .meta({
          description:
            'The day on which work for this project begins, or null if the project has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
          examples: ['2019-09-14'],
        })
        .exactOptional(),
      default_access_level: z
        .enum(['admin', 'editor', 'commenter', 'viewer'])
        .meta({
          description:
            'The default access for users or teams who join or are added as members to the project.',
          examples: ['admin'],
        })
        .exactOptional(),
      minimum_access_level_for_customization: z
        .enum(['admin', 'editor'])
        .meta({
          description:
            "The minimum access level needed for project members to modify this project's workflow and appearance.",
          examples: ['admin'],
        })
        .exactOptional(),
      minimum_access_level_for_sharing: z
        .enum(['admin', 'editor'])
        .meta({
          description:
            'The minimum access level needed for project members to share the project and manage project memberships.',
          examples: ['admin'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectBase' })

export type ProjectBase = z.infer<typeof ProjectBaseSchema>

export const ProjectBriefCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['project_brief'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *Project Brief* allows you to explain the what and why of the project to your team.',
  })
  .meta({ ref: 'ProjectBriefCompact' })

export type ProjectBriefCompact = z.infer<typeof ProjectBriefCompactSchema>

export const ProjectBriefBaseSchema = z
  .intersection(
    ProjectBriefCompactSchema,
    z.object({
      title: z
        .string()
        .meta({
          description: 'The title of the project brief.',
          examples: ['Stuff to buy — Project Brief'],
        })
        .exactOptional(),
      html_text: z
        .string()
        .meta({
          description:
            'HTML formatted text for the project brief. See [rich text](/docs/rich-text).',
          examples: ['<body>This is a <strong>project brief</strong>.</body>'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectBriefBase' })

export type ProjectBriefBase = z.infer<typeof ProjectBriefBaseSchema>

export const ProjectBriefRequestSchema = z
  .intersection(
    ProjectBriefBaseSchema,
    z.object({
      text: z
        .string()
        .meta({
          description:
            'The plain text of the project brief. When writing to a project brief, you can specify either `html_text` (preferred) or `text`, but not both.',
          examples: ['This is a project brief.'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectBriefRequest' })

export type ProjectBriefRequest = z.infer<typeof ProjectBriefRequestSchema>

export const ProjectBriefResponseSchema = z
  .intersection(
    ProjectBriefBaseSchema,
    z.object({
      text: z
        .string()
        .meta({
          description: '[Opt In](/docs/inputoutput-options). The plain text of the project brief.',
          examples: ['This is a project brief.'],
        })
        .exactOptional(),
      permalink_url: z
        .string()
        .meta({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/11111111/22222222'],
          readOnly: true,
        })
        .exactOptional(),
      project: z
        .intersection(
          ProjectCompactSchema,
          z
            .object({})
            .meta({ description: 'The project with which this project brief is associated.' }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectBriefResponse' })

export type ProjectBriefResponse = z.infer<typeof ProjectBriefResponseSchema>

export const ProjectDuplicateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the new project.', examples: ['New Project Name'] }),
    include: z
      .string()
      .regex(
        /([allocations|forms|members|notes|permissions|task_assignee|task_attachments|task_dates|task_dependencies|task_followers|task_notes|task_projects|task_subtasks|task_tags|task_templates|task_type_default])(,\1)*/,
      )
      .meta({
        description:
          'A comma-separated list of elements to include when duplicating a project.\nSome elements are automatically included and cannot be excluded,\nwhile others are **optional** and must be explicitly specified in this field.\n\n**Auto-included fields (non-configurable)**\n- Tasks\n- [Project Views](https://asana.com/features/project-management/project-views)\n(i.e., tabs in a project such as List, Board, Dashboard, etc.)\n- [Rules](https://help.asana.com/s/article/rules)\n\n*Note: The Owner of the Rules copied to the new project is the user who performs the API call.\nIf the duplication is performed using a [Service Account](/docs/authentication#/service-account),\nnote that Service Accounts cannot access the UI to modify or pause Rules.\nTo prevent unwanted automation behavior, consider pausing Rules in the source project before duplication —\ntheir active/paused state is preserved in the new project.*\n\n**Optional fields (configurable)**\n- allocations\n- forms\n- members\n- notes\n- permissions\n- task_assignee\n- task_attachments\n- task_dates\n- task_dependencies\n- task_followers\n- task_notes\n- task_projects\n- task_subtasks\n- task_tags\n- task_templates\n- task_type_default',
        examples: [
          [
            'allocations,forms,members,notes,permissions,task_assignee,task_attachments,task_dates,task_dependencies,task_followers,task_notes,task_projects,task_subtasks,task_tags,task_templates,task_type_default',
          ],
        ],
      })
      .exactOptional(),
    schedule_dates: z
      .object({
        should_skip_weekends: z
          .boolean()
          .meta({
            description: '**Required**: Determines if the auto-shifted dates should skip weekends.',
            examples: [true],
          })
          .exactOptional(),
        due_on: z
          .string()
          .meta({
            description:
              'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
            examples: ['2019-05-21'],
          })
          .exactOptional(),
        start_on: z
          .string()
          .meta({
            description:
              'Sets the first start date in the duplicated project to the given date. The rest of the start dates will be offset by the same amount as the start dates in the original project.',
            examples: ['2019-05-21'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires `should_skip_weekends` and either `start_on` or `due_on`, but not both.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProjectDuplicateRequest' })

export type ProjectDuplicateRequest = z.infer<typeof ProjectDuplicateRequestSchema>

export const PortfolioDuplicateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the new portfolio.', examples: ['New Portfolio Name'] }),
    include: z
      .string()
      .meta({
        description:
          'A comma-separated list of elements to include when duplicating a portfolio.\n\n**Auto-included fields (non-configurable)**\n- Custom field settings\n- Views (tabs)\n\n**Optional fields (configurable)**\n- description\n- members\n- permissions\n- templates\n- rules\n- child_projects\n- child_portfolios',
        examples: [
          ['description,members,permissions,templates,rules,child_projects,child_portfolios'],
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortfolioDuplicateRequest' })

export type PortfolioDuplicateRequest = z.infer<typeof PortfolioDuplicateRequestSchema>

export const CustomFieldMembershipBaseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipBase = z.infer<typeof CustomFieldMembershipBaseSchema>

export const CustomFieldMembershipResponseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipResponse = z.infer<typeof CustomFieldMembershipResponseSchema>

export const CustomTypeMembershipBaseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipBase = z.infer<typeof CustomTypeMembershipBaseSchema>

export const CustomTypeMembershipResponseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipResponse = z.infer<typeof CustomTypeMembershipResponseSchema>

export const TableMembershipResponseSchema = TableMembershipCompactSchema

export type TableMembershipResponse = z.infer<typeof TableMembershipResponseSchema>

export const RecordMembershipResponseSchema = RecordMembershipCompactSchema

export type RecordMembershipResponse = z.infer<typeof RecordMembershipResponseSchema>

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = z.infer<typeof ProjectMembershipBaseSchema>

export const ProjectMembershipNormalResponseSchema = z
  .intersection(
    ProjectMembershipCompactSchema,
    z.object({
      user: UserCompactSchema.exactOptional(),
      project: ProjectCompactSchema.meta({
        description: '[Opt In](/docs/inputoutput-options). The project the user is a member of.',
      }).exactOptional(),
      resource_type: z
        .string()
        .meta({ description: 'The base type of this resource.', examples: ['project_membership'] })
        .exactOptional(),
      write_access: z
        .enum(['full_write', 'comment_only'])
        .meta({
          description: 'Whether the member has full access or comment-only access to the project.',
          examples: ['full_write'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectMembershipNormalResponse' })

export type ProjectMembershipNormalResponse = z.infer<typeof ProjectMembershipNormalResponseSchema>

export const ProjectPortfolioSettingCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['project_portfolio_setting'],
        readOnly: true,
      })
      .exactOptional(),
    project: z
      .intersection(ProjectCompactSchema, z.object({}))
      .meta({ description: 'The project associated with this setting.' })
      .exactOptional(),
    portfolio: z
      .intersection(PortfolioCompactSchema, z.object({}))
      .meta({ description: 'The portfolio associated with this setting.' })
      .exactOptional(),
    is_access_control_inherited: z
      .boolean()
      .meta({
        description: 'When true, the portfolio members gain access to the project.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A project portfolio setting represents the relationship between a project and a portfolio, including configuration such as access control inheritance.',
  })
  .meta({ ref: 'ProjectPortfolioSettingCompact' })

export type ProjectPortfolioSettingCompact = z.infer<typeof ProjectPortfolioSettingCompactSchema>

export const ProjectPortfolioSettingResponseSchema = z
  .intersection(
    ProjectPortfolioSettingCompactSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this project portfolio setting was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectPortfolioSettingResponse' })

export type ProjectPortfolioSettingResponse = z.infer<typeof ProjectPortfolioSettingResponseSchema>

export const ProjectPortfolioSettingUpdateRequestSchema = z
  .object({
    is_access_control_inherited: z
      .boolean()
      .meta({
        description: 'When true, the portfolio members gain access to the project.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProjectPortfolioSettingUpdateRequest' })

export type ProjectPortfolioSettingUpdateRequest = z.infer<
  typeof ProjectPortfolioSettingUpdateRequestSchema
>

export const ProjectRequestSchema = z
  .intersection(
    ProjectBaseSchema,
    z.object({
      custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
        })
        .exactOptional(),
      html_custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          examples: [
            {
              '5678904321': '<body><strong>Bold text</strong></body>',
              '4578152156': '<body><code>Code block</code></body>',
            },
          ],
        })
        .exactOptional(),
      followers: z
        .string()
        .meta({
          description:
            '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          examples: ['12345,23456'],
        })
        .exactOptional(),
      owner: z
        .string()
        .nullable()
        .meta({
          description: 'The current owner of the project, may be null.',
          examples: ['12345'],
        })
        .exactOptional(),
      team: z
        .string()
        .meta({
          description:
            '*Deprecated:* The team to share this project with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` to share a project with a team after creation.',
          examples: ['12345'],
          deprecated: true,
        })
        .exactOptional(),
      workspace: z
        .string()
        .meta({ description: 'The `gid` of a workspace.', examples: ['12345'] })
        .exactOptional(),
      custom_type: z
        .string()
        .nullable()
        .meta({
          description:
            "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          examples: ['12345'],
          readOnly: false,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectRequest' })

export type ProjectRequest = z.infer<typeof ProjectRequestSchema>

export const ProjectUpdateRequestSchema = z
  .intersection(
    ProjectBaseSchema,
    z.object({
      custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
        })
        .exactOptional(),
      html_custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          examples: [
            {
              '5678904321': '<body><strong>Bold text</strong></body>',
              '4578152156': '<body><code>Code block</code></body>',
            },
          ],
        })
        .exactOptional(),
      followers: z
        .string()
        .meta({
          description:
            '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          examples: ['12345,23456'],
        })
        .exactOptional(),
      owner: z
        .string()
        .nullable()
        .meta({
          description: 'The current owner of the project, may be null.',
          examples: ['12345'],
        })
        .exactOptional(),
      team: z
        .string()
        .meta({
          description:
            '*Deprecated:* Updating the team a project is shared with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` instead to manage team sharing.',
          examples: ['12345'],
          deprecated: true,
        })
        .exactOptional(),
      custom_type: z
        .string()
        .nullable()
        .meta({
          description:
            "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          examples: ['12345'],
          readOnly: false,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectUpdateRequest' })

export type ProjectUpdateRequest = z.infer<typeof ProjectUpdateRequestSchema>

export const ProjectResponseSchema = z
  .intersection(
    ProjectBaseSchema,
    z.object({
      custom_fields: z
        .array(CustomFieldCompactSchema)
        .meta({
          description:
            'Array of custom field values applied directly to the project itself. These represent the values set on the project, not the fields available for tasks in the project.',
          readOnly: true,
        })
        .exactOptional(),
      completed: z
        .boolean()
        .meta({
          description: 'True if the project is currently marked complete, false if not.',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      completed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The time at which this project was completed, or null if the project is not completed.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      completed_by: z
        .intersection(
          UserCompactSchema,
          z
            .any()
            .nullable()
            .meta({
              description:
                'The user that marked this project complete, or null if the project is not completed.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      followers: z
        .array(UserCompactSchema)
        .meta({
          description:
            'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          readOnly: true,
        })
        .exactOptional(),
      owner: z
        .intersection(UserCompactSchema, z.object({}).nullable())
        .meta({ description: 'The current owner of the project, may be null.' })
        .exactOptional(),
      team: z
        .intersection(
          TeamCompactSchema,
          z.object({}).meta({ description: 'The team that this project is shared with.' }),
        )
        .exactOptional(),
      permalink_url: z
        .string()
        .meta({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/1/12345/project/123456789'],
          readOnly: true,
        })
        .exactOptional(),
      project_brief: z
        .intersection(
          ProjectBriefCompactSchema,
          z
            .object({})
            .nullable()
            .meta({
              description:
                '[Opt In](/docs/inputoutput-options). The project brief associated with this project.',
            }),
        )
        .exactOptional(),
      created_from_template: z
        .intersection(
          ProjectTemplateCompactSchema,
          z
            .object({})
            .nullable()
            .meta({
              description:
                '[Opt In](/docs/inputoutput-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
            }),
        )
        .exactOptional(),
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({
              description:
                '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time. If the workspace for your project is an organization, you must also supply a `team` in the request body.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      custom_type: CustomTypeCompactSchema.nullable().exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectResponse' })

export type ProjectResponse = z.infer<typeof ProjectResponseSchema>

export const ProjectSectionInsertRequestSchema = z
  .object({
    section: z.string().meta({ description: 'The section to reorder.', examples: ['321654'] }),
    before_section: z
      .string()
      .meta({
        description:
          'Insert the given section immediately before the section specified by this parameter.',
        examples: ['86420'],
      })
      .exactOptional(),
    after_section: z
      .string()
      .meta({
        description:
          'Insert the given section immediately after the section specified by this parameter.',
        examples: ['987654'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProjectSectionInsertRequest' })

export type ProjectSectionInsertRequest = z.infer<typeof ProjectSectionInsertRequestSchema>

export const ProjectStatusRequestSchema = z
  .intersection(
    ProjectStatusBaseSchema,
    z.looseObject({}).refine((val) => ['color'].every((key) => key in val)),
  )
  .meta({ ref: 'ProjectStatusRequest' })

export type ProjectStatusRequest = z.infer<typeof ProjectStatusRequestSchema>

export const DateVariableCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description:
          'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
        examples: ['1'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the date variable.',
        examples: ['Start Date'],
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of what the date variable is used for when instantiating a project.',
        examples: ['Choose a start date for your project.'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DateVariableCompact' })

export type DateVariableCompact = z.infer<typeof DateVariableCompactSchema>

export const TemplateRoleSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['task'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the template role.', examples: ['Designer'] })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'TemplateRole' })

export type TemplateRole = z.infer<typeof TemplateRoleSchema>

export const ProjectTemplateBaseSchema = z
  .intersection(
    ProjectTemplateCompactSchema,
    z.object({
      description: z
        .string()
        .meta({
          description: 'Free-form textual information associated with the project template',
          examples: ['These are things we need to pack for a trip.'],
        })
        .exactOptional(),
      html_description: z
        .string()
        .meta({
          description:
            'The description of the project template with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).',
          examples: ['<body>These are things we need to pack for a trip.</body>'],
        })
        .exactOptional(),
      public: z
        .boolean()
        .meta({
          description: 'True if the project template is public to its team.',
          examples: [false],
        })
        .exactOptional(),
      owner: z
        .intersection(UserCompactSchema, z.object({}).nullable())
        .meta({ description: 'The current owner of the project template, may be null.' })
        .exactOptional(),
      team: TeamCompactSchema.exactOptional(),
      requested_dates: z
        .array(DateVariableCompactSchema)
        .meta({
          description:
            'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
          readOnly: true,
        })
        .exactOptional(),
      color: z
        .enum([
          'dark-pink',
          'dark-green',
          'dark-blue',
          'dark-red',
          'dark-teal',
          'dark-brown',
          'dark-orange',
          'dark-purple',
          'dark-warm-gray',
          'light-pink',
          'light-green',
          'light-blue',
          'light-red',
          'light-teal',
          'light-brown',
          'light-orange',
          'light-purple',
          'light-warm-gray',
        ])
        .nullable()
        .meta({ description: 'Color of the project template.', examples: ['light-green'] })
        .exactOptional(),
      requested_roles: z
        .array(TemplateRoleSchema)
        .meta({
          description:
            'Array of template roles in this project template. User Ids can be provided for these variables when instantiating a project to assign template tasks to the user.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectTemplateBase' })

export type ProjectTemplateBase = z.infer<typeof ProjectTemplateBaseSchema>

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = z.infer<typeof ProjectTemplateResponseSchema>

export const DateVariableRequestSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description:
          'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
        examples: ['1'],
      })
      .exactOptional(),
    value: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date with which the date variable should be replaced when instantiating a project. This takes a date with `YYYY-MM-DD` format.',
        examples: ['2022-01-01'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'DateVariableRequest' })

export type DateVariableRequest = z.infer<typeof DateVariableRequestSchema>

export const RequestedRoleRequestSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the template role in the project template.',
        examples: ['1'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'A string identifying a user that should be assigned to the template role. This can either be the string "me", an email, or the gid of a user.',
        examples: ['123'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'RequestedRoleRequest' })

export type RequestedRoleRequest = z.infer<typeof RequestedRoleRequestSchema>

export const ProjectTemplateInstantiateProjectRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the new project.', examples: ['New Project Name'] }),
    team: z
      .string()
      .meta({
        description:
          '*Optional*. Sets the team of the new project. If the project template exists in an _organization_, you may specify a value for `team`. If no value is provided then it defaults to the same team as the project template.',
        examples: ['12345'],
      })
      .exactOptional(),
    public: z
      .boolean()
      .meta({
        description: '*Deprecated:* new integrations use `privacy_setting` instead.',
        examples: [true],
        deprecated: true,
      })
      .exactOptional(),
    privacy_setting: z
      .enum(['public_to_workspace', 'private_to_team', 'private'])
      .meta({
        description:
          'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
        examples: ['public_to_workspace'],
      })
      .exactOptional(),
    is_strict: z
      .boolean()
      .meta({
        description:
          '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
        examples: [true],
      })
      .exactOptional(),
    requested_dates: z
      .array(DateVariableRequestSchema)
      .meta({
        description:
          '*Conditional*. Array of mappings of date variables to calendar dates. This property is required in the instantiation request if the project template includes dates (e.g., a start date on a task).',
      })
      .exactOptional(),
    requested_roles: z
      .array(RequestedRoleRequestSchema)
      .meta({ description: 'Array of mappings of template roles to users.' })
      .exactOptional(),
  })
  .meta({ ref: 'ProjectTemplateInstantiateProjectRequest' })

export type ProjectTemplateInstantiateProjectRequest = z.infer<
  typeof ProjectTemplateInstantiateProjectRequestSchema
>

export const ProjectSaveAsTemplateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the new project template.',
        examples: ['New Project Template'],
      }),
    team: z
      .string()
      .meta({
        description:
          'Sets the team of the new project template. If the project exists in an organization, specify team and not workspace.',
        examples: ['12345'],
      })
      .exactOptional(),
    workspace: z
      .string()
      .meta({
        description:
          'Sets the workspace of the new project template. Only specify workspace if the project exists in a workspace.',
        examples: ['12345'],
      })
      .exactOptional(),
    public: z
      .boolean()
      .meta({ description: 'Sets the project template to public to its team.', examples: [true] }),
  })
  .meta({ ref: 'ProjectSaveAsTemplateRequest' })

export type ProjectSaveAsTemplateRequest = z.infer<typeof ProjectSaveAsTemplateRequestSchema>

export const RuleTriggerRequestSchema = z
  .object({
    resource: z
      .string()
      .meta({
        description:
          'The ID of the resource. For the duration of the beta, this resource is always a task, and this task must exist in the project in which the rule is created.',
        examples: ['12345'],
      }),
    action_data: z
      .any()
      .meta({
        description:
          'The dynamic keys and values of the request. These fields are intended to be used in the action for the rule associated with this trigger.',
        examples: [{ jira_ticket_name: 'Test', jira_ticket_id: '123' }],
      }),
  })
  .meta({ ref: 'RuleTriggerRequest' })

export type RuleTriggerRequest = z.infer<typeof RuleTriggerRequestSchema>

export const RuleTriggerResponseSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'Message providing more detail about the result',
        examples: ['Successfully saved the payload and ran the rule'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'RuleTriggerResponse' })

export type RuleTriggerResponse = z.infer<typeof RuleTriggerResponseSchema>

export const RemoveCustomFieldSettingRequestSchema = z
  .object({
    custom_field: z
      .string()
      .meta({
        description: 'The custom field to remove from this portfolio.',
        examples: ['14916'],
      }),
  })
  .meta({ ref: 'RemoveCustomFieldSettingRequest' })

export type RemoveCustomFieldSettingRequest = z.infer<typeof RemoveCustomFieldSettingRequestSchema>

export const RemoveFollowersRequestSchema = z
  .object({
    followers: z
      .string()
      .meta({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        examples: ['521621,621373'],
      }),
  })
  .meta({ ref: 'RemoveFollowersRequest' })

export type RemoveFollowersRequest = z.infer<typeof RemoveFollowersRequestSchema>

export const RemoveMembersRequestSchema = z
  .object({
    members: z
      .string()
      .meta({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        examples: ['521621,621373'],
      }),
  })
  .meta({ ref: 'RemoveMembersRequest' })

export type RemoveMembersRequest = z.infer<typeof RemoveMembersRequestSchema>

export const ResourceExportFiltersSchema = z
  .object({
    'assigned_by.any': z
      .array(z.string().meta({ examples: ['12345'] }))
      .meta({
        description:
          'Filter by the users who assigned the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
      })
      .exactOptional(),
    'assignee.any': z
      .array(z.string().meta({ examples: ['12345'] }))
      .meta({
        description:
          'Filter by the users who are assigned to the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
      })
      .exactOptional(),
    'commented_on_by.any': z
      .array(z.string().meta({ examples: ['12345'] }))
      .meta({
        description:
          'Filter by the users who commented on the resource. This array accepts a list of user GIDs.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Filter results to resources created after a specified date and time.',
        examples: ['2023-01-01T00:00:00Z'],
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Filter results to resources created before a specified date and time.',
        examples: ['2023-01-01T00:00:00Z'],
      })
      .exactOptional(),
    'created_by.any': z
      .array(z.string().meta({ examples: ['12345'] }))
      .meta({
        description:
          'Filter by the users who created the resource. This array accepts a list of user GIDs.',
      })
      .exactOptional(),
    'followers.any': z
      .array(z.string().meta({ examples: ['12345'] }))
      .meta({
        description:
          'Filter by the users who are following the resource. This array accepts a list of user GIDs.',
      })
      .exactOptional(),
    'liked_by.any': z
      .array(z.string().meta({ examples: ['12345'] }))
      .meta({
        description:
          'Filter by the users who liked the resource. This array accepts a list of user GIDs.',
      })
      .exactOptional(),
    'modified_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Filter results to resources modified after a specified date and time.',
        examples: ['2023-01-01T00:00:00Z'],
      })
      .exactOptional(),
    'modified_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Filter results to resources modified before a specified date and time.',
        examples: ['2023-01-01T00:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Filters to apply to a resource that will be exported. These filters can be used to narrow down the resources that are included in the export.',
  })
  .meta({ ref: 'ResourceExportFilters' })

export type ResourceExportFilters = z.infer<typeof ResourceExportFiltersSchema>

export const ResourceExportRequestParameterSchema = z
  .object({
    resource_type: z
      .string()
      .meta({
        description:
          'The type of the resource to be exported. This can be a task, team, or message.',
        examples: ['task'],
      })
      .exactOptional(),
    filters: ResourceExportFiltersSchema.exactOptional(),
    fields: z
      .array(z.string().meta({ examples: ['gid'] }))
      .meta({
        description:
          'An array of fields to include for the resource type. If not provided, all non-optional fields for the resource type will be included. This conforms to the fields optional parameter available for all Asana endpoints which is documented [here](https://developers.asana.com/docs/inputoutput-options)',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ResourceExportRequestParameter' })

export type ResourceExportRequestParameter = z.infer<typeof ResourceExportRequestParameterSchema>

export const ResourceExportRequestSchema = z
  .object({
    workspace: z
      .string()
      .meta({ description: 'Gid of a workspace.', examples: ['12345'] })
      .exactOptional(),
    export_request_parameters: z
      .array(ResourceExportRequestParameterSchema)
      .meta({
        description:
          'An object containing the parameters for the export request. The keys of this object are the GIDs of the resources to be exported. The values are objects with additional parameters for each resource.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *resource_export* request starts a job to bulk export objects for one or more resources.',
  })
  .meta({ ref: 'ResourceExportRequest' })

export type ResourceExportRequest = z.infer<typeof ResourceExportRequestSchema>

export const ResourceExportResponseSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['job'], readOnly: true })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description:
          'A *resource_export* object represents a request to bulk export objects for one or more resources.',
        examples: ['export_request'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['not_started', 'in_progress', 'succeeded', 'failed'])
      .meta({
        description: 'The current status of this job.',
        examples: ['succeeded'],
        readOnly: true,
      })
      .exactOptional(),
    new_resource_export: ResourceExportCompactSchema.exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'ResourceExportResponse' })

export type ResourceExportResponse = z.infer<typeof ResourceExportResponseSchema>

export const GraphExportRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({
        description: 'Globally unique ID of the parent object: goal, project, portfolio, or team.',
        examples: ['181636'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *graph_export* request starts a job to export data starting from a parent object.',
  })
  .meta({ ref: 'GraphExportRequest' })

export type GraphExportRequest = z.infer<typeof GraphExportRequestSchema>

export const GraphExportResponseSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['job'], readOnly: true })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description:
          'A *graph_export* object represents a request to export the data starting from a parent object',
        examples: ['graph_export_request'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['not_started', 'in_progress', 'succeeded', 'failed'])
      .meta({
        description: 'The current status of this job.',
        examples: ['succeeded'],
        readOnly: true,
      })
      .exactOptional(),
    new_graph_export: GraphExportCompactSchema.exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'GraphExportResponse' })

export type GraphExportResponse = z.infer<typeof GraphExportResponseSchema>

export const RateCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['rate'], readOnly: true })
      .exactOptional(),
    parent: ProjectCompactSchema.exactOptional(),
    resource: UserCompactSchema.exactOptional(),
    rate: z
      .number()
      .meta({ description: 'The monetary value of the rate.', examples: [100] })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({
        description: 'The currency code of the rate, set at the domain level.',
        examples: ['USD'],
        readOnly: true,
      })
      .exactOptional(),
    created_by: UserCompactSchema.meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'A *rate* is a monetary value assigned to a resource - `user` or `placeholder` - for a given `parent` object.',
  })
  .meta({ ref: 'RateCompact' })

export type RateCompact = z.infer<typeof RateCompactSchema>

export const RateBaseSchema = RateCompactSchema

export type RateBase = z.infer<typeof RateBaseSchema>

export const RateRequestSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['task'], readOnly: true })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description: 'Globally unique ID of the parent object: project.',
        examples: ['12345'],
      }),
    resource: z
      .string()
      .meta({
        description: 'Globally unique ID of the resource object: user or placeholder.',
        examples: ['12345'],
      }),
    rate: z.number().meta({ description: 'The monetary value of the rate.', examples: [100] }),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'RateRequest' })

export type RateRequest = z.infer<typeof RateRequestSchema>

export const RateUpdateRequestSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['task'], readOnly: true })
      .exactOptional(),
    rate: z
      .number()
      .meta({ description: 'The monetary value of the rate.', examples: [100] })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'RateUpdateRequest' })

export type RateUpdateRequest = z.infer<typeof RateUpdateRequestSchema>

export const RateResponseSchema = z
  .intersection(RateCompactSchema, z.object({}))
  .meta({ ref: 'RateResponse' })

export type RateResponse = z.infer<typeof RateResponseSchema>

export const PlaceholderCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['user'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The placeholder's name.", examples: ['Greg-Placeholder Sanchez'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A *placeholder* object represents a placeholder in Asana that can be used to represent a placeholder user.',
  })
  .meta({ ref: 'PlaceholderCompact' })

export type PlaceholderCompact = z.infer<typeof PlaceholderCompactSchema>

export const PlaceholderRateCompactSchema = z
  .intersection(RateCompactSchema, z.object({ resource: PlaceholderCompactSchema.exactOptional() }))
  .meta({ ref: 'PlaceholderRateCompact' })

export type PlaceholderRateCompact = z.infer<typeof PlaceholderRateCompactSchema>

export const RateOrPlaceholderCompactSchema = z
  .union([RateCompactSchema, PlaceholderRateCompactSchema])
  .meta({ ref: 'RateOrPlaceholderCompact' })

export type RateOrPlaceholderCompact = z.infer<typeof RateOrPlaceholderCompactSchema>

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = z.infer<typeof SectionBaseSchema>

export const SectionRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The text to be displayed as the section name. This cannot be an empty string.',
        examples: ['Next Actions'],
      }),
    insert_before: z
      .string()
      .meta({
        description:
          'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
        examples: ['86420'],
      })
      .exactOptional(),
    insert_after: z
      .string()
      .meta({
        description:
          'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
        examples: ['987654'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SectionRequest' })

export type SectionRequest = z.infer<typeof SectionRequestSchema>

export const SectionResponseSchema = z
  .intersection(
    SectionCompactSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      project: ProjectCompactSchema.exactOptional(),
      projects: z
        .array(ProjectCompactSchema)
        .meta({ description: '*Deprecated - please use project instead*', readOnly: true })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'SectionResponse' })

export type SectionResponse = z.infer<typeof SectionResponseSchema>

export const SectionTaskInsertRequestSchema = z
  .object({
    task: z
      .string()
      .meta({ description: 'The task to add to this section.', examples: ['123456'] }),
    insert_before: z
      .string()
      .meta({
        description:
          'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
        examples: ['86420'],
      })
      .exactOptional(),
    insert_after: z
      .string()
      .meta({
        description:
          'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
        examples: ['987654'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SectionTaskInsertRequest' })

export type SectionTaskInsertRequest = z.infer<typeof SectionTaskInsertRequestSchema>

export const StatusUpdateBaseSchema = z
  .intersection(
    StatusUpdateCompactSchema,
    z.object({
      text: z
        .string()
        .meta({
          description: 'The text content of the status update.',
          examples: ['The project is moving forward according to plan...'],
        }),
      html_text: z
        .string()
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
          examples: [
            '<body>The project <strong>is</strong> moving forward according to plan...</body>',
          ],
        })
        .exactOptional(),
      status_type: z
        .enum([
          'on_track',
          'at_risk',
          'off_track',
          'on_hold',
          'complete',
          'achieved',
          'partial',
          'missed',
          'dropped',
        ])
        .meta({
          description:
            'The type associated with the status update. This represents the current state of the object this object is on.\n\nThe valid values for `status_type` depend on the parent of the status update:\n- Projects: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Portfolios: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Goals: `on_track`, `at_risk`, `off_track`, `achieved`, `partial`, `missed`, `dropped`.',
        }),
    }),
  )
  .meta({ ref: 'StatusUpdateBase' })

export type StatusUpdateBase = z.infer<typeof StatusUpdateBaseSchema>

export const StatusUpdateRequestSchema = z
  .intersection(
    StatusUpdateBaseSchema,
    z.object({
      parent: z
        .string()
        .meta({
          description:
            'The id of parent to send this status update to. This can be a project, goal or portfolio.',
        }),
    }),
  )
  .meta({ ref: 'StatusUpdateRequest' })

export type StatusUpdateRequest = z.infer<typeof StatusUpdateRequestSchema>

export const ReactionSummaryItemCompactSchema = z
  .object({
    emoji_base: z
      .string()
      .meta({ description: 'The emoji base character used in the reaction.', examples: ['👎'] })
      .exactOptional(),
    variant: z
      .string()
      .meta({ description: 'The full emoji string used in the reaction.', examples: ['👎🏼'] })
      .exactOptional(),
    count: z
      .number()
      .meta({
        description: 'The number of reactions with the emoji variant on the object.',
        examples: [1],
      })
      .exactOptional(),
    reacted: z
      .boolean()
      .meta({
        description: 'Whether the current user has reacted with the emoji variant on the object.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'A summary of an emoji reaction on an object.' })
  .meta({ ref: 'ReactionSummaryItemCompact' })

export type ReactionSummaryItemCompact = z.infer<typeof ReactionSummaryItemCompactSchema>

export const StatusUpdateResponseSchema = z
  .intersection(
    StatusUpdateBaseSchema,
    z.object({
      author: UserCompactSchema.exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      created_by: UserCompactSchema.exactOptional(),
      hearted: z
        .boolean()
        .meta({
          description:
            '*Deprecated - please use liked instead* True if the status is hearted by the authorized user, false if not.',
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      hearts: z
        .array(LikeSchema)
        .meta({
          description:
            '*Deprecated - please use likes instead* Array of likes for users who have hearted this status.',
          readOnly: true,
        })
        .exactOptional(),
      liked: z
        .boolean()
        .meta({
          description: 'True if the status is liked by the authorized user, false if not.',
          examples: [true],
        })
        .exactOptional(),
      likes: z
        .array(LikeSchema)
        .meta({
          description: 'Array of likes for users who have liked this status.',
          readOnly: true,
        })
        .exactOptional(),
      reaction_summary: z
        .array(ReactionSummaryItemCompactSchema)
        .meta({ description: 'Summary of emoji reactions on this status.', readOnly: true })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the status.*',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      num_hearts: z
        .int()
        .meta({
          description:
            '*Deprecated - please use likes instead* The number of users who have hearted this status.',
          examples: [5],
          readOnly: true,
        })
        .exactOptional(),
      num_likes: z
        .int()
        .meta({
          description: 'The number of users who have liked this status.',
          examples: [5],
          readOnly: true,
        })
        .exactOptional(),
      parent: z
        .intersection(
          ProjectCompactSchema,
          z
            .object({})
            .meta({
              description:
                'The parent of the status update. This can be a project, goal or portfolio, and indicates that this status was sent on that object.',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'StatusUpdateResponse' })

export type StatusUpdateResponse = z.infer<typeof StatusUpdateResponseSchema>

export const StoryBaseSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['story'], readOnly: true })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['comment_added'],
        readOnly: true,
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'The plain text of the comment to add. Cannot be used with html_text.',
        examples: ['This is a comment.'],
      })
      .exactOptional(),
    html_text: z
      .string()
      .meta({
        description:
          '[Opt In](/docs/inputoutput-options). HTML formatted text for a comment. This will not include the name of the creator. See [rich text](/docs/rich-text).',
        examples: ['<body>This is a comment.</body>'],
      })
      .exactOptional(),
    is_pinned: z
      .boolean()
      .meta({
        description: '*Conditional*. Whether the story should be pinned on the resource.',
        examples: [false],
      })
      .exactOptional(),
    sticker_name: z
      .enum([
        'green_checkmark',
        'people_dancing',
        'dancing_unicorn',
        'heart',
        'party_popper',
        'people_waving_flags',
        'splashing_narwhal',
        'trophy',
        'yeti_riding_unicorn',
        'celebrating_people',
        'determined_climbers',
        'phoenix_spreading_love',
      ])
      .meta({
        description: 'The name of the sticker in this story. `null` if there is no sticker.',
        examples: ['dancing_unicorn'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A story represents an activity associated with an object in the Asana system.',
  })
  .meta({ ref: 'StoryBase' })

export type StoryBase = z.infer<typeof StoryBaseSchema>

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = z.infer<typeof StoryRequestSchema>

export const TaskStoryCreateRequestSchema = z
  .intersection(
    StoryBaseSchema,
    z.object({
      parent_comment: z
        .string()
        .meta({
          description:
            'The GID of the top-level comment envelope to reply to, exposed as `comment_gid` on story reads. This is not the story `gid`. Retrieve it with `GET /stories/{story_gid}?opt_fields=comment_gid`. The parent must belong to the task in the request URL and must not itself be a reply. Works with either `text` or `html_text`. Omit this input to create a top-level comment.',
          examples: ['12345'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TaskStoryCreateRequest' })

export type TaskStoryCreateRequest = z.infer<typeof TaskStoryCreateRequestSchema>

export const StoryResponseDatesSchema = z
  .object({
    start_on: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
        examples: ['2019-09-14'],
      })
      .exactOptional(),
    due_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
        examples: ['2019-09-15T02:06:58.158Z'],
      })
      .exactOptional(),
    due_on: z.iso
      .date()
      .meta({
        description:
          'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
        examples: ['2019-09-15'],
      })
      .exactOptional(),
  })
  .meta({ description: '*Conditional*', readOnly: true })
  .meta({ ref: 'StoryResponseDates' })

export type StoryResponseDates = z.infer<typeof StoryResponseDatesSchema>

export const TagCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['tag'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the tag. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
        examples: ['Stuff to buy'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *tag* is a label that can be attached to any task in Asana. It exists in a single workspace or organization.',
  })
  .meta({ ref: 'TagCompact' })

export type TagCompact = z.infer<typeof TagCompactSchema>

export const StoryResponseSchema = z
  .intersection(
    StoryBaseSchema,
    z.object({
      comment_gid: z
        .string()
        .nullable()
        .meta({
          description:
            "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
          examples: ['12345'],
          readOnly: true,
        })
        .exactOptional(),
      anchor_gid: z
        .string()
        .nullable()
        .meta({
          description:
            "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
          examples: ['12345'],
          readOnly: true,
        })
        .exactOptional(),
      created_by: UserCompactSchema.exactOptional(),
      type: z
        .enum(['comment', 'system'])
        .meta({ examples: ['comment'], readOnly: true })
        .exactOptional(),
      is_editable: z
        .boolean()
        .meta({
          description: '*Conditional*. Whether the text of the story can be edited after creation.',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      is_edited: z
        .boolean()
        .meta({
          description:
            '*Conditional*. Whether the text of the story has been edited after creation.',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      hearted: z
        .boolean()
        .meta({
          description:
            '*Deprecated - please use likes instead*\n*Conditional*. True if the story is hearted by the authorized user, false if not.',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      hearts: z
        .array(LikeSchema)
        .meta({
          description:
            '*Deprecated - please use likes instead*\n\n*Conditional*. Array of likes for users who have hearted this story.',
          readOnly: true,
        })
        .exactOptional(),
      num_hearts: z
        .int()
        .meta({
          description:
            '*Deprecated - please use likes instead*\n\n*Conditional*. The number of users who have hearted this story.',
          examples: [5],
          readOnly: true,
        })
        .exactOptional(),
      liked: z
        .boolean()
        .meta({
          description:
            '*Conditional*. True if the story is liked by the authorized user, false if not.',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      likes: z
        .array(LikeSchema)
        .meta({
          description: '*Conditional*. Array of likes for users who have liked this story.',
          readOnly: true,
        })
        .exactOptional(),
      num_likes: z
        .int()
        .meta({
          description: '*Conditional*. The number of users who have liked this story.',
          examples: [5],
          readOnly: true,
        })
        .exactOptional(),
      reaction_summary: z
        .array(ReactionSummaryItemCompactSchema)
        .meta({ description: 'Summary of emoji reactions on this story.', readOnly: true })
        .exactOptional(),
      previews: z
        .array(PreviewSchema)
        .meta({
          description:
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>attachments:read</code></p>\n\n*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
          readOnly: true,
        })
        .exactOptional(),
      old_name: z
        .string()
        .meta({
          description: '*Conditional* The previous name of the task before a name change.',
          examples: ['This was the old name'],
        })
        .exactOptional(),
      new_name: z
        .string()
        .nullable()
        .meta({
          description: '*Conditional* The updated name of the task after a name change.',
          examples: ['This is the new name'],
          readOnly: true,
        })
        .exactOptional(),
      old_dates: StoryResponseDatesSchema.exactOptional(),
      new_dates: StoryResponseDatesSchema.exactOptional(),
      old_resource_subtype: z
        .string()
        .meta({ description: '*Conditional*', examples: ['default_task'], readOnly: true })
        .exactOptional(),
      new_resource_subtype: z
        .string()
        .meta({ description: '*Conditional*', examples: ['milestone'], readOnly: true })
        .exactOptional(),
      story: StoryCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      assignee: UserCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      follower: UserCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      old_section: SectionCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      new_section: SectionCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      task: TaskCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      project: ProjectCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      tag: TagCompactSchema.meta({ description: '*Conditional*', readOnly: true }).exactOptional(),
      custom_field: CustomFieldCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      old_text_value: z
        .string()
        .meta({
          description:
            '*Conditional* The previous value of a text-type field before it was updated.',
          examples: ['This was the old text'],
          readOnly: true,
        })
        .exactOptional(),
      new_text_value: z
        .string()
        .meta({
          description: '*Conditional* The new value of a text-type field after it was updated.',
          examples: ['This is the new text'],
          readOnly: true,
        })
        .exactOptional(),
      old_number_value: z
        .int()
        .nullable()
        .meta({
          description:
            '*Conditional* The previous value of a number-type custom field before the update.',
          examples: [1],
          readOnly: true,
        })
        .exactOptional(),
      new_number_value: z
        .int()
        .meta({
          description:
            '*Conditional* The new value of a number-type custom field after the update.',
          examples: [2],
          readOnly: true,
        })
        .exactOptional(),
      old_enum_value: EnumOptionSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      new_enum_value: EnumOptionSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      old_date_value: z
        .intersection(
          StoryResponseDatesSchema,
          z
            .any()
            .meta({ description: '*Conditional*. The old value of a date custom field story.' }),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      new_date_value: z
        .intersection(
          StoryResponseDatesSchema,
          z
            .any()
            .meta({ description: '*Conditional* The new value of a date custom field story.' }),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      old_people_value: z
        .array(UserCompactSchema)
        .meta({
          description: '*Conditional*. The old value of a people custom field story.',
          readOnly: true,
        })
        .exactOptional(),
      new_people_value: z
        .array(UserCompactSchema)
        .meta({
          description: '*Conditional*. The new value of a people custom field story.',
          readOnly: true,
        })
        .exactOptional(),
      old_multi_enum_values: z
        .array(EnumOptionSchema)
        .meta({
          description: '*Conditional*. The old value of a multi-enum custom field story.',
          readOnly: true,
        })
        .exactOptional(),
      new_multi_enum_values: z
        .array(EnumOptionSchema)
        .meta({
          description: '*Conditional*. The new value of a multi-enum custom field story.',
          readOnly: true,
        })
        .exactOptional(),
      new_approval_status: z
        .string()
        .meta({
          description: '*Conditional*. The new value of approval status.',
          examples: ['approved'],
          readOnly: true,
        })
        .exactOptional(),
      old_approval_status: z
        .string()
        .meta({
          description: '*Conditional*. The old value of approval status.',
          examples: ['pending'],
          readOnly: true,
        })
        .exactOptional(),
      duplicate_of: TaskCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      duplicated_from: TaskCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      dependency: TaskCompactSchema.meta({
        description: '*Conditional*',
        readOnly: true,
      }).exactOptional(),
      source: z
        .enum(['web', 'email', 'mobile', 'api', 'unknown'])
        .meta({
          description: 'The component of the Asana product the user used to trigger the story.',
          examples: ['web'],
          readOnly: true,
        })
        .exactOptional(),
      target: z
        .intersection(
          TaskCompactSchema,
          z
            .object({})
            .meta({
              description:
                'The object this story is associated with. Currently may only be a task.',
              readOnly: true,
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'StoryResponse' })

export type StoryResponse = z.infer<typeof StoryResponseSchema>

export const RecordItemBaseSchema = RecordItemCompactSchema

export type RecordItemBase = z.infer<typeof RecordItemBaseSchema>

export const RecordItemRequestSchema = z
  .intersection(
    RecordItemCompactSchema,
    z
      .looseObject({
        table: z
          .string()
          .meta({
            description: 'The table in which this record will be created.',
            examples: ['1337'],
          }),
        custom_fields: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description:
                  '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
              }),
          )
          .meta({
            description:
              "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
            examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
          })
          .exactOptional(),
        unique_fingerprint: z
          .string()
          .meta({
            description:
              'An optional client-provided identifier used to deduplicate record creation within a table. If a record already exists in the table with the same `unique_fingerprint`, the request fails with a `409 Conflict` error rather than creating a duplicate.',
            examples: ['sfdc-opportunity-0061'],
          })
          .exactOptional(),
        default_access_level: z
          .enum(['admin', 'editor', 'commenter', 'viewer'])
          .meta({
            description:
              "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
            examples: ['viewer'],
          })
          .exactOptional(),
      })
      .refine((val) => ['name'].every((key) => key in val)),
  )
  .meta({ ref: 'RecordItemRequest' })

export type RecordItemRequest = z.infer<typeof RecordItemRequestSchema>

export const RecordItemUpdateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the record.', examples: ['Q3 renewal'] })
      .exactOptional(),
    default_access_level: z
      .enum(['admin', 'editor', 'commenter', 'viewer'])
      .meta({
        description:
          "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
        examples: ['viewer'],
      })
      .exactOptional(),
    custom_fields: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
          }),
      )
      .meta({
        description:
          "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'RecordItemUpdateRequest' })

export type RecordItemUpdateRequest = z.infer<typeof RecordItemUpdateRequestSchema>

export const RecordItemResponseSchema = z
  .intersection(
    RecordItemCompactSchema,
    z.object({
      table: z
        .intersection(
          TableCompactSchema,
          z
            .any()
            .nullable()
            .meta({
              description:
                "The table that this record belongs to. Omitted if you don't have access to the table, or null if the record has no associated table.",
              readOnly: true,
            }),
        )
        .exactOptional(),
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({ description: 'The workspace this record belongs to.', readOnly: true }),
        )
        .exactOptional(),
      custom_fields: z
        .array(CustomFieldResponseSchema)
        .meta({ description: 'Array of custom field values applied to the record.' })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this record was last modified.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      deleted_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The time at which this resource was deleted, or null if it has not been deleted.',
          readOnly: true,
        })
        .exactOptional(),
      created_by: UserCompactSchema.exactOptional(),
      permalink_url: z
        .string()
        .meta({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123'],
          readOnly: true,
        })
        .exactOptional(),
      comment_count: z
        .int()
        .meta({
          description: 'The number of comments on the record.',
          examples: [3],
          readOnly: true,
        })
        .exactOptional(),
      is_in_archived_table: z
        .boolean()
        .meta({
          description: "True if the record's table is archived, false if not.",
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      default_access_level: z
        .enum(['admin', 'editor', 'commenter', 'viewer'])
        .meta({
          description:
            "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
          examples: ['viewer'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'RecordItemResponse' })

export type RecordItemResponse = z.infer<typeof RecordItemResponseSchema>

export const TableBaseSchema = TableCompactSchema

export type TableBase = z.infer<typeof TableBaseSchema>

export const TableRequestSchema = z
  .intersection(
    TableCompactSchema,
    z
      .looseObject({
        workspace: z
          .string()
          .meta({
            description:
              '*Create-only*. The workspace or organization in which this table will be created. Once created, tables cannot be moved to a different workspace.',
            examples: ['1331'],
          }),
      })
      .refine((val) => ['name'].every((key) => key in val)),
  )
  .meta({ ref: 'TableRequest' })

export type TableRequest = z.infer<typeof TableRequestSchema>

export const TableUpdateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the table.', examples: ['Vendor contracts'] })
      .exactOptional(),
    default_access_level: z
      .enum(['admin', 'editor', 'commenter', 'viewer'])
      .meta({
        description:
          'The default access level for users who join or are added as members of the table.',
        examples: ['viewer'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TableUpdateRequest' })

export type TableUpdateRequest = z.infer<typeof TableUpdateRequestSchema>

export const CustomFieldTableSettingCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['custom_field_setting'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *custom field table setting* represents the many-to-many join of a custom field and a table, storing information relevant to that particular pairing.',
  })
  .meta({ ref: 'CustomFieldTableSettingCompact' })

export type CustomFieldTableSettingCompact = z.infer<typeof CustomFieldTableSettingCompactSchema>

export const CustomFieldTableSettingBaseSchema = CustomFieldTableSettingCompactSchema

export type CustomFieldTableSettingBase = z.infer<typeof CustomFieldTableSettingBaseSchema>

export const CustomFieldTableSettingResponseSchema = z
  .intersection(
    CustomFieldTableSettingCompactSchema,
    z.object({
      custom_field: z
        .intersection(
          CustomFieldCompactSchema,
          z
            .object({})
            .meta({
              description: 'The custom field that is applied to the table.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      is_important: z
        .boolean()
        .meta({
          description:
            '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a table.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CustomFieldTableSettingResponse' })

export type CustomFieldTableSettingResponse = z.infer<typeof CustomFieldTableSettingResponseSchema>

export const TableResponseSchema = z
  .intersection(
    TableCompactSchema,
    z.object({
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this table was last modified.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({
              description:
                '*Create-only*. The workspace or organization this table is associated with. Once created, tables cannot be moved to a different workspace. This attribute can only be specified at creation time.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      custom_field_settings: z
        .array(CustomFieldTableSettingResponseSchema)
        .meta({
          description:
            'Array of custom field definitions that are enabled for the table. These represent which custom fields are available to records in the table, but do not include any values.',
          readOnly: true,
        })
        .exactOptional(),
      default_access_level: z
        .enum(['admin', 'editor', 'commenter', 'viewer'])
        .meta({
          description:
            'The default access level for users who join or are added as members of the table.',
          examples: ['viewer'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TableResponse' })

export type TableResponse = z.infer<typeof TableResponseSchema>

export const TagBaseSchema = z
  .intersection(
    TagCompactSchema,
    z.object({
      color: z
        .enum([
          'dark-pink',
          'dark-green',
          'dark-blue',
          'dark-red',
          'dark-teal',
          'dark-brown',
          'dark-orange',
          'dark-purple',
          'dark-warm-gray',
          'light-pink',
          'light-green',
          'light-blue',
          'light-red',
          'light-teal',
          'light-brown',
          'light-orange',
          'light-purple',
          'light-warm-gray',
        ])
        .nullable()
        .meta({ description: 'Color of the tag.', examples: ['light-green'] })
        .exactOptional(),
      notes: z
        .string()
        .meta({
          description:
            'Free-form textual information associated with the tag (i.e. its description).',
          examples: ['Mittens really likes the stuff from Humboldt.'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TagBase' })

export type TagBase = z.infer<typeof TagBaseSchema>

export const TagCreateTagForWorkspaceRequestSchema = z
  .intersection(
    TagBaseSchema,
    z.object({
      followers: z
        .array(z.string())
        .meta({
          description:
            'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
          examples: [['12345', '42563']],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TagCreateTagForWorkspaceRequest' })

export type TagCreateTagForWorkspaceRequest = z.infer<typeof TagCreateTagForWorkspaceRequestSchema>

export const TagBaseRequestSchema = TagBaseSchema

export type TagBaseRequest = z.infer<typeof TagBaseRequestSchema>

export const TagCreateRequestSchema = z
  .intersection(
    TagBaseSchema,
    z.object({
      followers: z
        .array(z.string())
        .meta({
          description:
            'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
          examples: [['12345', '42563']],
        })
        .exactOptional(),
      workspace: z
        .string()
        .meta({ description: 'Gid of an object.', examples: ['12345'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TagCreateRequest' })

export type TagCreateRequest = z.infer<typeof TagCreateRequestSchema>

export const TagUpdateRequestSchema = TagBaseSchema

export type TagUpdateRequest = z.infer<typeof TagUpdateRequestSchema>

export const TagResponseSchema = z
  .intersection(
    TagBaseSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      followers: z
        .array(UserCompactSchema)
        .meta({ description: 'Array of users following this tag.', readOnly: true })
        .exactOptional(),
      workspace: WorkspaceCompactSchema.exactOptional(),
      permalink_url: z
        .string()
        .meta({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TagResponse' })

export type TagResponse = z.infer<typeof TagResponseSchema>

export const TaskAddFollowersRequestSchema = z
  .object({
    followers: z
      .array(z.string())
      .meta({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        examples: [['13579', '321654']],
      }),
  })
  .meta({ ref: 'TaskAddFollowersRequest' })

export type TaskAddFollowersRequest = z.infer<typeof TaskAddFollowersRequestSchema>

export const TaskAddProjectRequestSchema = z
  .object({
    project: z
      .string()
      .meta({ description: 'The project to add the task to.', examples: ['13579'] }),
    insert_after: z
      .string()
      .nullable()
      .meta({
        description:
          'A task in the project to insert the task after, or `null` to insert at the beginning of the list. When used with `section`, `null` will insert at the beginning of the specified section, otherwise the task must be in the specified section.',
        examples: ['124816'],
      })
      .exactOptional(),
    insert_before: z
      .string()
      .nullable()
      .meta({
        description:
          'A task in the project to insert the task before, or `null` to insert at the end of the list. When used with `section`, `null` will insert at the end of the specified section, otherwise the task must be in the specified section.',
        examples: ['432134'],
      })
      .exactOptional(),
    section: z
      .string()
      .nullable()
      .meta({
        description:
          'A section in the project to insert the task into. The task will be inserted at the bottom of the section unless combined with `insert_before: null` (end of section) or `insert_after: null` (beginning of section). Can also be combined with non-null `insert_before` or `insert_after` to position relative to a task within the section.',
        examples: ['987654'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TaskAddProjectRequest' })

export type TaskAddProjectRequest = z.infer<typeof TaskAddProjectRequestSchema>

export const TaskAddTagRequestSchema = z
  .object({
    tag: z.string().meta({ description: "The tag's gid to add to the task.", examples: ['13579'] }),
  })
  .meta({ ref: 'TaskAddTagRequest' })

export type TaskAddTagRequest = z.infer<typeof TaskAddTagRequestSchema>

export const TaskBaseSchema = z
  .intersection(
    TaskCompactSchema,
    z.object({
      approval_status: z
        .enum(['pending', 'approved', 'rejected', 'changes_requested'])
        .meta({
          description:
            '*Conditional* Reflects the approval status of this task. This field is kept in sync with `completed`, meaning `pending` translates to false while `approved`, `rejected`, and `changes_requested` translate to true. If you set completed to true, this field will be set to `approved`.',
          examples: ['pending'],
        })
        .exactOptional(),
      assignee_status: z
        .enum(['today', 'upcoming', 'later', 'new', 'inbox'])
        .meta({
          description:
            '*Deprecated* Scheduling status of this task for the user it is assigned to. This field can only be set if the assignee is non-null. Setting this field to "inbox" or "upcoming" inserts it at the top of the section, while the other options will insert at the bottom.',
          examples: ['upcoming'],
        })
        .exactOptional(),
      assigned_by: z
        .intersection(
          UserCompactSchema,
          z
            .any()
            .nullable()
            .meta({
              description:
                'The user who assigned the task. This field is only returned when requesting it via opt_fields, and will be null if the task has no specific assigner (e.g., tasks created without an explicit assigner).',
              readOnly: true,
            }),
        )
        .exactOptional(),
      completed: z
        .boolean()
        .meta({
          description: 'True if the task is currently marked complete, false if not.',
          examples: [false],
        })
        .exactOptional(),
      completed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The time at which this task was completed, or null if the task is incomplete.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      completed_by: z
        .intersection(UserCompactSchema, z.any().nullable().meta({ readOnly: true }))
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      dependencies: z
        .array(AsanaResourceSchema)
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
          readOnly: true,
        })
        .exactOptional(),
      dependents: z
        .array(AsanaResourceSchema)
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
          readOnly: true,
        })
        .exactOptional(),
      due_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
          examples: ['2019-09-15T02:06:58.147Z'],
        })
        .exactOptional(),
      due_on: z.iso
        .date()
        .nullable()
        .meta({
          description:
            'The localized date on which this task is due, or null if the task has no due date. This takes a date with `YYYY-MM-DD` format and should not be used together with `due_at`.',
          examples: ['2019-09-15'],
        })
        .exactOptional(),
      external: z
        .object({
          gid: z
            .string()
            .meta({ examples: ['1234'] })
            .exactOptional(),
          data: z
            .string()
            .meta({ examples: ['A blob of information.'] })
            .exactOptional(),
        })
        .meta({
          description:
            '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In](/docs/inputoutput-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
          examples: [{ gid: 'my_gid', data: 'A blob of information' }],
        })
        .exactOptional(),
      html_notes: z
        .string()
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). The notes of the text with formatting as HTML. See [rich text](/docs/rich-text).',
          examples: ['<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>'],
        })
        .exactOptional(),
      hearted: z
        .boolean()
        .meta({
          description:
            '*Deprecated - please use liked instead* True if the task is hearted by the authorized user, false if not.',
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      hearts: z
        .array(LikeSchema)
        .meta({
          description:
            '*Deprecated - please use likes instead* Array of likes for users who have hearted this task.',
          readOnly: true,
        })
        .exactOptional(),
      has_subtasks_date_mismatch: z
        .boolean()
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). True when one or more descendant subtasks have dates outside the task's own date range. This field reflects the latest computed rollup state and returns false when no rollup has been computed.",
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      is_rendered_as_separator: z
        .boolean()
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/reference/sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`. This parameter only applies to regular tasks with `resource_subtype` of `default_task`. Tasks with `resource_subtype` of `milestone`, `approval`, or custom task types will not have this property and cannot be rendered as separators.',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      liked: z
        .boolean()
        .meta({
          description: 'True if the task is liked by the authorized user, false if not.',
          examples: [true],
        })
        .exactOptional(),
      likes: z
        .array(LikeSchema)
        .meta({ description: 'Array of likes for users who have liked this task.', readOnly: true })
        .exactOptional(),
      memberships: z
        .array(TaskMembershipSchema)
        .meta({
          description:
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\n*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
          readOnly: true,
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The time at which this task was last modified.\n\nThe following conditions will change `modified_at`:\n\n- story is created on a task\n- story is trashed on a task\n- attachment is trashed on a task\n- task is assigned or unassigned\n- custom field value is changed\n- the task itself is trashed\n- Or if any of the following fields are updated:\n  - completed\n  - name\n  - due_date\n  - description\n  - attachments\n  - items\n  - schedule_status\n\nThe following conditions will _not_ change `modified_at`:\n\n- moving to a new container (project, portfolio, etc)\n- comments being added to the task (but the stories they generate\n  _will_ affect `modified_at`)',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Name of the task. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
          examples: ['Buy catnip'],
        })
        .exactOptional(),
      notes: z
        .string()
        .meta({
          description:
            'Free-form textual information associated with the task (i.e. its description).',
          examples: ['Mittens really likes the stuff from Humboldt.'],
        })
        .exactOptional(),
      num_hearts: z
        .int()
        .meta({
          description:
            '*Deprecated - please use likes instead* The number of users who have hearted this task.',
          examples: [5],
          readOnly: true,
        })
        .exactOptional(),
      num_likes: z
        .int()
        .meta({
          description: 'The number of users who have liked this task.',
          examples: [5],
          readOnly: true,
        })
        .exactOptional(),
      num_subtasks: z
        .int()
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). The number of subtasks on this task.\n',
          examples: [3],
          readOnly: true,
        })
        .exactOptional(),
      start_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'Date and time on which work begins for the task, or null if the task has no start time. This takes an ISO 8601 date string in UTC and should not be used together with `start_on`.\n*Note: `due_at` must be present in the request when setting or unsetting the `start_at` parameter.*',
          examples: ['2019-09-14T02:06:58.147Z'],
        })
        .exactOptional(),
      start_on: z.iso
        .date()
        .nullable()
        .meta({
          description:
            'The day on which work begins for the task , or null if the task has no start date. This takes a date with `YYYY-MM-DD` format and should not be used together with `start_at`.\n*Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter.*',
          examples: ['2019-09-14'],
        })
        .exactOptional(),
      actual_time_minutes: z
        .number()
        .nullable()
        .meta({
          description:
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_entries:read</code></p>\n\nThis value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
          examples: [200],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TaskBase' })

export type TaskBase = z.infer<typeof TaskBaseSchema>

export const TaskTemplateCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['task_template'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the task template.', examples: ['Packing list'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A *task template* is an object that allows new tasks to be created with a predefined setup.',
  })
  .meta({ ref: 'TaskTemplateCompact' })

export type TaskTemplateCompact = z.infer<typeof TaskTemplateCompactSchema>

export const TaskTemplateBaseSchema = TaskTemplateCompactSchema

export type TaskTemplateBase = z.infer<typeof TaskTemplateBaseSchema>

export const TaskTemplateRecipeCompactSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the task that will be created from this template.',
        examples: ['Bug Report'],
      })
      .exactOptional(),
    task_resource_subtype: z
      .enum(['default_task', 'milestone_task', 'approval_task'])
      .meta({
        description: 'The subtype of the task that will be created from this template.',
        examples: ['default_task'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TaskTemplateRecipeCompact' })

export type TaskTemplateRecipeCompact = z.infer<typeof TaskTemplateRecipeCompactSchema>

export const TaskTemplateRecipeSchema = z
  .intersection(
    TaskTemplateRecipeCompactSchema,
    z.object({
      description: z
        .string()
        .meta({
          description: 'Description of the task that will be created from this template.',
          examples: ['Please describe the bug you found and how to reproduce it.'],
        })
        .exactOptional(),
      html_description: z
        .string()
        .meta({
          description:
            'HTML description of the task that will be created from this template. See [rich text](/docs/rich-text#reading-rich-text).',
          examples: ['Please describe the bug you found and how to reproduce it.'],
        })
        .exactOptional(),
      memberships: z
        .array(ProjectCompactSchema)
        .meta({
          description:
            'Array of projects that the task created from this template will be added to',
        })
        .exactOptional(),
      relative_start_on: z
        .int()
        .nullable()
        .meta({
          description:
            'The number of days after the task has been instantiated on which that the task will start',
          examples: [1],
        })
        .exactOptional(),
      relative_due_on: z
        .int()
        .nullable()
        .meta({
          description:
            'The number of days after the task has been instantiated on which that the task will be due',
          examples: [2],
        })
        .exactOptional(),
      due_time: z
        .string()
        .nullable()
        .meta({
          description: 'The time of day that the task will be due',
          examples: ['13:15:00.000Z'],
        })
        .exactOptional(),
      dependencies: z
        .array(TaskTemplateRecipeCompactSchema)
        .meta({
          description:
            'Array of task templates that the task created from this template will depend on',
        })
        .exactOptional(),
      dependents: z
        .array(TaskTemplateRecipeCompactSchema)
        .meta({
          description:
            'Array of task templates that will depend on the task created from this template',
        })
        .exactOptional(),
      followers: z
        .array(UserCompactSchema)
        .meta({
          description:
            'Array of users that will be added as followers to the task created from this template',
        })
        .exactOptional(),
      attachments: z
        .array(AttachmentCompactSchema)
        .meta({
          description:
            'Array of attachments that will be added to the task created from this template',
        })
        .exactOptional(),
      subtasks: z
        .array(TaskTemplateRecipeCompactSchema)
        .meta({
          description:
            'Array of subtasks that will be added to the task created from this template',
        })
        .exactOptional(),
      custom_fields: z
        .array(CustomFieldCompactSchema)
        .meta({
          description:
            'Array of custom fields that will be added to the task created from this template',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TaskTemplateRecipe' })

export type TaskTemplateRecipe = z.infer<typeof TaskTemplateRecipeSchema>

export const TaskTemplateResponseSchema = z
  .intersection(
    TaskTemplateBaseSchema,
    z.object({
      name: z
        .string()
        .meta({ description: 'Name of the task template.', examples: ['Bug Report Template'] })
        .exactOptional(),
      project: ProjectCompactSchema.nullable()
        .meta({ description: 'The project that this task template belongs to.' })
        .exactOptional(),
      template: TaskTemplateRecipeSchema.meta({
        description: 'The configuration for the task that will be created from this template.',
      }).exactOptional(),
      created_by: UserCompactSchema.meta({
        description: 'The user who created this task template.',
      }).exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this task template was created.',
          examples: ['2019-01-01T00:00:00.000Z'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TaskTemplateResponse' })

export type TaskTemplateResponse = z.infer<typeof TaskTemplateResponseSchema>

export const TaskCountResponseSchema = z
  .object({
    num_tasks: z
      .int()
      .meta({ description: 'The number of tasks in a project.', examples: [200] })
      .exactOptional(),
    num_incomplete_tasks: z
      .int()
      .meta({ description: 'The number of incomplete tasks in a project.', examples: [50] })
      .exactOptional(),
    num_completed_tasks: z
      .int()
      .meta({ description: 'The number of completed tasks in a project.', examples: [150] })
      .exactOptional(),
    num_milestones: z
      .int()
      .meta({ description: 'The number of milestones in a project.', examples: [10] })
      .exactOptional(),
    num_incomplete_milestones: z
      .int()
      .meta({ description: 'The number of incomplete milestones in a project.', examples: [7] })
      .exactOptional(),
    num_completed_milestones: z
      .int()
      .meta({ description: 'The number of completed milestones in a project.', examples: [3] })
      .exactOptional(),
  })
  .meta({ description: 'A response object returned from the task count endpoint.' })
  .meta({ ref: 'TaskCountResponse' })

export type TaskCountResponse = z.infer<typeof TaskCountResponseSchema>

export const TaskDuplicateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the new task.', examples: ['New Task Name'] })
      .exactOptional(),
    include: z
      .string()
      .regex(
        /([notes|assignee|subtasks|attachments|tags|followers|projects|dates|dependencies|parent])(,\1)*/,
      )
      .meta({
        description:
          'A comma-separated list of fields that will be duplicated to the new task.\n##### Fields\n- assignee\n- attachments\n- dates\n- dependencies\n- followers\n- notes\n- parent\n- projects\n- subtasks\n- tags',
        examples: [
          ['notes,assignee,subtasks,attachments,tags,followers,projects,dates,dependencies,parent'],
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TaskDuplicateRequest' })

export type TaskDuplicateRequest = z.infer<typeof TaskDuplicateRequestSchema>

export const TaskRemoveFollowersRequestSchema = z
  .object({
    followers: z
      .array(z.string())
      .meta({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        examples: [['13579', '321654']],
      }),
  })
  .meta({ ref: 'TaskRemoveFollowersRequest' })

export type TaskRemoveFollowersRequest = z.infer<typeof TaskRemoveFollowersRequestSchema>

export const TaskRemoveProjectRequestSchema = z
  .object({
    project: z
      .string()
      .meta({ description: 'The project to remove the task from.', examples: ['13579'] }),
  })
  .meta({ ref: 'TaskRemoveProjectRequest' })

export type TaskRemoveProjectRequest = z.infer<typeof TaskRemoveProjectRequestSchema>

export const TaskRemoveTagRequestSchema = z
  .object({
    tag: z
      .string()
      .meta({ description: "The tag's gid to remove from the task.", examples: ['13579'] }),
  })
  .meta({ ref: 'TaskRemoveTagRequest' })

export type TaskRemoveTagRequest = z.infer<typeof TaskRemoveTagRequestSchema>

export const TaskTemplateInstantiateTaskRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the new task. If not provided, the name of the task template will be used.',
        examples: ['New Task'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TaskTemplateInstantiateTaskRequest' })

export type TaskTemplateInstantiateTaskRequest = z.infer<
  typeof TaskTemplateInstantiateTaskRequestSchema
>

export const TaskRequestBaseSchema = z
  .intersection(
    TaskBaseSchema,
    z.object({
      assignee: z
        .string()
        .nullable()
        .meta({
          description:
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
          examples: ['12345'],
          readOnly: false,
        })
        .exactOptional(),
      assignee_section: z
        .string()
        .nullable()
        .meta({
          description:
            'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
          examples: ['12345'],
        })
        .exactOptional(),
      custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, object, or array (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
        })
        .exactOptional(),
      custom_type: z
        .string()
        .nullable()
        .meta({
          description:
            "*Conditional:* You can only set custom_type if task `resource_subtype` is `custom`. GID or globally-unique identifier of a task's custom type. The type must be valid for tasks, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          examples: ['12345'],
          readOnly: false,
        })
        .exactOptional(),
      custom_type_status_option: z
        .string()
        .nullable()
        .meta({
          description:
            "*Conditional:* You can only set custom_type_status_option if task `resource_subtype` is `custom` GID or globally-unique identifier of a custom type's status option.",
          examples: ['12345'],
          readOnly: false,
        })
        .exactOptional(),
      html_custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          examples: [
            {
              '5678904321': '<body><strong>Bold text</strong></body>',
              '4578152156': '<body><code>Code block</code></body>',
            },
          ],
        })
        .exactOptional(),
      parent: z
        .string()
        .nullable()
        .meta({ description: 'Gid of a task.', examples: ['12345'], readOnly: false })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TaskRequestBase' })

export type TaskRequestBase = z.infer<typeof TaskRequestBaseSchema>

export const TaskCreateRequestSchema = z
  .intersection(
    TaskRequestBaseSchema,
    z.object({
      followers: z
        .array(
          z
            .string()
            .meta({
              description:
                'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
            }),
        )
        .meta({
          description:
            '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
          examples: [['12345']],
        })
        .exactOptional(),
      projects: z
        .array(z.string().meta({ description: 'Gid of a project.' }))
        .meta({
          description:
            '*Create-Only* Array of project gids. In order to change projects on an existing task use `addProject` and `removeProject`.',
          examples: [['12345']],
        })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ description: 'Gid of a tag.' }))
        .meta({
          description:
            '*Create-Only* Array of tag gids. In order to change tags on an existing task use `addTag` and `removeTag`.',
          examples: [['12345']],
        })
        .exactOptional(),
      workspace: z
        .string()
        .meta({ description: 'Gid of a workspace.', examples: ['12345'], readOnly: false })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TaskCreateRequest' })

export type TaskCreateRequest = z.infer<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = TaskRequestBaseSchema

export type TaskUpdateRequest = z.infer<typeof TaskUpdateRequestSchema>

export const TaskResponseSchema = z
  .intersection(
    TaskBaseSchema,
    z.object({
      assignee: UserCompactSchema.nullable().exactOptional(),
      assignee_section: z
        .intersection(
          SectionCompactSchema,
          z
            .object({})
            .nullable()
            .meta({
              description:
                'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
            }),
        )
        .exactOptional(),
      custom_fields: z
        .array(CustomFieldResponseSchema)
        .meta({
          description:
            'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field_gid` endpoint. The array includes custom fields from projects the task belongs to directly and from projects inherited from its full ancestor chain.',
          readOnly: true,
        })
        .exactOptional(),
      custom_type: CustomTypeCompactSchema.nullable().exactOptional(),
      custom_type_status_option: CustomTypeStatusOptionCompactSchema.nullable().exactOptional(),
      followers: z
        .array(UserCompactSchema)
        .meta({ description: 'Array of users following this task.', readOnly: true })
        .exactOptional(),
      parent: z
        .intersection(
          TaskCompactSchema,
          z
            .object({})
            .nullable()
            .meta({
              description:
                'The parent of this task, or `null` if this is not a subtask. This property cannot be modified using a PUT request but you can change it with the `setParent` endpoint. You can create subtasks by using the subtasks endpoint.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      projects: z
        .array(ProjectCompactSchema)
        .meta({
          description:
            '*Create-only.* Array of projects this task is directly associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
          readOnly: true,
        })
        .exactOptional(),
      effective_memberships: z
        .array(EffectiveTaskMembershipSchema)
        .meta({
          description:
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\nOpt-in, read-only. The union of direct and inherited memberships for this task. If the task is both directly associated with and inherits the same project, the direct membership takes precedence.',
          readOnly: true,
        })
        .exactOptional(),
      tags: z
        .array(TagCompactSchema)
        .meta({
          description:
            'Array of tags associated with this task. In order to change tags on an existing task use `addTag` and `removeTag`.',
          examples: [[{ gid: '59746', name: 'Grade A' }]],
          readOnly: true,
        })
        .exactOptional(),
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({
              description:
                '*Create-only*. The workspace this task is associated with. Once created, task cannot be moved to a different workspace. This attribute can only be specified at creation time.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      permalink_url: z
        .string()
        .meta({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/1/12345/task/123456789'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TaskResponse' })

export type TaskResponse = z.infer<typeof TaskResponseSchema>

export const TaskSetParentRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({
        description: 'The new parent of the task, or `null` for no parent.',
        examples: ['987654'],
      }),
    insert_after: z
      .string()
      .meta({
        description:
          'A subtask of the parent to insert the task after, or `null` to insert at the beginning of the list.',
        examples: ['null'],
      })
      .exactOptional(),
    insert_before: z
      .string()
      .meta({
        description:
          'A subtask of the parent to insert the task before, or `null` to insert at the end of the list.',
        examples: ['124816'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TaskSetParentRequest' })

export type TaskSetParentRequest = z.infer<typeof TaskSetParentRequestSchema>

export const TeamAddUserRequestSchema = z
  .object({
    user: z
      .string()
      .meta({
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  })
  .meta({ ref: 'TeamAddUserRequest' })

export type TeamAddUserRequest = z.infer<typeof TeamAddUserRequestSchema>

export const TeamBaseSchema = TeamCompactSchema

export type TeamBase = z.infer<typeof TeamBaseSchema>

export const TeamMembershipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['team_membership'],
        readOnly: true,
      })
      .exactOptional(),
    user: UserCompactSchema.exactOptional(),
    team: TeamCompactSchema.exactOptional(),
    is_guest: z
      .boolean()
      .meta({ description: 'Describes if the user is a guest in the team.', examples: [false] })
      .exactOptional(),
    is_limited_access: z
      .boolean()
      .meta({
        description: 'Describes if the user has limited access to the team.',
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
    is_admin: z
      .boolean()
      .meta({ description: 'Describes if the user is a team admin.', examples: [false] })
      .exactOptional(),
  })
  .meta({ description: "This object represents a user's connection to a team." })
  .meta({ ref: 'TeamMembershipCompact' })

export type TeamMembershipCompact = z.infer<typeof TeamMembershipCompactSchema>

export const TeamMembershipBaseSchema = TeamMembershipCompactSchema

export type TeamMembershipBase = z.infer<typeof TeamMembershipBaseSchema>

export const TeamMembershipResponseSchema = TeamMembershipCompactSchema

export type TeamMembershipResponse = z.infer<typeof TeamMembershipResponseSchema>

export const TeamRemoveUserRequestSchema = z
  .object({
    user: z
      .string()
      .meta({
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  })
  .meta({ ref: 'TeamRemoveUserRequest' })

export type TeamRemoveUserRequest = z.infer<typeof TeamRemoveUserRequestSchema>

export const TeamRequestSchema = z
  .intersection(
    TeamCompactSchema,
    z.object({
      description: z
        .string()
        .meta({
          description: 'The description of the team.\n',
          examples: ['All developers should be members of this team.'],
        })
        .exactOptional(),
      html_description: z
        .string()
        .meta({
          description:
            'The description of the team with formatting as HTML. See [rich text](/docs/rich-text).\n',
          examples: ['<body><em>All</em> developers should be members of this team.</body>'],
        })
        .exactOptional(),
      organization: z
        .string()
        .meta({
          description:
            'The organization/workspace the team belongs to. This must be the same organization you are in and cannot be changed once set.\n',
          examples: ['123456789'],
        })
        .exactOptional(),
      visibility: z
        .enum(['secret', 'request_to_join', 'public'])
        .meta({ description: 'The visibility of the team to users in the same organization\n' })
        .exactOptional(),
      edit_team_name_or_description_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can edit team name and description\n' })
        .exactOptional(),
      edit_team_visibility_or_trash_team_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can edit team visibility and trash teams\n' })
        .exactOptional(),
      member_invite_management_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can accept or deny member invites for a given team\n' })
        .exactOptional(),
      guest_invite_management_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can accept or deny guest invites for a given team\n' })
        .exactOptional(),
      join_request_management_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({
          description:
            "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
        })
        .exactOptional(),
      team_member_removal_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can remove team members\n' })
        .exactOptional(),
      team_content_management_access_level: z
        .enum(['no_restriction', 'only_team_admins'])
        .meta({ description: 'Controls who can create and share content with the team\n' })
        .exactOptional(),
      endorsed: z
        .boolean()
        .meta({ description: 'Whether the team has been endorsed\n', examples: [false] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TeamRequest' })

export type TeamRequest = z.infer<typeof TeamRequestSchema>

export const TeamResponseSchema = z
  .intersection(
    TeamCompactSchema,
    z.object({
      description: z
        .string()
        .meta({
          description: '[Opt In](/docs/inputoutput-options). The description of the team.\n',
          examples: ['All developers should be members of this team.'],
        })
        .exactOptional(),
      html_description: z
        .string()
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). The description of the team with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).\n',
          examples: ['<body><em>All</em> developers should be members of this team.</body>'],
        })
        .exactOptional(),
      organization: z
        .intersection(
          WorkspaceCompactSchema,
          z.object({}).meta({ description: 'The organization/workspace the team belongs to.\n' }),
        )
        .exactOptional(),
      permalink_url: z
        .string()
        .meta({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        })
        .exactOptional(),
      visibility: z
        .enum(['secret', 'request_to_join', 'public'])
        .meta({ description: 'The visibility of the team to users in the same organization\n' })
        .exactOptional(),
      edit_team_name_or_description_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can edit team name and description\n' })
        .exactOptional(),
      edit_team_visibility_or_trash_team_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can edit team visibility and trash teams\n' })
        .exactOptional(),
      member_invite_management_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can accept or deny member invites for a given team\n' })
        .exactOptional(),
      guest_invite_management_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can accept or deny guest invites for a given team\n' })
        .exactOptional(),
      join_request_management_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({
          description:
            "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
        })
        .exactOptional(),
      team_member_removal_access_level: z
        .enum(['all_team_members', 'only_team_admins'])
        .meta({ description: 'Controls who can remove team members\n' })
        .exactOptional(),
      team_content_management_access_level: z
        .enum(['no_restriction', 'only_team_admins'])
        .meta({ description: 'Controls who can create and share content with the team\n' })
        .exactOptional(),
      endorsed: z
        .boolean()
        .meta({ description: 'Whether the team has been endorsed\n', examples: [false] })
        .exactOptional(),
      custom_field_settings: z
        .array(CustomFieldSettingResponseSchema)
        .meta({ description: 'Array of Custom Field Settings applied to the team.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TeamResponse' })

export type TeamResponse = z.infer<typeof TeamResponseSchema>

export const TimePeriodBaseSchema = z
  .intersection(
    TimePeriodCompactSchema,
    z.object({ parent: TimePeriodCompactSchema.nullable().exactOptional() }),
  )
  .meta({ ref: 'TimePeriodBase' })

export type TimePeriodBase = z.infer<typeof TimePeriodBaseSchema>

export const TimePeriodResponseSchema = TimePeriodBaseSchema

export type TimePeriodResponse = z.infer<typeof TimePeriodResponseSchema>

export const UserBaseSchema = UserCompactSchema

export type UserBase = z.infer<typeof UserBaseSchema>

export const UserRequestSchema = UserCompactSchema

export type UserRequest = z.infer<typeof UserRequestSchema>

export const UserUpdateRequestSchema = z
  .intersection(
    UserCompactSchema,
    z.object({
      custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
        })
        .exactOptional(),
      html_custom_fields: z
        .record(
          z.string(),
          z
            .string()
            .meta({
              description:
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
            }),
        )
        .meta({
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          examples: [
            {
              '5678904321': '<body><strong>Bold text</strong></body>',
              '4578152156': '<body><code>Code block</code></body>',
            },
          ],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'UserUpdateRequest' })

export type UserUpdateRequest = z.infer<typeof UserUpdateRequestSchema>

export const UserBaseResponseSchema = z
  .intersection(
    UserCompactSchema,
    z.object({
      email: z
        .email()
        .meta({
          description: "The user's email address.",
          examples: ['gsanchez@example.com'],
          readOnly: true,
        })
        .exactOptional(),
      photo: z
        .object({
          image_21x21: z
            .url()
            .meta({ description: 'PNG image of the user at 21x21 pixels.' })
            .exactOptional(),
          image_27x27: z
            .url()
            .meta({ description: 'PNG image of the user at 27x27 pixels.' })
            .exactOptional(),
          image_36x36: z
            .url()
            .meta({ description: 'PNG image of the user at 36x36 pixels.' })
            .exactOptional(),
          image_60x60: z
            .url()
            .meta({ description: 'PNG image of the user at 60x60 pixels.' })
            .exactOptional(),
          image_128x128: z
            .url()
            .meta({ description: 'PNG image of the user at 128x128 pixels.' })
            .exactOptional(),
          image_1024x1024: z
            .url()
            .meta({ description: 'JPEG image of the user at 1024x1024 pixels.' })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            "A map of the user's profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).",
          examples: [
            {
              image_21x21: 'https://...',
              image_27x27: 'https://...',
              image_36x36: 'https://...',
              image_60x60: 'https://...',
              image_128x128: 'https://...',
              image_1024x1024: 'https://...',
            },
          ],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'UserBaseResponse' })

export type UserBaseResponse = z.infer<typeof UserBaseResponseSchema>

export const UserResponseSchema = z
  .intersection(
    UserBaseResponseSchema,
    z.object({
      workspaces: z
        .array(WorkspaceCompactSchema)
        .meta({
          description:
            'Workspaces and organizations this user may access.\nNote\\: The API will only return workspaces and organizations that also contain the authenticated user.',
          readOnly: true,
        })
        .exactOptional(),
      custom_fields: z
        .array(CustomFieldCompactSchema)
        .meta({ description: 'Array of Custom Fields.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'UserResponse' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UserTaskListCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['user_task_list'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the user task list.',
        examples: ['My tasks in My Workspace'],
      })
      .exactOptional(),
    owner: UserCompactSchema.meta({
      description:
        'The owner of the user task list, i.e. the person whose My Tasks is represented by this resource.',
      readOnly: true,
    }).exactOptional(),
    workspace: WorkspaceCompactSchema.meta({
      description: 'The workspace in which the user task list is located.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
  })
  .meta({ ref: 'UserTaskListCompact' })

export type UserTaskListCompact = z.infer<typeof UserTaskListCompactSchema>

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = z.infer<typeof UserTaskListBaseSchema>

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = z.infer<typeof UserTaskListRequestSchema>

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = z.infer<typeof UserTaskListResponseSchema>

export const WebhookCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['webhook'],
        readOnly: true,
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({
        description:
          'If true, the webhook will send events - if false it is considered inactive and will not generate events.',
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
    resource: AsanaNamedResourceSchema.exactOptional(),
    target: z
      .url()
      .meta({
        description: 'The URL to receive the HTTP POST.',
        examples: ['https://example.com/receive-webhook/7654'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [event](/reference/events) schema.',
  })
  .meta({ ref: 'WebhookCompact' })

export type WebhookCompact = z.infer<typeof WebhookCompactSchema>

export const WebhookFilterSchema = z
  .object({
    resource_type: z
      .string()
      .meta({
        description:
          'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
        examples: ['task'],
      })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description:
          'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
        examples: ['milestone'],
      })
      .exactOptional(),
    action: z
      .string()
      .meta({
        description:
          'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [event](/reference/events) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
        examples: ['changed'],
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`\n*Note: Subscriptions created on higher-level resources such as a Workspace, Team, or Portfolio do not support fields.*',
        examples: [['due_at', 'due_on', 'dependencies']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [event](/reference/events)',
  })
  .meta({ ref: 'WebhookFilter' })

export type WebhookFilter = z.infer<typeof WebhookFilterSchema>

export const WebhookRequestSchema = z
  .object({
    resource: z
      .string()
      .meta({
        description:
          'A resource ID to subscribe to. Many Asana resources are valid to create webhooks on, but higher-level resources require filters.',
        examples: ['12345'],
      }),
    target: z
      .url()
      .meta({
        description:
          'The URL to receive the HTTP POST. The full URL will be used to deliver events from this webhook (including parameters) which allows encoding of application-specific state when the webhook is created.',
        examples: [
          'https://example.com/receive-webhook/7654?app_specific_param=app_specific_value',
        ],
      }),
    filters: z
      .array(
        z.intersection(
          z.intersection(
            WebhookFilterSchema,
            z
              .any()
              .meta({
                description:
                  'A set of filters to specify a whitelist for what types of events will be delivered.',
              }),
          ),
          z.object({}),
        ),
      )
      .meta({
        description:
          'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'WebhookRequest' })

export type WebhookRequest = z.infer<typeof WebhookRequestSchema>

export const WebhookResponseSchema = z
  .intersection(
    WebhookCompactSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      last_failure_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The timestamp when the webhook last received an error when sending an event to the target.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      last_failure_content: z
        .string()
        .meta({
          description:
            'The contents of the last error response sent to the webhook when attempting to deliver events to the target.',
          examples: ['500 Server Error\\n\\nCould not complete the request'],
          readOnly: true,
        })
        .exactOptional(),
      last_success_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The timestamp when the webhook last successfully sent an event to the target.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      delivery_retry_count: z
        .int()
        .meta({
          description:
            'The number of times the webhook has retried delivery of events to the target (resets after a successful attempt).',
          examples: [3],
          readOnly: true,
        })
        .exactOptional(),
      next_attempt_after: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The timestamp after which the webhook will next attempt to deliver an event to the target.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      failure_deletion_timestamp: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The timestamp when the webhook will be deleted if there is no successful attempt to deliver events to the target',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      filters: z
        .array(
          z.intersection(
            z.intersection(
              WebhookFilterSchema,
              z
                .any()
                .meta({
                  description:
                    'A set of filters to specify a whitelist for what types of events will be delivered.',
                }),
            ),
            z.object({}),
          ),
        )
        .meta({
          description:
            'Whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'WebhookResponse' })

export type WebhookResponse = z.infer<typeof WebhookResponseSchema>

export const WebhookUpdateRequestSchema = z
  .object({
    filters: z
      .array(
        z.intersection(
          z.intersection(
            WebhookFilterSchema,
            z
              .any()
              .meta({
                description:
                  'A set of filters to specify a whitelist for what types of events will be delivered.',
              }),
          ),
          z.object({}),
        ),
      )
      .meta({
        description:
          'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'WebhookUpdateRequest' })

export type WebhookUpdateRequest = z.infer<typeof WebhookUpdateRequestSchema>

export const WorkspaceAddUserRequestSchema = z
  .object({
    user: z
      .string()
      .meta({
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  })
  .meta({ ref: 'WorkspaceAddUserRequest' })

export type WorkspaceAddUserRequest = z.infer<typeof WorkspaceAddUserRequestSchema>

export const WorkspaceBaseSchema = WorkspaceCompactSchema

export type WorkspaceBase = z.infer<typeof WorkspaceBaseSchema>

export const WorkspaceMembershipCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['workspace_membership'],
        readOnly: true,
      })
      .exactOptional(),
    user: UserCompactSchema.exactOptional(),
    workspace: WorkspaceCompactSchema.exactOptional(),
  })
  .meta({ description: 'This object determines if a user is a member of a workspace.' })
  .meta({ ref: 'WorkspaceMembershipCompact' })

export type WorkspaceMembershipCompact = z.infer<typeof WorkspaceMembershipCompactSchema>

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipBase = z.infer<typeof WorkspaceMembershipBaseSchema>

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipRequest = z.infer<typeof WorkspaceMembershipRequestSchema>

export const WorkspaceMembershipResponseSchema = z
  .intersection(
    WorkspaceMembershipCompactSchema,
    z.object({
      user_task_list: UserTaskListCompactSchema.meta({
        description: 'The user\'s "My tasks" in the workspace.',
        readOnly: true,
      }).exactOptional(),
      is_active: z
        .boolean()
        .meta({
          description:
            'Indicates whether the user is currently associated with the workspace. Returns `true` for users who have joined the workspace or have been invited but not yet accepted.',
          readOnly: true,
        })
        .exactOptional(),
      is_admin: z
        .boolean()
        .meta({
          description: 'Reflects if this user is an admin of the workspace.',
          readOnly: true,
        })
        .exactOptional(),
      is_guest: z
        .boolean()
        .meta({ description: 'Reflects if this user is a guest of the workspace.', readOnly: true })
        .exactOptional(),
      is_view_only: z
        .boolean()
        .meta({
          description: 'Reflects if this user has view only license in the workspace.',
          readOnly: true,
        })
        .exactOptional(),
      vacation_dates: z
        .object({
          start_on: z
            .string()
            .meta({
              description:
                "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
              examples: ['2022-11-05'],
              deprecated: true,
            })
            .exactOptional(),
          end_on: z
            .string()
            .nullable()
            .meta({
              description:
                "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
              examples: ['2022-11-07'],
              deprecated: true,
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            '*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
          deprecated: true,
          readOnly: true,
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'WorkspaceMembershipResponse' })

export type WorkspaceMembershipResponse = z.infer<typeof WorkspaceMembershipResponseSchema>

export const WorkspaceRemoveUserRequestSchema = z
  .object({
    user: z
      .string()
      .meta({
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  })
  .meta({ ref: 'WorkspaceRemoveUserRequest' })

export type WorkspaceRemoveUserRequest = z.infer<typeof WorkspaceRemoveUserRequestSchema>

export const WorkspaceRequestSchema = WorkspaceCompactSchema

export type WorkspaceRequest = z.infer<typeof WorkspaceRequestSchema>

export const WorkspaceResponseSchema = z
  .intersection(
    WorkspaceCompactSchema,
    z.object({
      email_domains: z
        .array(z.url())
        .meta({
          description: 'The email domains that are associated with this workspace.',
          examples: [['asana.com']],
        })
        .exactOptional(),
      is_organization: z
        .boolean()
        .meta({ description: 'Whether the workspace is an *organization*.', examples: [false] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'WorkspaceResponse' })

export type WorkspaceResponse = z.infer<typeof WorkspaceResponseSchema>

export const GoalMembershipResponseSchema = z
  .intersection(
    GoalMembershipBaseSchema,
    z.object({
      user: z
        .intersection(
          UserCompactSchema,
          z
            .object({})
            .meta({
              description:
                '*Deprecated: new integrations should prefer the `member` field.* A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
              deprecated: true,
              readOnly: true,
            }),
        )
        .exactOptional(),
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({
              description:
                '*Deprecated:* A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
              deprecated: true,
              readOnly: true,
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'GoalMembershipResponse' })

export type GoalMembershipResponse = z.infer<typeof GoalMembershipResponseSchema>

export const MembershipUpdateRequestSchema = z
  .object({
    access_level: z
      .string()
      .meta({
        description:
          'The role given to the member. Goals can have access levels `editor` or `commenter`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`.',
        examples: ['editor'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'MembershipUpdateRequest' })

export type MembershipUpdateRequest = z.infer<typeof MembershipUpdateRequestSchema>

export const MembershipRequestSchema = z
  .object({
    access_level: z
      .string()
      .meta({
        description:
          'Sets the access level for the member. Goals can have access levels `viewer`, `commenter`, `editor` or `admin`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`. Custom Fields can have access levels `admin`, `editor` or `user`. Tables accept `admin`, `editor`, or `viewer` on creation. Records accept `admin`, `editor`, `commenter`, or `viewer`.',
        examples: ['editor'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'MembershipRequest' })

export type MembershipRequest = z.infer<typeof MembershipRequestSchema>

export const CreateMembershipRequestSchema = z
  .intersection(
    MembershipRequestSchema,
    z.object({
      member: z
        .string()
        .meta({ description: 'The gid of the user or team.', examples: [12345] })
        .exactOptional(),
      parent: z
        .string()
        .meta({
          description:
            'The gid of the `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record` to add the member to.',
          examples: ['987654'],
        })
        .exactOptional(),
      role: z
        .string()
        .meta({
          description:
            '*Deprecated: new integrations should use access_level* The role given to the member. Optional argument, will default to `commenter` for goals and the default project role for projects. Can be `editor` or `commenter` for goals. Can be `admin`,`editor` or `commenter` for projects.',
          examples: ['editor'],
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CreateMembershipRequest' })

export type CreateMembershipRequest = z.infer<typeof CreateMembershipRequestSchema>

export const MembershipResponseSchema = z
  .union([
    GoalMembershipResponseSchema,
    ProjectMembershipCompactResponseSchema,
    PortfolioMembershipCompactSchema,
    CustomFieldMembershipCompactSchema,
    CustomTypeMembershipCompactSchema,
    TableMembershipCompactSchema,
    RecordMembershipCompactSchema,
  ])
  .meta({ ref: 'MembershipResponse' })

export type MembershipResponse = z.infer<typeof MembershipResponseSchema>

export const UpdateTimeTrackingEntryRequestSchema = z
  .object({
    duration_minutes: z
      .int()
      .meta({ description: '*Optional*. Time in minutes tracked by the entry', examples: [12] })
      .exactOptional(),
    entered_on: z.iso
      .date()
      .meta({
        description:
          '*Optional*. The day that this entry is logged on. Defaults to today if no day specified',
        examples: ['2023-03-19'],
      })
      .exactOptional(),
    attributable_to: z
      .string()
      .meta({
        description: '*Optional*. The gid of the project which the time is attributable to.',
        examples: ['987654'],
      })
      .exactOptional(),
    assignee: z
      .string()
      .meta({
        description: '*Optional*. The gid of the user which the time is attributed to.',
        examples: ['12345'],
      })
      .exactOptional(),
    billable_status: z
      .enum(['billable', 'nonBillable', 'notApplicable'])
      .meta({
        description:
          '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: ['billable'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: ['My description of work done on this entry'],
      })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({
        description:
          '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: [['12345']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTimeTrackingEntryRequest' })

export type UpdateTimeTrackingEntryRequest = z.infer<typeof UpdateTimeTrackingEntryRequestSchema>

export const CreateTimeTrackingEntryRequestSchema = z
  .object({
    duration_minutes: z
      .int()
      .meta({
        description: 'Time in minutes tracked by the entry. Must be greater than 0',
        examples: [12],
      })
      .exactOptional(),
    entered_on: z.iso
      .date()
      .meta({
        description:
          '*Optional*. The day that this entry is logged on. Defaults to today if not specified',
        examples: ['2023-03-19'],
      })
      .exactOptional(),
    attributable_to: z
      .string()
      .meta({
        description: '*Optional*. The gid of the project which the time is attributable to.',
        examples: ['987654'],
      })
      .exactOptional(),
    assignee: z
      .string()
      .meta({
        description:
          "*Optional*. The gid of the user this entry's logged time is attributed to. Defaults to the current user; can only be set to another user if you're their time reviewer or an admin. Reviewer-submitter relationships require the Timesheets and Budgets add-on.",
        examples: ['12345'],
      })
      .exactOptional(),
    billable_status: z
      .enum(['billable', 'nonBillable', 'notApplicable'])
      .meta({
        description:
          '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: ['billable'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: ['My description of work done on this entry'],
      })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({
        description:
          '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: [['12345']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateTimeTrackingEntryRequest' })

export type CreateTimeTrackingEntryRequest = z.infer<typeof CreateTimeTrackingEntryRequestSchema>

export const TimeTrackingCategoryCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['time_tracking_category'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the time tracking category.', examples: ['Development'] })
      .exactOptional(),
    color: z
      .enum([
        'none',
        'red',
        'orange',
        'yellow-orange',
        'yellow',
        'yellow-green',
        'green',
        'blue-green',
        'aqua',
        'blue',
        'indigo',
        'purple',
        'magenta',
        'hot-pink',
        'pink',
        'cool-gray',
      ])
      .meta({
        description: 'The color associated with this category for display purposes.',
        examples: ['blue'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A *time tracking category* is a label that can be assigned to time tracking entries. Categories are workspace-scoped and allow users to classify logged time (e.g., 'Development', 'Meetings').",
  })
  .meta({ ref: 'TimeTrackingCategoryCompact' })

export type TimeTrackingCategoryCompact = z.infer<typeof TimeTrackingCategoryCompactSchema>

export const TimeTrackingEntryCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['time_tracking_entry'],
        readOnly: true,
      })
      .exactOptional(),
    duration_minutes: z
      .int()
      .meta({ description: 'Time in minutes tracked by the entry.', examples: [12] })
      .exactOptional(),
    entered_on: z.iso
      .date()
      .meta({ description: 'The day that this entry is logged on.', examples: ['2015-03-14'] })
      .exactOptional(),
    attributable_to: z
      .intersection(
        ProjectCompactSchema,
        z
          .object({})
          .meta({
            description:
              "The attributable to project specifies which project's budget a time entry should be counted toward, if the task belongs to more than one project. If it only belongs to one project, it should be that project.",
          }),
      )
      .exactOptional(),
    assignee: z
      .intersection(
        UserCompactSchema,
        z.object({}).meta({ description: "The user this entry's logged time is attributed to." }),
      )
      .exactOptional(),
    created_by: z
      .intersection(
        UserCompactSchema,
        z
          .object({})
          .meta({ description: 'User that created a time tracking entry.', readOnly: true }),
      )
      .exactOptional(),
    categories: z
      .array(TimeTrackingCategoryCompactSchema)
      .meta({
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_categories:read</code></p>\n\nThe categories linked to this time tracking entry.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .meta({ ref: 'TimeTrackingEntryCompact' })

export type TimeTrackingEntryCompact = z.infer<typeof TimeTrackingEntryCompactSchema>

export const TimeTrackingEntryBaseSchema = z
  .intersection(
    TimeTrackingEntryCompactSchema,
    z.object({
      task: TaskCompactSchema.meta({ readOnly: true }).exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      approval_status: z
        .enum(['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED'])
        .meta({
          description: '*Optional*. The current approval status of the entry.',
          examples: ['DRAFT'],
          readOnly: true,
        })
        .exactOptional(),
      billable_status: z
        .enum(['billable', 'nonBillable', 'notApplicable'])
        .meta({
          description: '*Optional*. The current billable status of the entry.',
          examples: ['billable'],
          readOnly: true,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: '*Optional*. The description of the entry.',
          examples: ['My description of work done on this entry'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TimeTrackingEntryBase' })

export type TimeTrackingEntryBase = z.infer<typeof TimeTrackingEntryBaseSchema>

export const TimeTrackingCategoryResponseSchema = z
  .intersection(
    TimeTrackingCategoryCompactSchema,
    z.object({
      is_archived: z
        .boolean()
        .meta({
          description:
            'Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TimeTrackingCategoryResponse' })

export type TimeTrackingCategoryResponse = z.infer<typeof TimeTrackingCategoryResponseSchema>

export const TimeTrackingCategoryBaseRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: "The name of the time tracking category (e.g., 'Development', 'Meetings').",
        examples: ['Development'],
      })
      .exactOptional(),
    color: z
      .enum([
        'none',
        'red',
        'orange',
        'yellow-orange',
        'yellow',
        'yellow-green',
        'green',
        'blue-green',
        'aqua',
        'blue',
        'indigo',
        'purple',
        'magenta',
        'hot-pink',
        'pink',
        'cool-gray',
      ])
      .meta({
        description: 'The color associated with this category for display purposes.',
        examples: ['blue'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TimeTrackingCategoryBaseRequest' })

export type TimeTrackingCategoryBaseRequest = z.infer<typeof TimeTrackingCategoryBaseRequestSchema>

export const TimeTrackingCategoryCreateRequestSchema = z
  .intersection(
    TimeTrackingCategoryBaseRequestSchema,
    z
      .looseObject({
        workspace: z
          .string()
          .meta({
            description: 'Globally unique identifier for the workspace.',
            examples: ['12345'],
          }),
      })
      .refine((val) => ['name'].every((key) => key in val)),
  )
  .meta({ ref: 'TimeTrackingCategoryCreateRequest' })

export type TimeTrackingCategoryCreateRequest = z.infer<
  typeof TimeTrackingCategoryCreateRequestSchema
>

export const TimeTrackingCategoryUpdateRequestSchema = z
  .intersection(
    TimeTrackingCategoryBaseRequestSchema,
    z.object({
      is_archived: z
        .boolean()
        .meta({
          description:
            '*Optional*. Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TimeTrackingCategoryUpdateRequest' })

export type TimeTrackingCategoryUpdateRequest = z.infer<
  typeof TimeTrackingCategoryUpdateRequestSchema
>

export const CreateTimesheetApprovalStatusRequestSchema = z
  .object({
    user: z
      .string()
      .meta({
        description: 'Globally unique identifier for the user whose timesheet this is.',
        examples: ['12345'],
      }),
    workspace: z
      .string()
      .meta({ description: 'Globally unique identifier for the workspace.', examples: ['12345'] }),
    start_date: z.iso
      .date()
      .meta({
        description: 'The start date of the timesheet week (must be a Monday or Sunday).',
        examples: ['2025-01-06'],
      }),
    end_date: z.iso
      .date()
      .meta({
        description:
          'The end date of the timesheet week (must be the following Sunday for Monday starts, or the following Saturday for Sunday starts).',
        examples: ['2025-01-12'],
      }),
  })
  .meta({ description: 'A request to create a timesheet approval status.' })
  .meta({ ref: 'CreateTimesheetApprovalStatusRequest' })

export type CreateTimesheetApprovalStatusRequest = z.infer<
  typeof CreateTimesheetApprovalStatusRequestSchema
>

export const UpdateTimesheetApprovalStatusRequestSchema = z
  .object({
    approval_status: z
      .enum(['submitted', 'draft', 'approved', 'rejected'])
      .meta({
        description:
          'The desired approval status to transition to. Valid transitions depend on the current status of the timesheet approval status.',
        examples: ['submitted'],
      }),
    message: z
      .string()
      .meta({
        description:
          'Optional message to include with the transition (e.g., reason for approval or rejection).',
        examples: ['Approved by manager'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to update a timesheet approval status.' })
  .meta({ ref: 'UpdateTimesheetApprovalStatusRequest' })

export type UpdateTimesheetApprovalStatusRequest = z.infer<
  typeof UpdateTimesheetApprovalStatusRequestSchema
>

export const TimesheetApprovalStatusCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['timesheet_approval_status'],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
    user: UserCompactSchema.meta({
      description: 'The user whose timesheet this approval status is for.',
      readOnly: true,
    }).exactOptional(),
    workspace: WorkspaceCompactSchema.meta({
      description: 'The workspace in which the timesheet approval status exists.',
      readOnly: true,
    }).exactOptional(),
    start_date: z.iso
      .date()
      .meta({
        description: 'The start date of the timesheet week.',
        examples: ['2025-01-06'],
        readOnly: true,
      })
      .exactOptional(),
    end_date: z.iso
      .date()
      .meta({
        description: 'The end date of the timesheet week.',
        examples: ['2025-01-12'],
        readOnly: true,
      })
      .exactOptional(),
    approval_status: z
      .enum(['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED'])
      .meta({
        description: 'The current approval status of the timesheet.',
        examples: ['DRAFT'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A *timesheet approval status* object represents the approval status for a user's timesheet for a given week. It tracks whether the timesheet is in draft, submitted, approved, or rejected status.",
  })
  .meta({ ref: 'TimesheetApprovalStatusCompact' })

export type TimesheetApprovalStatusCompact = z.infer<typeof TimesheetApprovalStatusCompactSchema>

export const TimesheetApprovalStatusResponseSchema = z
  .intersection(
    TimesheetApprovalStatusCompactSchema,
    z
      .object({})
      .meta({
        description: 'A full *timesheet approval status* object with all available fields.',
      }),
  )
  .meta({ ref: 'TimesheetApprovalStatusResponse' })

export type TimesheetApprovalStatusResponse = z.infer<typeof TimesheetApprovalStatusResponseSchema>

export const AccessRequestTargetIdCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['project'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *target id* object represents the target resource that the requester wants access to.',
  })
  .meta({ ref: 'AccessRequestTargetIdCompact' })

export type AccessRequestTargetIdCompact = z.infer<typeof AccessRequestTargetIdCompactSchema>

export const AccessRequestResponseSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['access_request'],
        readOnly: true,
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'The message included in the access request, if any.',
        examples: ['Please grant me access to this resource.'],
      })
      .exactOptional(),
    approval_status: z
      .enum(['pending', 'approved', 'denied'])
      .meta({ description: 'The current approval status of the request.', examples: ['pending'] })
      .exactOptional(),
    requester: UserCompactSchema.meta({
      description: 'The user who made the access request.',
      readOnly: true,
    }).exactOptional(),
    target: AccessRequestTargetIdCompactSchema.meta({
      description: 'The target resource that the requester wants access to.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      "A *access request* object represents a request to access a shareable resource within Asana. It includes the requester's information, approval status, and target resource details.",
  })
  .meta({ ref: 'AccessRequestResponse' })

export type AccessRequestResponse = z.infer<typeof AccessRequestResponseSchema>

export const AccessRequestCreateRequestSchema = z
  .object({
    target: z
      .string()
      .meta({
        description:
          'The access requestable object that the user is requesting access to. This is the gid of the target. Supports projects and portfolios.',
        examples: ['12345'],
      }),
    message: z
      .string()
      .nullable()
      .meta({
        description:
          'The optional message to include with the access request. This can be used to provide context or additional information about the request.',
        examples: ["I'm looking to request access to this item."],
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to create shareable access for a user.' })
  .meta({ ref: 'AccessRequestCreateRequest' })

export type AccessRequestCreateRequest = z.infer<typeof AccessRequestCreateRequestSchema>

export const AccessRequestApproveRequestSchema = z
  .object({
    access_request_gid: z
      .string()
      .meta({
        description: 'The ID of the access request that the user is approving.',
        examples: ['12345'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to approve access for a user.' })
  .meta({ ref: 'AccessRequestApproveRequest' })

export type AccessRequestApproveRequest = z.infer<typeof AccessRequestApproveRequestSchema>

export const AccessRequestRejectRequestSchema = z
  .object({
    access_request_gid: z
      .string()
      .meta({
        description: 'The ID of the access request that the user is rejecting.',
        examples: ['12345'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to reject access for a user.' })
  .meta({ ref: 'AccessRequestRejectRequest' })

export type AccessRequestRejectRequest = z.infer<typeof AccessRequestRejectRequestSchema>

export const ReactionCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({ description: 'The ID of the reaction object.', examples: ['12345'] })
      .exactOptional(),
    emoji: z
      .string()
      .meta({ description: 'The emoji string used in the reaction.', examples: ['👍'] })
      .exactOptional(),
    user: UserCompactSchema.meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'An emoji reaction on an object.' })
  .meta({ ref: 'ReactionCompact' })

export type ReactionCompact = z.infer<typeof ReactionCompactSchema>

export const RbacRoleCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The base type of this resource.', examples: ['role'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the role.', examples: ['Developer'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the role.',
        examples: ['This role has exclusive access to create app and PAT tokens.'],
      })
      .exactOptional(),
    is_standard_role: z
      .boolean()
      .meta({
        description: 'Whether the role is a standard role or a custom role. Defaults to `false`.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *role* represents a group of permissions that can be assigned to a user or team.',
  })
  .meta({ ref: 'RbacRoleCompact' })

export type RbacRoleCompact = z.infer<typeof RbacRoleCompactSchema>

export const RbacRoleBaseSchema = z
  .intersection(
    RbacRoleCompactSchema,
    z.object({
      creation_time: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this role was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this role was last modified.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      base_role_type: z
        .enum(['guest', 'member', 'admin', 'super_admin', 'csm'])
        .meta({ description: 'The base role type of the role.' })
        .exactOptional(),
      permissions: z
        .object({
          create_app_authorization: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create app authorizations',
              examples: [true],
            })
            .exactOptional(),
          create_pat_authorization: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create PAT authorizations',
              examples: [true],
            })
            .exactOptional(),
          share_goal_with_domain: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create company-wide goals',
              examples: [true],
            })
            .exactOptional(),
          share_portfolios_with_org: z
            .boolean()
            .meta({
              description:
                'Controls whether users with this role can create portfolios that are shared with the organization and share existing portfolios to the organization',
              examples: [true],
            })
            .exactOptional(),
          assign_roles: z
            .boolean()
            .meta({
              description:
                'Controls whether users with this role can assign guest, member, and admin roles to other users',
              examples: [true],
            })
            .exactOptional(),
          manage_roles: z
            .boolean()
            .meta({
              description:
                'Controls whether users with this role can create, edit, and delete roles',
              examples: [true],
            })
            .exactOptional(),
          export_project_data: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can export project data',
              examples: [true],
            })
            .exactOptional(),
          task_deletion_policy: z
            .enum(['all', 'owned', 'none'])
            .meta({
              description: 'Determines what tasks users with this role are allowed to delete',
              examples: ['all'],
            })
            .exactOptional(),
          download_mobile_attachments: z
            .boolean()
            .meta({
              description:
                'Controls whether users with this role can download attachments from mobile app',
              examples: [true],
            })
            .exactOptional(),
          import_data: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can import data into the domain',
              examples: [true],
            })
            .exactOptional(),
          create_global_custom_fields: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create global custom fields',
              examples: [true],
            })
            .exactOptional(),
          upload_attachments: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can upload attachments',
              examples: [true],
            })
            .exactOptional(),
          create_team: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create teams',
              examples: [true],
            })
            .exactOptional(),
          allowed_guest_invites: z
            .enum(['all', 'none'])
            .meta({
              description: 'Controls what type of email users with this role are allowed to invite',
              examples: ['all'],
            })
            .exactOptional(),
          create_and_edit_ai_automations: z
            .boolean()
            .meta({
              description:
                'Controls whether users with this role can create and edit AI automations',
              examples: [true],
            })
            .exactOptional(),
          proactive_ai: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can use proactive AI features',
              examples: [true],
            })
            .exactOptional(),
          standard_ai: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can use standard AI features',
              examples: [true],
            })
            .exactOptional(),
          create_and_edit_ai_teammates: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create and edit AI teammates',
              examples: [true],
            })
            .exactOptional(),
          share_teams_with_org: z
            .boolean()
            .meta({
              description:
                'Controls whether users with this role can share teams with the organization',
              examples: [true],
            })
            .exactOptional(),
          create_goal: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create goals',
              examples: [true],
            })
            .exactOptional(),
          create_project: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create projects',
              examples: [true],
            })
            .exactOptional(),
          create_read_only_link: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create read-only links',
              examples: [true],
            })
            .exactOptional(),
          create_portfolio: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can create portfolios',
              examples: [true],
            })
            .exactOptional(),
          view_public_teams: z
            .boolean()
            .meta({
              description: 'Controls whether users with this role can view public teams',
              examples: [true],
            })
            .exactOptional(),
          view_shared_with_org_projects: z
            .boolean()
            .meta({
              description:
                'Controls whether users with this role can view projects shared with the organization',
              examples: [true],
            })
            .exactOptional(),
          view_shared_with_org_tasks: z
            .boolean()
            .meta({
              description:
                'Controls whether users with this role can view tasks shared with the organization',
              examples: [true],
            })
            .exactOptional(),
          view_shared_with_org_portfolios: z
            .boolean()
            .meta({
              description:
                'Controls whether users with this role can view portfolios shared with the organization',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({ description: 'The permissions of the role.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'RbacRoleBase' })

export type RbacRoleBase = z.infer<typeof RbacRoleBaseSchema>

export const RbacRoleResponseSchema = z
  .intersection(
    RbacRoleBaseSchema,
    z.object({
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({
              description:
                '*Create-only*. The workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
              readOnly: true,
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'RbacRoleResponse' })

export type RbacRoleResponse = z.infer<typeof RbacRoleResponseSchema>

export const RbacRoleRequestSchema = z
  .intersection(
    RbacRoleBaseSchema,
    z
      .looseObject({
        base_role_type: z
          .enum(['guest', 'member', 'admin'])
          .meta({ description: 'The base role type of the role.' }),
        workspace: z
          .string()
          .meta({
            description:
              '*Create-only*. The GID of the workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
            examples: ['12345'],
          }),
      })
      .refine((val) => ['name', 'description'].every((key) => key in val)),
  )
  .meta({ ref: 'RbacRoleRequest' })

export type RbacRoleRequest = z.infer<typeof RbacRoleRequestSchema>

export const RbacRoleUpdateRequestSchema = RbacRoleBaseSchema

export type RbacRoleUpdateRequest = z.infer<typeof RbacRoleUpdateRequestSchema>

export const AiStudioRunCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['ai_studio_run'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single AI Studio run (rule execution), representing the credits consumed by one execution of an AI Studio rule.',
  })
  .meta({ ref: 'AiStudioRunCompact' })

export type AiStudioRunCompact = z.infer<typeof AiStudioRunCompactSchema>

export const AiStudioRunResponseSchema = z
  .intersection(
    AiStudioRunCompactSchema,
    z
      .object({
        rule: z
          .object({
            gid: z
              .string()
              .meta({ examples: ['1208111111111111'], readOnly: true })
              .exactOptional(),
            resource_type: z
              .string()
              .meta({ examples: ['rule'], readOnly: true })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Auto-summarize incoming requests'], readOnly: true })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'The rule (AutomationStep) that ran, as a compact reference. Non-null for both standalone rules and multi-step automation steps as long as the step still exists. `null` if the step was deleted after the run. The Rules API is not yet public, so this is not dereferenceable today, but the shape is forward-compatible (consumers can key off `rule.gid`).',
            readOnly: true,
          })
          .exactOptional(),
        automation: z
          .object({
            gid: z
              .string()
              .meta({ examples: ['1208222222222222'], readOnly: true })
              .exactOptional(),
            resource_type: z
              .string()
              .meta({ examples: ['automation'], readOnly: true })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Intake triage automation'], readOnly: true })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'The multi-step automation (AutomationWorkflow) the step belonged to when it ran. `null` for standalone rules. Non-null for workflow steps regardless of whether the step itself was later deleted. Each step of a multi-step automation run is returned as its own row with the same `automation`, so group by `automation.gid` to reconstruct per-automation usage. Not dereferenceable yet (no public Automations API).',
            readOnly: true,
          })
          .exactOptional(),
        rule_owner: z
          .intersection(
            UserCompactSchema,
            z
              .object({
                email: z
                  .string()
                  .meta({ examples: ['owner@example.com'], readOnly: true })
                  .exactOptional(),
              })
              .meta({ description: 'The user who owns the rule.', readOnly: true }),
          )
          .exactOptional(),
        triggered_by: z
          .intersection(
            UserCompactSchema,
            z
              .object({
                email: z
                  .string()
                  .meta({ examples: ['runner@example.com'], readOnly: true })
                  .exactOptional(),
              })
              .meta({
                description:
                  'The user the run executed as, and to whom the credits are attributed. Usually the same as `rule_owner`, but can differ for chained or AI-teammate-triggered runs.',
                readOnly: true,
              }),
          )
          .exactOptional(),
        triggering_container: z
          .object({
            gid: z
              .string()
              .meta({ examples: ['1206000000000001'], readOnly: true })
              .exactOptional(),
            resource_type: z
              .enum(['project', 'portfolio'])
              .meta({ examples: ['project'], readOnly: true })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'The object the rule lives in (its container) — a project or portfolio — as a compact reference. `null` if the container is unavailable.',
            readOnly: true,
          })
          .exactOptional(),
        division: z
          .object({
            gid: z
              .string()
              .meta({ examples: ['1205000000000003'], readOnly: true })
              .exactOptional(),
            resource_type: z
              .string()
              .meta({ examples: ['division'], readOnly: true })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Engineering'], readOnly: true })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              "The division the actor belonged to at the time of the run, as a compact reference. `null` when division metering is not enabled for the domain. Not dereferenceable yet (no public Division API); `name` reflects the division's current state.",
            readOnly: true,
          })
          .exactOptional(),
        run_started_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'When the run was triggered.',
            examples: ['2026-05-01T14:03:12.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        run_completed_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              "When the run finished. `null` for runs that did not complete (e.g. cancelled). Runs still in progress don't appear in this endpoint (a usage record exists only once a run is metered), so this is non-null for every success/failed run.",
            examples: ['2026-05-01T14:03:15.220Z'],
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .enum(['success', 'failed', 'cancelled'])
          .meta({ description: 'The outcome of the run.', readOnly: true })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description: 'The LLM model used for the run.',
            examples: ['claude-sonnet-4-6'],
            readOnly: true,
          })
          .exactOptional(),
        credits_used: z
          .number()
          .meta({
            description: 'The number of credits consumed by the run.',
            examples: [12],
            readOnly: true,
          })
          .exactOptional(),
        credit_source: z
          .enum(['paid', 'free'])
          .meta({
            description: 'Whether the credits were drawn from a paid or free balance.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'A single AI Studio run (rule execution). The `gid` is stable and serves as the de-duplication key for incremental loads.',
      }),
  )
  .meta({ ref: 'AiStudioRunResponse' })

export type AiStudioRunResponse = z.infer<typeof AiStudioRunResponseSchema>

export const AiStudioSeatCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['ai_studio_seat'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A single AI Studio seat allocation, representing one user's access to AI Studio in the workspace.",
  })
  .meta({ ref: 'AiStudioSeatCompact' })

export type AiStudioSeatCompact = z.infer<typeof AiStudioSeatCompactSchema>

export const AiStudioSeatResponseSchema = z
  .intersection(
    AiStudioSeatCompactSchema,
    z
      .object({
        user: z
          .intersection(
            UserCompactSchema,
            z
              .object({
                email: z
                  .string()
                  .meta({ examples: ['user@example.com'], readOnly: true })
                  .exactOptional(),
              })
              .meta({ description: 'The user who holds the seat.', readOnly: true }),
          )
          .exactOptional(),
        license: z
          .enum(['ai_studio_plus', 'ai_studio_pro', 'ai_studio_max'])
          .meta({
            description:
              "The user's effective AI Studio license tier. `/seats` returns only paid seats, so the free tier is not included.",
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['active', 'revoked', 'expired'])
          .meta({ description: 'The state of the seat.', readOnly: true })
          .exactOptional(),
        assigned_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When the seat was granted/assigned.',
            examples: ['2026-03-01T00:00:00.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        revoked_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'When the seat was revoked or expired. `null` for active seats.',
            readOnly: true,
          })
          .exactOptional(),
        assigned_by: z
          .intersection(
            UserCompactSchema,
            z
              .object({})
              .nullable()
              .meta({
                description: 'The user who assigned the seat. `null` when assigned by the system.',
                readOnly: true,
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A single AI Studio seat allocation (current snapshot).' }),
  )
  .meta({ ref: 'AiStudioSeatResponse' })

export type AiStudioSeatResponse = z.infer<typeof AiStudioSeatResponseSchema>

export const CommandCodingAgentSessionCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['command_coding_agent_session'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['launching', 'active', 'completed', 'failed'])
      .meta({ description: 'The status of the session.', examples: ['active'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A *coding agent session* is a run of a coding agent on a Command ticket or to-do.',
  })
  .meta({ ref: 'CommandCodingAgentSessionCompact' })

export type CommandCodingAgentSessionCompact = z.infer<
  typeof CommandCodingAgentSessionCompactSchema
>

export const CommandCodeChangeSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['command_code_change'],
        readOnly: true,
      })
      .exactOptional(),
    provider: z
      .enum(['github', 'gitlab'])
      .meta({
        description:
          'The code hosting integration the code change comes from. New integrations add values, so accept unknown ones.',
        examples: ['github'],
        readOnly: true,
      })
      .exactOptional(),
    number: z
      .int()
      .meta({
        description: 'The number of the code change in its repository.',
        examples: [42],
        readOnly: true,
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the code change.',
        examples: ['Add code_changes to the ticket object'],
        readOnly: true,
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'A link to the code change on the code hosting site.',
        examples: ['https://github.com/octo-org/octo-repo/pull/42'],
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['draft', 'open', 'queued', 'merged', 'closed'])
      .nullable()
      .meta({ description: 'The state of the code change.', examples: ['open'], readOnly: true })
      .exactOptional(),
    repository: z
      .object({
        name: z
          .string()
          .meta({ description: 'The name of the repository.', examples: ['octo-repo'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'A link to the repository.',
            examples: ['https://github.com/octo-org/octo-repo'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The repository the code change belongs to.', readOnly: true })
      .exactOptional(),
    author: z
      .object({
        username: z
          .string()
          .meta({
            description: "The author's username on the code hosting site.",
            examples: ['octocat'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description: "The account that opened the code change, or `null` when it isn't known.",
        readOnly: true,
      })
      .exactOptional(),
    coding_agent_session: z
      .intersection(
        CommandCodingAgentSessionCompactSchema,
        z
          .object({})
          .nullable()
          .meta({
            description:
              'The coding agent session that opened the code change, or `null` when no coding agent session opened it.',
            readOnly: true,
          }),
      )
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time at which the code change was opened on the code hosting site.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
    merged_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: "The time at which the code change was merged, or `null` if it isn't merged.",
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *code change* is a pull request or merge request linked to a Command ticket by a code hosting integration.',
  })
  .meta({ ref: 'CommandCodeChange' })

export type CommandCodeChange = z.infer<typeof CommandCodeChangeSchema>

export const CommandCodingAgentCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['command_coding_agent'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The display name of the coding agent.', examples: ['Cursor'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A *coding agent* is a third-party agent, such as Cursor, that can work on Command tickets and to-dos.',
  })
  .meta({ ref: 'CommandCodingAgentCompact' })

export type CommandCodingAgentCompact = z.infer<typeof CommandCodingAgentCompactSchema>

export const CommandCodingAgentResponseSchema = z
  .intersection(
    CommandCodingAgentCompactSchema,
    z.object({
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({ description: 'The workspace the coding agent is set up in.', readOnly: true }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CommandCodingAgentResponse' })

export type CommandCodingAgentResponse = z.infer<typeof CommandCodingAgentResponseSchema>

export const CommandTicketCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['command_ticket'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the ticket.', examples: ['Add the to-do endpoints'] })
      .exactOptional(),
    short_id: z
      .string()
      .nullable()
      .meta({
        description:
          "Human-readable ID made of the teamspace's ticket prefix and a number. `null` when the ticket has no teamspace.",
        examples: ['CODE-42'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'A *ticket* is a piece of work in a Command teamspace, a release, or both.',
  })
  .meta({ ref: 'CommandTicketCompact' })

export type CommandTicketCompact = z.infer<typeof CommandTicketCompactSchema>

export const CommandTodoCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['command_todo'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the to-do.', examples: ['Write the tests'] })
      .exactOptional(),
  })
  .meta({ description: 'A *to-do* is a checklist item on a Command ticket.' })
  .meta({ ref: 'CommandTodoCompact' })

export type CommandTodoCompact = z.infer<typeof CommandTodoCompactSchema>

export const CommandCodingAgentSessionResponseSchema = z
  .intersection(
    CommandCodingAgentSessionCompactSchema,
    z.object({
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z.object({}).meta({ description: 'The workspace the session runs in.', readOnly: true }),
        )
        .exactOptional(),
      coding_agent: z
        .intersection(
          CommandCodingAgentCompactSchema,
          z
            .object({})
            .meta({ description: 'The coding agent running the session.', readOnly: true }),
        )
        .exactOptional(),
      target: z
        .xor([CommandTicketCompactSchema, CommandTodoCompactSchema])
        .meta({ description: 'The ticket or to-do the session works on.', readOnly: true })
        .exactOptional(),
      fail_reason: z
        .enum(['missing_api_key', 'missing_teamspace', 'missing_settings', 'provider_error'])
        .nullable()
        .meta({
          description: 'Why the session failed. `null` unless `status` is `failed`.',
          examples: ['missing_settings'],
          readOnly: true,
        })
        .exactOptional(),
      external_url: z
        .string()
        .nullable()
        .meta({
          description:
            "A link to the session in the coding agent's own app, once the agent has started it.",
          examples: ['https://cursor.com/agents/bc-123'],
          readOnly: true,
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserCompactSchema,
          z
            .object({})
            .nullable()
            .meta({ description: 'The user who started the session.', readOnly: true }),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the session was started.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CommandCodingAgentSessionResponse' })

export type CommandCodingAgentSessionResponse = z.infer<
  typeof CommandCodingAgentSessionResponseSchema
>

export const CommandCodingAgentSessionCreateRequestSchema = z
  .object({
    target: z
      .string()
      .meta({
        description: 'The gid of the ticket or to-do to start the session on.',
        examples: ['12345'],
      }),
    coding_agent: z
      .string()
      .meta({
        description:
          "The gid of the coding agent to run the session. It must be set up in the target's workspace.",
        examples: ['12345'],
      }),
    repository_urls: z
      .array(z.url())
      .meta({
        description:
          "The URLs of the repositories the coding agent works in. Each must be a repository the user's coding agent connection can access. Coding agents that work in a single repository accept at most one URL. Defaults to the repositories set for the target's teamspace and the user.",
        examples: [['https://github.com/acme/frontend']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CommandCodingAgentSessionCreateRequest' })

export type CommandCodingAgentSessionCreateRequest = z.infer<
  typeof CommandCodingAgentSessionCreateRequestSchema
>

export const CommandLabelCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['command_label'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the label.', examples: ['Bug bash'] })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'The color of the label. Defaults to `none`.', examples: ['blue'] })
      .exactOptional(),
  })
  .meta({
    description: 'A *label* categorizes Command tickets. Each teamspace has its own labels.',
  })
  .meta({ ref: 'CommandLabelCompact' })

export type CommandLabelCompact = z.infer<typeof CommandLabelCompactSchema>

export const CommandLabelCreateRequestSchema = z
  .object({
    teamspace: z
      .string()
      .meta({ description: 'The gid of the teamspace to add the label to.', examples: ['67890'] }),
    name: z
      .string()
      .meta({
        description: 'The name of the label. Leading and trailing spaces are removed.',
        examples: ['Bug bash'],
      }),
    color: z
      .enum([
        'none',
        'red',
        'orange',
        'yellow-orange',
        'yellow',
        'yellow-green',
        'green',
        'blue-green',
        'aqua',
        'blue',
        'indigo',
        'purple',
        'magenta',
        'hot-pink',
        'pink',
        'cool-gray',
      ])
      .meta({ description: 'The color of the label. Defaults to `none`.', examples: ['blue'] })
      .exactOptional(),
  })
  .meta({ ref: 'CommandLabelCreateRequest' })

export type CommandLabelCreateRequest = z.infer<typeof CommandLabelCreateRequestSchema>

export const CommandReleaseCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['command_release'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the release.', examples: ['Command API v1'] })
      .exactOptional(),
  })
  .meta({ description: 'A *release* groups Command tickets that ship together.' })
  .meta({ ref: 'CommandReleaseCompact' })

export type CommandReleaseCompact = z.infer<typeof CommandReleaseCompactSchema>

export const CommandTeamspaceCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['command_teamspace'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the teamspace.', examples: ['Platform'] })
      .exactOptional(),
    is_archived: z
      .boolean()
      .meta({
        description: '*Read-only*. True if the teamspace is archived, false if not.',
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'A *teamspace* is where a software team plans and tracks its work in Command.',
  })
  .meta({ ref: 'CommandTeamspaceCompact' })

export type CommandTeamspaceCompact = z.infer<typeof CommandTeamspaceCompactSchema>

export const CommandReleaseResponseSchema = z
  .intersection(
    CommandReleaseCompactSchema,
    z.object({
      description: z
        .string()
        .meta({
          description: "The release's description as plain text.",
          examples: ['Everything that ships with the first Command API.'],
        })
        .exactOptional(),
      html_description: z
        .string()
        .meta({
          description:
            "The release's description with formatting as HTML. See [rich text](/docs/rich-text).",
          examples: ['<body>Everything that ships with the first Command API.</body>'],
        })
        .exactOptional(),
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({ description: 'The workspace the release belongs to.', readOnly: true }),
        )
        .exactOptional(),
      owner: z
        .intersection(
          UserCompactSchema,
          z.object({}).nullable().meta({ description: 'The release owner.' }),
        )
        .exactOptional(),
      start_on: z.iso
        .date()
        .nullable()
        .meta({ description: 'The day work on the release starts.', examples: ['2026-11-02'] })
        .exactOptional(),
      due_on: z.iso
        .date()
        .nullable()
        .meta({ description: 'The day the release is due.', examples: ['2026-12-14'] })
        .exactOptional(),
      is_completed: z
        .boolean()
        .meta({ description: 'Whether the release is complete.', examples: [false] })
        .exactOptional(),
      completed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            "The time at which the release was completed, or `null` if it isn't completed.",
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      status: z
        .enum(['on_track', 'at_risk', 'off_track', 'on_hold', 'not_started', 'complete', 'dropped'])
        .nullable()
        .meta({
          description:
            "The release's status, or `null` if it has none. Where release status is set by users, this is the status of the latest status update. Otherwise Command derives it from the forecast.",
          examples: ['on_track'],
          readOnly: true,
        })
        .exactOptional(),
      forecast: z.iso
        .date()
        .nullable()
        .meta({
          description:
            "The day Command forecasts work on the release to complete, or `null` if the release is complete or Command can't forecast it yet.",
          examples: ['2026-12-10'],
          readOnly: true,
        })
        .exactOptional(),
      teamspaces: z
        .array(CommandTeamspaceCompactSchema)
        .meta({ description: 'The teamspaces the release is linked to.', readOnly: true })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the release was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the release was last changed.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      permalink_url: z
        .string()
        .meta({
          description: 'A url that points directly to the release in Command.',
          examples: ['https://app.asana.com/1/12345/dev/release/987654'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CommandReleaseResponse' })

export type CommandReleaseResponse = z.infer<typeof CommandReleaseResponseSchema>

export const CommandReleaseCreateRequestSchema = z
  .object({
    workspace: z
      .string()
      .meta({
        description: 'The gid of the workspace to create the release in.',
        examples: ['12345'],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the release.', examples: ['Command API v1'] }),
    description: z
      .string()
      .meta({
        description:
          "The release's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Everything that ships with the first Command API.'],
      })
      .exactOptional(),
    html_description: z
      .string()
      .meta({
        description:
          "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Everything that ships with the first Command API.</body>'],
      })
      .exactOptional(),
    owner: z
      .string()
      .nullable()
      .meta({
        description:
          'The release owner. This can either be the string "me", an email, or the gid of a user. Defaults to the user who creates the release. `null` creates the release without an owner.',
        examples: ['12345'],
      })
      .exactOptional(),
    start_on: z.iso
      .date()
      .nullable()
      .meta({
        description: "The day work on the release starts. Needs a `due_on` and can't be after it.",
        examples: ['2026-11-02'],
      })
      .exactOptional(),
    due_on: z.iso
      .date()
      .nullable()
      .meta({ description: 'The day the release is due.', examples: ['2026-12-14'] })
      .exactOptional(),
    teamspaces: z
      .array(z.string())
      .meta({
        description:
          'The gids of the teamspaces to link the release to. The user needs admin access to each one.',
        examples: [['67890']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CommandReleaseCreateRequest' })

export type CommandReleaseCreateRequest = z.infer<typeof CommandReleaseCreateRequestSchema>

export const CommandReleaseUpdateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the release.', examples: ['Command API v1'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The release's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Everything that ships with the first Command API.'],
      })
      .exactOptional(),
    html_description: z
      .string()
      .meta({
        description:
          "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Everything that ships with the first Command API.</body>'],
      })
      .exactOptional(),
    owner: z
      .string()
      .nullable()
      .meta({
        description:
          'The release owner. This can either be the string "me", an email, or the gid of a user. `null` clears the owner.',
        examples: ['12345'],
      })
      .exactOptional(),
    start_on: z.iso
      .date()
      .nullable()
      .meta({
        description:
          "The day work on the release starts. Needs a `due_on` and can't be after it. `null` clears it.",
        examples: ['2026-11-02'],
      })
      .exactOptional(),
    due_on: z.iso
      .date()
      .nullable()
      .meta({
        description: 'The day the release is due. `null` clears it.',
        examples: ['2026-12-14'],
      })
      .exactOptional(),
    is_completed: z
      .boolean()
      .meta({ description: '`true` completes the release, `false` reopens it.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'CommandReleaseUpdateRequest' })

export type CommandReleaseUpdateRequest = z.infer<typeof CommandReleaseUpdateRequestSchema>

export const CommandReleaseTicketsRequestSchema = z
  .object({
    tickets: z
      .array(z.string())
      .meta({ description: 'The gids of the tickets.', examples: [['12345', '67890']] }),
  })
  .meta({ ref: 'CommandReleaseTicketsRequest' })

export type CommandReleaseTicketsRequest = z.infer<typeof CommandReleaseTicketsRequestSchema>

export const CommandReleaseTeamspacesRequestSchema = z
  .object({
    teamspaces: z
      .array(z.string())
      .meta({
        description: 'The gids of the teamspaces. The user needs edit access to each one.',
        examples: [['12345', '67890']],
      }),
  })
  .meta({ ref: 'CommandReleaseTeamspacesRequest' })

export type CommandReleaseTeamspacesRequest = z.infer<typeof CommandReleaseTeamspacesRequestSchema>

export const CommandWorkStageCompactSchema = z
  .object({
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The base type of this resource.',
        examples: ['command_work_stage'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the work stage.', examples: ['In review'] })
      .exactOptional(),
    category: z
      .enum(['unplanned', 'not_started', 'in_progress', 'completed', 'canceled'])
      .meta({ description: 'The category of the work stage.', examples: ['in_progress'] })
      .exactOptional(),
  })
  .meta({
    description:
      "A *work stage* is a step of a Command teamspace's workflow, such as In progress or In review.",
  })
  .meta({ ref: 'CommandWorkStageCompact' })

export type CommandWorkStageCompact = z.infer<typeof CommandWorkStageCompactSchema>

export const CommandTeamspaceResponseSchema = z
  .intersection(
    CommandTeamspaceCompactSchema,
    z.object({
      description: z
        .string()
        .meta({
          description: "The teamspace's description as plain text.",
          examples: ['Everything the platform team is working on.'],
          readOnly: true,
        })
        .exactOptional(),
      html_description: z
        .string()
        .meta({
          description:
            "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text).",
          examples: ['<body>Everything the platform team is working on.</body>'],
          readOnly: true,
        })
        .exactOptional(),
      ticket_prefix: z
        .string()
        .nullable()
        .meta({
          description: 'The prefix of the ticket IDs in this teamspace: `CODE` gives `CODE-42`.',
          examples: ['CODE'],
          readOnly: true,
        })
        .exactOptional(),
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({ description: 'The workspace the teamspace belongs to.', readOnly: true }),
        )
        .exactOptional(),
      owner: z
        .intersection(
          UserCompactSchema,
          z.object({}).nullable().meta({ description: 'The teamspace owner.', readOnly: true }),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the teamspace was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the teamspace was last changed.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      permalink_url: z
        .string()
        .meta({
          description: 'A url that points directly to the teamspace in Command.',
          examples: ['https://app.asana.com/1/12345/dev/space/67890'],
          readOnly: true,
        })
        .exactOptional(),
      cycle_length_weeks: z
        .int()
        .meta({ description: 'The length of each cycle in weeks.', examples: [2], readOnly: true })
        .exactOptional(),
      cycle_start_on: z.iso
        .date()
        .meta({
          description: 'The start date of one cycle. All other cycles line up with it.',
          examples: ['2026-11-02'],
          readOnly: true,
        })
        .exactOptional(),
      current_cycle: z
        .object({
          start_on: z.iso
            .date()
            .meta({ description: "The cycle's first day.", examples: ['2026-11-02'] })
            .exactOptional(),
          end_on: z.iso
            .date()
            .meta({ description: "The cycle's last day.", examples: ['2026-11-15'] })
            .exactOptional(),
        })
        .meta({ description: 'The cycle that includes today (UTC).', readOnly: true })
        .exactOptional(),
      work_stages: z
        .array(CommandWorkStageCompactSchema)
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). The teamspace's work stages. Use their gids to set a ticket's work stage.",
          readOnly: true,
        })
        .exactOptional(),
      labels: z
        .array(CommandLabelCompactSchema)
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). The teamspace's labels that aren't archived. Use their gids to label the teamspace's tickets.",
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CommandTeamspaceResponse' })

export type CommandTeamspaceResponse = z.infer<typeof CommandTeamspaceResponseSchema>

export const CommandTeamspaceCreateRequestSchema = z
  .object({
    workspace: z
      .string()
      .meta({
        description: 'The gid of the workspace to create the teamspace in.',
        examples: ['12345'],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the teamspace, 1 to 200 characters.',
        examples: ['Platform'],
      }),
    description: z
      .string()
      .meta({
        description:
          "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Everything the platform team is working on.'],
      })
      .exactOptional(),
    html_description: z
      .string()
      .meta({
        description:
          "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Everything the platform team is working on.</body>'],
      })
      .exactOptional(),
    ticket_prefix: z
      .string()
      .meta({
        description:
          "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Defaults to a prefix derived from `name`.",
        examples: ['CODE'],
      })
      .exactOptional(),
    cycle_length_weeks: z
      .int()
      .meta({
        description: 'The length of each cycle in weeks, 1 to 12. Defaults to 1.',
        examples: [2],
      })
      .exactOptional(),
    cycle_start_on: z.iso
      .date()
      .meta({
        description:
          'The start date of one cycle; all other cycles line up with it. Defaults to the Monday of the current week (UTC). No earlier than today minus (7 x `cycle_length_weeks` - 1) days.',
        examples: ['2026-11-02'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CommandTeamspaceCreateRequest' })

export type CommandTeamspaceCreateRequest = z.infer<typeof CommandTeamspaceCreateRequestSchema>

export const CommandTeamspaceUpdateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the teamspace, 1 to 200 characters.',
        examples: ['Platform'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Everything the platform team is working on.'],
      })
      .exactOptional(),
    html_description: z
      .string()
      .meta({
        description:
          "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Everything the platform team is working on.</body>'],
      })
      .exactOptional(),
    ticket_prefix: z
      .string()
      .meta({
        description:
          "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Changing it changes the prefix of every existing ticket ID in the teamspace; the numbers stay the same.",
        examples: ['CODE'],
      })
      .exactOptional(),
    cycle_length_weeks: z
      .int()
      .meta({
        description:
          'The length of each cycle in weeks, 1 to 12. When only `cycle_length_weeks` changes, the current start date is kept and, if the cycle it starts no longer includes today, moved forward by whole cycles.',
        examples: [2],
      })
      .exactOptional(),
    cycle_start_on: z.iso
      .date()
      .meta({
        description:
          'The start date of one cycle; all other cycles line up with it. No earlier than today minus (7 x `cycle_length_weeks` - 1) days, so the cycle it starts includes today or begins later.',
        examples: ['2026-11-02'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CommandTeamspaceUpdateRequest' })

export type CommandTeamspaceUpdateRequest = z.infer<typeof CommandTeamspaceUpdateRequestSchema>

export const CommandTicketResponseSchema = z
  .intersection(
    CommandTicketCompactSchema,
    z.object({
      description: z
        .string()
        .meta({
          description: "The ticket's description as plain text.",
          examples: ['Return the full ticket object.'],
          readOnly: true,
        })
        .exactOptional(),
      html_description: z
        .string()
        .meta({
          description:
            "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text).",
          examples: ['<body>Return the full ticket object.</body>'],
          readOnly: true,
        })
        .exactOptional(),
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({
              description:
                'The workspace the ticket belongs to, which is the workspace of its teamspace and releases.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      teamspace: z
        .intersection(
          CommandTeamspaceCompactSchema,
          z
            .object({})
            .nullable()
            .meta({
              description:
                'The teamspace the ticket belongs to. `null` when the ticket is only in releases.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      type: z
        .enum(['feature', 'bug', 'chore'])
        .nullable()
        .meta({ description: "The ticket's type.", examples: ['feature'], readOnly: true })
        .exactOptional(),
      size: z
        .enum(['s', 'm', 'l', 'xl'])
        .nullable()
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). The ticket's size, or `null` when the ticket has no size.",
          examples: ['m'],
          readOnly: true,
        })
        .exactOptional(),
      work_stage: z
        .intersection(
          CommandWorkStageCompactSchema,
          z
            .object({})
            .nullable()
            .meta({
              description:
                "The ticket's work stage, one of its teamspace's work stages. `null` when the ticket has no teamspace.",
              readOnly: true,
            }),
        )
        .exactOptional(),
      is_completed: z
        .boolean()
        .meta({
          description:
            "`true` when the ticket's work stage is in the completed or canceled category.",
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      completed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            "The time at which the ticket was completed, or `null` if it isn't completed.",
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      assignee: z
        .intersection(
          UserCompactSchema,
          z
            .object({})
            .nullable()
            .meta({ description: 'The user the ticket is assigned to.', readOnly: true }),
        )
        .exactOptional(),
      labels: z
        .array(CommandLabelCompactSchema)
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). The ticket's labels, from its teamspace's labels. Empty for a ticket without a teamspace. Set them on create with `labels` in the request body, and change them later with `/labels/add` and `/labels/remove`.",
          readOnly: true,
        })
        .exactOptional(),
      releases: z
        .array(CommandReleaseCompactSchema)
        .meta({ description: 'The releases the ticket belongs to.', readOnly: true })
        .exactOptional(),
      dependencies: z
        .array(z.xor([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]))
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). What this ticket waits on: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependencies` and `/tasks/{task_gid}/removeDependencies`.',
          readOnly: true,
        })
        .exactOptional(),
      dependents: z
        .array(z.xor([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]))
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). What waits on this ticket: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependents` and `/tasks/{task_gid}/removeDependents`.',
          readOnly: true,
        })
        .exactOptional(),
      todos: z
        .array(CommandTodoCompactSchema)
        .meta({
          description: "The ticket's to-dos, in the order the ticket shows them.",
          readOnly: true,
        })
        .exactOptional(),
      delegated_coding_agents: z
        .array(CommandCodingAgentCompactSchema)
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). Coding agents the ticket or one of its to-dos was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
          readOnly: true,
        })
        .exactOptional(),
      coding_agent_sessions: z
        .array(CommandCodingAgentSessionCompactSchema)
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). Coding agent sessions started on the ticket or one of its to-dos that aren't archived, newest first.",
          readOnly: true,
        })
        .exactOptional(),
      code_changes: z
        .array(CommandCodeChangeSchema)
        .meta({
          description:
            '[Opt In](/docs/inputoutput-options). Pull requests and merge requests linked to the ticket by a code hosting integration. A pull request linked to several tickets appears on each of them.',
          readOnly: true,
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the ticket was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the ticket was last changed.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      permalink_url: z
        .string()
        .nullable()
        .meta({
          description:
            'A url that points directly to the ticket in Command. `null` when the ticket has no teamspace.',
          examples: ['https://app.asana.com/1/12345/dev/space/67890/ticket/321654'],
          readOnly: true,
        })
        .exactOptional(),
      predicted_start_on: z.iso
        .date()
        .nullable()
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). The day Command's forecast expects work on the ticket to start, or `null` when there's no forecast.",
          examples: ['2026-11-02'],
          readOnly: true,
        })
        .exactOptional(),
      predicted_completion_on: z.iso
        .date()
        .nullable()
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). The day Command's forecast expects the ticket to be completed, or `null` when there's no forecast.",
          examples: ['2026-11-13'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CommandTicketResponse' })

export type CommandTicketResponse = z.infer<typeof CommandTicketResponseSchema>

export const CommandTicketCreateRequestSchema = z
  .object({
    silent: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the ticket.', examples: ['Add the to-do endpoints'] }),
    teamspace: z
      .string()
      .meta({
        description:
          'The gid of the teamspace to create the ticket in. Send `teamspace`, `releases` or both.',
        examples: ['12345'],
      })
      .exactOptional(),
    releases: z
      .array(z.string())
      .meta({
        description:
          "The gids of the releases to add the ticket to. Required when `teamspace` isn't sent. A release that isn't linked to the ticket's teamspace yet gets linked.",
        examples: [['12345']],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The ticket's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Return the full ticket object.'],
      })
      .exactOptional(),
    html_description: z
      .string()
      .meta({
        description:
          "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Return the full ticket object.</body>'],
      })
      .exactOptional(),
    type: z
      .enum(['feature', 'bug', 'chore'])
      .meta({ description: "The ticket's type. Defaults to `feature`.", examples: ['bug'] })
      .exactOptional(),
    size: z
      .enum(['s', 'm', 'l', 'xl'])
      .meta({
        description: "The ticket's size. Needs the workspace's Size field.",
        examples: ['m'],
      })
      .exactOptional(),
    work_stage: z
      .string()
      .meta({
        description:
          "The gid of one of the teamspace's work stages. If omitted, defaults to the teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise.",
        examples: ['12345'],
      })
      .exactOptional(),
    assignee: z
      .string()
      .meta({
        description:
          'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({
        description: "Gids of the teamspace's labels to put on the ticket. Needs a teamspace.",
        examples: [['12345']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CommandTicketCreateRequest' })

export type CommandTicketCreateRequest = z.infer<typeof CommandTicketCreateRequestSchema>

export const CommandTicketLabelsRequestSchema = z
  .object({
    labels: z
      .array(z.string())
      .meta({ description: 'The gids of the labels.', examples: [['12345', '67890']] }),
  })
  .meta({ ref: 'CommandTicketLabelsRequest' })

export type CommandTicketLabelsRequest = z.infer<typeof CommandTicketLabelsRequestSchema>

export const CommandTicketUpdateRequestSchema = z
  .object({
    silent: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the ticket.', examples: ['Add the to-do endpoints'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The ticket's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Return the full ticket object.'],
      })
      .exactOptional(),
    html_description: z
      .string()
      .meta({
        description:
          "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Return the full ticket object.</body>'],
      })
      .exactOptional(),
    type: z
      .enum(['feature', 'bug', 'chore'])
      .meta({ description: "The ticket's type.", examples: ['bug'] })
      .exactOptional(),
    size: z
      .enum(['s', 'm', 'l', 'xl'])
      .nullable()
      .meta({
        description: "The ticket's size. `null` clears it. Needs the workspace's Size field.",
        examples: ['m'],
      })
      .exactOptional(),
    work_stage: z
      .string()
      .meta({
        description: "The gid of one of the ticket's teamspace work stages.",
        examples: ['12345'],
      })
      .exactOptional(),
    assignee: z
      .string()
      .nullable()
      .meta({
        description:
          'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the ticket.',
        examples: ['12345'],
      })
      .exactOptional(),
    teamspace: z
      .string()
      .nullable()
      .meta({
        description:
          "The gid of the teamspace to put the ticket in, or `null` to take the ticket out of its teamspace. Moving a ticket to another teamspace sets its work stage to the new teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise. An explicit `work_stage` in the same request takes precedence. `null` needs the ticket to be in at least one release.",
        examples: ['12345'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CommandTicketUpdateRequest' })

export type CommandTicketUpdateRequest = z.infer<typeof CommandTicketUpdateRequestSchema>

export const CommandTodoCreateRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the to-do.', examples: ['Write the tests'] }),
    assignee: z
      .string()
      .meta({
        description:
          'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      })
      .exactOptional(),
    insert_before: z
      .string()
      .meta({
        description:
          "A to-do of the ticket to insert the new to-do before. Send `insert_before` or `insert_after`, not both. Without either, the to-do goes at the end of the ticket's to-dos.",
        examples: ['124816'],
      })
      .exactOptional(),
    insert_after: z
      .string()
      .meta({
        description:
          'A to-do of the ticket to insert the new to-do after. Send `insert_before` or `insert_after`, not both.',
        examples: ['987654'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CommandTodoCreateRequest' })

export type CommandTodoCreateRequest = z.infer<typeof CommandTodoCreateRequestSchema>

export const CommandTodoUpdateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the to-do.', examples: ['Write the tests'] })
      .exactOptional(),
    assignee: z
      .string()
      .nullable()
      .meta({
        description:
          'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the to-do.',
        examples: ['12345'],
      })
      .exactOptional(),
    is_completed: z
      .boolean()
      .meta({ description: '`true` completes the to-do, `false` reopens it.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'CommandTodoUpdateRequest' })

export type CommandTodoUpdateRequest = z.infer<typeof CommandTodoUpdateRequestSchema>

export const CommandTodoResponseSchema = z
  .intersection(
    CommandTodoCompactSchema,
    z.object({
      workspace: z
        .intersection(
          WorkspaceCompactSchema,
          z
            .object({})
            .meta({
              description: "The workspace the to-do belongs to, which is its ticket's workspace.",
              readOnly: true,
            }),
        )
        .exactOptional(),
      ticket: z
        .intersection(
          CommandTicketCompactSchema,
          z
            .object({})
            .nullable()
            .meta({
              description:
                'The ticket the to-do belongs to. `null` when the to-do has no ticket you can see, for example because the ticket is in the trash.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      assignee: z
        .intersection(
          UserCompactSchema,
          z.object({}).nullable().meta({ description: 'The user the to-do is assigned to.' }),
        )
        .exactOptional(),
      is_completed: z
        .boolean()
        .meta({ description: 'Whether the to-do is done.', examples: [false] })
        .exactOptional(),
      completed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            "The time at which the to-do was completed, or `null` if it isn't completed.",
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      delegated_coding_agents: z
        .array(CommandCodingAgentCompactSchema)
        .meta({
          description:
            "[Opt In](/docs/inputoutput-options). Coding agents the to-do was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
          readOnly: true,
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the to-do was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which the to-do was last changed.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CommandTodoResponse' })

export type CommandTodoResponse = z.infer<typeof CommandTodoResponseSchema>

export const FieldsParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const PrettyParamsSchema = resolver(
  z.preprocess((val) => (val === '' ? undefined : val), z.stringbool()),
)
export const LimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  ),
)
export const SearchLimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  ),
)
export const OffsetParamsSchema = resolver(z.string())
export const ArchivedQueryParamParamsSchema = resolver(z.stringbool())
export const AccessRequestGidParamsSchema = resolver(z.string())
export const AgentPathGidParamsSchema = resolver(z.string())
export const AttachmentPathGidParamsSchema = resolver(z.string())
export const BudgetPathGidParamsSchema = resolver(z.string())
export const CustomFieldPathGidParamsSchema = resolver(z.string())
export const CustomIdParamsSchema = resolver(z.string())
export const CustomTypeGidParamsSchema = resolver(z.string())
export const CustomTypeQueryParamParamsSchema = resolver(z.string())
export const GoalPathGidParamsSchema = resolver(z.string())
export const GoalRelationshipPathGidParamsSchema = resolver(z.string())
export const JobPathGidParamsSchema = resolver(z.string())
export const MembershipPathGidParamsSchema = resolver(z.string())
export const OrganizationExportPathGidParamsSchema = resolver(z.string())
export const ProjectBriefPathGidParamsSchema = resolver(z.string())
export const ProjectPathGidParamsSchema = resolver(z.string())
export const ProjectQueryParamParamsSchema = resolver(z.string())
export const ProjectTemplatePathGidParamsSchema = resolver(z.string())
export const ProjectMembershipPathGidParamsSchema = resolver(z.string())
export const ProjectPortfolioSettingPathGidParamsSchema = resolver(z.string())
export const ProjectStatusPathGidParamsSchema = resolver(z.string())
export const RatePathGidParamsSchema = resolver(z.string())
export const StatusUpdatePathGidParamsSchema = resolver(z.string())
export const PortfolioPathGidParamsSchema = resolver(z.string())
export const PortfolioMembershipPathGidParamsSchema = resolver(z.string())
export const PortfolioQueryParamParamsSchema = resolver(z.string())
export const RuleTriggerPathGidParamsSchema = resolver(z.string())
export const SectionPathGidParamsSchema = resolver(z.string())
export const StoryPathGidParamsSchema = resolver(z.string())
export const TargetQueryParamParamsSchema = resolver(z.string())
export const TagPathGidParamsSchema = resolver(z.string())
export const TaskPathGidParamsSchema = resolver(z.string())
export const TaskTemplatePathGidParamsSchema = resolver(z.string())
export const TeamPathGidParamsSchema = resolver(z.string())
export const TeamQueryParamParamsSchema = resolver(z.string())
export const TeamMembershipPathGidParamsSchema = resolver(z.string())
export const ReleasePathGidParamsSchema = resolver(z.string())
export const TeamspacePathGidParamsSchema = resolver(z.string())
export const CodingAgentSessionPathGidParamsSchema = resolver(z.string())
export const LabelPathGidParamsSchema = resolver(z.string())
export const TicketPathGidParamsSchema = resolver(z.string())
export const TimePeriodPathGidParamsSchema = resolver(z.string())
export const TimeTrackingCategoryPathGidParamsSchema = resolver(z.string())
export const TimeTrackingEntryPathGidParamsSchema = resolver(z.string())
export const TimesheetApprovalStatusPathGidParamsSchema = resolver(z.string())
export const TodoPathGidParamsSchema = resolver(z.string())
export const UserQueryParamParamsSchema = resolver(z.string())
export const UserPathGidParamsSchema = resolver(z.string())
export const UserTaskListPathGidParamsSchema = resolver(z.string())
export const WebhookPathGidParamsSchema = resolver(z.string())
export const WorkspacePathGidParamsSchema = resolver(z.string())
export const WorkspaceQueryParamParamsSchema = resolver(z.string())
export const WorkspaceMembershipPathGidParamsSchema = resolver(z.string())
export const AuditLogStartAtParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const AuditLogEndAtParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const AuditLogEventTypeParamsSchema = resolver(z.string())
export const AuditLogActorTypeParamsSchema = resolver(
  z.enum(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator']),
)
export const AuditLogActorGidParamsSchema = resolver(z.string())
export const AuditLogResourceGidParamsSchema = resolver(z.string())
export const CompletedSinceParamsSchema = resolver(z.string())
export const StoryResourceSubtypeParamsSchema = resolver(z.literal('comment_added'))
export const StorySortAscendingParamsSchema = resolver(z.stringbool().default(true))
export const StoryCreatedAfterParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const MemberParamsSchema = resolver(z.string())
export const MessagePathGidParamsSchema = resolver(z.string())
export const OooEntryPathGidParamsSchema = resolver(z.string())
export const AllocationPathGidParamsSchema = resolver(z.string())
export const RolePathGidParamsSchema = resolver(z.string())
export const TablePathGidParamsSchema = resolver(z.string())
export const RecordPathGidParamsSchema = resolver(z.string())
export const AiStudioStartAtParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const AiStudioEndAtParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const AiStudioSeatStateParamsSchema = resolver(z.enum(['active', 'revoked']))
export const AiStudioDivisionGidParamsSchema = resolver(z.string())

export const PersonalAccessTokenSecurityScheme = {
  type: 'http',
  description:
    'A personal access token allows access to the api for the user who created it. This should be kept a secret and be treated like a password.',
  scheme: 'bearer',
}
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description:
    'We require that applications designed to access the Asana API on behalf of multiple users implement OAuth 2.0.\nAsana supports the Authorization Code Grant flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.asana.com/-/oauth_authorize',
      tokenUrl: 'https://app.asana.com/-/oauth_token',
      refreshUrl: 'https://app.asana.com/-/oauth_token',
      scopes: {
        default:
          'Provides access to all endpoints documented in our API reference. If no scopes are requested, this scope is assumed by default.',
        openid:
          'Provides access to OpenID Connect ID tokens and the OpenID Connect user info endpoint.',
        email: 'Provides access to the user’s email through the OpenID Connect user info endpoint.',
        profile:
          'Provides access to the user’s name and profile photo through the OpenID Connect user info endpoint.',
        'attachments:read': 'View access to attachments',
        'attachments:write': 'Create and modify access to attachments',
        'attachments:delete': 'Delete access to attachments',
        'command_coding_agent_sessions:read': 'View access to Command coding agent sessions',
        'command_coding_agent_sessions:write': 'Start Command coding agent sessions',
        'command_coding_agents:read': 'View access to Command coding agents',
        'command_labels:write': 'Create access to Command labels',
        'command_labels:delete': 'Delete access to Command labels',
        'command_releases:read': 'View access to Command releases',
        'command_releases:write': 'Create and modify access to Command releases',
        'command_releases:delete': 'Delete access to Command releases',
        'command_teamspaces:read': 'View access to Command teamspaces',
        'command_teamspaces:write': 'Create and modify access to Command teamspaces',
        'command_teamspaces:delete': 'Delete access to Command teamspaces',
        'command_tickets:read': 'View access to Command tickets and their to-dos',
        'command_tickets:write': 'Create and modify access to Command tickets and their to-dos',
        'command_tickets:delete': 'Delete access to Command tickets and their to-dos',
        'custom_fields:read': 'View access to custom fields',
        'custom_fields:write': 'Create and modify access to custom fields',
        'custom_types:read': 'View access to custom types',
        'goals:read': 'View access to goals',
        'jobs:read': 'View access to jobs',
        'notifications:read': 'View access to notifications',
        'notifications:write': 'Create and modify access to notifications',
        'ooo_entries:read': 'View access to OOO entries',
        'ooo_entries:write': 'Create and modify access to OOO entries',
        'ooo_entries:delete': 'Delete access to OOO entries',
        'tasks:read': 'View access to tasks',
        'tasks:write': 'Create and modify access to tasks',
        'tasks:delete': 'Delete access to tasks',
        'task_custom_types:read': 'View access to task custom types',
        'task_templates:read': 'View access to task templates',
        'team_memberships:read': 'View access to team memberships',
        'portfolios:read': 'View access to portfolios',
        'portfolios:write': 'Create and modify access to portfolios',
        'project_templates:read': 'View access to project templates',
        'project_portfolio_settings:read': 'View access to project portfolio settings',
        'project_portfolio_settings:write':
          'Create and modify access to project portfolio settings',
        'projects:delete': 'Delete access to projects',
        'projects:read': 'View access to projects',
        'projects:write': 'Create and modify access to projects',
        'records:read': 'View access to records',
        'records:write': 'Create and modify access to records',
        'records:delete': 'Delete access to records',
        'roles:read': 'View access to roles',
        'roles:write': 'Create and modify access to roles',
        'roles:delete': 'Delete access to roles',
        'users:read': 'View access to users',
        'teams:read': 'View access to teams',
        'time_tracking_categories:read': 'View access to time tracking categories',
        'time_tracking_categories:write': 'Create and modify access to time tracking categories',
        'time_tracking_categories:delete': 'Delete access to time tracking categories',
        'time_tracking_entries:read': 'View access to time tracking entries',
        'timesheet_approval_statuses:read': 'View access to timesheet approval statuses',
        'timesheet_approval_statuses:write':
          'Create and modify access to timesheet approval statuses',
        'stories:read': 'View access to stories',
        'stories:write': 'Create and modify access to stories',
        'tables:read': 'View access to tables',
        'tables:write': 'Create and modify access to tables',
        'tables:delete': 'Delete access to tables',
        'tags:read': 'View access to tags',
        'tags:write': 'Create and modify access to tags',
        'webhooks:read': 'View access to webhooks',
        'webhooks:write': 'Create and modify access to webhooks',
        'webhooks:delete': 'Delete access to webhooks',
        'workspaces:read': 'View access to workspaces',
      },
    },
  },
}

export const GenericErrorResponseResponse = {
  description:
    'Sadly, sometimes requests to the API are not successful. Failures can occur for a wide range of reasons. In all cases, the API should return an HTTP Status Code that indicates the nature of the failure, with a response body in JSON format containing additional information. In the event of a server error the response body will contain an error phrase. These phrases are automatically generated using the [node-asana-phrase library](https://github.com/Asana/node-asana-phrase) and can be used by Asana support to quickly look up the incident that caused the server error.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const BadRequestResponse = {
  description:
    'This usually occurs because of a missing or malformed parameter. Check the documentation and the syntax of your request and try again.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const UnauthorizedResponse = {
  description:
    'A valid authentication token was not provided with the request, so the API could not associate a user with the request.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const PaymentRequiredResponse = {
  description:
    'The request was valid, but the queried object or object mutation specified in the request is above your current premium level.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ForbiddenResponse = {
  description:
    'The authentication and request syntax was valid but the server is refusing to complete the request. This can happen if you try to read or write to objects or properties that the user does not have access to.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const NotFoundResponse = {
  description:
    'Either the request method and path supplied do not specify a known action in the API, or the object specified by the request does not exist.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ConflictResponse = {
  description:
    'The request could not be completed because it conflicts with the current state of the target resource.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const TooManyRequestsResponse = {
  description:
    'You have exceeded one of the enforced rate limits in the API. See the [documentation on rate limiting](https://developers.asana.com/docs/#rate-limits) for more information.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const InternalServerErrorResponse = {
  description:
    'There was a problem on Asana’s end. In the event of a server error the response body should contain an error phrase. These phrases can be used by Asana support to quickly look up the incident that caused the server error. Some errors are due to server load, and will not supply an error phrase.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const BadGatewayResponse = {
  description: "There is an issue between the load balancers and Asana's API.",
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ServiceUnavailableResponse = {
  description:
    'Either the upstream service is unavailable to the API, or the API has been intentionally shut off.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const GatewayTimeoutResponse = {
  description: 'This request took too long to complete.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
