import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddCustomFieldSettingRequestSchema = z.object({
  custom_field: z
    .string()
    .meta({
      description: 'The custom field to associate with this container.',
      examples: ['14916'],
    }),
  insert_after: z
    .string()
    .meta({
      description:
        'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
      examples: ['1331'],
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
  is_important: z
    .boolean()
    .meta({
      description:
        'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
      examples: [true],
    })
    .exactOptional(),
})

export type AddCustomFieldSettingRequest = z.infer<typeof AddCustomFieldSettingRequestSchema>

export const AddFollowersRequestSchema = z.object({
  followers: z
    .string()
    .meta({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: ['521621,621373'],
    }),
})

export type AddFollowersRequest = z.infer<typeof AddFollowersRequestSchema>

export const AddMembersRequestSchema = z.object({
  members: z
    .string()
    .meta({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: ['521621,621373'],
    }),
})

export type AddMembersRequest = z.infer<typeof AddMembersRequestSchema>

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

export type AsanaResource = z.infer<typeof AsanaResourceSchema>

export const AsanaNamedResourceSchema = z.intersection(
  AsanaResourceSchema,
  z.object({
    name: z
      .string()
      .meta({ description: 'The name of the object.', examples: ['Bug Task'] })
      .exactOptional(),
  }),
)

export type AsanaNamedResource = z.infer<typeof AsanaNamedResourceSchema>

export const AttachmentCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      name: z
        .string()
        .meta({
          description: 'The name of the file.',
          examples: ['Screenshot.png'],
          readOnly: true,
        })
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
        'An *attachment* object represents any file attached to a task in Asana, whether it’s an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.',
    }),
)

export type AttachmentCompact = z.infer<typeof AttachmentCompactSchema>

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = z.infer<typeof AttachmentBaseSchema>

export const AttachmentRequestSchema = z.object({
  connect_to_app: z
    .boolean()
    .meta({
      description:
        '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
    })
    .exactOptional(),
  file: z.file().meta({ description: 'Required for `asana` attachments.\n' }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the external resource being attached. Required for attachments of type `external`.\n',
    })
    .exactOptional(),
  parent: z
    .string()
    .meta({
      description:
        'Required identifier of the parent task, project, or project_brief, as a string.\n',
    })
    .exactOptional(),
  resource_subtype: z
    .enum(['asana', 'dropbox', 'gdrive', 'onedrive', 'box', 'vimeo', 'external'])
    .meta({
      description:
        'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
      examples: ['external'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'The URL of the external resource being attached. Required for attachments of type `external`.\n',
    })
    .exactOptional(),
})

export type AttachmentRequest = z.infer<typeof AttachmentRequestSchema>

export const TaskCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the task.', examples: ['Bug Task'] })
        .exactOptional(),
      resource_subtype: z
        .enum(['default_task', 'milestone', 'section', 'approval'])
        .meta({
          description:
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
          examples: ['default_task'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The *task* is the basic object around which many operations in Asana are centered.',
    }),
)

export type TaskCompact = z.infer<typeof TaskCompactSchema>

