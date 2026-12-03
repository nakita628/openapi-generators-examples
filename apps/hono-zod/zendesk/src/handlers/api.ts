import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccessRuleCreateRequestSchema,
  AccessRuleUpdateRequestSchema,
  AccountSettingsUpdateRequestSchema,
  ApprovalRequestCreateRequestSchema,
  AttachmentUpdateRequestSchema,
  AutomationRequestSchema,
  AutomationUpdateRequestSchema,
  AutomationsUpdateManyRequestSchema,
  BatchJobRequestSchema,
  BookmarkCreateRequestSchema,
  BrandAgentCreateRequestSchema,
  BrandCreateRequestSchema,
  BrandUpdateRequestSchema,
  BrandUserMigrationBatchRequestSchema,
  BrandUserMigrationCreateRequestSchema,
  BulkCreateGroupMembershipsRequestSchema,
  BulkSkillBasedRoutingAttributeValuesRequestSchema,
  BulkUpdateDefaultCustomStatusRequestSchema,
  CloneTicketFormRequestSchema,
  CreateApiTokenRequestSchema,
  CreateGroupMembershipRequestSchema,
  CreateGroupRequestSchema,
  CreateManyOrganizationsRequestSchema,
  CreateOrUpdateOrganizationRequestSchema,
  CreateOrganizationRequestSchema,
  CreateUserGroupMembershipRequestSchema,
  CustomObjectFieldsCreateRequestSchema,
  CustomObjectFieldsReorderRequestSchema,
  CustomObjectFieldsUpdateRequestSchema,
  CustomObjectRecordAttachmentUpdateRequestSchema,
  CustomObjectRecordsBulkCreateRequestSchema,
  CustomObjectRecordsCreateRequestSchema,
  CustomObjectRecordsFilteredSearchRequestBasicSchema,
  CustomObjectRecordsFilteredSearchRequestComplexSchema,
  CustomObjectRecordsUpdateRequestSchema,
  CustomObjectRecordsUpsertRequestSchema,
  CustomObjectsCreateRequestSchema,
  CustomObjectsUpdateRequestSchema,
  CustomStatusCreateRequestSchema,
  CustomStatusUpdateRequestSchema,
  DeletionScheduleSchema,
  DynamicContentRequestSchema,
  DynamicContentUpdateRequestSchema,
  DynamicContentVariantRequestSchema,
  DynamicContentVariantUpdateRequestSchema,
  DynamicContentVariantsCreateManyRequestSchema,
  DynamicContentVariantsUpdateManyRequestSchema,
  EndUserIdentityCreateRequestSchema,
  GroupSLAPolicyReorderRequestSchema,
  GroupSLAPolicyRequestSchema,
  GroupSLAPolicyUpdateRequestSchema,
  ItamAssetBulkJobRequestSchema,
  ItamAssetCreateRequestSchema,
  ItamAssetFieldGlobalCreateRequestSchema,
  ItamAssetFieldGlobalUpdateRequestSchema,
  ItamAssetFilteredSearchRequestBasicSchema,
  ItamAssetFilteredSearchRequestComplexSchema,
  ItamAssetLocationCreateRequestSchema,
  ItamAssetLocationUpdateRequestSchema,
  ItamAssetStatusCreateRequestSchema,
  ItamAssetStatusUpdateRequestSchema,
  ItamAssetTypeCreateRequestSchema,
  ItamAssetTypeUpdateRequestSchema,
  ItamAssetUpdateRequestSchema,
  MacroInputSchema,
  MacroUpdateManyInputSchema,
  OAuthTokensDeleteManyRequestSchema,
  ObjectTriggerBulkUpdateRequestSchema,
  ObjectTriggerRequestSchema,
  ObjectTriggerUpdateRequestSchema,
  OrganizationBatchUpdateRequestSchema,
  OrganizationBulkUpdateRequestSchema,
  OrganizationFieldRequestSchema,
  OrganizationFieldUpdateRequestSchema,
  OrganizationFieldsReorderRequestSchema,
  OrganizationMembershipCreateManyRequestSchema,
  OrganizationMembershipRequestSchema,
  OrganizationMergeRequestSchema,
  OrganizationSubscriptionCreateRequestSchema,
  PermissionPolicyUpdateRequestSchema,
  PushNotificationDevicesRequestSchema,
  QueueRequestSchema,
  QueueUpdateRequestSchema,
  QueuesReorderRequestSchema,
  ReorderTicketFormsRequestSchema,
  RequestCreateRequestSchema,
  RequestUpdateRequestSchema,
  SLAPoliciesReorderRequestSchema,
  SLAPolicyRequestSchema,
  SLAPolicyUpdateRequestSchema,
  SatisfactionRatingRequestSchema,
  SavedSearchInputSchema,
  SharingAgreementCreateRequestSchema,
  SharingAgreementUpdateRequestSchema,
  SkillBasedRoutingAttributeValueIdsRequestSchema,
  SubticketCreateRequestSchema,
  SuspensionCreateRequestSchema,
  SuspensionUpdateRequestSchema,
  TagsAddRequestSchema,
  TagsRequestSchema,
  TaskItemCreateRequestSchema,
  TaskItemUpdateRequestSchema,
  TaskListCreateRequestSchema,
  TaskListInstanceUpdateRequestSchema,
  TaskListTemplateCreateRequestSchema,
  TaskListTemplateUpdateRequestSchema,
  TaskObjectLinkCreateRequestSchema,
  TicketAuditViaObjectSchema,
  TicketBulkImportRequestSchema,
  TicketCreateRequestSchema,
  TicketCreateVoicemailTicketRequestSchema,
  TicketFieldRequestSchema,
  TicketFieldUpdateRequestSchema,
  TicketFormRequestSchema,
  TicketFormStatusesParamsSchema,
  TicketFormUpdateRequestSchema,
  TicketImportRequestSchema,
  TicketMergeInputSchema,
  TicketSkipCreateInputSchema,
  TicketUpdateRequestSchema,
  TicketsCreateRequestSchema,
  TicketsUpdateRequestSchema,
  TrialAccountAgentInputSchema,
  TrialAccountPartnerInputSchema,
  TrialAccountRemoteAuthenticationInputSchema,
  TrialAccountRequestSchema,
  TriggerBulkUpdateRequestSchema,
  TriggerCategoryRequestSchema,
  TriggerObjectSchema,
  TriggerReorderRequestSchema,
  TriggerUpdateRequestSchema,
  TriggerWithCategoryRequestSchema,
  UpdateApiTokenRequestSchema,
  UpdateEmailSettingsRequestSchema,
  UpdateGroupRequestSchema,
  UpdateOrganizationRequestSchema,
  UpdateTicketFormStatusesParamsSchema,
  UserCloneRequestSchema,
  UserFieldOptionRequestSchema,
  UserFieldRequestSchema,
  UserFieldUpdateRequestSchema,
  UserFieldsReorderRequestSchema,
  UserIdentityCreateRequestSchema,
  UserIdentityUpdateRequestSchema,
  UserMoveReferencesRequestSchema,
  UserOrganizationMembershipRequestSchema,
  UserRequestSchema,
  UserSettingsUpdateRequestSchema,
  UserUpdateRequestSchema,
  UserUpdateWithSeparationRequestSchema,
  UsersRequestSchema,
  ViewPreviewCountRequestSchema,
  ViewPreviewRequestSchema,
  ViewRequestSchema,
  ViewUpdateRequestSchema,
  WorkspaceInputSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/:target_type/:target_id/relationship_fields/:field_id/:source_type',
    sValidator(
      'param',
      z.object({
        target_type: z.string(),
        target_id: z.coerce.bigint().pipe(z.int64()),
        field_id: z.coerce.bigint().pipe(z.int64()),
        source_type: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/account/email_settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/account/email_settings',
    sValidator('json', UpdateEmailSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/settings',
    sValidator('query', z.object({ authenticity_token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/account/settings',
    sValidator('json', AccountSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/accounts',
    sValidator('json', TrialAccountRequestSchema),
    sValidator(
      'form',
      z
        .object({
          account: z
            .object({
              _zd_choose_shard_udupi: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Preferred database shard for the new account. Formerly read by `Zendesk::Accounts::Initializer` on the Classic creation path, which PLATOPS-1372 removed; the value is now accepted and forwarded verbatim, and whether the account service honours it is outside this repository.',
                    }),
                )
                .exactOptional(),
              currency: z
                .string()
                .nullable()
                .meta({ description: 'Currency code for the account.' })
                .exactOptional(),
              employee_service_suite_trial: z
                .union([
                  z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
                  z.string(),
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                ])
                .meta({
                  description:
                    'Provisions an Employee Service Suite trial (a professional-plan `employee_service_suite` SKU expiring in 14 days) with `account.account_type` set to `pre_spp`. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`). Takes effect only when `zendesk_suite_trial` is not set, which is evaluated first.',
                })
                .exactOptional(),
              google_apps_domain: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Google Workspace domain to associate with the account. Must not already be routed to another account and must not be `gmail.com`; either returns `409 Conflict`.',
                })
                .exactOptional(),
              help_desk_size: z
                .string()
                .nullable()
                .meta({
                  description:
                    "Free-form description of the expected number of agents, for example `Small Team`, `1-9` or `Large group`. Surfaced verbatim as `company_size` in the signup tracking properties (`Account::Tracking`); any categorisation happens downstream of this repository. Not enforced by this controller's own gates; `Account` validates its presence on create, but the record is created by the account service, out of process. `null` and omission are indistinguishable here.",
                })
                .exactOptional(),
              language: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Locale for the new account, for example `ja`. Copied to `account.locale` before the payload is forwarded.',
                })
                .exactOptional(),
              multiproduct: z
                .union([
                  z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
                  z.string(),
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                ])
                .meta({
                  description:
                    "Legacy switch for the account's product configuration. PLATOPS-1372 removed the multiproduct branch and the legacy Classic fallback from `create`, so this controller no longer reads the value and it has no effect on which service handles the request. It is still accepted by the parameter gate and forwarded verbatim to the account service like every other permitted property; whether it affects provisioning is decided by the account service, outside this repository. The value the account service returns is echoed back as `account.multiproduct` in the response body.",
                })
                .exactOptional(),
              name: z
                .string()
                .nullable()
                .meta({
                  description:
                    "The name of the account. Not enforced by this controller's own gates; accepted and forwarded to the account service, which decides whether it is required. `null` and omission are indistinguishable here.",
                })
                .exactOptional(),
              remote_authentication: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .union([
                      TrialAccountRemoteAuthenticationInputSchema,
                      z.preprocess((val) => (val === 'null' ? null : val), z.object({}).nullable()),
                    ])
                    .meta({
                      description:
                        'Single sign-on configuration for the new account. Accepted and forwarded to the account service verbatim; this controller does not read it.',
                    })
                    .nullable(),
                )
                .exactOptional(),
              remote_login_url: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Remote login URL for the account. Distinct from `remote_authentication.remote_login_url`; both are accepted and forwarded.',
                })
                .exactOptional(),
              source: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Provisioning channel this signup came from. Also copied into `trial_extras.source` when present.',
                })
                .exactOptional(),
              subdomain: z
                .string()
                .min(1)
                .meta({
                  description:
                    'The subdomain to provision, and the only place this controller looks for it. Must match `^[a-z0-9][a-z0-9-]{1,}[a-z0-9]$` (`SUBDOMAIN_PATTERN`, lib/vars.rb), must not start with `xn--`, and must be neither taken nor reserved; the value is trimmed of surrounding whitespace before those checks run. A missing, blank, invalid, reserved or taken subdomain returns `409 Conflict` with a `success: false` body rather than a validation error. Note that a successful request locks the subdomain in the shared cache for 60 seconds *before* the account is created, so retrying a request that failed with a `422` returns a `409` until the lock expires.',
                }),
              suite_trial: z
                .union([
                  z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
                  z.string(),
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                ])
                .meta({
                  description:
                    'Provisions a `suite` trial SKU instead of the default `support` SKU. Also copied into `trial_extras.suite_trial` when present. Declared as a boolean in the parameter gate, which also accepts and coerces the string and integer spellings `"true"`, `"1"`, `"on"`, `1`, `"false"`, `"0"` and `0`.',
                })
                .exactOptional(),
              utc_offset: z
                .union([
                  z.preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  ),
                  z.string(),
                ])
                .meta({
                  description:
                    'Time zone for the new account, given either as a UTC offset (for example `7` or `"7"`) or as an ActiveSupport time zone name. Resolved by `Account::Localization.utc_to_tz` into `account.time_zone`; an unrecognised, empty or `null` value falls back to `Eastern Time (US & Canada)`.',
                })
                .exactOptional(),
              zendesk_suite_trial: z
                .union([
                  z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
                  z.string(),
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                ])
                .meta({
                  description:
                    'Provisions a Zendesk Suite trial (a professional-plan `zendesk_suite` SKU expiring in 14 days) rather than the default SKU. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`); every other value is ignored. Evaluated before `employee_service_suite_trial`.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Attributes of the trial account to provision. Corresponds to `Api::V2::AccountsController::ACCOUNT_PARAMETER`.',
            })
            .meta({ description: 'Attributes of the account to provision.' }),
          address: z
            .object({
              city: z.string().nullable().meta({ description: 'City.' }).exactOptional(),
              phone: z
                .union([
                  z.string().min(1),
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                ])
                .meta({
                  description:
                    'Contact phone number. A missing or blank value returns `422 Unprocessable Entity` with "Address phone can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`). No format is enforced.',
                }),
              province: z
                .string()
                .nullable()
                .meta({ description: 'State, province or region.' })
                .exactOptional(),
              street: z
                .string()
                .nullable()
                .meta({ description: 'Street address.' })
                .exactOptional(),
              zip: z.string().nullable().meta({ description: 'Postal code.' }).exactOptional(),
            })
            .meta({
              description:
                'Contact address for the trial account. Corresponds to `Api::V2::AccountsController::ADDRESS_PARAMETER`.',
            })
            .meta({ description: 'Contact address of the account. Only `phone` is required.' }),
          agents: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TrialAccountAgentInputSchema),
                )
                .nullable()
                .meta({
                  description:
                    'Additional agents to invite into the new account. Forwarded to the account creator; this controller does not read the value.',
                }),
            )
            .exactOptional(),
          force_pod_id: z
            .string()
            .nullable()
            .meta({
              description:
                'Pins the new account to a specific pod. When present it is forwarded as `pod_id` to the account creator.',
            })
            .exactOptional(),
          owner: z
            .object({
              email: z
                .string()
                .min(1)
                .meta({
                  description:
                    "The owner's email address. A malformed address returns `422 Unprocessable Entity` (`Zendesk::Accounts::CreationParamsValidator#valid_owner_email`).",
                }),
              is_verified: z
                .union([
                  z.string().nullable(),
                  z.stringbool(),
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                ])
                .meta({
                  description:
                    "Marks the owner's email as already verified. Only the values `1` and `true` (in their string, boolean or integer spellings) count as verified; the controller normalises whatever is supplied to a boolean before forwarding it, so any other value, `null`, and omitting the property, mean unverified.",
                })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .meta({
                  description:
                    'The owner\'s full name. A missing or blank value returns `422 Unprocessable Entity` with "Owner name can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`).',
                }),
              password: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Initial password for the owner. When omitted the owner is created without one and is expected to set it through the owner verification link returned in the response.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Attributes of the owner to create alongside the trial account. Corresponds to `Api::V2::AccountsController::OWNER_PARAMETER`.',
            })
            .meta({ description: 'Attributes of the account owner to create.' }),
          partner: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .union([
                  TrialAccountPartnerInputSchema,
                  z.preprocess((val) => (val === 'null' ? null : val), z.object({}).nullable()),
                ])
                .meta({
                  description:
                    'Reseller/partner attribution for the account. Accepted and forwarded to the account service verbatim; this controller does not read it. The `partner_name`/`partner_url` account settings these historically became were written on the Classic creation path, removed by PLATOPS-1372.',
                })
                .nullable(),
            )
            .exactOptional(),
          trial_extras: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .any()
                .nullable()
                .meta({
                  description:
                    'Free-form bag of trial metadata. Every value is coerced to a string, and the controller then injects `confirm_origin`, `creation_channel`, `original_remote_ip`, `region`, and copies `account.source` and `account.suite_trial` into it (`AccountsController#account_creation_params_trial_extras`). Declared as `Parameters.anything`, so a non-object value passes the parameter gate but then fails when the controller iterates it.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Payload for provisioning a trial account through the reseller API. This controller does not filter the payload down before use: after the parameter gate it forwards the whole request body verbatim to the account creator, adding `skus`, `pod_id` and the derived `account.time_zone`, `account.locale`, `account.account_type` and `owner.is_verified`. Every request goes to `api/services/accounts` on the account service, with the SKU chosen by `account.zendesk_suite_trial` and `account.employee_service_suite_trial`; the multiproduct branch and the legacy Classic fallback that PLATOPS-1372 removed were the only alternatives. All requests merge a `trial_extras` bag into the payload. Unknown keys are stripped before the request is forwarded.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/available',
    sValidator('query', z.object({ subdomain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities',
    sValidator(
      'query',
      z.object({
        since: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        sort: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities/:activity_id',
    sValidator('param', z.object({ activity_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/activities/count', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/any_channel/channelback/report_error', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/any_channel/push', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/any_channel/validate_token', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/api_tokens',
    sValidator('query', z.object({ include_users: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/api_tokens', sValidator('json', CreateApiTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/api_tokens/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateApiTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/api_tokens/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval_clarification_flow_messages',
    sValidator(
      'json',
      z.object({
        approval_request_id: z
          .string()
          .meta({
            description: 'The id of the approval request to add the message to',
            examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
          }),
        message: z
          .string()
          .meta({
            description: 'The content of the message',
            examples: ['Can you clarify the budget line?'],
          }),
        raw: z
          .any()
          .nullable()
          .meta({
            description: 'Slack rich-text blocks for the message. Only used when `via` is `SLACK`',
          })
          .exactOptional(),
        via: z
          .enum(['SUPPORT', 'SLACK', ''])
          .nullable()
          .meta({
            description:
              'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_clarification_flow_messages/:approval_request_id',
    sValidator('param', z.object({ approval_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_requests',
    sValidator(
      'query',
      z.object({
        'filter[status]': z.string().exactOptional(),
        'filter[assignee_user_id]': z.string().exactOptional(),
        'filter[assignee_group_id]': z.string().exactOptional(),
        before_cursor: z.string().exactOptional(),
        after_cursor: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval_requests',
    sValidator('json', ApprovalRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id',
    sValidator('param', z.object({ workflow_instance_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id/decision',
    sValidator('param', z.object({ workflow_instance_id: z.string(), id: z.string() })),
    sValidator(
      'json',
      z.object({
        notes: z
          .string()
          .meta({ description: 'Optional notes to record with the decision' })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/withdraw',
    sValidator('param', z.object({ workflow_instance_id: z.string() })),
    sValidator(
      'json',
      z.object({
        withdrawn_reason: z
          .string()
          .meta({ description: 'Reason provided for withdrawing the approval request(s)' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/attachments/:attachment_id',
    sValidator('param', z.object({ attachment_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/attachments/:attachment_id',
    sValidator('param', z.object({ attachment_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/attachments/:attachment_id',
    sValidator('param', z.object({ attachment_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/audit_logs',
    sValidator(
      'query',
      z.object({
        'ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        'filter[source_type]': z.string().exactOptional(),
        'filter[source_id]': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'filter[actor_id]': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'filter[ip_address]': z.string().exactOptional(),
        'filter[created_at]': z.string().exactOptional(),
        'filter[action]': z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/audit_logs/:audit_log_id',
    sValidator('param', z.object({ audit_log_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/audit_logs/export',
    sValidator(
      'query',
      z.object({
        'filter[source_type]': z.string().exactOptional(),
        'filter[source_id]': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'filter[actor_id]': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'filter[ip_address]': z.string().exactOptional(),
        'filter[created_at]': z.string().exactOptional(),
        'filter[action]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/autocomplete/tags',
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/autocomplete/tags',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'A substring of a tag to search for' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/automations', sValidator('json', AutomationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/automations/:automation_id',
    sValidator('param', z.object({ automation_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/automations/:automation_id',
    sValidator('param', z.object({ automation_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AutomationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/automations/:automation_id',
    sValidator('param', z.object({ automation_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/automations/active', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/automations/destroy_many',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations/search',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        active: z.stringbool().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/automations/update_many',
    sValidator('json', AutomationsUpdateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/bookmarks', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/bookmarks', sValidator('json', BookmarkCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/bookmarks/:bookmark_id',
    sValidator('param', z.object({ bookmark_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brand_agents',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/brand_agents', sValidator('json', BrandAgentCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/brand_agents/:brand_agent_id',
    sValidator('param', z.object({ brand_agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brand_agents/:brand_agent_id',
    sValidator('param', z.object({ brand_agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'Traditional offset pagination page number (marked internal-only because only supported for internal/bime requests, not general public API usage)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        assignable_from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        include_deleted: z.stringbool().exactOptional(),
        include: z.literal('permissions').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/brands', sValidator('json', BrandCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/brands/:brand_id',
    sValidator('param', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id',
    sValidator('param', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', BrandUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brands/:brand_id',
    sValidator('param', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/agents',
    sValidator('param', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/check_host_mapping',
    sValidator('param', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id/logo',
    sValidator('param', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'form',
      z.object({
        'brand[logo][uploaded_data]': z.file().meta({ description: 'Brand logo image file' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brands/:brand_id/logo',
    sValidator('param', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations',
    sValidator('param', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations',
    sValidator('param', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', BrandUserMigrationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id',
    sValidator(
      'param',
      z.object({ brand_id: z.coerce.bigint().pipe(z.int64()), migration_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users',
    sValidator(
      'param',
      z.object({ brand_id: z.coerce.bigint().pipe(z.int64()), migration_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        status: z
          .enum(['not_started', 'in_progress', 'failed', 'conflicted', 'completed', 'all'])
          .default('not_started')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    sValidator(
      'param',
      z.object({
        brand_id: z.coerce.bigint().pipe(z.int64()),
        migration_id: z.string(),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    sValidator(
      'param',
      z.object({
        brand_id: z.coerce.bigint().pipe(z.int64()),
        migration_id: z.string(),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/inconsistent',
    sValidator(
      'param',
      z.object({ brand_id: z.coerce.bigint().pipe(z.int64()), migration_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/migrate_many',
    sValidator(
      'param',
      z.object({ brand_id: z.coerce.bigint().pipe(z.int64()), migration_id: z.string() }),
    ),
    sValidator('json', BrandUserMigrationBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/preview_many',
    sValidator(
      'param',
      z.object({ brand_id: z.coerce.bigint().pipe(z.int64()), migration_id: z.string() }),
    ),
    sValidator('json', BrandUserMigrationBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/validations',
    sValidator(
      'param',
      z.object({ brand_id: z.coerce.bigint().pipe(z.int64()), migration_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/check_host_mapping',
    sValidator('query', z.object({ host_mapping: z.string(), subdomain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/channels/twitter/monitored_twitter_handles', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/channels/twitter/monitored_twitter_handles/:monitored_twitter_handle_id',
    sValidator(
      'param',
      z.object({ monitored_twitter_handle_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/channels/twitter/tickets', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/channels/twitter/tickets/:comment_id/statuses',
    sValidator('param', z.object({ comment_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/tickets/:ticket_id/display',
    sValidator(
      'param',
      z.object({
        agent_id: z.coerce.bigint().pipe(z.int64()),
        ticket_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/users/:user_id/display',
    sValidator(
      'param',
      z.object({
        agent_id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/tickets',
    sValidator('json', TicketCreateVoicemailTicketRequestSchema),
    sValidator(
      'form',
      z.object({
        display_to_agent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Optional value such as the ID of the agent that will see the newly created ticket.',
          })
          .exactOptional(),
        ticket: z
          .intersection(
            z
              .object({
                additional_collaborators: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .union([
                          z.coerce.bigint().pipe(z.int64()).meta({ description: 'User ID' }),
                          z.string().meta({ description: 'Email address or user ID as a string' }),
                          z
                            .looseObject({ email: z.email(), name: z.string().exactOptional() })
                            .meta({ description: 'User with name and email' }),
                        ])
                        .meta({
                          description:
                            'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                          examples: [{ email: 'someone@example.com', name: 'Someone Special' }],
                        }),
                    ),
                  )
                  .meta({
                    description:
                      'Write only. An array of numeric IDs, emails, or objects containing name and email properties. See [Setting Collaborators](/api-reference/ticketing/tickets/tickets/#setting-collaborators). An email notification is sent to them when the ticket is updated',
                    writeOnly: true,
                  })
                  .exactOptional(),
                allow_attachments: z
                  .stringbool()
                  .meta({
                    description:
                      'Permission for agents to add add attachments to a comment. Defaults to true',
                    readOnly: true,
                  })
                  .exactOptional(),
                allow_channelback: z
                  .stringbool()
                  .meta({
                    description:
                      'Is false if channelback is disabled, true otherwise. Only applicable for channels framework ticket',
                    readOnly: true,
                  })
                  .exactOptional(),
                assignee_email: z
                  .email()
                  .meta({
                    description:
                      'Write only. The email address of the agent to assign the ticket to',
                    writeOnly: true,
                  })
                  .exactOptional(),
                assignee_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .nullable()
                      .meta({ description: 'The agent currently assigned to the ticket' }),
                  )
                  .exactOptional(),
                attribute_value_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .meta({
                    description:
                      'Write only. An array of the IDs of attribute values to be associated with the ticket',
                    writeOnly: true,
                  })
                  .exactOptional(),
                brand_id: z
                  .union([
                    z.coerce.bigint().pipe(z.int64()),
                    z.string(),
                    z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                  ])
                  .meta({
                    description:
                      'The id of the brand this ticket is associated with. See [Setting up multiple brands](https://support.zendesk.com/hc/en-us/articles/4408829476378)',
                  })
                  .exactOptional(),
                collaborator_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .meta({ description: "The ids of users currently CC'ed on the ticket" })
                  .exactOptional(),
                collaborators: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .union([
                          z.coerce.bigint().pipe(z.int64()).meta({ description: 'User ID' }),
                          z.string().meta({ description: 'Email address or user ID as a string' }),
                          z
                            .looseObject({ email: z.email(), name: z.string().exactOptional() })
                            .meta({ description: 'User with name and email' }),
                        ])
                        .meta({
                          description:
                            'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                          examples: [{ email: 'someone@example.com', name: 'Someone Special' }],
                        }),
                    ),
                  )
                  .meta({
                    description:
                      "Write only. Users to add as cc's when creating a ticket. See [Setting Collaborators](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-collaborators)",
                    writeOnly: true,
                  })
                  .exactOptional(),
                comment: z
                  .object({
                    add_short_url: z
                      .stringbool()
                      .meta({ description: 'Internal flag for adding short URLs to the comment' })
                      .exactOptional(),
                    attachments: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z
                            .intersection(
                              z.object({
                                content_type: z
                                  .string()
                                  .meta({
                                    description:
                                      'The content type of the image. Example value: "image/png"',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                content_url: z
                                  .string()
                                  .meta({
                                    description:
                                      'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                deleted: z
                                  .stringbool()
                                  .meta({
                                    description: 'If true, the attachment has been deleted',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                file_name: z
                                  .string()
                                  .meta({
                                    description: 'The name of the image file',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                height: z
                                  .preprocess(
                                    (val) => (val === 'null' ? null : val),
                                    z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      )
                                      .nullable()
                                      .meta({
                                        description:
                                          'The height of the image file in pixels. If height is unknown, returns null',
                                        readOnly: true,
                                      }),
                                  )
                                  .exactOptional(),
                                id: z.coerce
                                  .bigint()
                                  .pipe(z.int64())
                                  .meta({
                                    description: 'Automatically assigned when created',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                inline: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      "If true, the attachment is excluded from the attachment list and the attachment's URL\ncan be referenced within the comment of a ticket. Default is false\n",
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                malware_access_override: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment.",
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                malware_scan_result: z
                                  .string()
                                  .meta({
                                    description:
                                      'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                mapped_content_url: z
                                  .string()
                                  .meta({
                                    description:
                                      'The URL the attachment image file has been mapped to',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                size: z
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number().int(),
                                  )
                                  .meta({
                                    description: 'The size of the image file in bytes',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                url: z
                                  .string()
                                  .meta({
                                    description: 'A URL to access the attachment details',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                width: z
                                  .preprocess(
                                    (val) => (val === 'null' ? null : val),
                                    z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      )
                                      .nullable()
                                      .meta({
                                        description:
                                          'The width of the image file in pixels. If width is unknown, returns null',
                                        readOnly: true,
                                      }),
                                  )
                                  .exactOptional(),
                              }),
                              z.object({
                                thumbnails: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        content_type: z
                                          .string()
                                          .meta({
                                            description:
                                              'The content type of the image. Example value: "image/png"',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        content_url: z
                                          .string()
                                          .meta({
                                            description:
                                              'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        deleted: z
                                          .stringbool()
                                          .meta({
                                            description: 'If true, the attachment has been deleted',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        file_name: z
                                          .string()
                                          .meta({
                                            description: 'The name of the image file',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        height: z
                                          .preprocess(
                                            (val) => (val === 'null' ? null : val),
                                            z
                                              .preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              )
                                              .nullable()
                                              .meta({
                                                description:
                                                  'The height of the image file in pixels. If height is unknown, returns null',
                                                readOnly: true,
                                              }),
                                          )
                                          .exactOptional(),
                                        id: z.coerce
                                          .bigint()
                                          .pipe(z.int64())
                                          .meta({
                                            description: 'Automatically assigned when created',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        inline: z
                                          .stringbool()
                                          .meta({
                                            description:
                                              "If true, the attachment is excluded from the attachment list and the attachment's URL\ncan be referenced within the comment of a ticket. Default is false\n",
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        malware_access_override: z
                                          .stringbool()
                                          .meta({
                                            description:
                                              "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment.",
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        malware_scan_result: z
                                          .string()
                                          .meta({
                                            description:
                                              'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        mapped_content_url: z
                                          .string()
                                          .meta({
                                            description:
                                              'The URL the attachment image file has been mapped to',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        size: z
                                          .preprocess(
                                            (val) =>
                                              typeof val === 'string' &&
                                              /^-?(?:0|[1-9]\d*)$/.test(val)
                                                ? Number(val)
                                                : val,
                                            z.number().int(),
                                          )
                                          .meta({
                                            description: 'The size of the image file in bytes',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        url: z
                                          .string()
                                          .meta({
                                            description: 'A URL to access the attachment details',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        width: z
                                          .preprocess(
                                            (val) => (val === 'null' ? null : val),
                                            z
                                              .preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              )
                                              .nullable()
                                              .meta({
                                                description:
                                                  'The width of the image file in pixels. If width is unknown, returns null',
                                                readOnly: true,
                                              }),
                                          )
                                          .exactOptional(),
                                      }),
                                    ),
                                  )
                                  .meta({
                                    description:
                                      'An array of attachment objects. Note that photo thumbnails do not have thumbnails',
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description:
                                'A file represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object',
                              examples: [
                                {
                                  content_type: 'image/png',
                                  content_url:
                                    'https://company.zendesk.com/attachments/my_funny_profile_pic.png',
                                  file_name: 'my_funny_profile_pic.png',
                                  id: 928374,
                                  size: 166144,
                                  thumbnails: [
                                    {
                                      content_type: 'image/png',
                                      content_url:
                                        'https://company.zendesk.com/attachments/my_funny_profile_pic_thumb.png',
                                      file_name: 'my_funny_profile_pic_thumb.png',
                                      id: 928375,
                                      size: 58298,
                                    },
                                  ],
                                },
                              ],
                            }),
                        ),
                      )
                      .meta({
                        description:
                          'Attachments, if any. See [Attachment](/api-reference/ticketing/tickets/ticket-attachments/)',
                        readOnly: true,
                      })
                      .exactOptional(),
                    audit_id: z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .meta({
                        description:
                          'The id of the ticket audit record. See [Show Audit](/api-reference/ticketing/tickets/ticket_audits/#show-audit)',
                        readOnly: true,
                      })
                      .exactOptional(),
                    author_id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z.coerce
                          .bigint()
                          .pipe(z.int64())
                          .nullable()
                          .meta({
                            description:
                              'The id of the comment author. If null or omitted on create, defaults to the authenticated user. See [Author id](#author-id)',
                          }),
                      )
                      .exactOptional(),
                    body: z
                      .string()
                      .meta({ description: 'The comment string. See [Bodies](#bodies)' })
                      .exactOptional(),
                    channel_back: z
                      .string()
                      .meta({ description: 'Internal channel back identifier for the comment' })
                      .exactOptional(),
                    channel_source_id: z
                      .string()
                      .nullable()
                      .meta({ description: 'Internal channel source identifier for the comment' })
                      .exactOptional(),
                    created_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time the comment was created', readOnly: true })
                      .exactOptional(),
                    html_body: z
                      .string()
                      .meta({ description: 'The comment formatted as HTML. See [Bodies](#bodies)' })
                      .exactOptional(),
                    id: z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .meta({
                        description: 'Automatically assigned when the comment is created',
                        readOnly: true,
                      })
                      .exactOptional(),
                    metadata: z
                      .any()
                      .meta({
                        description:
                          'System information (web client, IP address, etc.) and comment flags, if any. See [Comment flags](#comment-flags)',
                        readOnly: true,
                      })
                      .exactOptional(),
                    plain_body: z
                      .string()
                      .meta({
                        description: 'The comment presented as plain text. See [Bodies](#bodies)',
                        readOnly: true,
                      })
                      .exactOptional(),
                    public: z
                      .stringbool()
                      .meta({
                        description:
                          'true if a public comment; false if an internal note. The initial value set on ticket creation persists for any additional comment unless you change it',
                      })
                      .exactOptional(),
                    translate_to: z
                      .string()
                      .nullable()
                      .meta({ description: 'The locale code to translate the comment body to.' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          '`Comment` or `VoiceComment`. The JSON object for adding voice comments to tickets is different. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets)',
                        readOnly: true,
                      })
                      .exactOptional(),
                    uploads: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'List of tokens received from [uploading files](/api-reference/ticketing/tickets/ticket-attachments/#upload-files) for comment attachments. The files are attached by creating or updating tickets with the tokens. See [Attaching files](/api-reference/ticketing/tickets/tickets/#attaching-files) in Tickets',
                      })
                      .exactOptional(),
                    via: TicketAuditViaObjectSchema.exactOptional(),
                  })
                  .meta({
                    examples: [
                      {
                        attachments: [
                          {
                            content_type: 'text/plain',
                            content_url: 'https://company.zendesk.com/attachments/crash.log',
                            file_name: 'crash.log',
                            id: 498483,
                            size: 2532,
                            thumbnails: [],
                          },
                        ],
                        author_id: 123123,
                        body: 'Thanks for your help!',
                        created_at: '2009-07-20T22:55:29Z',
                        id: 1274,
                        metadata: {
                          system: {
                            client:
                              'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_12_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/61.0.3163.100 Safari/537.36',
                            ip_address: '1.1.1.1',
                            latitude: -37.000000000001,
                            location: 'Melbourne, 07, Australia',
                            longitude: 144.0000000000002,
                          },
                          via: { channel: 'web', source: { from: {}, rel: 'web_widget', to: {} } },
                        },
                        public: true,
                        type: 'Comment',
                      },
                    ],
                  })
                  .exactOptional(),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'When this record was created', readOnly: true })
                  .exactOptional(),
                custom_fields: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.union([
                        z
                          .object({
                            id: z
                              .union([z.coerce.bigint().pipe(z.int64()), z.string()])
                              .meta({
                                description: 'The ID of the custom field',
                                examples: [27642],
                              }),
                            value: z
                              .union([
                                z.string(),
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                                z.stringbool(),
                                z.preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.string()),
                                ),
                                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                              ])
                              .meta({
                                description:
                                  'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                examples: ['745'],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'A ticket custom field value assignment' }),
                        z
                          .any()
                          .meta({
                            description:
                              'Alternative format using field ID as key, e.g. {"123": "value"}',
                          }),
                      ]),
                    ),
                  )
                  .meta({
                    description:
                      'Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\nSee [Setting custom field values](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-custom-field-values)\n',
                  })
                  .exactOptional(),
                custom_status_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .nullable()
                      .meta({
                        description:
                          'The custom ticket status id of the ticket. See [custom ticket statuses](#custom-ticket-statuses)',
                      }),
                  )
                  .exactOptional(),
                description: z
                  .string()
                  .meta({
                    description:
                      'The first comment on the ticket. When [creating a ticket](#create-ticket), use `comment` to set the description.\nSee [Description and first comment](#description-and-first-comment).\nOn create, can be set directly as an alternative to `comment`. Silently ignored on update.\n',
                  })
                  .exactOptional(),
                due_at: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({
                    description:
                      'If this is a ticket of type "task" it has a due date.  Due date format uses [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format',
                  })
                  .exactOptional(),
                email_cc_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .meta({
                    description:
                      "The ids of agents or end users currently CC'ed on the ticket. See [CCs and followers resources](https://support.zendesk.com/hc/en-us/articles/4408822451482) in the Support Help Center",
                    readOnly: true,
                  })
                  .exactOptional(),
                email_ccs: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.intersection(
                            z.object({
                              action: z.enum(['put', 'delete']).exactOptional(),
                              user_email: z.email().exactOptional(),
                              user_id: z
                                .union([z.coerce.bigint().pipe(z.int64()), z.string()])
                                .exactOptional(),
                              user_name: z.string().nullable().exactOptional(),
                            }),
                            z.object({
                              action: z.enum(['put', 'delete']).exactOptional(),
                              user_email: z.string().exactOptional(),
                              user_name: z.string().exactOptional(),
                            }),
                          ),
                        ),
                      )
                      .nullable()
                      .meta({
                        description:
                          'Write only. An array of objects that represent agent or end users email CCs to add or delete from the ticket. See [Setting email CCs](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-email-ccs). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                        writeOnly: true,
                      }),
                  )
                  .exactOptional(),
                encoded_id: z
                  .string()
                  .meta({
                    description: "An encoded string representing the ticket's unique identifier",
                    readOnly: true,
                  })
                  .exactOptional(),
                external_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'An id you can use to link Zendesk Support tickets to local records',
                  })
                  .exactOptional(),
                fields: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.union([
                        z
                          .object({
                            id: z
                              .union([z.coerce.bigint().pipe(z.int64()), z.string()])
                              .meta({
                                description: 'The ID of the custom field',
                                examples: [27642],
                              }),
                            value: z
                              .union([
                                z.string(),
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                                z.stringbool(),
                                z.preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.string()),
                                ),
                                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                              ])
                              .meta({
                                description:
                                  'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                examples: ['745'],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'A ticket custom field value assignment' }),
                        z
                          .any()
                          .meta({
                            description:
                              'Alternative format using field ID as key, e.g. {"123": "value"}',
                          }),
                      ]),
                    ),
                  )
                  .meta({
                    description:
                      'Alias for custom_fields. Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\n',
                  })
                  .exactOptional(),
                follower_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .meta({
                    description:
                      'The ids of agents currently following the ticket. Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                    readOnly: true,
                  })
                  .exactOptional(),
                followers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        action: z.enum(['put', 'delete']).exactOptional(),
                        user_email: z.email().exactOptional(),
                        user_id: z
                          .union([z.coerce.bigint().pipe(z.int64()), z.string()])
                          .exactOptional(),
                        user_name: z.string().nullable().exactOptional(),
                      }),
                    ),
                  )
                  .meta({
                    description:
                      'Write only. An array of objects that represents agent followers to add or delete from the ticket. See [Setting followers](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-followers). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                    writeOnly: true,
                  })
                  .exactOptional(),
                followup_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .meta({
                    description:
                      'The ids of the followups created from this ticket. Ids are only visible once the ticket is closed',
                    readOnly: true,
                  })
                  .exactOptional(),
                forum_topic_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description:
                      'The topic in the Zendesk Web portal this ticket originated from, if any. The Web portal is deprecated',
                  })
                  .exactOptional(),
                from_messaging_channel: z
                  .stringbool()
                  .meta({
                    description:
                      "If true, the ticket's [via type](/documentation/ticketing/reference-guides/via-object-reference/) is a messaging channel.",
                    readOnly: true,
                  })
                  .exactOptional(),
                generated_timestamp: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'A Unix timestamp that represents the most accurate reading of when this record was last updated. It is updated for all ticket updates, including system updates',
                    readOnly: true,
                  })
                  .exactOptional(),
                group_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .nullable()
                      .meta({ description: 'The group this ticket is assigned to' }),
                  )
                  .exactOptional(),
                has_incidents: z
                  .stringbool()
                  .meta({
                    description:
                      'Is true if a ticket is a problem type and has one or more incidents linked to it. Otherwise, the value is false.',
                    readOnly: true,
                  })
                  .exactOptional(),
                id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description: 'Automatically assigned when the ticket is created',
                    readOnly: true,
                  })
                  .exactOptional(),
                is_public: z
                  .stringbool()
                  .meta({
                    description: 'Is true if any comments are public, false otherwise',
                    readOnly: true,
                  })
                  .exactOptional(),
                macro_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description: 'Write only. A single macro ID to be recorded in the ticket audit',
                    writeOnly: true,
                  })
                  .exactOptional(),
                macro_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.union([z.coerce.bigint().pipe(z.int64()), z.string()])),
                  )
                  .meta({
                    description: 'Write only. List of macro IDs to be recorded in the ticket audit',
                    writeOnly: true,
                  })
                  .exactOptional(),
                metadata: z
                  .any()
                  .meta({
                    description:
                      'Write only. Metadata for the audit. In the `audit` object, the data is specified in the `custom` property of the `metadata` object. See [Setting Metadata](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-metadata)',
                    writeOnly: true,
                  })
                  .exactOptional(),
                organization_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .nullable()
                      .meta({
                        description:
                          'The organization of the requester. You can only specify the ID of an organization associated with the requester. See [Organization Memberships](/api-reference/ticketing/organizations/organization_memberships/)',
                      }),
                  )
                  .exactOptional(),
                origin_zrn: z
                  .string()
                  .meta({
                    description:
                      'Write only. The Zendesk Resource Name (ZRN) of the origin for this ticket',
                    writeOnly: true,
                  })
                  .exactOptional(),
                priority: z
                  .enum(['urgent', 'high', 'normal', 'low'])
                  .nullable()
                  .meta({ description: 'The urgency with which the ticket should be addressed' })
                  .exactOptional(),
                problem_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .nullable()
                      .meta({
                        description:
                          'For tickets of type "incident", the ID of the problem the incident is linked to',
                      }),
                  )
                  .exactOptional(),
                raw_subject: z
                  .string()
                  .meta({
                    description:
                      'The dynamic content placeholder, if present, or the "subject" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen set on create or update, overrides the `subject` field.\n',
                  })
                  .exactOptional(),
                recipient: z
                  .union([
                    z.string(),
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    ),
                    z.object({
                      email: z.email().exactOptional(),
                      name: z.string().exactOptional(),
                    }),
                  ])
                  .meta({
                    description:
                      'The original recipient e-mail address of the ticket. Notification emails for the ticket are sent from this address',
                  })
                  .exactOptional(),
                requester: z
                  .union([
                    z.string().meta({ description: 'Email address or username' }),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: 'User ID' }),
                    z
                      .object({
                        email: z
                          .email()
                          .meta({ description: "The user's primary email address" })
                          .exactOptional(),
                        locale: z
                          .string()
                          .meta({ description: 'The user\'s locale (e.g., "en-US")' })
                          .exactOptional(),
                        locale_id: z.coerce
                          .bigint()
                          .pipe(z.int64())
                          .meta({ description: "The user's locale ID" })
                          .exactOptional(),
                        name: z.string().meta({ description: "The user's name" }).exactOptional(),
                        organization_id: z.coerce
                          .bigint()
                          .pipe(z.int64())
                          .meta({ description: 'The organization ID to associate with the user' })
                          .exactOptional(),
                        role: z
                          .string()
                          .meta({
                            description: 'The user\'s role (e.g., "end-user", "agent", "admin")',
                          })
                          .exactOptional(),
                        verified: z
                          .stringbool()
                          .meta({ description: "Whether the user's email is verified" })
                          .exactOptional(),
                      })
                      .meta({ description: 'User creation attributes' }),
                  ])
                  .meta({
                    description:
                      'Write only. Alternative to requester_id for specifying the ticket requester.\n\nCan be provided as:\n- Email string: "user@example.com"\n- User ID integer: 12345\n- User object: {name: "John Doe", email: "john@example.com"}\n\nIf both requester and requester_id are provided, requester_id takes precedence.\n\nWhen creating a ticket, if the user doesn\'t exist, they may be created\nautomatically depending on account settings.\n',
                    writeOnly: true,
                  })
                  .exactOptional(),
                requester_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .nullable()
                      .meta({ description: 'The user who requested this ticket' }),
                  )
                  .exactOptional(),
                safe_update: z
                  .stringbool()
                  .meta({
                    description:
                      'Write only. Optional boolean. When true and an `updated_stamp` date is included, protects against ticket update collisions and returns a message to let you know if one occurs. See [Protecting against ticket update collisions](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#protecting-against-ticket-update-collisions). A value of false has the same effect as true. Omit the property to force the updates to not be safe',
                    writeOnly: true,
                  })
                  .exactOptional(),
                satisfaction_probability: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({
                    description: 'The predicted satisfaction probability score',
                    readOnly: true,
                  })
                  .exactOptional(),
                satisfaction_rating: z
                  .any()
                  .meta({
                    description:
                      'The satisfaction rating of the ticket, if it exists, or the state of satisfaction, "offered" or "unoffered". The value is null for plan types that don\'t support CSAT',
                    readOnly: true,
                  })
                  .exactOptional(),
                sharing_agreement_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .meta({
                    description:
                      'An array of the numeric IDs of sharing agreements. Note that this replaces any existing agreements',
                  })
                  .exactOptional(),
                sharing_agreements: z
                  .union([
                    z
                      .object({
                        custom_fields: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z
                                .object({
                                  id: z
                                    .union([z.coerce.bigint().pipe(z.int64()), z.string()])
                                    .meta({
                                      description: 'The ID of the custom field',
                                      examples: [27642],
                                    }),
                                  value: z
                                    .union([
                                      z.string(),
                                      z.preprocess(
                                        (val) =>
                                          typeof val === 'string' &&
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number(),
                                      ),
                                      z.stringbool(),
                                      z.preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.string()),
                                      ),
                                      z.preprocess(
                                        (val) => (val === 'null' ? null : val),
                                        z.null(),
                                      ),
                                    ])
                                    .meta({
                                      description:
                                        'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                      examples: ['745'],
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'A ticket custom field value assignment' }),
                            ),
                          )
                          .exactOptional(),
                        id: z.coerce
                          .bigint()
                          .pipe(z.int64())
                          .meta({ description: 'The ID of the sharing agreement' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'A sharing agreement configuration to apply to a ticket',
                      }),
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            custom_fields: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      id: z
                                        .union([z.coerce.bigint().pipe(z.int64()), z.string()])
                                        .meta({
                                          description: 'The ID of the custom field',
                                          examples: [27642],
                                        }),
                                      value: z
                                        .union([
                                          z.string(),
                                          z.preprocess(
                                            (val) =>
                                              typeof val === 'string' &&
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                val,
                                              )
                                                ? Number(val)
                                                : val,
                                            z.number(),
                                          ),
                                          z.stringbool(),
                                          z.preprocess(
                                            (val) =>
                                              val === undefined || Array.isArray(val) ? val : [val],
                                            z.array(z.string()),
                                          ),
                                          z.preprocess(
                                            (val) => (val === 'null' ? null : val),
                                            z.null(),
                                          ),
                                        ])
                                        .meta({
                                          description:
                                            'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                          examples: ['745'],
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description: 'A ticket custom field value assignment',
                                    }),
                                ),
                              )
                              .exactOptional(),
                            id: z.coerce
                              .bigint()
                              .pipe(z.int64())
                              .meta({ description: 'The ID of the sharing agreement' })
                              .exactOptional(),
                          })
                          .meta({
                            description: 'A sharing agreement configuration to apply to a ticket',
                          }),
                      ),
                    ),
                  ])
                  .meta({
                    description:
                      'Write only. Sharing agreement configuration for the ticket.\nAccepts a single object or an array of objects.\n',
                    writeOnly: true,
                  })
                  .exactOptional(),
                status: z
                  .enum(['new', 'open', 'pending', 'hold', 'solved', 'closed'])
                  .meta({
                    description:
                      "The state of the ticket.\n\nIf your account has activated custom ticket statuses, this is the ticket's\nstatus category. See [custom ticket statuses](#custom-ticket-statuses)\n",
                  })
                  .exactOptional(),
                subject: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The value of the subject field for this ticket. See [Subject](/api-reference/ticketing/tickets/tickets/#subject)\n',
                  })
                  .exactOptional(),
                submitter_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .nullable()
                      .meta({
                        description:
                          'The user who submitted the ticket. The submitter always becomes the\nauthor of the first comment on the ticket.\n\nIf not specified, defaults to the authenticated user.\n',
                      }),
                  )
                  .exactOptional(),
                support_type: z
                  .enum(['agent', 'ai_agent'])
                  .nullable()
                  .meta({ description: 'The type of support that handled the ticket' })
                  .exactOptional(),
                suspended_ticket_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description: 'Write only. The ID of the suspended ticket being recovered',
                    writeOnly: true,
                  })
                  .exactOptional(),
                suspension_type_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Write only. The suspension type ID when recovering a suspended ticket',
                    writeOnly: true,
                  })
                  .exactOptional(),
                system_metadata: z
                  .object({
                    client: z.string().exactOptional(),
                    ip_address: z.string().exactOptional(),
                  })
                  .meta({
                    description:
                      'Write only. System metadata for the ticket, typically set by internal clients',
                    writeOnly: true,
                  })
                  .exactOptional(),
                tags: z
                  .union([
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'An array of tag strings' }),
                    z.string().meta({ description: 'A single tag string' }),
                  ])
                  .meta({
                    description:
                      'The tags applied to this ticket. Unless otherwise specified, the [set tag](/api-reference/ticketing/ticket-management/tags/#set-tags) behavior is used, which overwrites and replaces existing tags',
                  })
                  .exactOptional(),
                tde_workspace: z
                  .object({
                    previous_workspace: z
                      .object({
                        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    type: z.enum(['ADD', 'CHANGE', 'DELETE']).exactOptional(),
                    workspace: z
                      .object({
                        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Write only. TDE workspace information for the ticket',
                    writeOnly: true,
                  })
                  .exactOptional(),
                ticket_form_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .nullable()
                      .meta({
                        description:
                          'Enterprise only. The id of the ticket form to render for the ticket',
                      }),
                  )
                  .exactOptional(),
                tpe_voice_comment: z
                  .object({
                    agent_id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z.coerce.bigint().pipe(z.int64()).nullable(),
                      )
                      .exactOptional(),
                    answering_machine_detection_status: z.string().nullable().exactOptional(),
                    app_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    app_name: z.string().nullable().exactOptional(),
                    author_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    call_connected_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                    call_disposition: z.string().nullable().exactOptional(),
                    call_ended_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                    call_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    call_recording_consent: z.string().nullable().exactOptional(),
                    call_recording_consent_action: z.string().nullable().exactOptional(),
                    call_recording_consent_keypress: z.string().nullable().exactOptional(),
                    call_started_at: z.iso.datetime({ offset: true }).exactOptional(),
                    call_type: z.string().nullable().exactOptional(),
                    callback_number: z.string().nullable().exactOptional(),
                    callback_requested_at: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .exactOptional(),
                    completion_status: z.string().nullable().exactOptional(),
                    connection_attempts: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    consultation_time: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    direction: z.string().exactOptional(),
                    disconnection_reason: z.string().nullable().exactOptional(),
                    dnis: z.string().nullable().exactOptional(),
                    duration: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    end_user_id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z.coerce.bigint().pipe(z.int64()).nullable(),
                      )
                      .exactOptional(),
                    end_user_location: z.string().nullable().exactOptional(),
                    exceeded_queue_time: z
                      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
                      .exactOptional(),
                    extension: z.string().nullable().exactOptional(),
                    external_id: z.string().exactOptional(),
                    from_line: z.string().exactOptional(),
                    from_line_nickname: z.string().nullable().exactOptional(),
                    hold_time: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    intent: z.string().nullable().exactOptional(),
                    ivr_destination_group_name: z.string().nullable().exactOptional(),
                    ivr_time_spent: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    language: z.string().nullable().exactOptional(),
                    line_type: z.string().exactOptional(),
                    longest_hold_time: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    number_of_holds: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    outside_business_hours: z
                      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
                      .exactOptional(),
                    overflowed_to: z.string().nullable().exactOptional(),
                    phone_name: z.string().nullable().exactOptional(),
                    public: z.stringbool().exactOptional(),
                    quality_score: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    queue_name: z.string().nullable().exactOptional(),
                    queue_time: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    recorded: z.stringbool().exactOptional(),
                    recording_time: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    recording_type: z.string().exactOptional(),
                    recording_url: z.string().nullable().exactOptional(),
                    sentiment_agent: z.string().nullable().exactOptional(),
                    sentiment_call: z.string().nullable().exactOptional(),
                    sentiment_customer: z.string().nullable().exactOptional(),
                    sentiment_trend: z.string().nullable().exactOptional(),
                    short_summary: z.string().nullable().exactOptional(),
                    summary: z.string().nullable().exactOptional(),
                    talk_time: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    time_to_answer: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    title: z.string().exactOptional(),
                    to_line: z.string().exactOptional(),
                    to_line_nickname: z.string().nullable().exactOptional(),
                    transcript: z.string().nullable().exactOptional(),
                    via_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    video_recording_url: z.string().nullable().exactOptional(),
                    voicemail: z
                      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
                      .exactOptional(),
                    voicemail_requested_at: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .exactOptional(),
                    wait_time: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Write only. A TPE voice comment for Talk Partner Edition tickets',
                    writeOnly: true,
                  })
                  .exactOptional(),
                type: z
                  .enum(['problem', 'incident', 'question', 'task'])
                  .nullable()
                  .meta({ description: 'The type of this ticket' })
                  .exactOptional(),
                updated_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'When this record last got updated. It is updated only if the update generates a [ticket event](#incremental-ticket-event-export)',
                    readOnly: true,
                  })
                  .exactOptional(),
                updated_stamp: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'Write only. Datetime of last update received from API. See the `safe_update` property',
                    writeOnly: true,
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({ description: 'The API url of this ticket', readOnly: true })
                  .exactOptional(),
                via: z
                  .object({
                    channel: z
                      .union([
                        z.string(),
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ])
                      .meta({
                        description:
                          'This tells you how the ticket or event was created. Examples: "web", "mobile", "rule", "system".\nMay be a string name or an integer channel ID.\n',
                      })
                      .exactOptional(),
                    source: z
                      .looseObject({
                        from: z
                          .object({
                            address: z.string().nullable().exactOptional(),
                            id: z
                              .preprocess(
                                (val) => (val === 'null' ? null : val),
                                z.coerce.bigint().pipe(z.int64()).nullable(),
                              )
                              .exactOptional(),
                            name: z.string().nullable().exactOptional(),
                            title: z.string().nullable().exactOptional(),
                          })
                          .exactOptional(),
                        rel: z.string().nullable().exactOptional(),
                        to: z
                          .object({
                            address: z.string().exactOptional(),
                            name: z.string().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'For some channels a source object gives more information about how or why the ticket or event was created\n',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'An object explaining how the ticket was created. See the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference)\n',
                    examples: [
                      {
                        channel: 'rule',
                        source: {
                          from: { id: 22472716, title: 'Assign to first responder' },
                          rel: 'trigger',
                          to: {},
                        },
                      },
                    ],
                    readOnly: true,
                  })
                  .exactOptional(),
                via_followup_source_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Write only. The id of a closed ticket when creating a follow-up ticket. See [Creating a follow-up ticket](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#creating-a-follow-up-ticket)',
                    writeOnly: true,
                  })
                  .exactOptional(),
                via_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Write only. For more information, see the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference/)',
                    writeOnly: true,
                  })
                  .exactOptional(),
                voice_comment: z
                  .looseObject({
                    answered_by_id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z.coerce
                          .bigint()
                          .pipe(z.int64())
                          .nullable()
                          .meta({ description: 'The agent who answered the call' }),
                      )
                      .exactOptional(),
                    call_duration: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: 'Duration of the call in seconds' })
                      .exactOptional(),
                    from: z.string().meta({ description: 'Incoming phone number' }).exactOptional(),
                    location: z
                      .string()
                      .nullable()
                      .meta({ description: 'Location of the caller' })
                      .exactOptional(),
                    recording_url: z
                      .string()
                      .nullable()
                      .meta({ description: 'URL of the recording' })
                      .exactOptional(),
                    to: z.string().meta({ description: 'Dialed phone number' }).exactOptional(),
                    transcription_text: z
                      .string()
                      .nullable()
                      .meta({ description: 'Transcription of the call' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Write only. A voice comment for Talk tickets. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets/)',
                    writeOnly: true,
                  })
                  .exactOptional(),
              })
              .meta({
                examples: [
                  {
                    assignee_id: 235323,
                    collaborator_ids: [35334, 234],
                    created_at: '2009-07-20T22:55:29Z',
                    custom_fields: [
                      { id: 27642, value: '745' },
                      { id: 27648, value: 'yes' },
                    ],
                    custom_status_id: 123,
                    description: 'The fire is very colorful.',
                    due_at: null,
                    external_id: 'ahg35h3jh',
                    follower_ids: [35334, 234],
                    from_messaging_channel: false,
                    generated_timestamp: 1304553600,
                    group_id: 98738,
                    has_incidents: false,
                    id: 35436,
                    organization_id: 509974,
                    priority: 'high',
                    problem_id: 9873764,
                    raw_subject: '{{dc.printer_on_fire}}',
                    recipient: 'support@company.com',
                    requester_id: 20978392,
                    satisfaction_rating: { comment: 'Great support!', id: 1234, score: 'good' },
                    sharing_agreement_ids: [84432],
                    status: 'open',
                    subject: 'Help, my printer is on fire!',
                    submitter_id: 76872,
                    tags: ['enterprise', 'other_tag'],
                    type: 'incident',
                    updated_at: '2011-05-05T10:38:52Z',
                    url: 'https://company.zendesk.com/api/v2/tickets/35436',
                    via: { channel: 'web' },
                  },
                ],
              }),
            z.object({
              additional_tags: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: 'An array of tags to add to the ticket' })
                .exactOptional(),
              remove_tags: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: 'An array of tags to remove from the ticket' })
                .exactOptional(),
              via_id: z.coerce
                .bigint()
                .pipe(z.union([z.literal(44n), z.literal(45n), z.literal(46n)]))
                .meta({ description: 'Required for Create Ticket operation' })
                .exactOptional(),
              voice_comment: z
                .object({
                  answered_by_id: z.coerce
                    .bigint()
                    .pipe(z.int64())
                    .meta({ description: 'The agent who answered the call' })
                    .exactOptional(),
                  call_duration: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Duration in seconds of the call' })
                    .exactOptional(),
                  from: z.string().meta({ description: 'Incoming phone number' }).exactOptional(),
                  location: z
                    .string()
                    .meta({ description: 'Location of the caller (optional)' })
                    .exactOptional(),
                  public: z
                    .stringbool()
                    .meta({ description: 'Whether the voice comment is public' })
                    .exactOptional(),
                  recording_type: z
                    .enum(['call', 'voicemail', 'ai'])
                    .meta({ description: 'Type of recording' })
                    .exactOptional(),
                  recording_url: z
                    .string()
                    .meta({ description: 'Incoming phone number' })
                    .exactOptional(),
                  started_at: z
                    .string()
                    .meta({ description: 'Timestamp of the call starting time' })
                    .exactOptional(),
                  to: z.string().meta({ description: 'Dialed phone number' }).exactOptional(),
                  transcription_text: z
                    .string()
                    .meta({ description: 'Transcription of the call (optional)' })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Ticket object that lists the values to set when the ticket is created',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/channels/whatsapp_templates',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        integration_id: z.string().exactOptional(),
        is_active: z.stringbool().exactOptional(),
        category: z.string().exactOptional(),
        language: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/:template_id/toggle',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'json',
      z.object({
        is_active: z
          .boolean()
          .meta({ description: 'Whether the template should be enabled for the account' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/channels/whatsapp_templates/languages',
    sValidator('query', z.object({ integration_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/toggle_many',
    sValidator(
      'json',
      z.object({
        is_active: z
          .boolean()
          .meta({ description: 'Whether the templates should be enabled for the account' }),
        template_ids: z
          .array(z.string())
          .meta({ description: 'The WABA (WhatsApp) identifiers of the templates to update' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_file_redactions/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', z.xor([z.any(), z.any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_redactions/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', z.xor([z.any(), z.any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/comment_redactions/:ticket_comment_id',
    sValidator('param', z.object({ ticket_comment_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        external_attachment_urls: z
          .array(z.string())
          .meta({
            description: 'Array of attachment URLs belonging to the comment to be redacted.',
          })
          .exactOptional(),
        html_body: z
          .string()
          .meta({
            description:
              'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
          })
          .exactOptional(),
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the ticket.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/countries.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/countries/:id.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects',
    sValidator('query', z.object({ include_ui_path: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/custom_objects', sValidator('json', CustomObjectsCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        include_permissions_metadata: z.stringbool().exactOptional(),
        include_ui_path: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('json', CustomObjectsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('json', AccessRuleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator('param', z.object({ custom_object_key: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator('param', z.object({ custom_object_key: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator('param', z.object({ custom_object_key: z.string(), id: z.string() })),
    sValidator('json', AccessRuleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/definitions',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('query', z.object({ include_standard_fields: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/fields',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('json', CustomObjectFieldsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), custom_object_field_key_or_id: z.string() }),
    ),
    sValidator('query', z.object({ include_standard_fields: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), custom_object_field_key_or_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), custom_object_field_key_or_id: z.string() }),
    ),
    sValidator('json', CustomObjectFieldsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/fields/reorder',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('json', CustomObjectFieldsReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/jobs',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('json', CustomObjectRecordsBulkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/limits/field_limit',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    sValidator('param', z.object({ custom_object_key: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    sValidator('param', z.object({ custom_object_key: z.string(), id: z.string() })),
    sValidator('json', PermissionPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        'filter[ids]': z.string().exactOptional(),
        'filter[external_ids]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('json', CustomObjectRecordsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
      }),
    ),
    sValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), custom_object_record_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), custom_object_record_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), custom_object_record_id: z.string() }),
    ),
    sValidator('json', CustomObjectRecordsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    sValidator('param', z.object({ custom_object_key: z.string(), record_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    sValidator('param', z.object({ custom_object_key: z.string(), record_id: z.string() })),
    sValidator(
      'form',
      z.object({
        uploaded_data: z.file().meta({ description: 'The file to upload as an attachment' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), record_id: z.string(), id: z.string() }),
    ),
    sValidator('json', CustomObjectRecordAttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), record_id: z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id/download',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), record_id: z.string(), id: z.string() }),
    ),
    sValidator('query', z.object({ inline: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/autocomplete',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        field_id: z.string().exactOptional(),
        source: z.string().exactOptional(),
        'filter[dynamic_values]': z
          .record(
            z.string(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          )
          .meta({ examples: [{ ticket_brand_id: 456, ticket_fields_123: 123 }] })
          .exactOptional(),
        requester_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        assignee_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        organization_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/count',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.union([
        CustomObjectRecordsFilteredSearchRequestBasicSchema,
        CustomObjectRecordsFilteredSearchRequestComplexSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/show_by_unique_identifier',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
      }),
    ),
    sValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
      }),
    ),
    sValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        active: z.stringbool().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('json', ObjectTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), trigger_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), trigger_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', ObjectTriggerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      z.object({ custom_object_key: z.string(), trigger_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/active',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({ sort_by: z.string().exactOptional(), sort_order: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/definitions',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/destroy_many',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/search',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/update_many',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator('json', ObjectTriggerBulkUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/custom_objects/limits/object_limit', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/custom_objects/limits/record_limit', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/custom_roles', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/custom_roles', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator('param', z.object({ custom_role_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator('param', z.object({ custom_role_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator('param', z.object({ custom_role_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_status/default',
    sValidator('json', BulkUpdateDefaultCustomStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_statuses',
    sValidator(
      'query',
      z.object({
        status_categories: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        default: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/custom_statuses', sValidator('json', CustomStatusCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator('param', z.object({ custom_status_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator('param', z.object({ custom_status_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CustomStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator('param', z.object({ custom_status_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_statuses/:custom_status_id/ticket_form_statuses',
    sValidator('param', z.object({ custom_status_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        ticket_form_status: z
          .array(
            z.object({
              ticket_form_id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The id of the ticket form', examples: [1] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_statuses/show_many',
    sValidator('query', z.object({ ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_tickets',
    sValidator(
      'query',
      z.object({
        sort_by: z
          .enum([
            'id',
            'subject',
            'deleted_at',
            'created_at',
            'updated_at',
            'status',
            'requester',
            'requester.name',
            'group',
            'assignee',
            'assignee.name',
          ])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        support_type_scope: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/:ticket_id/restore',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_tickets/destroy_many',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/restore_many',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users/:deleted_user_id',
    sValidator('param', z.object({ deleted_user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_users/:deleted_user_id',
    sValidator('param', z.object({ deleted_user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/deleted_users/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/deletion_schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/deletion_schedules',
    sValidator('json', z.object({ deletion_schedule: DeletionScheduleSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator('param', z.object({ deletion_schedule_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator('param', z.object({ deletion_schedule_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', z.object({ deletion_schedule: DeletionScheduleSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator('param', z.object({ deletion_schedule_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/dynamic_content/items', sValidator('json', DynamicContentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator('param', z.object({ dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator('param', z.object({ dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DynamicContentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator('param', z.object({ dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    sValidator('param', z.object({ dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    sValidator('param', z.object({ dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DynamicContentVariantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      z.object({
        dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()),
        dynamic_content_variant_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      z.object({
        dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()),
        dynamic_content_variant_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', DynamicContentVariantUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      z.object({
        dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()),
        dynamic_content_variant_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/create_many',
    sValidator('param', z.object({ dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DynamicContentVariantsCreateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/update_many',
    sValidator('param', z.object({ dynamic_content_item_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DynamicContentVariantsUpdateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/show_many',
    sValidator('query', z.object({ identifiers: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications',
    sValidator(
      'query',
      z.object({
        filter: z.object({
          comment_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          notification_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          ticket_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        }),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/:notification_id',
    sValidator('param', z.object({ notification_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/show_many',
    sValidator(
      'query',
      z.object({
        ids: z.string().exactOptional(),
        comment_ids: z.string().exactOptional(),
        ticket_ids: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        'type[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['email', 'phone_number'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/end_users/:user_id/identities',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        'type[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['email', 'phone_number'])),
          )
          .exactOptional(),
        brand_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    sValidator('json', EndUserIdentityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/make_primary',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/request_verification',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/group_memberships',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/group_memberships',
    sValidator('json', CreateGroupMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/group_memberships/:group_membership_id',
    sValidator('param', z.object({ group_membership_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_memberships/:group_membership_id',
    sValidator('param', z.object({ group_membership_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_memberships/assignable', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/group_memberships/create_many',
    sValidator('json', BulkCreateGroupMembershipsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_memberships/destroy_many',
    sValidator('query', z.object({ ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_slas/policies', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/group_slas/policies', sValidator('json', GroupSLAPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator('param', z.object({ group_sla_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator('param', z.object({ group_sla_policy_id: z.string() })),
    sValidator('json', GroupSLAPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator('param', z.object({ group_sla_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_slas/policies/definitions', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/group_slas/policies/reorder',
    sValidator('json', GroupSLAPolicyReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups',
    sValidator(
      'query',
      z.object({
        exclude_deleted: z.stringbool().exactOptional(),
        include: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/groups', sValidator('json', CreateGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/groups/:group_id',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/groups/:group_id',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/groups/:group_id',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships/assignable',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        role: z.string().exactOptional(),
        'role[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        permission_set: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        external_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users/count',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        role: z.string().exactOptional(),
        'role[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        permission_set: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/groups/assignable', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/groups/autocomplete',
    sValidator('query', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/available_agents',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/groups/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/groups/default', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/imports/tickets',
    sValidator('query', z.object({ archive_immediately: z.stringbool().exactOptional() })),
    sValidator('json', TicketImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/imports/tickets/create_many',
    sValidator('query', z.object({ archive_immediately: z.stringbool().exactOptional() })),
    sValidator('json', TicketBulkImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/:incremental_resource/sample',
    sValidator('param', z.object({ incremental_resource: z.string() })),
    sValidator(
      'query',
      z.object({
        start_time: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/custom_objects/:custom_object_key/cursor',
    sValidator('param', z.object({ custom_object_key: z.string() })),
    sValidator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        'filter[exclude_deleted]': z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/organizations',
    sValidator(
      'query',
      z.object({
        start_time: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/incremental/routing/attribute_values', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/incremental/routing/attributes', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/incremental/routing/instance_values', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/incremental/ticket_events',
    sValidator(
      'query',
      z.object({
        start_time: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        support_type_scope: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/ticket_metric_events',
    sValidator(
      'query',
      z.object({
        start_time: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        include_changes: z.stringbool().exactOptional(),
        exclude_deleted: z.stringbool().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets',
    sValidator(
      'query',
      z.object({
        start_time: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        support_type_scope: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets/cursor',
    sValidator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        support_type_scope: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users',
    sValidator(
      'query',
      z.object({
        start_time: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users/cursor',
    sValidator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/it_asset_management/asset_types', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/it_asset_management/asset_types',
    sValidator('json', ItamAssetTypeCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', z.object({ asset_type_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', z.object({ asset_type_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', z.object({ asset_type_id: z.string() })),
    sValidator('json', ItamAssetTypeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields',
    sValidator('param', z.object({ asset_type_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields/:asset_type_field_id',
    sValidator(
      'param',
      z.object({
        asset_type_id: z.string(),
        asset_type_field_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        'filter[ids]': z.string().exactOptional(),
        'filter[external_ids]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets',
    sValidator('json', ItamAssetCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', z.object({ asset_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', z.object({ asset_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', z.object({ asset_id: z.string() })),
    sValidator('json', ItamAssetUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets/jobs',
    sValidator('json', ItamAssetBulkJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets/search',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets/search',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.union([
        ItamAssetFilteredSearchRequestBasicSchema,
        ItamAssetFilteredSearchRequestComplexSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/fields',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/fields',
    sValidator('json', ItamAssetFieldGlobalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/fields/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/fields/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/fields/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ItamAssetFieldGlobalUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/locations',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/locations',
    sValidator('json', ItamAssetLocationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', z.object({ location_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', z.object({ location_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator('json', ItamAssetLocationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/it_asset_management/statuses', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/it_asset_management/statuses',
    sValidator('json', ItamAssetStatusCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', z.object({ status_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', z.object({ status_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', z.object({ status_id: z.string() })),
    sValidator('json', ItamAssetStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses/:job_status_id',
    sValidator('param', z.object({ job_status_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses/show_many',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/locales', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/locales/:locale_id',
    sValidator('param', z.object({ locale_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/locales/agent', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/current', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/detect_best_locale', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/public', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros',
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        access: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        group_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        only_viewable: z.stringbool().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/macros',
    sValidator('json', z.object({ macro: MacroInputSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id',
    sValidator('param', z.object({ macro_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/macros/:macro_id',
    sValidator('param', z.object({ macro_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', z.object({ macro: MacroInputSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/macros/:macro_id',
    sValidator('param', z.object({ macro_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id/apply',
    sValidator('param', z.object({ macro_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ normalize_comment: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id/attachments',
    sValidator('param', z.object({ macro_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/macros/:macro_id/attachments',
    sValidator('param', z.object({ macro_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/actions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/active',
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        access: z.string().exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        group_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/macros/attachments', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/attachments/:attachment_id',
    sValidator('param', z.object({ attachment_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/attachments/:attachment_id/content',
    sValidator('param', z.object({ attachment_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/categories', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/macros/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/macros/destroy_many',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64())),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/groups',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/most_used', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/new',
    sValidator(
      'query',
      z.object({
        macro_id: z.coerce.bigint().pipe(z.int64()),
        ticket_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/search',
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        access: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        group_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        only_viewable: z.stringbool().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        query: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/macros/update_many', sValidator('json', MacroUpdateManyInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/oauth/clients', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator('param', z.object({ oauth_client_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator('param', z.object({ oauth_client_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator('param', z.object({ oauth_client_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id/generate_secret',
    sValidator('param', z.object({ oauth_client_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/:global_client_id',
    sValidator('param', z.object({ global_client_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/token_summary',
    sValidator(
      'query',
      z.object({
        global_client_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        include_expired: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/tokens',
    sValidator(
      'query',
      z.object({
        client_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        global_client_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        all: z.stringbool().exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/tokens/:oauth_token_id',
    sValidator('param', z.object({ oauth_token_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/tokens/:oauth_token_id',
    sValidator('param', z.object({ oauth_token_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/oauth/tokens/current', (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/oauth/tokens/current', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/oauth/tokens/delete_many',
    sValidator('json', OAuthTokensDeleteManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_fields',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        resolve_dc: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organization_fields',
    sValidator('json', OrganizationFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      z.object({ organization_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      z.object({ organization_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    sValidator('json', OrganizationFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      z.object({ organization_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organization_fields/reorder',
    sValidator('json', OrganizationFieldsReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_memberships',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organization_memberships',
    sValidator('json', OrganizationMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      z.object({ organization_membership_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      z.object({ organization_membership_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organization_memberships/create_many',
    sValidator('json', OrganizationMembershipCreateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_memberships/destroy_many',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_merges/:organization_merge_id',
    sValidator('param', z.object({ organization_merge_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/organization_subscriptions', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/organization_subscriptions',
    sValidator('json', OrganizationSubscriptionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    sValidator(
      'param',
      z.object({ organization_subscription_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    sValidator(
      'param',
      z.object({ organization_subscription_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/organizations', sValidator('json', CreateOrganizationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/organizations/:organization_id',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/:organization_id',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/:organization_id',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/:organization_id/merge',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', OrganizationMergeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/merges',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/organization_memberships',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/related',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/requests',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({ sort_by: z.string().exactOptional(), sort_order: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/subscriptions',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tags',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/:organization_id/tags',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/:organization_id/tags',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/:organization_id/tags',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets/count',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        role: z.string().exactOptional(),
        'role[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        permission_set: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        external_id: z.string().exactOptional(),
        sort_by: z.enum(['id', 'name', 'created_at', 'updated_at']).exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users/count',
    sValidator('param', z.object({ organization_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        role: z.string().exactOptional(),
        'role[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        permission_set: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/autocomplete',
    sValidator(
      'query',
      z.object({
        name: z.string(),
        field_id: z.string().exactOptional(),
        source: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/count',
    sValidator(
      'query',
      z.object({
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/create_many',
    sValidator('json', CreateManyOrganizationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/create_or_update',
    sValidator('json', CreateOrUpdateOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/destroy_many',
    sValidator(
      'query',
      z.object({ ids: z.string().exactOptional(), external_ids: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/search',
    sValidator(
      'query',
      z.object({
        external_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/show_many',
    sValidator(
      'query',
      z.object({ ids: z.string().exactOptional(), external_ids: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/update_many',
    sValidator(
      'query',
      z.object({ ids: z.string().exactOptional(), external_ids: z.string().exactOptional() }),
    ),
    sValidator(
      'json',
      z.union([OrganizationBulkUpdateRequestSchema, OrganizationBatchUpdateRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/problems',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/problems/autocomplete',
    sValidator('query', z.object({ text: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        text: z.string().meta({ description: 'The text to search for' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/push_notification_devices/destroy_many',
    sValidator('json', PushNotificationDevicesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/queues', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/queues', sValidator('json', QueueRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/queues/:queue_id',
    sValidator('param', z.object({ queue_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/queues/:queue_id',
    sValidator('param', z.object({ queue_id: z.string() })),
    sValidator('json', QueueUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/queues/:queue_id',
    sValidator('param', z.object({ queue_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/queues/definitions', (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/queues/order', sValidator('json', QueuesReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/recipient_addresses',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/recipient_addresses', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator('param', z.object({ support_address_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator('param', z.object({ support_address_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator('param', z.object({ support_address_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id/verify',
    sValidator('param', z.object({ support_address_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/relationships/definitions/:target_type',
    sValidator('param', z.object({ target_type: z.string() })),
    sValidator('query', z.object({ source_type: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/remote_authentications',
    sValidator('query', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests',
    sValidator(
      'query',
      z.object({
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        status: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/requests', sValidator('json', RequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/requests/:request_id',
    sValidator('param', z.object({ request_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/requests/:request_id',
    sValidator('param', z.object({ request_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', RequestUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id/comments',
    sValidator('param', z.object({ request_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({ since: z.string().exactOptional(), role: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id/comments/:ticket_comment_id',
    sValidator(
      'param',
      z.object({
        request_id: z.coerce.bigint().pipe(z.int64()),
        ticket_comment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/ccd',
    sValidator(
      'query',
      z.object({ sort_by: z.string().exactOptional(), sort_order: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/open',
    sValidator(
      'query',
      z.object({ sort_by: z.string().exactOptional(), sort_order: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/search',
    sValidator('query', z.object({ query: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/solved',
    sValidator(
      'query',
      z.object({ sort_by: z.string().exactOptional(), sort_order: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/resource_collections',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/resource_collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator('param', z.object({ resource_collection_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator('param', z.object({ resource_collection_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator('param', z.object({ resource_collection_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/:user_id/instance_values',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/agents/:user_id/instance_values',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        attribute_value_ids: z
          .array(z.string())
          .meta({ description: 'The IDs of the attribute values to set for the agent' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/instance_values',
    sValidator(
      'query',
      z.object({
        'filter[agent_ids]': z.string(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/agents/instance_values/jobs',
    sValidator('json', BulkSkillBasedRoutingAttributeValuesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes',
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/routing/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', z.object({ attribute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', z.object({ attribute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', z.object({ attribute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values',
    sValidator('param', z.object({ attribute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/attributes/:attribute_id/values',
    sValidator('param', z.object({ attribute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', z.object({ attribute_id: z.string(), attribute_value_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', z.object({ attribute_id: z.string(), attribute_value_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', z.object({ attribute_id: z.string(), attribute_value_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', z.object({ attribute_id: z.string(), attribute_value_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/routing/attributes/definitions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/requirements/fulfilled',
    sValidator('query', z.object({ ticket_ids: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SkillBasedRoutingAttributeValueIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/satisfaction_ratings',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/satisfaction_ratings/:satisfaction_rating_id',
    sValidator('param', z.object({ satisfaction_rating_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/satisfaction_ratings/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/satisfaction_reasons', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/satisfaction_reasons/:satisfaction_reason_id',
    sValidator('param', z.object({ satisfaction_reason_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/saved_searches', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/saved_searches', sValidator('json', SavedSearchInputSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/saved_searches/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/saved_searches/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        brand_id: z.union([z.literal('all'), z.coerce.bigint().pipe(z.int64())]).exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/count',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        brand_id: z.union([z.literal('all'), z.coerce.bigint().pipe(z.int64())]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/export',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'page[after]': z.string().exactOptional(),
        'filter[type]': z.string(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/security_settings',
    sValidator('query', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sessions',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/sharing_agreements', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/sharing_agreements',
    sValidator('json', SharingAgreementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    sValidator('param', z.object({ sharing_agreement_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    sValidator('param', z.object({ sharing_agreement_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SharingAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    sValidator('param', z.object({ sharing_agreement_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/skips',
    sValidator('query', z.object({ sort_order: z.enum(['asc', 'desc']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/skips',
    sValidator('query', z.object({ sort_order: z.enum(['asc', 'desc']).exactOptional() })),
    sValidator('json', TicketSkipCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/slas/policies', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/slas/policies', sValidator('json', SLAPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator('param', z.object({ sla_policy_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator('param', z.object({ sla_policy_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SLAPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator('param', z.object({ sla_policy_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/slas/policies/definitions', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/slas/policies/reorder',
    sValidator('json', SLAPoliciesReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/suspended_tickets',
    sValidator(
      'query',
      z.object({
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/suspended_tickets/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/suspended_tickets/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/suspended_tickets/:id/recover',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/attachments', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/bulk_recover',
    sValidator('query', z.object({ ids: z.string().meta({ examples: ['1,2,3'] }) })),
    sValidator(
      'json',
      z.object({
        author: z
          .object({
            email: z
              .email()
              .meta({ description: 'Email address to identify the author' })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'User ID to set as the author of recovered tickets' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/suspended_tickets/destroy_many',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/export', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/recover_many',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tags/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/target_failures', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/target_failures/:target_failure_id',
    sValidator('param', z.object({ target_failure_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/targets', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/targets', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/targets/:target_id',
    sValidator('param', z.object({ target_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/targets/:target_id',
    sValidator('param', z.object({ target_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/targets/:target_id',
    sValidator('param', z.object({ target_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/task_list_templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/task_list_templates',
    sValidator('json', TaskListTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator('param', z.object({ task_list_template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator('param', z.object({ task_list_template_id: z.string() })),
    sValidator('json', TaskListTemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator('param', z.object({ task_list_template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id/tasks',
    sValidator('param', z.object({ task_list_template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', z.object({ task_list_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', z.object({ task_list_id: z.string() })),
    sValidator('json', TaskListInstanceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', z.object({ task_list_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items',
    sValidator('param', z.object({ task_list_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/task_lists/:task_list_id/task_items',
    sValidator('param', z.object({ task_list_id: z.string() })),
    sValidator('json', TaskItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator('param', z.object({ task_list_id: z.string(), task_item_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator('param', z.object({ task_list_id: z.string(), task_item_id: z.string() })),
    sValidator('json', TaskItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator('param', z.object({ task_list_id: z.string(), task_item_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_audits',
    sValidator(
      'query',
      z.object({
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_content_pins',
    sValidator('query', z.object({ ticket_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_content_pins',
    sValidator(
      'json',
      z.object({
        ticket_content_pin: z
          .object({
            content_id: z.string().meta({ description: 'The id of the content to pin' }),
            content_type: z.string().meta({ description: 'The type of content being pinned.' }),
            locale: z
              .string()
              .meta({
                description: 'The locale for the content pin. This is required only for articles.',
              })
              .exactOptional(),
            ticket_id: z
              .string()
              .meta({ description: 'The id of the ticket to which the content pin will be added' }),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_content_pins/:content_pin_id',
    sValidator('param', z.object({ content_pin_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields',
    sValidator(
      'query',
      z.object({
        locale: z.string().exactOptional(),
        creator: z.stringbool().exactOptional(),
        active_forms_count: z.stringbool().exactOptional(),
        only_system_fields: z.stringbool().exactOptional(),
        include_anonymous_availability: z.stringbool().exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/ticket_fields', sValidator('json', TicketFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator('param', z.object({ ticket_field_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ creator: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator('param', z.object({ ticket_field_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ creator: z.stringbool().exactOptional() })),
    sValidator('json', TicketFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator('param', z.object({ ticket_field_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ creator: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    sValidator('param', z.object({ ticket_field_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    sValidator('param', z.object({ ticket_field_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        custom_field_option: z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .meta({
              description:
                'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The display name of the option' }),
          position: z
            .int()
            .meta({
              description:
                'The position of the option in the list. Defaults to the last position when omitted on create',
            })
            .exactOptional(),
          value: z
            .string()
            .meta({
              description:
                'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
            })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    sValidator(
      'param',
      z.object({
        ticket_field_id: z.coerce.bigint().pipe(z.int64()),
        ticket_field_option_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    sValidator(
      'param',
      z.object({
        ticket_field_id: z.coerce.bigint().pipe(z.int64()),
        ticket_field_option_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/ticket_fields/count', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/ticket_fields/reorder',
    sValidator(
      'json',
      z.object({
        ticket_field_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/show_many',
    sValidator(
      'query',
      z.object({
        ids: z.string().exactOptional(),
        keys: z.string().exactOptional(),
        creator: z.stringbool().exactOptional(),
        exclude_sub_selection_options: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_form_statuses',
    sValidator(
      'query',
      z.object({
        ticket_form_id: z.string().exactOptional(),
        filter: z
          .object({
            custom_status_id: z
              .string()
              .meta({ description: 'Filter by custom status ID (comma-separated)' })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Filter by status ID (comma-separated)' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_form_statuses/show_many',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms',
    sValidator(
      'query',
      z.object({
        active: z.stringbool().exactOptional(),
        end_user_visible: z.stringbool().exactOptional(),
        fallback_to_default: z.stringbool().exactOptional(),
        form_type: z.enum(['standard', 'service_catalog', 'all']).exactOptional(),
        associated_to_brand: z.stringbool().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
        locale: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/ticket_forms', sValidator('json', TicketFormRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator('param', z.object({ ticket_form_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator('param', z.object({ ticket_form_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TicketFormUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator('param', z.object({ ticket_form_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/clone',
    sValidator('param', z.object({ ticket_form_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CloneTicketFormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator('param', z.object({ ticket_form_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator('param', z.object({ ticket_form_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateTicketFormStatusesParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator('param', z.object({ ticket_form_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TicketFormStatusesParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator('param', z.object({ ticket_form_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        id: z.array(z.string()).meta({ description: 'List of ids to delete' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    sValidator(
      'param',
      z.object({
        ticket_form_id: z.coerce.bigint().pipe(z.int64()),
        ticket_form_status_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ticket_form_status: z.object({
          _destroy: z
            .string()
            .meta({ description: 'Set to `"1"` to delete the association.' })
            .exactOptional(),
          custom_status_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    sValidator(
      'param',
      z.object({
        ticket_form_id: z.coerce.bigint().pipe(z.int64()),
        ticket_form_status_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/reorder',
    sValidator('json', ReorderTicketFormsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms/show_many',
    sValidator(
      'query',
      z.object({
        ids: z.string(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
        active: z.stringbool().exactOptional(),
        end_user_visible: z.stringbool().exactOptional(),
        fallback_to_default: z.stringbool().exactOptional(),
        associated_to_brand: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics/:ticket_metric_id',
    sValidator('param', z.object({ ticket_metric_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets',
    sValidator(
      'query',
      z.object({
        external_id: z.string().exactOptional(),
        sort_by: z
          .enum([
            'id',
            'subject',
            'deleted_at',
            'created_at',
            'updated_at',
            'status',
            'requester',
            'requester.name',
            'group',
            'assignee',
            'assignee.name',
          ])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        support_type_scope: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets',
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator('json', TicketCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        reduced_payload_size: z.stringbool().exactOptional(),
        remove_duplicate_fields: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TicketUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
        filter_events: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id',
    sValidator(
      'param',
      z.object({
        ticket_id: z.coerce.bigint().pipe(z.int64()),
        ticket_audit_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id/make_private',
    sValidator(
      'param',
      z.object({
        ticket_id: z.coerce.bigint().pipe(z.int64()),
        ticket_audit_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/count',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/collaborators',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        include_inline_images: z.stringbool().exactOptional(),
        include: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        sort: z.enum(['created_at', '-created_at']).exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:comment_id/attachments/:attachment_id/redact',
    sValidator(
      'param',
      z.object({
        ticket_id: z.coerce.bigint().pipe(z.int64()),
        comment_id: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/make_private',
    sValidator(
      'param',
      z.object({
        ticket_id: z.coerce.bigint().pipe(z.int64()),
        ticket_comment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/redact',
    sValidator(
      'param',
      z.object({
        ticket_id: z.coerce.bigint().pipe(z.int64()),
        ticket_comment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'json',
      z.object({
        text: z
          .string()
          .meta({ description: 'The word or string to permanently redact from the comment' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments/count',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/conversation_log',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/email_ccs',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/followers',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/group_slas/policy_metrics',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/incidents',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/macros/:macro_id/apply',
    sValidator(
      'param',
      z.object({
        macro_id: z.coerce.bigint().pipe(z.int64()),
        ticket_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ normalize_comment: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/mark_as_spam',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/merge',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TicketMergeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/metric_events',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/metrics',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/parent_ticket_tasks',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/related',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/satisfaction_rating',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SatisfactionRatingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/skips',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ sort_order: z.enum(['asc', 'desc']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/slas/policy_metrics',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ tags: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/subticket',
    sValidator(
      'param',
      z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()), task_item_id: z.string() }),
    ),
    sValidator('json', SubticketCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    sValidator(
      'param',
      z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()), task_item_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    sValidator(
      'param',
      z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()), task_item_id: z.string() }),
    ),
    sValidator('json', TaskObjectLinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links/:task_object_link_id',
    sValidator(
      'param',
      z.object({
        ticket_id: z.coerce.bigint().pipe(z.int64()),
        task_item_id: z.string(),
        task_object_link_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_lists',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_lists',
    sValidator('param', z.object({ ticket_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TaskListCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/autocomplete',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        support_type_scope: z.string().exactOptional(),
        field_id: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/count', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/tickets/create_many', sValidator('json', TicketsCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/tickets/destroy_many',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/mark_many_as_spam',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/messaging/conversations/:conversation_id/ticket',
    sValidator(
      'param',
      z.object({ conversation_id: z.string().meta({ examples: ['f82db38d3dbf67fe2d1e1233'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/recent', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tickets/show_many',
    sValidator('query', z.object({ ids: z.string(), include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/update_many',
    sValidator('query', z.object({ ids: z.string().exactOptional() })),
    sValidator('json', TicketsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z.string().exactOptional(),
            before: z.string().exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        sort: z
          .enum([
            'position',
            '-position',
            'name',
            '-name',
            'created_at',
            '-created_at',
            'updated_at',
            '-updated_at',
          ])
          .exactOptional(),
        include: z.literal('rule_counts').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/trigger_categories',
    sValidator(
      'json',
      z.object({
        trigger_category: z
          .object({
            name: z.string(),
            position: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator('param', z.object({ trigger_category_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator('param', z.object({ trigger_category_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator('param', z.object({ trigger_category_id: z.string() })),
    sValidator(
      'json',
      z.object({ trigger_category: TriggerCategoryRequestSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/trigger_categories/jobs', sValidator('json', BatchJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers',
    sValidator(
      'query',
      z.object({
        active: z.stringbool().exactOptional(),
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        category_id: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/triggers', sValidator('json', TriggerWithCategoryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers/:trigger_id',
    sValidator('param', z.object({ trigger_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/triggers/:trigger_id',
    sValidator('param', z.object({ trigger_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TriggerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/triggers/:trigger_id',
    sValidator('param', z.object({ trigger_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions',
    sValidator('param', z.object({ trigger_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions/:trigger_revision_id',
    sValidator(
      'param',
      z.object({
        trigger_id: z.coerce.bigint().pipe(z.int64()),
        trigger_revision_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/active',
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        category_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/triggers/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/triggers/destroy_many',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/triggers/limits', (c) => { throw new Error('Not implemented') })
  .put('/api/v2/triggers/reorder', sValidator('json', TriggerReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers/search',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/triggers/update_many',
    sValidator('json', TriggerBulkUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/triggers/validate',
    sValidator(
      'json',
      z.object({
        fail_on_validate: z
          .boolean()
          .meta({
            description:
              'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
          })
          .exactOptional(),
        trigger: TriggerObjectSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/uploads', sValidator('query', z.object({ filename: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/uploads/:token', sValidator('param', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/user_fields',
    sValidator(
      'query',
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        resolve_dc: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/user_fields', sValidator('json', UserFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      z.object({ user_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      z.object({ user_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    sValidator('json', UserFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      z.object({ user_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options',
    sValidator(
      'param',
      z.object({ user_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/user_fields/:user_field_id/options',
    sValidator(
      'param',
      z.object({ user_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    sValidator('json', UserFieldOptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    sValidator(
      'param',
      z.object({
        user_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]),
        user_field_option_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    sValidator(
      'param',
      z.object({
        user_field_id: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]),
        user_field_option_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/user_fields/reorder', sValidator('json', UserFieldsReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/user_fields/show_many',
    sValidator('query', z.object({ keys: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users',
    sValidator(
      'query',
      z.object({
        role: z.string().exactOptional(),
        'role[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        permission_set: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        external_id: z.string().exactOptional(),
        include: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
        brand_id: z.union([z.literal('all'), z.coerce.bigint().pipe(z.int64())]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/users', sValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/users/:user_id',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UserUpdateWithSeparationRequestSchema),
    sValidator(
      'form',
      z.object({}).meta({ description: 'Form data for file uploads (e.g., user photo)' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents/:brand_agent_id',
    sValidator(
      'param',
      z.object({ user_id: z.coerce.bigint().pipe(z.int64()), brand_agent_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/clone',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UserCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/compliance_deletion_statuses',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ application: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/entitlements/full',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/group_memberships',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        include: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/group_memberships',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateUserGroupMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        group_membership_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        group_membership_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id/make_default',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        group_membership_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/groups',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        exclude_deleted: z.stringbool().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/groups/count',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'agent_forwarding',
                'any_channel',
                'email',
                'facebook',
                'foreign',
                'messaging',
                'microsoft',
                'phone_number',
                'sdk',
                'twitter',
              ]),
            ),
          )
          .exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/identities',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    sValidator('json', UserIdentityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', UserIdentityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/make_primary',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/request_verification',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/verify',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        user_identity_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/merge',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        user: z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the selected destination user' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/move_references',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UserMoveReferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/organization_memberships',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UserOrganizationMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        organization_membership_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        organization_membership_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id/make_default',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        organization_membership_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_subscriptions',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.stringbool().exactOptional(),
        include_item_cursors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/organizations/:organization_id',
    sValidator(
      'param',
      z.object({
        organization_id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organizations/:organization_id/make_default',
    sValidator(
      'param',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        organization_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations/count',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/password',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ brand_id: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/password',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/password/requirements',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/related',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/requests',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions/:session_id',
    sValidator(
      'param',
      z.object({
        session_id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions/:session_id',
    sValidator(
      'param',
      z.object({
        session_id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/skips',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ sort_order: z.enum(['asc', 'desc']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/suspension',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/suspension',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SuspensionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/suspension',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SuspensionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/suspension',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tags',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/tags',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/tags',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/tags',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned/count',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd/count',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/followed',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        sort_by: z
          .enum([
            'id',
            'subject',
            'deleted_at',
            'created_at',
            'updated_at',
            'status',
            'requester',
            'requester.name',
            'group',
            'assignee',
            'assignee.name',
          ])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        exclude_archived: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/requested',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        sort_by: z
          .enum([
            'id',
            'subject',
            'deleted_at',
            'created_at',
            'updated_at',
            'status',
            'requester',
            'requester.name',
            'group',
            'assignee',
            'assignee.name',
          ])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        include: z.string().exactOptional(),
        exclude_archived: z.stringbool().exactOptional(),
        exclude_count: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/autocomplete',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        filter: z.enum(['assignable', 'requester']).exactOptional(),
        field_id: z.string().exactOptional(),
        source: z.string().exactOptional(),
        include: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        brand_id: z.union([z.literal('all'), z.coerce.bigint().pipe(z.int64())]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/autocomplete',
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        brand_id: z
          .xor([
            z.literal('all'),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .meta({
            description:
              'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
          })
          .exactOptional(),
        field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Field ID for lookup relationship autocomplete' })
          .exactOptional(),
        filter: z
          .xor([
            z.enum(['assignable', 'requester']),
            z.object({ dynamic_values: z.object({}).exactOptional() }),
          ])
          .meta({ description: 'Filter to apply (assignable, requester, or dynamic_values)' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name to search for the user', examples: ['gil'] })
          .exactOptional(),
        phone: z
          .string()
          .meta({ description: 'The phone number to search for the user' })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'Source for lookup relationship autocomplete' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/count',
    sValidator(
      'query',
      z.object({
        role: z.string().exactOptional(),
        'role[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        permission_set: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        brand_id: z.union([z.literal('all'), z.coerce.bigint().pipe(z.int64())]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/users/create_many', sValidator('json', UsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v2/users/create_or_update', sValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v2/users/create_or_update_many', sValidator('json', UsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/users/destroy_many',
    sValidator(
      'query',
      z.object({
        ids: z.string().exactOptional(),
        external_ids: z.string().exactOptional(),
        brand_id: z.union([z.literal('0'), z.coerce.bigint().pipe(z.int64())]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/logout_many',
    sValidator('query', z.object({ ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/me',
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v2/users/me/logout', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/oauth/clients', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/session', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/session/renew', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/settings', (c) => { throw new Error('Not implemented') })
  .put('/api/v2/users/me/settings', sValidator('json', UserSettingsUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v2/users/request_create', sValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/users/search',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        brand_id: z.union([z.literal('all'), z.coerce.bigint().pipe(z.int64())]).exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/show_many',
    sValidator(
      'query',
      z.object({
        ids: z.string().exactOptional(),
        external_ids: z.string().exactOptional(),
        include_deleted: z.stringbool().exactOptional(),
        brand_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/update_many',
    sValidator(
      'query',
      z.object({
        ids: z.string().exactOptional(),
        external_ids: z.string().exactOptional(),
        brand_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    sValidator('json', z.xor([UserUpdateRequestSchema, UsersRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views',
    sValidator(
      'query',
      z.object({
        access: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        group_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/views', sValidator('json', ViewRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      z.object({
        view_id: z.union([
          z.coerce.bigint().pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      z.object({
        view_id: z.union([
          z.coerce.bigint().pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    sValidator('json', ViewUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      z.object({
        view_id: z.union([
          z.coerce.bigint().pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/count',
    sValidator(
      'param',
      z.object({
        view_id: z.union([
          z.coerce.bigint().pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/execute',
    sValidator(
      'param',
      z.object({
        view_id: z.union([
          z.coerce.bigint().pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        group_by: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/export',
    sValidator('param', z.object({ view_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/tickets',
    sValidator(
      'param',
      z.object({
        view_id: z.union([
          z.coerce.bigint().pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({ sort_by: z.string().exactOptional(), sort_order: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/active',
    sValidator(
      'query',
      z.object({
        access: z.string().exactOptional(),
        group_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/views/compact', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/count_many', sValidator('query', z.object({ ids: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/views/destroy_many',
    sValidator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/views/preview',
    sValidator(
      'query',
      z.object({
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        include: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ViewPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/views/preview/count', sValidator('json', ViewPreviewCountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/views/search',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        access: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        group_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/show_many',
    sValidator('query', z.object({ ids: z.string(), active: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/views/update_many', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/workspaces',
    sValidator('json', z.object({ workspace: WorkspaceInputSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/workspaces/:workspace_id',
    sValidator('param', z.object({ workspace_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/workspaces/:workspace_id',
    sValidator('param', z.object({ workspace_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', z.object({ workspace: WorkspaceInputSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/:workspace_id',
    sValidator('param', z.object({ workspace_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/destroy_many',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64())),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/workspaces/reorder',
    sValidator('json', z.object({ ids: z.array(z.number()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