export const AttachmentResponseSchema = z.intersection(
  AttachmentCompactSchema,
  z.object({
    connected_to_app: z
      .boolean()
      .meta({
        description:
          'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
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
          'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
        examples: ['https://s3.amazonaws.com/assets/123/Screenshot.png'],
        readOnly: true,
      })
      .exactOptional(),
    host: z
      .string()
      .meta({
        description:
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `box`, and `vimeo`.',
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
          .meta({ description: 'The task this attachment is attached to.', readOnly: true }),
      )
      .exactOptional(),
    permanent_url: z
      .url()
      .nullable()
      .meta({
        description: '',
        examples: ['https://s3.amazonaws.com/assets/123/Screenshot.png'],
        readOnly: true,
      })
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
  }),
)

export type AttachmentResponse = z.infer<typeof AttachmentResponseSchema>

export const AuditLogEventActorSchema = z
  .object({
    actor_type: z
      .enum(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator'])
      .meta({
        description:
          'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, or `external_administrator`.',
        examples: ['user'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'The email of the actor, if it is a user.',
        examples: ['gregsanchez@example.com'],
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
  })
  .meta({ description: 'The entity that triggered the event. Will typically be a user.' })

export type AuditLogEventActor = z.infer<typeof AuditLogEventActorSchema>

export const AuditLogEventContextSchema = z
  .object({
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
    context_type: z
      .enum(['web', 'desktop', 'mobile', 'asana_support', 'asana', 'email', 'api'])
      .meta({
        description:
          'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
        examples: ['web'],
      })
      .exactOptional(),
    oauth_app_name: z
      .string()
      .meta({
        description:
          'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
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
  })
  .meta({ description: 'The context from which this event originated.' })

export type AuditLogEventContext = z.infer<typeof AuditLogEventContextSchema>

export const AuditLogEventDetailsSchema = z
  .object({})
  .meta({
    description: 'Event specific details. The schema will vary depending on the `event_type`.',
  })

export type AuditLogEventDetails = z.infer<typeof AuditLogEventDetailsSchema>

export const AuditLogEventResourceSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email of the resource, if applicable.' })
      .exactOptional(),
    gid: z
      .string()
      .meta({ description: 'Globally unique identifier of the resource.', examples: ['1111'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the resource.', examples: ['Example Task'] })
      .exactOptional(),
    resource_subtype: z
      .string()
      .meta({
        description: 'The subtype of resource. Most resources will not have a subtype.',
        examples: ['milestone'],
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The type of resource.', examples: ['task'] })
      .exactOptional(),
  })
  .meta({ description: 'The primary object that was affected by this event.' })

export type AuditLogEventResource = z.infer<typeof AuditLogEventResourceSchema>

export const AuditLogEventSchema = z
  .object({
    actor: AuditLogEventActorSchema.exactOptional(),
    context: AuditLogEventContextSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the event was created.',
        examples: ['2021-01-01T00:00:00.000Z'],
      })
      .exactOptional(),
    details: AuditLogEventDetailsSchema.exactOptional(),
    event_category: z
      .string()
      .meta({
        description: 'The category that this `event_type` belongs to.',
        examples: ['deletion'],
      })
      .exactOptional(),
    event_type: z
      .string()
      .meta({ description: 'The type of the event.', examples: ['task_deleted'] })
      .exactOptional(),
    gid: z
      .string()
      .meta({
        description: 'Globally unique identifier of the `AuditLogEvent`, as a string.',
        examples: ['12345'],
      })
      .exactOptional(),
    resource: AuditLogEventResourceSchema.exactOptional(),
  })
  .meta({
    description:
      'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/supported-auditlogevents) for more details.',
  })

export type AuditLogEvent = z.infer<typeof AuditLogEventSchema>

export const BatchRequestActionSchema = z
  .object({
    data: z
      .object({})
      .meta({
        description:
          'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
        examples: [{ assignee: 'me', workspace: '1337' }],
      })
      .exactOptional(),
    method: z
      .enum(['get', 'post', 'put', 'delete', 'patch', 'head'])
      .meta({
        description: 'The HTTP method you wish to emulate for the action.',
        examples: ['get'],
      }),
    options: z
      .object({
        fields: z
          .array(z.string())
          .meta({
            description: 'The fields to retrieve in the request.',
            examples: [['name', 'gid', 'notes', 'completed']],
          })
          .exactOptional(),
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
      })
      .meta({
        description:
          'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
        examples: [{ fields: ['name', 'notes', 'completed'], limit: 3 }],
      })
      .exactOptional(),
    relative_path: z
      .string()
      .meta({
        description:
          'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
        examples: ['/tasks/123'],
      }),
  })
  .meta({ description: 'An action object for use in a batch request.' })

export type BatchRequestAction = z.infer<typeof BatchRequestActionSchema>

export const BatchRequestSchema = z
  .object({ actions: z.array(BatchRequestActionSchema).exactOptional() })
  .meta({ description: 'A request object for use in a batch request.' })

export type BatchRequest = z.infer<typeof BatchRequestSchema>

export const BatchResponseSchema = z
  .object({
    body: z
      .object({})
      .meta({
        description: 'The JSON body that the invoked endpoint returned.',
        examples: [
          {
            data: {
              completed: false,
              gid: '1967',
              name: 'Hello, world!',
              notes: 'How are you today?',
            },
          },
        ],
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
    status_code: z
      .int()
      .meta({
        description: 'The HTTP status code that the invoked endpoint returned.',
        examples: [200],
      })
      .exactOptional(),
  })
  .meta({ description: 'A response object returned from a batch request.' })

export type BatchResponse = z.infer<typeof BatchResponseSchema>

export const EnumOptionSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      color: z
        .string()
        .meta({
          description: 'The color of the enum option. Defaults to ‘none’.',
          examples: ['blue'],
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({
          description: 'Whether or not the enum option is a selectable value for the custom field.',
          examples: [true],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the enum option.', examples: ['Low'] })
        .exactOptional(),
    })
    .meta({
      description:
        'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
    }),
)

export type EnumOption = z.infer<typeof EnumOptionSchema>

export const CustomFieldCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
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
        .meta({
          description:
            '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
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
      enabled: z
        .boolean()
        .meta({
          description: '*Conditional*. Determines if the custom field is enabled or not.',
          examples: [true],
        })
        .exactOptional(),
      enum_options: z
        .array(EnumOptionSchema)
        .meta({
          description:
            '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
        })
        .exactOptional(),
      enum_value: z
        .intersection(
          EnumOptionSchema,
          z
            .object({})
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
      name: z
        .string()
        .meta({ description: 'The name of the custom field.', examples: ['Status'] })
        .exactOptional(),
      number_value: z
        .number()
        .meta({
          description: '*Conditional*. This number is the value of a `number` custom field.',
          examples: [5.2],
        })
        .exactOptional(),
      resource_subtype: z
        .enum(['text', 'enum', 'multi_enum', 'number', 'date', 'people'])
        .meta({
          description: 'The type of the custom field. Must be one of the given values.\n',
          examples: ['text'],
        })
        .exactOptional(),
      text_value: z
        .string()
        .meta({
          description: '*Conditional*. This string is the value of a `text` custom field.',
          examples: ['Some Value'],
        })
        .exactOptional(),
      type: z
        .enum(['text', 'enum', 'multi_enum', 'number'])
        .meta({
          description:
            '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [Custom Fields](/docs/asana-custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
    }),
)

export type CustomFieldCompact = z.infer<typeof CustomFieldCompactSchema>

export const CustomFieldBaseSchema = z.intersection(
  CustomFieldCompactSchema,
  z.object({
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
      .meta({
        description:
          'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
        examples: ['suffix'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: '[Opt In](/docs/input-output-options). The description of the custom field.',
        examples: ['Development team priority'],
      })
      .exactOptional(),
    enum_options: z
      .array(EnumOptionSchema)
      .meta({
        description:
          '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
      })
      .exactOptional(),
    format: z
      .enum(['currency', 'identifier', 'percentage', 'custom', 'none'])
      .meta({ description: 'The format of this custom field.', examples: ['custom'] })
      .exactOptional(),
    has_notifications_enabled: z
      .boolean()
      .meta({
        description:
          '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
        examples: [true],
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
    precision: z
      .int()
      .meta({
        description:
          'Only relevant for custom fields of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
        examples: [2],
      })
      .exactOptional(),
  }),
)

export type CustomFieldBase = z.infer<typeof CustomFieldBaseSchema>

export const CustomFieldRequestSchema = z.intersection(
  CustomFieldBaseSchema,
  z.object({
    people_value: z
      .array(z.string().meta({ description: 'The GID of a user.' }))
      .meta({
        description:
          '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
        examples: [['12345']],
      })
      .exactOptional(),
    workspace: z
      .string()
      .meta({
        description: '*Create-Only* The workspace to create a custom field in.',
        examples: ['1331'],
      }),
  }),
)

export type CustomFieldRequest = z.infer<typeof CustomFieldRequestSchema>

export const UserCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      name: z
        .string()
        .meta({
          description: '*Read-only except when same user as requester*. The user’s name.',
          examples: ['Greg Sanchez'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
    }),
)

export type UserCompact = z.infer<typeof UserCompactSchema>

export const CustomFieldResponseSchema = z.intersection(
  CustomFieldBaseSchema,
  z.object({
    created_by: UserCompactSchema.nullable().exactOptional(),
    people_value: z
      .array(UserCompactSchema)
      .meta({
        description:
          '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/docs/user-compact) objects reflects the values of a `people` custom field.',
      })
      .exactOptional(),
  }),
)

export type CustomFieldResponse = z.infer<typeof CustomFieldResponseSchema>

export const CustomFieldSettingCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({})
    .meta({
      description:
        'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
    }),
)

export type CustomFieldSettingCompact = z.infer<typeof CustomFieldSettingCompactSchema>

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = z.infer<typeof CustomFieldSettingBaseSchema>

export const ProjectCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      name: z
        .string()
        .meta({
          description:
            'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
          examples: ['Stuff to buy'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
    }),
)

export type ProjectCompact = z.infer<typeof ProjectCompactSchema>

export const CustomFieldSettingResponseSchema = z.intersection(
  CustomFieldSettingCompactSchema,
  z.object({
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
  }),
)

export type CustomFieldSettingResponse = z.infer<typeof CustomFieldSettingResponseSchema>

export const DateVariableCompactSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'The description of what the date variable is used for when instantiating a project.',
      examples: ['Choose a start date for your project.'],
      readOnly: true,
    })
    .exactOptional(),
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
})

export type DateVariableCompact = z.infer<typeof DateVariableCompactSchema>

export const DateVariableRequestSchema = z.object({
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

export type DateVariableRequest = z.infer<typeof DateVariableRequestSchema>

export const EmptyResponseSchema = z
  .object({})
  .meta({
    description:
      'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
  })

export type EmptyResponse = z.infer<typeof EmptyResponseSchema>

export const EnumOptionBaseSchema = EnumOptionSchema

export type EnumOptionBase = z.infer<typeof EnumOptionBaseSchema>

export const EnumOptionInsertRequestSchema = z.object({
  after_enum_option: z
    .string()
    .meta({
      description:
        'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
      examples: ['12345'],
    })
    .exactOptional(),
  before_enum_option: z
    .string()
    .meta({
      description:
        'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
      examples: ['12345'],
    })
    .exactOptional(),
  enum_option: z
    .string()
    .meta({ description: 'The gid of the enum option to relocate.', examples: ['97285'] }),
})

export type EnumOptionInsertRequest = z.infer<typeof EnumOptionInsertRequestSchema>

export const EnumOptionRequestSchema = z.intersection(
  EnumOptionSchema,
  z.object({
    insert_after: z
      .string()
      .meta({
        description:
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
        examples: ['12345'],
      })
      .exactOptional(),
    insert_before: z
      .string()
      .meta({
        description:
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
        examples: ['12345'],
      })
      .exactOptional(),
  }),
)

export type EnumOptionRequest = z.infer<typeof EnumOptionRequestSchema>

export const ErrorSchema = z.object({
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
  message: z
    .string()
    .meta({
      description: 'Message providing more detail about the error that occurred, if available.',
      examples: ['project: Missing input'],
      readOnly: true,
    })
    .exactOptional(),
  phrase: z
    .string()
    .meta({
      description:
        '*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana’s logs.',
      examples: ['6 sad squid snuggle softly'],
      readOnly: true,
    })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorResponseSchema = z
  .object({ errors: z.array(ErrorSchema).exactOptional() })
  .meta({
    description:
      'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
  })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const EventResponseSchema = z
  .object({
    action: z
      .string()
      .meta({
        description:
          'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
        examples: ['changed'],
        readOnly: true,
      })
      .exactOptional(),
    change: z
      .object({
        action: z
          .string()
          .meta({
            description:
              'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
            examples: ['changed'],
            readOnly: true,
          })
          .exactOptional(),
        added_value: z
          .any()
          .meta({
            description:
              "*Conditional.* This property is only present when the **field's** `action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
            examples: [{ gid: '12345', resource_type: 'user' }],
          })
          .exactOptional(),
        field: z
          .string()
          .meta({
            description: 'The name of the field that has changed in the resource.',
            examples: ['assignee'],
            readOnly: true,
          })
          .exactOptional(),
        new_value: z
          .any()
          .meta({
            description:
              "*Conditional.* This property is only present when the **field's** `action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
            examples: [{ gid: '12345', resource_type: 'user' }],
          })
          .exactOptional(),
        removed_value: z
          .any()
          .meta({
            description:
              "*Conditional.* This property is only present when the **field's** `action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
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
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the event occurred.',
        examples: ['2012-02-22T02:06:58.147Z'],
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
    user: z
      .intersection(
        UserCompactSchema,
        z.any().meta({ description: 'The user who triggered the event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event’s user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
  })

export type EventResponse = z.infer<typeof EventResponseSchema>

export const GoalAddSubgoalRequestSchema = z.object({
  insert_after: z
    .string()
    .meta({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      examples: ['1331'],
    })
    .exactOptional(),
  insert_before: z
    .string()
    .meta({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      examples: ['1331'],
    })
    .exactOptional(),
  subgoal: z
    .string()
    .meta({ description: 'The goal gid to add as subgoal to a parent goal', examples: ['1331'] }),
})

export type GoalAddSubgoalRequest = z.infer<typeof GoalAddSubgoalRequestSchema>

export const GoalAddSupportingRelationshipRequestSchema = z.object({
  contribution_weight: z
    .number()
    .meta({
      description:
        "The weight that the supporting resource's progress will contribute to the supported goal's progress. This can only be 0 or 1.",
      examples: [1],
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
  insert_before: z
    .string()
    .meta({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
      examples: ['1331'],
    })
    .exactOptional(),
  supporting_resource: z
    .string()
    .meta({
      description:
        'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, or portfolio.',
      examples: ['12345'],
    }),
})

export type GoalAddSupportingRelationshipRequest = z.infer<
  typeof GoalAddSupportingRelationshipRequestSchema
>

export const GoalAddSupportingWorkRequestSchema = z.object({
  supporting_work: z
    .string()
    .meta({
      description: 'The project/portfolio gid to add as supporting work for a goal',
      examples: ['1331'],
    }),
})

export type GoalAddSupportingWorkRequest = z.infer<typeof GoalAddSupportingWorkRequestSchema>

export const GoalBaseSchema = z.intersection(
  AsanaResourceSchema,
  z.object({
    due_on: z
      .string()
      .nullable()
      .meta({
        description:
          'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
        examples: ['2019-09-15'],
      })
      .exactOptional(),
    html_notes: z
      .string()
      .meta({
        description: 'The notes of the goal with formatting as HTML.',
        examples: ['<body>Start building brand awareness.</body>'],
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
    name: z
      .string()
      .meta({ description: 'The name of the goal.', examples: ['Grow web traffic by 30%'] })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          'Free-form textual information associated with the goal (i.e. its description).',
        examples: ['Start building brand awareness.'],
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
    status: z
      .string()
      .nullable()
      .meta({
        description:
          'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
        examples: ['green'],
      })
      .exactOptional(),
  }),
)

export type GoalBase = z.infer<typeof GoalBaseSchema>

export const GoalCompactSchema = z.intersection(
  AsanaResourceSchema,
  z.object({
    name: z
      .string()
      .meta({ description: 'The name of the goal.', examples: ['Grow web traffic by 30%'] })
      .exactOptional(),
    owner: z.intersection(UserCompactSchema, z.object({}).nullable()).exactOptional(),
  }),
)

export type GoalCompact = z.infer<typeof GoalCompactSchema>

export const GoalMembershipCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      is_commenter: z
        .boolean()
        .meta({ description: 'Describes if the user is comment only in goal.', examples: [false] })
        .exactOptional(),
      is_editor: z
        .boolean()
        .meta({ description: 'Describes if the user is editor in goal.', examples: [false] })
        .exactOptional(),
      member: UserCompactSchema.exactOptional(),
    })
    .meta({ description: "This object represents a user's connection to a goal." }),
)

export type GoalMembershipCompact = z.infer<typeof GoalMembershipCompactSchema>

export const GoalMembershipBaseSchema = GoalMembershipCompactSchema

export type GoalMembershipBase = z.infer<typeof GoalMembershipBaseSchema>

export const GoalMembershipResponseSchema = GoalMembershipCompactSchema

export type GoalMembershipResponse = z.infer<typeof GoalMembershipResponseSchema>

export const GoalMetricBaseSchema = z.intersection(
  AsanaResourceSchema,
  z.object({
    currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
        examples: ['EUR'],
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
    current_number_value: z
      .number()
      .meta({
        description: 'This number is the current value of a goal metric of type number.',
        examples: [8.12],
      })
      .exactOptional(),
    initial_number_value: z
      .number()
      .meta({
        description: 'This number is the start value of a goal metric of type number.',
        examples: [5.2],
      })
      .exactOptional(),
    precision: z
      .int()
      .meta({
        description:
          '*Conditional*. Only relevant for goal metrics of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
        examples: [2],
      })
      .exactOptional(),
    progress_source: z
      .enum([
        'manual',
        'subgoal_progress',
        'project_task_completion',
        'project_milestone_completion',
        'external',
      ])
      .meta({
        description:
          "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals or projects, or managed by an integration with an external data source, such as Salesforce.",
        examples: ['manual'],
      })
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
    target_number_value: z
      .number()
      .meta({
        description:
          'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
        examples: [10.2],
      })
      .exactOptional(),
    unit: z
      .enum(['none', 'currency', 'percentage'])
      .meta({ description: 'A supported unit of measure for the goal metric, or none.' })
      .exactOptional(),
  }),
)

export type GoalMetricBase = z.infer<typeof GoalMetricBaseSchema>

export const GoalMetricCurrentValueRequestSchema = z.intersection(
  AsanaResourceSchema,
  z.object({
    current_number_value: z
      .number()
      .meta({
        description:
          '*Conditional*. This number is the current value of a goal metric of type number.',
        examples: [8.12],
      })
      .exactOptional(),
  }),
)

export type GoalMetricCurrentValueRequest = z.infer<typeof GoalMetricCurrentValueRequestSchema>

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = z.infer<typeof GoalMetricRequestSchema>

export const GoalRelationshipCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      contribution_weight: z
        .number()
        .meta({
          description:
            "The weight that the supporting resource's progress contributes to the supported goal's progress. This can only be 0 or 1.",
          examples: [1],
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
                'The supporting resource that supports the goal. This can be either a project, portfolio, or goal.',
              readOnly: true,
            }),
        )
        .exactOptional(),
    })
    .meta({
      description:
        'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, or a portfolio.',
    }),
)

export type GoalRelationshipCompact = z.infer<typeof GoalRelationshipCompactSchema>

export const GoalRelationshipBaseSchema = z.intersection(
  GoalRelationshipCompactSchema,
  z.object({
    supported_goal: z
      .intersection(
        GoalCompactSchema,
        z
          .object({})
          .meta({ description: 'The goal that the supporting resource supports.', readOnly: true }),
      )
      .exactOptional(),
  }),
)

export type GoalRelationshipBase = z.infer<typeof GoalRelationshipBaseSchema>

export const GoalRelationshipRequestSchema = z.intersection(
  GoalRelationshipBaseSchema,
  z.object({}),
)

export type GoalRelationshipRequest = z.infer<typeof GoalRelationshipRequestSchema>

export const GoalRelationshipResponseSchema = z.intersection(
  GoalRelationshipBaseSchema,
  z.object({}),
)

export type GoalRelationshipResponse = z.infer<typeof GoalRelationshipResponseSchema>

export const GoalRemoveSubgoalRequestSchema = z.object({
  subgoal: z
    .string()
    .meta({
      description: 'The goal gid to remove as subgoal from the parent goal',
      examples: ['1331'],
    }),
})

export type GoalRemoveSubgoalRequest = z.infer<typeof GoalRemoveSubgoalRequestSchema>

export const GoalRemoveSupportingRelationshipRequestSchema = z.object({
  supporting_resource: z
    .string()
    .meta({
      description:
        'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, or portfolio.',
      examples: ['12345'],
    }),
})

export type GoalRemoveSupportingRelationshipRequest = z.infer<
  typeof GoalRemoveSupportingRelationshipRequestSchema
>

export const GoalRequestSchema = z.intersection(
  GoalBaseSchema,
  z.object({
    followers: z
      .array(z.string().meta({ description: 'The `gid` of a user.' }))
      .meta({ examples: [['12345']] })
      .exactOptional(),
    owner: z
      .string()
      .nullable()
      .meta({ description: 'The `gid` of a user.', examples: ['12345'] })
      .exactOptional(),
    team: z
      .string()
      .nullable()
      .meta({
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization.',
        examples: ['12345'],
      })
      .exactOptional(),
    time_period: z
      .string()
      .nullable()
      .meta({ description: 'The `gid` of a time period.', examples: ['12345'] })
      .exactOptional(),
    workspace: z
      .string()
      .meta({ description: 'The `gid` of a workspace.', examples: ['12345'] })
      .exactOptional(),
  }),
)

export type GoalRequest = z.infer<typeof GoalRequestSchema>

export const StatusUpdateCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      resource_subtype: z
        .enum(['project_status_update', 'portfolio_status_update', 'goal_status_update'])
        .meta({
          description:
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
          examples: ['project_status_update'],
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
    })
    .meta({
      description:
        "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the project.",
    }),
)

export type StatusUpdateCompact = z.infer<typeof StatusUpdateCompactSchema>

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

export type Like = z.infer<typeof LikeSchema>

export const TeamCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the team.', examples: ['Marketing'] })
        .exactOptional(),
    })
    .meta({
      description:
        'A *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
    }),
)

export type TeamCompact = z.infer<typeof TeamCompactSchema>

export const TimePeriodCompactSchema = z.intersection(
  AsanaResourceSchema,
  z.object({
    display_name: z
      .string()
      .meta({
        description: 'A string representing the cadence code and the fiscal year.',
        examples: ['Q1 FY22'],
      })
      .exactOptional(),
    end_on: z
      .string()
      .meta({
        description: 'The localized end date of the time period in `YYYY-MM-DD` format.',
        examples: ['2019-09-14'],
      })
      .exactOptional(),
    period: z
      .enum(['FY', 'H1', 'H2', 'Q1', 'Q2', 'Q3', 'Q4'])
      .meta({
        description:
          'The cadence and index of the time period. The value is one of: `FY`, `H1`, `H2`, `Q1`, `Q2`, `Q3`, or `Q4`.',
        examples: ['Q1'],
      })
      .exactOptional(),
    start_on: z
      .string()
      .meta({
        description: 'The localized start date of the time period in `YYYY-MM-DD` format.',
        examples: ['2019-09-13'],
      })
      .exactOptional(),
  }),
)

export type TimePeriodCompact = z.infer<typeof TimePeriodCompactSchema>

export const WorkspaceCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the workspace.', examples: ['My Company Workspace'] })
        .exactOptional(),
    })
    .meta({
      description:
        'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
    }),
)

export type WorkspaceCompact = z.infer<typeof WorkspaceCompactSchema>

export const GoalResponseSchema = z.intersection(
  GoalBaseSchema,
  z.object({
    current_status_update: StatusUpdateCompactSchema.nullable()
      .meta({ description: 'The latest `status_update` posted to this goal.' })
      .exactOptional(),
    followers: z
      .array(UserCompactSchema)
      .meta({ description: 'Array of users who are members of this goal.' })
      .exactOptional(),
    likes: z
      .array(LikeSchema)
      .meta({ description: 'Array of likes for users who have liked this goal.', readOnly: true })
      .exactOptional(),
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
    num_likes: z
      .int()
      .meta({
        description: 'The number of users who have liked this goal.',
        examples: [5],
        readOnly: true,
      })
      .exactOptional(),
    owner: z.intersection(UserCompactSchema, z.object({}).nullable()).exactOptional(),
    team: z
      .intersection(TeamCompactSchema, z.object({}).nullable())
      .meta({
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization.',
      })
      .exactOptional(),
    time_period: z.intersection(TimePeriodCompactSchema, z.object({}).nullable()).exactOptional(),
    workspace: z.intersection(WorkspaceCompactSchema, z.object({})).exactOptional(),
  }),
)

export type GoalResponse = z.infer<typeof GoalResponseSchema>

export const ProjectTemplateCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      name: z
        .string()
        .meta({ description: 'Name of the project template.', examples: ['Packing list'] })
        .exactOptional(),
    })
    .meta({
      description:
        'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
    }),
)

export type ProjectTemplateCompact = z.infer<typeof ProjectTemplateCompactSchema>

export const JobCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      new_project: ProjectCompactSchema.exactOptional(),
      new_project_template: ProjectTemplateCompactSchema.exactOptional(),
      new_task: TaskCompactSchema.exactOptional(),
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
          description:
            'The current status of this job. The value is one of: `not_started`, `in_progress`, `succeeded`, or `failed`.',
          examples: ['in_progress'],
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({
      description: 'A *job* is an object representing a process that handles asynchronous work.',
    }),
)

export type JobCompact = z.infer<typeof JobCompactSchema>

export const JobBaseSchema = JobCompactSchema

export type JobBase = z.infer<typeof JobBaseSchema>

export const JobResponseSchema = JobCompactSchema

export type JobResponse = z.infer<typeof JobResponseSchema>

export const ModifyDependenciesRequestSchema = z
  .object({
    dependencies: z
      .array(z.string())
      .meta({ description: 'An array of task gids that a task depends on.' })
      .exactOptional(),
  })
  .meta({ examples: [{ dependencies: ['133713', '184253'] }] })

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

export type ModifyDependentsRequest = z.infer<typeof ModifyDependentsRequestSchema>

export const OrganizationExportCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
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
            'Download this URL to retreive the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
          examples: [
            'https://asana-export.s3.amazonaws.com/export-4632784536274-20170127-43246.json.gz?AWSAccessKeyId=xxxxxxxx',
          ],
          readOnly: true,
        })
        .exactOptional(),
      organization: WorkspaceCompactSchema.exactOptional(),
      state: z
        .enum(['pending', 'started', 'finished', 'error'])
        .meta({
          description: 'The current state of the export.',
          examples: ['started'],
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({
      description:
        'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
    }),
)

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

export type OrganizationExportRequest = z.infer<typeof OrganizationExportRequestSchema>

export const OrganizationExportResponseSchema = OrganizationExportCompactSchema

export type OrganizationExportResponse = z.infer<typeof OrganizationExportResponseSchema>

export const PortfolioAddItemRequestSchema = z.object({
  insert_after: z
    .string()
    .meta({
      description:
        'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      examples: ['1331'],
    })
    .exactOptional(),
  insert_before: z
    .string()
    .meta({
      description:
        'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      examples: ['1331'],
    })
    .exactOptional(),
  item: z.string().meta({ description: 'The item to add to the portfolio.', examples: ['1331'] }),
})

export type PortfolioAddItemRequest = z.infer<typeof PortfolioAddItemRequestSchema>

export const PortfolioCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the portfolio.', examples: ['Bug Portfolio'] })
        .exactOptional(),
    })
    .meta({
      description:
        'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/docs/asana-project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 500 items and, like projects, a max of 20 custom fields.',
    }),
)

export type PortfolioCompact = z.infer<typeof PortfolioCompactSchema>

export const PortfolioBaseSchema = z.intersection(
  PortfolioCompactSchema,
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
      .meta({ description: 'Color of the portfolio.', examples: ['light-green'] })
      .exactOptional(),
  }),
)

export type PortfolioBase = z.infer<typeof PortfolioBaseSchema>

export const PortfolioMembershipCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      portfolio: PortfolioCompactSchema.meta({
        description: '[Opt In](/docs/input-output-options). The portfolio the user is a member of.',
      }).exactOptional(),
      user: UserCompactSchema.exactOptional(),
    })
    .meta({ description: 'This object determines if a user is a member of a portfolio.' }),
)

export type PortfolioMembershipCompact = z.infer<typeof PortfolioMembershipCompactSchema>

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = z.infer<typeof PortfolioMembershipBaseSchema>

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipResponse = z.infer<typeof PortfolioMembershipResponseSchema>

export const PortfolioRemoveItemRequestSchema = z.object({
  item: z
    .string()
    .meta({ description: 'The item to remove from the portfolio.', examples: ['1331'] }),
})

export type PortfolioRemoveItemRequest = z.infer<typeof PortfolioRemoveItemRequestSchema>

export const PortfolioRequestSchema = z.intersection(
  PortfolioBaseSchema,
  z.object({
    members: z
      .array(z.string().meta({ description: 'Gid of an object.' }))
      .meta({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        examples: [['52164', '15363']],
        readOnly: true,
      })
      .exactOptional(),
    public: z
      .boolean()
      .meta({
        description: 'True if the portfolio is public to its workspace members.',
        examples: [false],
      })
      .exactOptional(),
    workspace: z
      .string()
      .meta({ description: 'Gid of an object.', examples: ['167589'] })
      .exactOptional(),
  }),
)

export type PortfolioRequest = z.infer<typeof PortfolioRequestSchema>

export const PortfolioResponseSchema = z.intersection(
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
    current_status_update: StatusUpdateCompactSchema.nullable()
      .meta({ description: 'The latest `status_update` posted to this portfolio.' })
      .exactOptional(),
    custom_field_settings: z
      .array(CustomFieldSettingResponseSchema)
      .meta({ description: 'Array of custom field settings applied to the portfolio.' })
      .exactOptional(),
    custom_fields: z
      .array(CustomFieldCompactSchema)
      .meta({ description: 'Array of Custom Fields.' })
      .exactOptional(),
    due_on: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The localized day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
        examples: ['2019-09-15'],
      })
      .exactOptional(),
    members: z.array(UserCompactSchema).meta({ readOnly: true }).exactOptional(),
    owner: UserCompactSchema.exactOptional(),
    permalink_url: z
      .string()
      .meta({
        description: 'A url that points directly to the object within Asana.',
        examples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      })
      .exactOptional(),
    public: z
      .boolean()
      .meta({
        description: 'True if the portfolio is public to its workspace members.',
        examples: [false],
      })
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
  }),
)

export type PortfolioResponse = z.infer<typeof PortfolioResponseSchema>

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
        description: 'HTML formatted text for the body of the preview.',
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

export type Preview = z.infer<typeof PreviewSchema>

export const ProjectStatusCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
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
    }),
)

export type ProjectStatusCompact = z.infer<typeof ProjectStatusCompactSchema>

export const ProjectStatusBaseSchema = z.intersection(
  ProjectStatusCompactSchema,
  z.object({
    color: z
      .enum(['green', 'yellow', 'red', 'blue'])
      .meta({ description: 'The color associated with the status update.' }),
    html_text: z
      .string()
      .meta({
        description:
          '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
        examples: [
          '<body>The project <strong>is</strong> moving forward according to plan...</body>',
        ],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'The text content of the status update.',
        examples: ['The project is moving forward according to plan...'],
      }),
  }),
)

export type ProjectStatusBase = z.infer<typeof ProjectStatusBaseSchema>

export const ProjectStatusResponseSchema = z.intersection(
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

export type ProjectStatusResponse = z.infer<typeof ProjectStatusResponseSchema>

export const ProjectBaseSchema = z.intersection(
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
      ])
      .nullable()
      .meta({ description: 'Color of the project.', examples: ['light-green'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      })
      .exactOptional(),
    current_status: ProjectStatusResponseSchema.nullable()
      .meta({
        description:
          '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
      })
      .exactOptional(),
    current_status_update: StatusUpdateCompactSchema.nullable()
      .meta({ description: 'The latest `status_update` posted to this project.' })
      .exactOptional(),
    custom_field_settings: z
      .array(CustomFieldSettingResponseSchema)
      .meta({ description: 'Array of Custom Field Settings (in compact form).', readOnly: true })
      .exactOptional(),
    default_view: z
      .enum(['list', 'board', 'calendar', 'timeline'])
      .meta({
        description: 'The default view (list, board, calendar, or timeline) of a project.',
        examples: ['calendar'],
      })
      .exactOptional(),
    due_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: '*Deprecated: new integrations should prefer the `due_on` field.*',
        examples: ['2019-09-15'],
      })
      .exactOptional(),
    due_on: z.iso
      .datetime({ offset: true })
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
          '[Opt In](/docs/input-output-options). The notes of the project with formatting as HTML.',
        examples: ['<body>These are things we need to purchase.</body>'],
      })
      .exactOptional(),
    is_template: z
      .boolean()
      .meta({
        description:
          '[Opt In](/docs/input-output-options). *Deprecated - please use a project template endpoint instead (more in [this forum post](https://forum.asana.com/t/a-new-api-for-project-templates/156432)).* Determines if the project is a template.',
        examples: [false],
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
      .meta({ description: 'True if the project is public to its team.', examples: [false] })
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
    workspace: z
      .intersection(
        WorkspaceCompactSchema,
        z
          .object({})
          .meta({
            description:
              '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time.',
            readOnly: true,
          }),
      )
      .exactOptional(),
  }),
)

export type ProjectBase = z.infer<typeof ProjectBaseSchema>

export const ProjectBriefCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({})
    .meta({
      description:
        'A *Project Brief* allows you to explain the what and why of the project to your team.',
    }),
)

export type ProjectBriefCompact = z.infer<typeof ProjectBriefCompactSchema>

export const ProjectBriefBaseSchema = z.intersection(
  ProjectBriefCompactSchema,
  z.object({
    html_text: z
      .string()
      .meta({
        description: 'HTML formatted text for the project brief.',
        examples: ['<body>This is a <strong>project brief</strong>.</body>'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the project brief.',
        examples: ['Stuff to buy — Project Brief'],
      })
      .exactOptional(),
  }),
)

export type ProjectBriefBase = z.infer<typeof ProjectBriefBaseSchema>

export const ProjectBriefRequestSchema = z.intersection(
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

export type ProjectBriefRequest = z.infer<typeof ProjectBriefRequestSchema>

export const ProjectBriefResponseSchema = z.intersection(
  ProjectBriefBaseSchema,
  z.object({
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
    text: z
      .string()
      .meta({
        description: '[Opt In](/docs/input-output-options). The plain text of the project brief.',
        examples: ['This is a project brief.'],
      })
      .exactOptional(),
  }),
)

export type ProjectBriefResponse = z.infer<typeof ProjectBriefResponseSchema>

export const ProjectDuplicateRequestSchema = z.object({
  include: z
    .enum([
      'members',
      'notes',
      'forms',
      'task_notes',
      'task_assignee',
      'task_subtasks',
      'task_attachments',
      'task_dates',
      'task_dependencies',
      'task_followers',
      'task_tags',
      'task_projects',
    ])
    .meta({
      description:
        'The elements that will be duplicated to the new project. Tasks are always included.',
      examples: [['members', 'task_notes']],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the new project.', examples: ['New Project Name'] }),
  schedule_dates: z
    .object({
      due_on: z
        .string()
        .meta({
          description:
            'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
          examples: ['2019-05-21'],
        })
        .exactOptional(),
      should_skip_weekends: z
        .boolean()
        .meta({
          description: 'Determines if the auto-shifted dates should skip weekends.',
          examples: [true],
        }),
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
        'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires either `start_on` or `due_on`, but not both.',
    })
    .exactOptional(),
  team: z
    .string()
    .meta({
      description:
        'Sets the team of the new project. If team is not defined, the new project will be in the same team as the the original project.',
      examples: ['12345'],
    })
    .exactOptional(),
})

export type ProjectDuplicateRequest = z.infer<typeof ProjectDuplicateRequestSchema>

export const ProjectMembershipCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({ user: UserCompactSchema.exactOptional() })
    .meta({
      description:
        'With the introduction of “comment-only” projects in Asana, a user’s membership in a project comes with associated permissions. These permissions (whether a user has full access to the project or comment-only access) are accessible through the project memberships endpoints described here.',
    }),
)

export type ProjectMembershipCompact = z.infer<typeof ProjectMembershipCompactSchema>

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = z.infer<typeof ProjectMembershipBaseSchema>

export const ProjectMembershipResponseSchema = z.intersection(
  ProjectMembershipCompactSchema,
  z.object({
    project: ProjectCompactSchema.meta({
      description: '[Opt In](/docs/input-output-options). The project the user is a member of.',
    }).exactOptional(),
    write_access: z
      .enum(['full_write', 'comment_only'])
      .meta({
        description: 'Whether the user has full access to the project or has comment-only access.',
        examples: ['full_write'],
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type ProjectMembershipResponse = z.infer<typeof ProjectMembershipResponseSchema>

export const ProjectRequestSchema = z.intersection(
  ProjectBaseSchema,
  z.object({
    custom_fields: z
      .record(
        z.string(),
        z
          .string()
          .meta({ description: '"{custom_field_gid}" => Value (Can be text, number, etc.)' }),
      )
      .meta({
        description:
          'An object where each key is a Custom Field GID and each value is an enum GID, string, number, or object.',
        examples: [{ '4578152156': 'Not Started', '5678904321': 'On Hold' }],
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
      .meta({ description: 'The current owner of the project, may be null.', examples: ['12345'] })
      .exactOptional(),
    team: z
      .string()
      .meta({ description: 'The team that this project is shared with.', examples: ['12345'] })
      .exactOptional(),
  }),
)

export type ProjectRequest = z.infer<typeof ProjectRequestSchema>

export const ProjectResponseSchema = z.intersection(
  ProjectBaseSchema,
  z.object({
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
    completed_by: UserCompactSchema.nullable()
      .meta({
        description:
          'The user that marked this project complete, or null if the project is not completed.',
        readOnly: true,
      })
      .exactOptional(),
    created_from_template: z
      .intersection(
        ProjectTemplateCompactSchema,
        z
          .object({})
          .nullable()
          .meta({
            description:
              '[Opt In](/docs/input-output-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
          }),
      )
      .exactOptional(),
    custom_fields: z
      .array(CustomFieldCompactSchema)
      .meta({ description: 'Array of Custom Fields.', readOnly: true })
      .exactOptional(),
    followers: z
      .array(UserCompactSchema)
      .meta({
        description:
          'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
        readOnly: true,
      })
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
    owner: UserCompactSchema.nullable()
      .meta({ description: 'The current owner of the project, may be null.' })
      .exactOptional(),
    permalink_url: z
      .string()
      .meta({
        description: 'A url that points directly to the object within Asana.',
        examples: ['https://app.asana.com/0/resource/123456789/list'],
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
              '[Opt In](/docs/input-output-options). The project brief associated with this project.',
          }),
      )
      .exactOptional(),
    team: z
      .intersection(
        TeamCompactSchema,
        z.object({}).meta({ description: 'The team that this project is shared with.' }),
      )
      .exactOptional(),
  }),
)

export type ProjectResponse = z.infer<typeof ProjectResponseSchema>

export const ProjectSaveAsTemplateRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'The name of the new project template.',
      examples: ['New Project Template'],
    }),
  public: z
    .boolean()
    .meta({ description: 'Sets the project template to public to its team.', examples: [true] }),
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
})

export type ProjectSaveAsTemplateRequest = z.infer<typeof ProjectSaveAsTemplateRequestSchema>

export const ProjectSectionInsertRequestSchema = z.object({
  after_section: z
    .string()
    .meta({
      description:
        'Insert the given section immediately after the section specified by this parameter.',
      examples: ['987654'],
    })
    .exactOptional(),
  before_section: z
    .string()
    .meta({
      description:
        'Insert the given section immediately before the section specified by this parameter.',
      examples: ['86420'],
    })
    .exactOptional(),
  project: z
    .string()
    .meta({
      description: 'The project in which to reorder the given section.',
      examples: ['123456'],
    }),
  section: z.string().meta({ description: 'The section to reorder.', examples: ['321654'] }),
})

export type ProjectSectionInsertRequest = z.infer<typeof ProjectSectionInsertRequestSchema>

export const ProjectStatusRequestSchema = ProjectStatusBaseSchema

export type ProjectStatusRequest = z.infer<typeof ProjectStatusRequestSchema>

export const ProjectTemplateBaseSchema = z.intersection(
  ProjectTemplateCompactSchema,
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
      .meta({ description: 'Color of the project template.', examples: ['light-green'] })
      .exactOptional(),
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
        description: 'The description of the project template with formatting as HTML.',
        examples: ['<body>These are things we need to pack for a trip.</body>'],
      })
      .exactOptional(),
    owner: UserCompactSchema.nullable()
      .meta({ description: 'The current owner of the project template, may be null.' })
      .exactOptional(),
    public: z
      .boolean()
      .meta({
        description: 'True if the project template is public to its team.',
        examples: [false],
      })
      .exactOptional(),
    requested_dates: z
      .array(DateVariableCompactSchema)
      .meta({
        description:
          'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
        readOnly: true,
      })
      .exactOptional(),
    team: TeamCompactSchema.exactOptional(),
  }),
)

export type ProjectTemplateBase = z.infer<typeof ProjectTemplateBaseSchema>

export const ProjectTemplateInstantiateProjectRequestSchema = z.object({
  is_strict: z
    .boolean()
    .meta({
      description:
        '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
      examples: [true],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the new project.', examples: ['New Project Name'] }),
  public: z
    .boolean()
    .meta({ description: 'Sets the project to public to its team.', examples: [true] }),
  requested_dates: z
    .array(DateVariableRequestSchema)
    .meta({ description: 'Array of mappings of date variables to calendar dates.' })
    .exactOptional(),
  team: z
    .string()
    .meta({
      description:
        '*Conditional*. Sets the team of the new project. If the project template exists in an _organization_, you must specify a value for `team` and not `workspace`.',
      examples: ['12345'],
    })
    .exactOptional(),
  workspace: z
    .string()
    .meta({
      description:
        '*Conditional*. Sets the workspace of the new project. If the project template exists in a _workspace_, you must specify a value for `workspace` and not `team`.',
      examples: ['12345'],
    })
    .exactOptional(),
})

export type ProjectTemplateInstantiateProjectRequest = z.infer<
  typeof ProjectTemplateInstantiateProjectRequestSchema
>

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = z.infer<typeof ProjectTemplateResponseSchema>

export const RemoveCustomFieldSettingRequestSchema = z.object({
  custom_field: z
    .string()
    .meta({ description: 'The custom field to remove from this portfolio.', examples: ['14916'] }),
})

export type RemoveCustomFieldSettingRequest = z.infer<typeof RemoveCustomFieldSettingRequestSchema>

export const RemoveFollowersRequestSchema = z.object({
  followers: z
    .string()
    .meta({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: ['521621,621373'],
    }),
})

export type RemoveFollowersRequest = z.infer<typeof RemoveFollowersRequestSchema>

export const RemoveMembersRequestSchema = z.object({
  members: z
    .string()
    .meta({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: ['521621,621373'],
    }),
})

export type RemoveMembersRequest = z.infer<typeof RemoveMembersRequestSchema>

export const SectionCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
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
    }),
)

export type SectionCompact = z.infer<typeof SectionCompactSchema>

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = z.infer<typeof SectionBaseSchema>

export const SectionRequestSchema = z
  .looseObject({
    insert_after: z
      .string()
      .meta({
        description:
          'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
        examples: ['987654'],
      })
      .exactOptional(),
    insert_before: z
      .string()
      .meta({
        description:
          'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
        examples: ['86420'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The text to be displayed as the section name. This cannot be an empty string.',
        examples: ['Next Actions'],
      }),
  })
  .refine((val) => ['project'].every((key) => key in val))

export type SectionRequest = z.infer<typeof SectionRequestSchema>

export const SectionResponseSchema = z.intersection(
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

export type SectionResponse = z.infer<typeof SectionResponseSchema>

export const SectionTaskInsertRequestSchema = z.object({
  insert_after: z
    .string()
    .meta({
      description:
        'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
      examples: ['987654'],
    })
    .exactOptional(),
  insert_before: z
    .string()
    .meta({
      description:
        'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
      examples: ['86420'],
    })
    .exactOptional(),
  task: z.string().meta({ description: 'The task to add to this section.', examples: ['123456'] }),
})

export type SectionTaskInsertRequest = z.infer<typeof SectionTaskInsertRequestSchema>

export const StatusUpdateBaseSchema = z.intersection(
  StatusUpdateCompactSchema,
  z.object({
    html_text: z
      .string()
      .meta({
        description:
          '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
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
          'The type associated with the status update. This represents the current state of the object this object is on.',
      }),
    text: z
      .string()
      .meta({
        description: 'The text content of the status update.',
        examples: ['The project is moving forward according to plan...'],
      }),
  }),
)

export type StatusUpdateBase = z.infer<typeof StatusUpdateBaseSchema>

export const StatusUpdateRequestSchema = z.intersection(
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

export type StatusUpdateRequest = z.infer<typeof StatusUpdateRequestSchema>

export const StatusUpdateResponseSchema = z.intersection(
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
      .meta({ description: 'Array of likes for users who have liked this status.', readOnly: true })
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

export type StatusUpdateResponse = z.infer<typeof StatusUpdateResponseSchema>

export const StoryBaseSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        })
        .exactOptional(),
      html_text: z
        .string()
        .meta({
          description:
            '[Opt In](/docs/input-output-options). HTML formatted text for a comment. This will not include the name of the creator.',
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
      resource_subtype: z
        .string()
        .meta({
          description:
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          examples: ['comment_added'],
          readOnly: true,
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
      text: z
        .string()
        .meta({
          description: 'The plain text of the comment to add. Cannot be used with html_text.',
          examples: ['This is a comment.'],
        })
        .exactOptional(),
    })
    .meta({
      description: 'A story represents an activity associated with an object in the Asana system.',
    }),
)

export type StoryBase = z.infer<typeof StoryBaseSchema>

export const StoryCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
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
    }),
)

export type StoryCompact = z.infer<typeof StoryCompactSchema>

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = z.infer<typeof StoryRequestSchema>

export const StoryResponseDatesSchema = z
  .object({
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
    start_on: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
        examples: ['2019-09-14'],
      })
      .exactOptional(),
  })
  .meta({ description: '*Conditional*', readOnly: true })

export type StoryResponseDates = z.infer<typeof StoryResponseDatesSchema>

export const TagCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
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
    }),
)

export type TagCompact = z.infer<typeof TagCompactSchema>

export const StoryResponseSchema = z.intersection(
  StoryBaseSchema,
  z.object({
    assignee: UserCompactSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    created_by: UserCompactSchema.exactOptional(),
    custom_field: CustomFieldCompactSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    dependency: TaskCompactSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    duplicate_of: TaskCompactSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    duplicated_from: TaskCompactSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    follower: UserCompactSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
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
        description: '*Conditional*. Whether the text of the story has been edited after creation.',
        examples: [false],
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
    new_approval_status: z
      .string()
      .meta({
        description: '*Conditional*. The new value of approval status.',
        examples: ['approved'],
        readOnly: true,
      })
      .exactOptional(),
    new_date_value: z
      .intersection(
        StoryResponseDatesSchema,
        z.any().meta({ description: '*Conditional* The new value of a date custom field story.' }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    new_dates: StoryResponseDatesSchema.exactOptional(),
    new_enum_value: EnumOptionSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    new_multi_enum_values: z
      .array(EnumOptionSchema)
      .meta({
        description: '*Conditional*. The new value of a multi-enum custom field story.',
        readOnly: true,
      })
      .exactOptional(),
    new_name: z
      .string()
      .meta({ description: '*Conditional*', examples: ['This is the New Name'], readOnly: true })
      .exactOptional(),
    new_number_value: z
      .int()
      .meta({ description: '*Conditional*', examples: [2], readOnly: true })
      .exactOptional(),
    new_people_value: z
      .array(UserCompactSchema)
      .meta({
        description: '*Conditional*. The new value of a people custom field story.',
        readOnly: true,
      })
      .exactOptional(),
    new_resource_subtype: z
      .string()
      .meta({ description: '*Conditional*', examples: ['milestone'], readOnly: true })
      .exactOptional(),
    new_section: SectionCompactSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    new_text_value: z
      .string()
      .meta({ description: '*Conditional*', examples: ['This is the New Text'], readOnly: true })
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
    num_likes: z
      .int()
      .meta({
        description: '*Conditional*. The number of users who have liked this story.',
        examples: [5],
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
    old_date_value: z
      .intersection(
        StoryResponseDatesSchema,
        z.any().meta({ description: '*Conditional*. The old value of a date custom field story.' }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    old_dates: StoryResponseDatesSchema.exactOptional(),
    old_enum_value: EnumOptionSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    old_multi_enum_values: z
      .array(EnumOptionSchema)
      .meta({
        description: '*Conditional*. The old value of a multi-enum custom field story.',
        readOnly: true,
      })
      .exactOptional(),
    old_name: z
      .string()
      .meta({ description: "*Conditional*'", examples: ['This was the Old Name'] })
      .exactOptional(),
    old_number_value: z
      .int()
      .meta({ description: '*Conditional*', examples: [1], readOnly: true })
      .exactOptional(),
    old_people_value: z
      .array(UserCompactSchema)
      .meta({
        description: '*Conditional*. The old value of a people custom field story.',
        readOnly: true,
      })
      .exactOptional(),
    old_resource_subtype: z
      .string()
      .meta({ description: '*Conditional*', examples: ['default_task'], readOnly: true })
      .exactOptional(),
    old_section: SectionCompactSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    old_text_value: z
      .string()
      .meta({ description: '*Conditional*', examples: ['This was the Old Text'], readOnly: true })
      .exactOptional(),
    previews: z
      .array(PreviewSchema)
      .meta({
        description:
          '*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
        readOnly: true,
      })
      .exactOptional(),
    project: ProjectCompactSchema.meta({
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
    story: StoryCompactSchema.meta({
      description: '*Conditional*',
      readOnly: true,
    }).exactOptional(),
    tag: TagCompactSchema.meta({ description: '*Conditional*', readOnly: true }).exactOptional(),
    target: z
      .intersection(
        TaskCompactSchema,
        z
          .object({})
          .meta({
            description: 'The object this story is associated with. Currently may only be a task.',
            readOnly: true,
          }),
      )
      .exactOptional(),
    task: TaskCompactSchema.meta({ description: '*Conditional*', readOnly: true }).exactOptional(),
    type: z
      .enum(['comment', 'system'])
      .meta({ examples: ['comment'], readOnly: true })
      .exactOptional(),
  }),
)

export type StoryResponse = z.infer<typeof StoryResponseSchema>

export const TagBaseSchema = z.intersection(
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

export type TagBase = z.infer<typeof TagBaseSchema>

export const TagRequestSchema = z.intersection(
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

export type TagRequest = z.infer<typeof TagRequestSchema>

export const TagResponseSchema = z.intersection(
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
    permalink_url: z
      .string()
      .meta({
        description: 'A url that points directly to the object within Asana.',
        examples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      })
      .exactOptional(),
    workspace: WorkspaceCompactSchema.exactOptional(),
  }),
)

export type TagResponse = z.infer<typeof TagResponseSchema>

export const TaskAddFollowersRequestSchema = z.object({
  followers: z
    .array(z.string())
    .meta({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: [['13579', '321654']],
    }),
})

export type TaskAddFollowersRequest = z.infer<typeof TaskAddFollowersRequestSchema>

export const TaskAddProjectRequestSchema = z.object({
  insert_after: z
    .string()
    .nullable()
    .meta({
      description:
        'A task in the project to insert the task after, or `null` to insert at the beginning of the list.',
      examples: ['124816'],
    })
    .exactOptional(),
  insert_before: z
    .string()
    .nullable()
    .meta({
      description:
        'A task in the project to insert the task before, or `null` to insert at the end of the list.',
      examples: ['432134'],
    })
    .exactOptional(),
  project: z.string().meta({ description: 'The project to add the task to.', examples: ['13579'] }),
  section: z
    .string()
    .nullable()
    .meta({
      description:
        'A section in the project to insert the task into. The task will be inserted at the bottom of the section.',
      examples: ['987654'],
    })
    .exactOptional(),
})

export type TaskAddProjectRequest = z.infer<typeof TaskAddProjectRequestSchema>

export const TaskAddTagRequestSchema = z.object({
  tag: z.string().meta({ description: 'The tag to add to the task.', examples: ['13579'] }),
})

export type TaskAddTagRequest = z.infer<typeof TaskAddTagRequestSchema>

export const TaskBaseSchema = z.intersection(
  TaskCompactSchema,
  z.object({
    actual_time_minutes: z
      .number()
      .nullable()
      .meta({
        description:
          'This value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
        examples: [200],
        readOnly: true,
      })
      .exactOptional(),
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
    completed_by: UserCompactSchema.meta({ readOnly: true }).exactOptional(),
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
          '[Opt In](/docs/input-output-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
        readOnly: true,
      })
      .exactOptional(),
    dependents: z
      .array(AsanaResourceSchema)
      .meta({
        description:
          '[Opt In](/docs/input-output-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
        readOnly: true,
      })
      .exactOptional(),
    due_at: z.iso
      .date()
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
        data: z
          .string()
          .meta({ examples: ['A blob of information.'] })
          .exactOptional(),
        gid: z
          .string()
          .meta({ examples: ['1234'] })
          .exactOptional(),
      })
      .meta({
        description:
          '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In] (/docs/input-output-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
        examples: [{ data: 'A blob of information', gid: 'my_gid' }],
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
    html_notes: z
      .string()
      .meta({
        description:
          '[Opt In](/docs/input-output-options). The notes of the text with formatting as HTML.',
        examples: ['<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>'],
      })
      .exactOptional(),
    is_rendered_as_separator: z
      .boolean()
      .meta({
        description:
          '[Opt In](/docs/input-output-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/docs/asana-sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`.',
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
      .array(
        z.object({
          project: ProjectCompactSchema.exactOptional(),
          section: SectionCompactSchema.exactOptional(),
        }),
      )
      .meta({
        description:
          '*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
        readOnly: true,
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which this task was last modified.\n\n*Note: This does not currently reflect any changes in\nassociations such as projects or comments that may have been\nadded or removed from the task.*',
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
        description: '[Opt In](/docs/input-output-options). The number of subtasks on this task.\n',
        examples: [3],
        readOnly: true,
      })
      .exactOptional(),
    start_at: z.iso
      .date()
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
  }),
)

export type TaskBase = z.infer<typeof TaskBaseSchema>

export const TaskCountResponseSchema = z
  .object({
    num_completed_milestones: z
      .int()
      .meta({ description: 'The number of completed milestones in a project.', examples: [3] })
      .exactOptional(),
    num_completed_tasks: z
      .int()
      .meta({ description: 'The number of completed tasks in a project.', examples: [150] })
      .exactOptional(),
    num_incomplete_milestones: z
      .int()
      .meta({ description: 'The number of incomplete milestones in a project.', examples: [7] })
      .exactOptional(),
    num_incomplete_tasks: z
      .int()
      .meta({ description: 'The number of incomplete tasks in a project.', examples: [50] })
      .exactOptional(),
    num_milestones: z
      .int()
      .meta({ description: 'The number of milestones in a project.', examples: [10] })
      .exactOptional(),
    num_tasks: z
      .int()
      .meta({ description: 'The number of tasks in a project.', examples: [200] })
      .exactOptional(),
  })
  .meta({ description: 'A response object returned from the task count endpoint.' })

export type TaskCountResponse = z.infer<typeof TaskCountResponseSchema>

export const TaskDuplicateRequestSchema = z.object({
  include: z
    .enum([
      'notes',
      'assignee',
      'subtasks',
      'attachments',
      'tags',
      'followers',
      'projects',
      'dates',
      'dependencies',
      'parent',
    ])
    .meta({
      description: 'The fields that will be duplicated to the new task.',
      examples: [['notes', 'assignee']],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the new task.', examples: ['New Task Name'] })
    .exactOptional(),
})

export type TaskDuplicateRequest = z.infer<typeof TaskDuplicateRequestSchema>

export const TaskRemoveFollowersRequestSchema = z.object({
  followers: z
    .array(z.string())
    .meta({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: [['13579', '321654']],
    }),
})

export type TaskRemoveFollowersRequest = z.infer<typeof TaskRemoveFollowersRequestSchema>

export const TaskRemoveProjectRequestSchema = z.object({
  project: z
    .string()
    .meta({ description: 'The project to remove the task from.', examples: ['13579'] }),
})

export type TaskRemoveProjectRequest = z.infer<typeof TaskRemoveProjectRequestSchema>

export const TaskRemoveTagRequestSchema = z.object({
  tag: z.string().meta({ description: 'The tag to remove from the task.', examples: ['13579'] }),
})

export type TaskRemoveTagRequest = z.infer<typeof TaskRemoveTagRequestSchema>

export const TaskRequestSchema = z.intersection(
  TaskBaseSchema,
  z.object({
    assignee: z
      .string()
      .nullable()
      .meta({ description: 'Gid of a user.', examples: ['12345'], readOnly: false })
      .exactOptional(),
    assignee_section: z
      .string()
      .nullable()
      .meta({
        description:
          'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
        examples: ['12345'],
      })
      .exactOptional(),
    custom_fields: z
      .record(
        z.string(),
        z
          .string()
          .meta({ description: '"{custom_field_gid}" => Value (Can be text, number, etc.)' }),
      )
      .meta({
        description:
          'An object where each key is a Custom Field GID and each value is an enum GID, string, number, object, or array.',
        examples: [{ '4578152156': 'Not Started', '5678904321': 'On Hold' }],
      })
      .exactOptional(),
    followers: z
      .array(z.string().meta({ description: 'Gid of a user.' }))
      .meta({
        description:
          '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
        examples: [['12345']],
      })
      .exactOptional(),
    parent: z
      .string()
      .nullable()
      .meta({ description: 'Gid of a task.', examples: ['12345'], readOnly: false })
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

export type TaskRequest = z.infer<typeof TaskRequestSchema>

export const TaskResponseSchema = z.intersection(
  TaskBaseSchema,
  z.object({
    assignee: UserCompactSchema.nullable().exactOptional(),
    assignee_section: z
      .intersection(
        SectionCompactSchema,
        z
          .any()
          .meta({
            description:
              'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
          }),
      )
      .nullable()
      .exactOptional(),
    custom_fields: z
      .array(CustomFieldResponseSchema)
      .meta({
        description:
          'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field-gid` endpoint.',
        readOnly: true,
      })
      .exactOptional(),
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
    permalink_url: z
      .string()
      .meta({
        description: 'A url that points directly to the object within Asana.',
        examples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      })
      .exactOptional(),
    projects: z
      .array(ProjectCompactSchema)
      .meta({
        description:
          '*Create-only.* Array of projects this task is associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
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
  }),
)

export type TaskResponse = z.infer<typeof TaskResponseSchema>

export const TaskSetParentRequestSchema = z.object({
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
  parent: z
    .string()
    .meta({
      description: 'The new parent of the task, or `null` for no parent.',
      examples: ['987654'],
    }),
})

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

export type TeamAddUserRequest = z.infer<typeof TeamAddUserRequestSchema>

export const TeamBaseSchema = TeamCompactSchema

export type TeamBase = z.infer<typeof TeamBaseSchema>

export const TeamMembershipCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      is_guest: z
        .boolean()
        .meta({ description: 'Describes if the user is a guest in the team.', examples: [false] })
        .exactOptional(),
      team: TeamCompactSchema.exactOptional(),
      user: UserCompactSchema.exactOptional(),
    })
    .meta({ description: "This object represents a user's connection to a team." }),
)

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

export type TeamRemoveUserRequest = z.infer<typeof TeamRemoveUserRequestSchema>

export const TeamRequestSchema = z.intersection(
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
        description: 'The description of the team with formatting as HTML.\n',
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
  }),
)

export type TeamRequest = z.infer<typeof TeamRequestSchema>

export const TeamResponseSchema = z.intersection(
  TeamCompactSchema,
  z.object({
    description: z
      .string()
      .meta({
        description: '[Opt In](/docs/input-output-options). The description of the team.\n',
        examples: ['All developers should be members of this team.'],
      })
      .exactOptional(),
    html_description: z
      .string()
      .meta({
        description:
          '[Opt In](/docs/input-output-options). The description of the team with formatting as HTML.\n',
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
  }),
)

export type TeamResponse = z.infer<typeof TeamResponseSchema>

export const TimePeriodBaseSchema = z.intersection(
  TimePeriodCompactSchema,
  z.object({ parent: TimePeriodCompactSchema.exactOptional() }),
)

export type TimePeriodBase = z.infer<typeof TimePeriodBaseSchema>

export const TimePeriodResponseSchema = z.intersection(TimePeriodBaseSchema, z.object({}))

export type TimePeriodResponse = z.infer<typeof TimePeriodResponseSchema>

export const UserBaseSchema = UserCompactSchema

export type UserBase = z.infer<typeof UserBaseSchema>

export const UserBaseResponseSchema = z.intersection(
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
        image_1024x1024: z.url().exactOptional(),
        image_128x128: z.url().exactOptional(),
        image_21x21: z.url().exactOptional(),
        image_27x27: z.url().exactOptional(),
        image_36x36: z.url().exactOptional(),
        image_60x60: z.url().exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'A map of the user’s profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).',
        examples: [
          {
            image_1024x1024: 'https://...',
            image_128x128: 'https://...',
            image_21x21: 'https://...',
            image_27x27: 'https://...',
            image_36x36: 'https://...',
            image_60x60: 'https://...',
          },
        ],
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type UserBaseResponse = z.infer<typeof UserBaseResponseSchema>

export const UserRequestSchema = UserCompactSchema

export type UserRequest = z.infer<typeof UserRequestSchema>

export const UserResponseSchema = z.intersection(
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
  }),
)

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UserTaskListCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      name: z
        .string()
        .meta({
          description: 'The name of the user task list.',
          examples: ['My Tasks in My Workspace'],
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
        'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My Tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
    }),
)

export type UserTaskListCompact = z.infer<typeof UserTaskListCompactSchema>

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = z.infer<typeof UserTaskListBaseSchema>

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = z.infer<typeof UserTaskListRequestSchema>

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = z.infer<typeof UserTaskListResponseSchema>

export const WebhookCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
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
        'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [Event](/docs/tocS_Event) schema.',
    }),
)

export type WebhookCompact = z.infer<typeof WebhookCompactSchema>

export const WebhookFilterSchema = z
  .object({
    action: z
      .string()
      .meta({
        description:
          'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [Event](/docs/tocS_Event) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
        examples: ['changed'],
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`',
        examples: [['due_at', 'due_on', 'dependencies']],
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
    resource_type: z
      .string()
      .meta({
        description:
          'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
        examples: ['task'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [Event](/docs/tocS_Event)',
  })

export type WebhookFilter = z.infer<typeof WebhookFilterSchema>

export const WebhookRequestSchema = z.object({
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
      examples: ['https://example.com/receive-webhook/7654?app_specific_param=app_specific_value'],
    }),
})

export type WebhookRequest = z.infer<typeof WebhookRequestSchema>

export const WebhookResponseSchema = z.intersection(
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
  }),
)

export type WebhookResponse = z.infer<typeof WebhookResponseSchema>

export const WebhookUpdateRequestSchema = z.object({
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

export type WorkspaceAddUserRequest = z.infer<typeof WorkspaceAddUserRequestSchema>

export const WorkspaceBaseSchema = WorkspaceCompactSchema

export type WorkspaceBase = z.infer<typeof WorkspaceBaseSchema>

export const WorkspaceMembershipCompactSchema = z.intersection(
  AsanaResourceSchema,
  z
    .object({
      user: UserCompactSchema.exactOptional(),
      workspace: WorkspaceCompactSchema.exactOptional(),
    })
    .meta({ description: 'This object determines if a user is a member of a workspace.' }),
)

export type WorkspaceMembershipCompact = z.infer<typeof WorkspaceMembershipCompactSchema>

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipBase = z.infer<typeof WorkspaceMembershipBaseSchema>

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipRequest = z.infer<typeof WorkspaceMembershipRequestSchema>

export const WorkspaceMembershipResponseSchema = z.intersection(
  WorkspaceMembershipCompactSchema,
  z.object({
    is_active: z
      .boolean()
      .meta({
        description: 'Reflects if this user still a member of the workspace.',
        readOnly: true,
      })
      .exactOptional(),
    is_admin: z
      .boolean()
      .meta({ description: 'Reflects if this user is an admin of the workspace.', readOnly: true })
      .exactOptional(),
    is_guest: z
      .boolean()
      .meta({ description: 'Reflects if this user is a guest of the workspace.', readOnly: true })
      .exactOptional(),
    user_task_list: UserTaskListCompactSchema.meta({
      description: 'The user\'s "My Tasks" in the workspace.',
      readOnly: true,
    }).exactOptional(),
    vacation_dates: z
      .object({
        end_on: z
          .string()
          .nullable()
          .meta({
            description:
              "The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
            examples: ['2022-11-07'],
          })
          .exactOptional(),
        start_on: z
          .string()
          .meta({
            description:
              "The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
            examples: ['2022-11-05'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
        readOnly: true,
      })
      .exactOptional(),
  }),
)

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

export type WorkspaceRemoveUserRequest = z.infer<typeof WorkspaceRemoveUserRequestSchema>

export const WorkspaceRequestSchema = WorkspaceCompactSchema

export type WorkspaceRequest = z.infer<typeof WorkspaceRequestSchema>

export const WorkspaceResponseSchema = z.intersection(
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

export type WorkspaceResponse = z.infer<typeof WorkspaceResponseSchema>

export const ArchivedQueryParamParamsSchema = z.stringbool()
export const AttachmentPathGidParamsSchema = z.string()
export const AuditLogActorGidParamsSchema = z.string()
export const AuditLogActorTypeParamsSchema = z.enum([
  'user',
  'asana',
  'asana_support',
  'anonymous',
  'external_administrator',
])
export const AuditLogEndAtParamsSchema = z.iso.datetime({ offset: true })
export const AuditLogEventTypeParamsSchema = z.string()
export const AuditLogResourceGidParamsSchema = z.string()
export const AuditLogStartAtParamsSchema = z.iso.datetime({ offset: true })
export const CompletedSinceParamsSchema = z.string()
export const CustomFieldPathGidParamsSchema = z.string()
export const FieldsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const GoalPathGidParamsSchema = z.string()
export const GoalRelationshipPathGidParamsSchema = z.string()
export const JobPathGidParamsSchema = z.string()
export const LimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const MemberParamsSchema = z.string()
export const MessagePathGidParamsSchema = z.string()
export const OffsetParamsSchema = z.string()
export const OrganizationExportPathGidParamsSchema = z.string()
export const ParentParamsSchema = z.string()
export const PortfolioMembershipPathGidParamsSchema = z.string()
export const PortfolioPathGidParamsSchema = z.string()
export const PortfolioQueryParamParamsSchema = z.string()
export const PrettyParamsSchema = z.preprocess(
  (val) => (val === '' ? undefined : val),
  z.stringbool(),
)
export const ProjectBriefPathGidParamsSchema = z.string()
export const ProjectMembershipPathGidParamsSchema = z.string()
export const ProjectPathGidParamsSchema = z.string()
export const ProjectStatusPathGidParamsSchema = z.string()
export const ProjectTemplatePathGidParamsSchema = z.string()
export const SectionPathGidParamsSchema = z.string()
export const StatusPathGidParamsSchema = z.string()
export const StoryPathGidParamsSchema = z.string()
export const TagPathGidParamsSchema = z.string()
export const TaskPathGidParamsSchema = z.string()
export const TeamMembershipPathGidParamsSchema = z.string()
export const TeamPathGidParamsSchema = z.string()
export const TeamQueryParamParamsSchema = z.string()
export const TimePeriodPathGidParamsSchema = z.string()
export const UserPathGidParamsSchema = z.string()
export const UserQueryParamParamsSchema = z.string()
export const UserTaskListPathGidParamsSchema = z.string()
export const WebhookPathGidParamsSchema = z.string()
export const WorkspaceMembershipPathGidParamsSchema = z.string()
export const WorkspacePathGidParamsSchema = z.string()
export const WorkspaceQueryParamParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description:
    'We require that applications designed to access the Asana API on behalf of multiple users implement OAuth 2.0.\nAsana supports the Authorization Code Grant flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.asana.com/-/oauth_authorize',
      refreshUrl: 'https://app.asana.com/-/oauth_token',
      scopes: {
        default:
          'Provides access to all endpoints documented in our API reference. If no scopes are requested, this scope is assumed by default.',
        email: 'Provides access to the user’s email through the OpenID Connect user info endpoint.',
        openid:
          'Provides access to OpenID Connect ID tokens and the OpenID Connect user info endpoint.',
        profile:
          'Provides access to the user’s name and profile photo through the OpenID Connect user info endpoint.',
      },
      tokenUrl: 'https://app.asana.com/-/oauth_token',
    },
  },
  type: 'oauth2',
}
export const PersonalAccessTokenSecurityScheme = {
  description:
    'A personal access token allows access to the api for the user who created it. This should be kept a secret and be treated like a password.',
  scheme: 'bearer',
  type: 'http',
}

export const BadGatewayResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description: "There is an issue between the load balancers and Asana's API.",
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'This usually occurs because of a missing or malformed parameter. Check the documentation and the syntax of your request and try again.',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'The authentication and request syntax was valid but the server is refusing to complete the request. This can happen if you try to read or write to objects or properties that the user does not have access to.',
}
export const GatewayTimeoutResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description: 'This request took too long to complete.',
}
export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'Sadly, sometimes requests to the API are not successful. Failures can occur for a wide range of reasons. In all cases, the API should return an HTTP Status Code that indicates the nature of the failure, with a response body in JSON format containing additional information. In the event of a server error the response body will contain an error phrase. These phrases are automatically generated using the [node-asana-phrase library](https://github.com/Asana/node-asana-phrase) and can be used by Asana support to quickly look up the incident that caused the server error.',
}
export const InternalServerErrorResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'There was a problem on Asana’s end. In the event of a server error the response body should contain an error phrase. These phrases can be used by Asana support to quickly look up the incident that caused the server error. Some errors are due to server load, and will not supply an error phrase.',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'Either the request method and path supplied do not specify a known action in the API, or the object specified by the request does not exist.',
}
export const PaymentRequiredResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'The request was valid, but the queried object or object mutation specified in the request is above your current premium level.',
}
export const ServiceUnavailableResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'Either the upstream service is unavailable to the API, or the API has been intentionally shut off.',
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'You have exceeded one of the enforced rate limits in the API. See the [documentation on rate limiting](https://developers.asana.com/docs/#rate-limits) for more information.',
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'A valid authentication token was not provided with the request, so the API could not associate a user with the request.',
}

export const getAttachmentsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    parent: z.string(),
  }),
  response: z.object({ data: z.array(AttachmentCompactSchema).exactOptional() }),
})

export const postAttachmentsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  form: z.object({
    connect_to_app: z
      .stringbool()
      .meta({
        description:
          '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
      })
      .exactOptional(),
    file: z.file().meta({ description: 'Required for `asana` attachments.\n' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the external resource being attached. Required for attachments of type `external`.\n',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Required identifier of the parent task, project, or project_brief, as a string.\n',
      })
      .exactOptional(),
    resource_subtype: z
      .enum(['asana', 'dropbox', 'gdrive', 'onedrive', 'box', 'vimeo', 'external'])
      .meta({
        description:
          'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
        examples: ['external'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL of the external resource being attached. Required for attachments of type `external`.\n',
      })
      .exactOptional(),
  }),
  response: z.object({ data: AttachmentResponseSchema.exactOptional() }),
})

export const getAttachmentsAttachmentGidHandler = defineHandler({
  param: z.object({ attachment_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: AttachmentResponseSchema.exactOptional() }),
})

export const deleteAttachmentsAttachmentGidHandler = defineHandler({
  param: z.object({ attachment_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postBatchHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: BatchRequestSchema.exactOptional() }),
  response: z.object({ data: z.array(BatchResponseSchema).exactOptional() }),
})

export const postCustomFieldsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  json: z.object({ data: CustomFieldRequestSchema.exactOptional() }),
  response: z.object({ data: CustomFieldResponseSchema.exactOptional() }),
})

export const getCustomFieldsCustomFieldGidHandler = defineHandler({
  param: z.object({ custom_field_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: CustomFieldResponseSchema.exactOptional() }),
})

export const putCustomFieldsCustomFieldGidHandler = defineHandler({
  param: z.object({ custom_field_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: CustomFieldRequestSchema.exactOptional() }),
  response: z.object({ data: CustomFieldResponseSchema.exactOptional() }),
})

export const deleteCustomFieldsCustomFieldGidHandler = defineHandler({
  param: z.object({ custom_field_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postCustomFieldsCustomFieldGidEnumOptionsHandler = defineHandler({
  param: z.object({ custom_field_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  json: z.object({ data: EnumOptionRequestSchema.exactOptional() }),
  response: z.object({ data: EnumOptionSchema.exactOptional() }),
})

export const postCustomFieldsCustomFieldGidEnumOptionsInsertHandler = defineHandler({
  param: z.object({ custom_field_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: EnumOptionInsertRequestSchema.exactOptional() }),
  response: z.object({ data: EnumOptionSchema.exactOptional() }),
})

export const putEnumOptionsEnumOptionGidHandler = defineHandler({
  param: z.object({ enum_option_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: EnumOptionRequestSchema.exactOptional() }),
  response: z.object({ data: EnumOptionSchema.exactOptional() }),
})

export const getEventsHandler = defineHandler({
  query: z.object({
    resource: z.string(),
    sync: z.string().exactOptional(),
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(EventResponseSchema).exactOptional(),
      has_more: z
        .boolean()
        .meta({ description: 'Indicates whether there are more events to pull.', examples: [true] })
        .exactOptional(),
      sync: z
        .string()
        .meta({
          description: 'A sync token to be used with the next call to the /events endpoint.',
          examples: ['de4774f6915eae04714ca93bb2f5ee81'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The full record for all events that have occurred since the sync token was created.',
    }),
})

export const getGoalRelationshipsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    supported_goal: z.string(),
    resource_subtype: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(GoalRelationshipCompactSchema).exactOptional() }),
})

export const getGoalRelationshipsGoalRelationshipGidHandler = defineHandler({
  param: z.object({ goal_relationship_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: GoalRelationshipResponseSchema.exactOptional() }),
})

export const putGoalRelationshipsGoalRelationshipGidHandler = defineHandler({
  param: z.object({ goal_relationship_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: GoalRelationshipRequestSchema.exactOptional() }),
  response: z.object({ data: GoalRelationshipResponseSchema.exactOptional() }),
})

export const getGoalsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    portfolio: z.string().exactOptional(),
    project: z.string().exactOptional(),
    is_workspace_level: z.stringbool().exactOptional(),
    team: z.string().exactOptional(),
    workspace: z.string().exactOptional(),
    time_periods: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: z.array(GoalCompactSchema).exactOptional() }),
})

export const postGoalsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  json: z.object({ data: GoalRequestSchema.exactOptional() }),
  response: z.object({ data: GoalResponseSchema.exactOptional() }),
})

export const getGoalsGoalGidHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: GoalResponseSchema.exactOptional() }),
})

export const putGoalsGoalGidHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: GoalRequestSchema.exactOptional() }),
  response: z.object({ data: GoalResponseSchema.exactOptional() }),
})

export const deleteGoalsGoalGidHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postGoalsGoalGidAddFollowersHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskAddFollowersRequestSchema.exactOptional() }),
  response: z.object({ data: GoalResponseSchema.exactOptional() }),
})

export const postGoalsGoalGidAddSupportingRelationshipHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: GoalAddSupportingRelationshipRequestSchema.exactOptional() }),
  response: z.object({ data: GoalRelationshipResponseSchema.exactOptional() }),
})

export const getGoalsGoalGidParentGoalsHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: z.array(GoalCompactSchema).exactOptional() }),
})

export const postGoalsGoalGidRemoveFollowersHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskAddFollowersRequestSchema.exactOptional() }),
  response: z.object({ data: GoalResponseSchema.exactOptional() }),
})

export const postGoalsGoalGidRemoveSupportingRelationshipHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: GoalRemoveSupportingRelationshipRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postGoalsGoalGidSetMetricHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: GoalMetricBaseSchema.exactOptional() }),
  response: z.object({ data: GoalResponseSchema.exactOptional() }),
})

export const postGoalsGoalGidSetMetricCurrentValueHandler = defineHandler({
  param: z.object({ goal_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: GoalMetricCurrentValueRequestSchema.exactOptional() }),
  response: z.object({ data: GoalResponseSchema.exactOptional() }),
})

export const getJobsJobGidHandler = defineHandler({
  param: z.object({ job_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: JobCompactSchema.exactOptional() }),
})

export const postOrganizationExportsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  json: z.object({ data: OrganizationExportRequestSchema.exactOptional() }),
  response: z.object({ data: OrganizationExportCompactSchema.exactOptional() }),
})

export const getOrganizationExportsOrganizationExportGidHandler = defineHandler({
  param: z.object({ organization_export_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: OrganizationExportCompactSchema.exactOptional() }),
})

export const getPortfolioMembershipsHandler = defineHandler({
  query: z.object({
    portfolio: z.string().exactOptional(),
    workspace: z.string().exactOptional(),
    user: z.string().exactOptional(),
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(PortfolioMembershipCompactSchema).exactOptional() }),
})

export const getPortfolioMembershipsPortfolioMembershipGidHandler = defineHandler({
  param: z.object({ portfolio_membership_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: PortfolioMembershipCompactSchema.exactOptional() }),
})

export const getPortfoliosHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    workspace: z.string(),
    owner: z.string(),
  }),
  response: z.object({ data: z.array(PortfolioCompactSchema).exactOptional() }),
})

export const postPortfoliosHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: PortfolioRequestSchema.exactOptional() }),
  response: z.object({ data: PortfolioResponseSchema.exactOptional() }),
})

export const getPortfoliosPortfolioGidHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: PortfolioResponseSchema.exactOptional() }),
})

export const putPortfoliosPortfolioGidHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: PortfolioRequestSchema.exactOptional() }),
  response: z.object({ data: PortfolioResponseSchema.exactOptional() }),
})

export const deletePortfoliosPortfolioGidHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postPortfoliosPortfolioGidAddCustomFieldSettingHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({ opt_pretty: z.stringbool().exactOptional() }),
  json: z.object({ data: AddCustomFieldSettingRequestSchema.exactOptional() }),
  response: z.object({ data: CustomFieldSettingResponseSchema.exactOptional() }),
})

export const postPortfoliosPortfolioGidAddItemHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: PortfolioAddItemRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postPortfoliosPortfolioGidAddMembersHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: AddMembersRequestSchema.exactOptional() }),
  response: z.object({ data: PortfolioResponseSchema.exactOptional() }),
})

export const getPortfoliosPortfolioGidCustomFieldSettingsHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(CustomFieldSettingResponseSchema).exactOptional() }),
})

export const getPortfoliosPortfolioGidItemsHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(ProjectCompactSchema).exactOptional() }),
})

export const getPortfoliosPortfolioGidPortfolioMembershipsHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    user: z.string().exactOptional(),
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(PortfolioMembershipCompactSchema).exactOptional() }),
})

export const postPortfoliosPortfolioGidRemoveCustomFieldSettingHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({ opt_pretty: z.stringbool().exactOptional() }),
  json: z.object({ data: RemoveCustomFieldSettingRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postPortfoliosPortfolioGidRemoveItemHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: PortfolioRemoveItemRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postPortfoliosPortfolioGidRemoveMembersHandler = defineHandler({
  param: z.object({ portfolio_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: RemoveMembersRequestSchema.exactOptional() }),
  response: z.object({ data: PortfolioResponseSchema.exactOptional() }),
})

export const getProjectBriefsProjectBriefGidHandler = defineHandler({
  param: z.object({ project_brief_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: ProjectBriefResponseSchema.exactOptional() }),
})

export const putProjectBriefsProjectBriefGidHandler = defineHandler({
  param: z.object({ project_brief_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectBriefRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectBriefResponseSchema.exactOptional() }),
})

export const deleteProjectBriefsProjectBriefGidHandler = defineHandler({
  param: z.object({ project_brief_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getProjectMembershipsProjectMembershipGidHandler = defineHandler({
  param: z.object({ project_membership_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: ProjectMembershipResponseSchema.exactOptional() }),
})

export const getProjectStatusesProjectStatusGidHandler = defineHandler({
  param: z.object({ project_status_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: ProjectStatusResponseSchema.exactOptional() }),
})

export const deleteProjectStatusesProjectStatusGidHandler = defineHandler({
  param: z.object({ project_status_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getProjectTemplatesHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workspace: z.string().exactOptional(),
    team: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(ProjectTemplateCompactSchema).exactOptional() }),
})

export const getProjectTemplatesProjectTemplateGidHandler = defineHandler({
  param: z.object({ project_template_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: ProjectTemplateResponseSchema.exactOptional() }),
})

export const postProjectTemplatesProjectTemplateGidInstantiateProjectHandler = defineHandler({
  param: z.object({ project_template_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectTemplateInstantiateProjectRequestSchema.exactOptional() }),
  response: z.object({ data: JobCompactSchema.exactOptional() }),
})

export const getProjectsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    workspace: z.string().exactOptional(),
    team: z.string().exactOptional(),
    archived: z.stringbool().exactOptional(),
  }),
  response: z.object({ data: z.array(ProjectCompactSchema).exactOptional() }),
})

export const postProjectsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectResponseSchema.exactOptional() }),
})

export const getProjectsProjectGidHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: ProjectResponseSchema.exactOptional() }),
})

export const putProjectsProjectGidHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectResponseSchema.exactOptional() }),
})

export const deleteProjectsProjectGidHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postProjectsProjectGidAddCustomFieldSettingHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({ opt_pretty: z.stringbool().exactOptional() }),
  json: z.object({ data: AddCustomFieldSettingRequestSchema.exactOptional() }),
  response: z.object({ data: CustomFieldSettingResponseSchema.exactOptional() }),
})

export const postProjectsProjectGidAddFollowersHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: AddFollowersRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectResponseSchema.exactOptional() }),
})

export const postProjectsProjectGidAddMembersHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: AddMembersRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectResponseSchema.exactOptional() }),
})

export const getProjectsProjectGidCustomFieldSettingsHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(CustomFieldSettingResponseSchema).exactOptional() }),
})

export const postProjectsProjectGidDuplicateHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectDuplicateRequestSchema.exactOptional() }),
  response: z.object({ data: JobCompactSchema.exactOptional() }),
})

export const postProjectsProjectGidProjectBriefsHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectBriefRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectBriefResponseSchema.exactOptional() }),
})

export const getProjectsProjectGidProjectMembershipsHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    user: z.string().exactOptional(),
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(ProjectMembershipCompactSchema).exactOptional() }),
})

export const getProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(ProjectStatusCompactSchema).exactOptional() }),
})

export const postProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectStatusBaseSchema.exactOptional() }),
  response: z.object({ data: ProjectStatusResponseSchema.exactOptional() }),
})

export const postProjectsProjectGidRemoveCustomFieldSettingHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({ opt_pretty: z.stringbool().exactOptional() }),
  json: z.object({ data: RemoveCustomFieldSettingRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postProjectsProjectGidRemoveFollowersHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: RemoveFollowersRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectResponseSchema.exactOptional() }),
})

export const postProjectsProjectGidRemoveMembersHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: RemoveMembersRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectResponseSchema.exactOptional() }),
})

export const postProjectsProjectGidSaveAsTemplateHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectSaveAsTemplateRequestSchema.exactOptional() }),
  response: z.object({ data: JobCompactSchema.exactOptional() }),
})

export const getProjectsProjectGidSectionsHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(SectionCompactSchema).exactOptional() }),
})

export const postProjectsProjectGidSectionsHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: SectionRequestSchema.exactOptional() }),
  response: z.object({ data: SectionResponseSchema.exactOptional() }),
})

export const postProjectsProjectGidSectionsInsertHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectSectionInsertRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getProjectsProjectGidTaskCountsHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: TaskCountResponseSchema.exactOptional() }),
})

export const getProjectsProjectGidTasksHandler = defineHandler({
  param: z.object({ project_gid: z.string() }),
  query: z.object({
    completed_since: z.string().exactOptional(),
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TaskCompactSchema).exactOptional() }),
})

export const getSectionsSectionGidHandler = defineHandler({
  param: z.object({ section_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: SectionResponseSchema.exactOptional() }),
})

export const putSectionsSectionGidHandler = defineHandler({
  param: z.object({ section_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: SectionRequestSchema.exactOptional() }),
  response: z.object({ data: SectionResponseSchema.exactOptional() }),
})

export const deleteSectionsSectionGidHandler = defineHandler({
  param: z.object({ section_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postSectionsSectionGidAddTaskHandler = defineHandler({
  param: z.object({ section_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: SectionTaskInsertRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getSectionsSectionGidTasksHandler = defineHandler({
  param: z.object({ section_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TaskCompactSchema).exactOptional() }),
})

export const getStatusUpdatesHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    parent: z.string(),
    created_since: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.object({ data: z.array(StatusUpdateCompactSchema).exactOptional() }),
})

export const postStatusUpdatesHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  json: z.object({ data: StatusUpdateRequestSchema.exactOptional() }),
  response: z.object({ data: StatusUpdateResponseSchema.exactOptional() }),
})

export const getStatusUpdatesStatusGidHandler = defineHandler({
  param: z.object({ status_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: StatusUpdateResponseSchema.exactOptional() }),
})

export const deleteStatusUpdatesStatusGidHandler = defineHandler({
  param: z.object({ status_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getStoriesStoryGidHandler = defineHandler({
  param: z.object({ story_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: StoryResponseSchema.exactOptional() }),
})

export const putStoriesStoryGidHandler = defineHandler({
  param: z.object({ story_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: StoryBaseSchema.exactOptional() }),
  response: z.object({ data: StoryResponseSchema.exactOptional() }),
})

export const deleteStoriesStoryGidHandler = defineHandler({
  param: z.object({ story_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getTagsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    workspace: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TagCompactSchema).exactOptional() }),
})

export const postTagsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TagRequestSchema.exactOptional() }),
  response: z.object({ data: TagResponseSchema.exactOptional() }),
})

export const getTagsTagGidHandler = defineHandler({
  param: z.object({ tag_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: TagResponseSchema.exactOptional() }),
})

export const putTagsTagGidHandler = defineHandler({
  param: z.object({ tag_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: TagResponseSchema.exactOptional() }),
})

export const deleteTagsTagGidHandler = defineHandler({
  param: z.object({ tag_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getTagsTagGidTasksHandler = defineHandler({
  param: z.object({ tag_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TaskCompactSchema).exactOptional() }),
})

export const getTasksHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    assignee: z.string().exactOptional(),
    project: z.string().exactOptional(),
    section: z.string().exactOptional(),
    workspace: z.string().exactOptional(),
    completed_since: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2012-02-22T02:06:58.158Z'] })
      .exactOptional(),
    modified_since: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.object({ data: z.array(TaskCompactSchema).exactOptional() }),
})

export const postTasksHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskRequestSchema.exactOptional() }),
  response: z.object({ data: TaskResponseSchema.exactOptional() }),
})

export const getTasksTaskGidHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: TaskResponseSchema.exactOptional() }),
})

export const putTasksTaskGidHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskRequestSchema.exactOptional() }),
  response: z.object({ data: TaskResponseSchema.exactOptional() }),
})

export const deleteTasksTaskGidHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postTasksTaskGidAddDependenciesHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ModifyDependenciesRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postTasksTaskGidAddDependentsHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ModifyDependentsRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postTasksTaskGidAddFollowersHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskAddFollowersRequestSchema.exactOptional() }),
  response: z.object({ data: TaskResponseSchema.exactOptional() }),
})

export const postTasksTaskGidAddProjectHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskAddProjectRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postTasksTaskGidAddTagHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskAddTagRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getTasksTaskGidDependenciesHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TaskCompactSchema).exactOptional() }),
})

export const getTasksTaskGidDependentsHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TaskCompactSchema).exactOptional() }),
})

export const postTasksTaskGidDuplicateHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskDuplicateRequestSchema.exactOptional() }),
  response: z.object({ data: JobCompactSchema.exactOptional() }),
})

export const getTasksTaskGidProjectsHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(ProjectCompactSchema).exactOptional() }),
})

export const postTasksTaskGidRemoveDependenciesHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ModifyDependenciesRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postTasksTaskGidRemoveDependentsHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ModifyDependentsRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postTasksTaskGidRemoveFollowersHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskRemoveFollowersRequestSchema.exactOptional() }),
  response: z.object({ data: TaskResponseSchema.exactOptional() }),
})

export const postTasksTaskGidRemoveProjectHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskRemoveProjectRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postTasksTaskGidRemoveTagHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskRemoveTagRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const postTasksTaskGidSetParentHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskSetParentRequestSchema.exactOptional() }),
  response: z.object({ data: TaskResponseSchema.exactOptional() }),
})

export const getTasksTaskGidStoriesHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.any().exactOptional() }),
})

export const postTasksTaskGidStoriesHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: StoryBaseSchema.exactOptional() }),
  response: z.object({ data: StoryResponseSchema.exactOptional() }),
})

export const getTasksTaskGidSubtasksHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TaskCompactSchema).exactOptional() }),
})

export const postTasksTaskGidSubtasksHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TaskRequestSchema.exactOptional() }),
  response: z.object({ data: TaskResponseSchema.exactOptional() }),
})

export const getTasksTaskGidTagsHandler = defineHandler({
  param: z.object({ task_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TagCompactSchema).exactOptional() }),
})

export const getTeamMembershipsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    team: z.string().exactOptional(),
    user: z.string().exactOptional(),
    workspace: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() }),
})

export const getTeamMembershipsTeamMembershipGidHandler = defineHandler({
  param: z.object({ team_membership_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: TeamMembershipCompactSchema.exactOptional() }),
})

export const putTeamsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  json: z.object({ data: TeamRequestSchema.exactOptional() }),
  response: z.object({ data: TeamResponseSchema.exactOptional() }),
})

export const postTeamsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  json: z.object({ data: TeamRequestSchema.exactOptional() }),
  response: z.object({ data: TeamResponseSchema.exactOptional() }),
})

export const getTeamsTeamGidHandler = defineHandler({
  param: z.object({ team_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: TeamResponseSchema.exactOptional() }),
})

export const postTeamsTeamGidAddUserHandler = defineHandler({
  param: z.object({ team_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TeamAddUserRequestSchema.exactOptional() }),
  response: z.object({ data: TeamMembershipCompactSchema.exactOptional() }),
})

export const getTeamsTeamGidProjectTemplatesHandler = defineHandler({
  param: z.object({ team_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(ProjectTemplateCompactSchema).exactOptional() }),
})

export const getTeamsTeamGidProjectsHandler = defineHandler({
  param: z.object({ team_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    archived: z.stringbool().exactOptional(),
  }),
  response: z.object({ data: z.array(ProjectCompactSchema).exactOptional() }),
})

export const postTeamsTeamGidProjectsHandler = defineHandler({
  param: z.object({ team_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectResponseSchema.exactOptional() }),
})

export const postTeamsTeamGidRemoveUserHandler = defineHandler({
  param: z.object({ team_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TeamRemoveUserRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getTeamsTeamGidTeamMembershipsHandler = defineHandler({
  param: z.object({ team_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() }),
})

export const getTeamsTeamGidUsersHandler = defineHandler({
  param: z.object({ team_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(UserCompactSchema).exactOptional() }),
})

export const getTimePeriodsHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    start_on: z.iso.date().exactOptional(),
    end_on: z.iso.date().exactOptional(),
    workspace: z.string(),
  }),
  response: z.object({ data: z.array(TimePeriodCompactSchema).exactOptional() }),
})

export const getTimePeriodsTimePeriodGidHandler = defineHandler({
  param: z.object({ time_period_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: TimePeriodResponseSchema.exactOptional() }),
})

export const getUserTaskListsUserTaskListGidHandler = defineHandler({
  param: z.object({ user_task_list_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: UserTaskListCompactSchema.exactOptional() }),
})

export const getUserTaskListsUserTaskListGidTasksHandler = defineHandler({
  param: z.object({ user_task_list_gid: z.string() }),
  query: z.object({
    completed_since: z.string().exactOptional(),
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TaskCompactSchema).exactOptional() }),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    workspace: z.string().exactOptional(),
    team: z.string().exactOptional(),
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(UserCompactSchema).exactOptional() }),
})

export const getUsersUserGidHandler = defineHandler({
  param: z.object({ user_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: UserResponseSchema.exactOptional() }),
})

export const getUsersUserGidFavoritesHandler = defineHandler({
  param: z.object({ user_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    resource_type: z
      .enum(['portfolio', 'project', 'tag', 'task', 'user', 'project_template'])
      .default('project'),
    workspace: z.string(),
  }),
  response: z.object({ data: z.array(AsanaNamedResourceSchema).exactOptional() }),
})

export const getUsersUserGidTeamMembershipsHandler = defineHandler({
  param: z.object({ user_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    workspace: z.string(),
  }),
  response: z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() }),
})

export const getUsersUserGidTeamsHandler = defineHandler({
  param: z.object({ user_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    organization: z.string(),
  }),
  response: z.object({ data: z.array(TeamCompactSchema).exactOptional() }),
})

export const getUsersUserGidUserTaskListHandler = defineHandler({
  param: z.object({ user_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workspace: z.string(),
  }),
  response: z.object({ data: UserTaskListCompactSchema.exactOptional() }),
})

export const getUsersUserGidWorkspaceMembershipsHandler = defineHandler({
  param: z.object({ user_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(WorkspaceMembershipCompactSchema).exactOptional() }),
})

export const getWebhooksHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    workspace: z.string(),
    resource: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(WebhookResponseSchema).exactOptional() }),
})

export const postWebhooksHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: WebhookRequestSchema.exactOptional() }),
  response: z.object({ data: WebhookResponseSchema.exactOptional() }),
})

export const getWebhooksWebhookGidHandler = defineHandler({
  param: z.object({ webhook_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: WebhookResponseSchema.exactOptional() }),
})

export const putWebhooksWebhookGidHandler = defineHandler({
  param: z.object({ webhook_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: WebhookUpdateRequestSchema.exactOptional() }),
  response: z.object({ data: WebhookResponseSchema.exactOptional() }),
})

export const deleteWebhooksWebhookGidHandler = defineHandler({
  param: z.object({ webhook_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getWorkspaceMembershipsWorkspaceMembershipGidHandler = defineHandler({
  param: z.object({ workspace_membership_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: WorkspaceMembershipResponseSchema.exactOptional() }),
})

export const getWorkspacesHandler = defineHandler({
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(WorkspaceCompactSchema).exactOptional() }),
})

export const getWorkspacesWorkspaceGidHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: WorkspaceResponseSchema.exactOptional() }),
})

export const putWorkspacesWorkspaceGidHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: WorkspaceCompactSchema.exactOptional() }),
  response: z.object({ data: WorkspaceResponseSchema.exactOptional() }),
})

export const postWorkspacesWorkspaceGidAddUserHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: WorkspaceAddUserRequestSchema.exactOptional() }),
  response: z.object({ data: UserBaseResponseSchema.exactOptional() }),
})

export const getWorkspacesWorkspaceGidAuditLogEventsHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    start_at: z.iso.datetime({ offset: true }).exactOptional(),
    end_at: z.iso.datetime({ offset: true }).exactOptional(),
    event_type: z.string().exactOptional(),
    actor_type: z
      .enum(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator'])
      .exactOptional(),
    actor_gid: z.string().exactOptional(),
    resource_gid: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(AuditLogEventSchema).exactOptional() }),
})

export const getWorkspacesWorkspaceGidCustomFieldsHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(CustomFieldResponseSchema).exactOptional() }),
})

export const getWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
    archived: z.stringbool().exactOptional(),
  }),
  response: z.object({ data: z.array(ProjectCompactSchema).exactOptional() }),
})

export const postWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: ProjectRequestSchema.exactOptional() }),
  response: z.object({ data: ProjectResponseSchema.exactOptional() }),
})

export const postWorkspacesWorkspaceGidRemoveUserHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: WorkspaceRemoveUserRequestSchema.exactOptional() }),
  response: z.object({ data: EmptyResponseSchema.exactOptional() }),
})

export const getWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TagCompactSchema).exactOptional() }),
})

export const postWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({ data: TagResponseSchema.exactOptional() }),
  response: z.object({ data: TagResponseSchema.exactOptional() }),
})

export const getWorkspacesWorkspaceGidTasksSearchHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    text: z.string().exactOptional(),
    resource_subtype: z.enum(['default_task', 'milestone']).default('milestone').exactOptional(),
    'assignee.any': z.string().exactOptional(),
    'assignee.not': z.string().exactOptional(),
    'portfolios.any': z.string().exactOptional(),
    'projects.any': z.string().exactOptional(),
    'projects.not': z.string().exactOptional(),
    'projects.all': z.string().exactOptional(),
    'sections.any': z.string().exactOptional(),
    'sections.not': z.string().exactOptional(),
    'sections.all': z.string().exactOptional(),
    'tags.any': z.string().exactOptional(),
    'tags.not': z.string().exactOptional(),
    'tags.all': z.string().exactOptional(),
    'teams.any': z.string().exactOptional(),
    'followers.not': z.string().exactOptional(),
    'created_by.any': z.string().exactOptional(),
    'created_by.not': z.string().exactOptional(),
    'assigned_by.any': z.string().exactOptional(),
    'assigned_by.not': z.string().exactOptional(),
    'liked_by.not': z.string().exactOptional(),
    'commented_on_by.not': z.string().exactOptional(),
    'due_on.before': z.iso.date().exactOptional(),
    'due_on.after': z.iso.date().exactOptional(),
    due_on: z.iso.date().nullable().exactOptional(),
    'due_at.before': z.iso.datetime({ offset: true }).exactOptional(),
    'due_at.after': z.iso.datetime({ offset: true }).exactOptional(),
    'start_on.before': z.iso.date().exactOptional(),
    'start_on.after': z.iso.date().exactOptional(),
    start_on: z.iso.date().nullable().exactOptional(),
    'created_on.before': z.iso.date().exactOptional(),
    'created_on.after': z.iso.date().exactOptional(),
    created_on: z.iso.date().nullable().exactOptional(),
    'created_at.before': z.iso.datetime({ offset: true }).exactOptional(),
    'created_at.after': z.iso.datetime({ offset: true }).exactOptional(),
    'completed_on.before': z.iso.date().exactOptional(),
    'completed_on.after': z.iso.date().exactOptional(),
    completed_on: z.iso.date().nullable().exactOptional(),
    'completed_at.before': z.iso.datetime({ offset: true }).exactOptional(),
    'completed_at.after': z.iso.datetime({ offset: true }).exactOptional(),
    'modified_on.before': z.iso.date().exactOptional(),
    'modified_on.after': z.iso.date().exactOptional(),
    modified_on: z.iso.date().nullable().exactOptional(),
    'modified_at.before': z.iso.datetime({ offset: true }).exactOptional(),
    'modified_at.after': z.iso.datetime({ offset: true }).exactOptional(),
    is_blocking: z.stringbool().exactOptional(),
    is_blocked: z.stringbool().exactOptional(),
    has_attachment: z.stringbool().exactOptional(),
    completed: z.stringbool().exactOptional(),
    is_subtask: z.stringbool().exactOptional(),
    sort_by: z
      .enum(['due_date', 'created_at', 'completed_at', 'likes', 'modified_at'])
      .default('modified_at')
      .exactOptional(),
    sort_ascending: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({ data: z.array(TaskCompactSchema).exactOptional() }),
})

export const getWorkspacesWorkspaceGidTeamsHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(TeamCompactSchema).exactOptional() }),
})

export const getWorkspacesWorkspaceGidTypeaheadHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    resource_type: z
      .enum(['custom_field', 'project', 'project_template', 'portfolio', 'tag', 'task', 'user'])
      .default('user'),
    type: z
      .enum(['custom_field', 'portfolio', 'project', 'tag', 'task', 'user'])
      .default('user')
      .exactOptional(),
    query: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z
    .object({ data: z.array(AsanaNamedResourceSchema).exactOptional() })
    .meta({
      description:
        'A generic list of objects, such as those returned by the typeahead search endpoint.',
    }),
})

export const getWorkspacesWorkspaceGidUsersHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(UserCompactSchema).exactOptional() }),
})

export const getWorkspacesWorkspaceGidWorkspaceMembershipsHandler = defineHandler({
  param: z.object({ workspace_gid: z.string() }),
  query: z.object({
    user: z.string().exactOptional(),
    opt_pretty: z.stringbool().exactOptional(),
    opt_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: z.object({ data: z.array(WorkspaceMembershipCompactSchema).exactOptional() }),
})
