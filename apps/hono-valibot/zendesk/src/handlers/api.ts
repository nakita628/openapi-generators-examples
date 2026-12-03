import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        target_type: v.string(),
        target_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        field_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        source_type: v.string(),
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
    sValidator('query', v.partial(v.object({ authenticity_token: v.string() }))),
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
      v.pipe(
        v.object({
          account: v.pipe(
            v.pipe(
              v.object({
                _zd_choose_shard_udupi: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description(
                      'Preferred database shard for the new account. Formerly read by `Zendesk::Accounts::Initializer` on the Classic creation path, which PLATOPS-1372 removed; the value is now accepted and forwarded verbatim, and whether the account service honours it is outside this repository.',
                    ),
                  ),
                ),
                currency: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('Currency code for the account.')),
                ),
                employee_service_suite_trial: v.optional(
                  v.pipe(
                    v.union([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        ),
                      ),
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ]),
                    v.description(
                      'Provisions an Employee Service Suite trial (a professional-plan `employee_service_suite` SKU expiring in 14 days) with `account.account_type` set to `pre_spp`. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`). Takes effect only when `zendesk_suite_trial` is not set, which is evaluated first.',
                    ),
                  ),
                ),
                google_apps_domain: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Google Workspace domain to associate with the account. Must not already be routed to another account and must not be `gmail.com`; either returns `409 Conflict`.',
                    ),
                  ),
                ),
                help_desk_size: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "Free-form description of the expected number of agents, for example `Small Team`, `1-9` or `Large group`. Surfaced verbatim as `company_size` in the signup tracking properties (`Account::Tracking`); any categorisation happens downstream of this repository. Not enforced by this controller's own gates; `Account` validates its presence on create, but the record is created by the account service, out of process. `null` and omission are indistinguishable here.",
                    ),
                  ),
                ),
                language: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Locale for the new account, for example `ja`. Copied to `account.locale` before the payload is forwarded.',
                    ),
                  ),
                ),
                multiproduct: v.optional(
                  v.pipe(
                    v.union([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        ),
                      ),
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ]),
                    v.description(
                      "Legacy switch for the account's product configuration. PLATOPS-1372 removed the multiproduct branch and the legacy Classic fallback from `create`, so this controller no longer reads the value and it has no effect on which service handles the request. It is still accepted by the parameter gate and forwarded verbatim to the account service like every other permitted property; whether it affects provisioning is decided by the account service, outside this repository. The value the account service returns is echoed back as `account.multiproduct` in the response body.",
                    ),
                  ),
                ),
                name: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The name of the account. Not enforced by this controller's own gates; accepted and forwarded to the account service, which decides whether it is required. `null` and omission are indistinguishable here.",
                    ),
                  ),
                ),
                remote_authentication: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.union([
                          TrialAccountRemoteAuthenticationInputSchema,
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(v.object({})),
                          ),
                        ]),
                      ),
                    ),
                    v.description(
                      'Single sign-on configuration for the new account. Accepted and forwarded to the account service verbatim; this controller does not read it.',
                    ),
                  ),
                ),
                remote_login_url: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Remote login URL for the account. Distinct from `remote_authentication.remote_login_url`; both are accepted and forwarded.',
                    ),
                  ),
                ),
                source: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Provisioning channel this signup came from. Also copied into `trial_extras.source` when present.',
                    ),
                  ),
                ),
                subdomain: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description(
                    'The subdomain to provision, and the only place this controller looks for it. Must match `^[a-z0-9][a-z0-9-]{1,}[a-z0-9]$` (`SUBDOMAIN_PATTERN`, lib/vars.rb), must not start with `xn--`, and must be neither taken nor reserved; the value is trimmed of surrounding whitespace before those checks run. A missing, blank, invalid, reserved or taken subdomain returns `409 Conflict` with a `success: false` body rather than a validation error. Note that a successful request locks the subdomain in the shared cache for 60 seconds *before* the account is created, so retrying a request that failed with a `422` returns a `409` until the lock expires.',
                  ),
                ),
                suite_trial: v.optional(
                  v.pipe(
                    v.union([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        ),
                      ),
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ]),
                    v.description(
                      'Provisions a `suite` trial SKU instead of the default `support` SKU. Also copied into `trial_extras.suite_trial` when present. Declared as a boolean in the parameter gate, which also accepts and coerces the string and integer spellings `"true"`, `"1"`, `"on"`, `1`, `"false"`, `"0"` and `0`.',
                    ),
                  ),
                ),
                utc_offset: v.optional(
                  v.pipe(
                    v.union([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                      v.string(),
                    ]),
                    v.description(
                      'Time zone for the new account, given either as a UTC offset (for example `7` or `"7"`) or as an ActiveSupport time zone name. Resolved by `Account::Localization.utc_to_tz` into `account.time_zone`; an unrecognised, empty or `null` value falls back to `Eastern Time (US & Canada)`.',
                    ),
                  ),
                ),
                zendesk_suite_trial: v.optional(
                  v.pipe(
                    v.union([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        ),
                      ),
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ]),
                    v.description(
                      'Provisions a Zendesk Suite trial (a professional-plan `zendesk_suite` SKU expiring in 14 days) rather than the default SKU. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`); every other value is ignored. Evaluated before `employee_service_suite_trial`.',
                    ),
                  ),
                ),
              }),
              v.description(
                'Attributes of the trial account to provision. Corresponds to `Api::V2::AccountsController::ACCOUNT_PARAMETER`.',
              ),
            ),
            v.description('Attributes of the account to provision.'),
          ),
          address: v.pipe(
            v.pipe(
              v.object({
                city: v.optional(v.pipe(v.nullable(v.string()), v.description('City.'))),
                phone: v.pipe(
                  v.union([
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                  ]),
                  v.description(
                    'Contact phone number. A missing or blank value returns `422 Unprocessable Entity` with "Address phone can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`). No format is enforced.',
                  ),
                ),
                province: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('State, province or region.')),
                ),
                street: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('Street address.')),
                ),
                zip: v.optional(v.pipe(v.nullable(v.string()), v.description('Postal code.'))),
              }),
              v.description(
                'Contact address for the trial account. Corresponds to `Api::V2::AccountsController::ADDRESS_PARAMETER`.',
              ),
            ),
            v.description('Contact address of the account. Only `phone` is required.'),
          ),
          agents: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrialAccountAgentInputSchema),
                  ),
                ),
              ),
              v.description(
                'Additional agents to invite into the new account. Forwarded to the account creator; this controller does not read the value.',
              ),
            ),
          ),
          force_pod_id: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Pins the new account to a specific pod. When present it is forwarded as `pod_id` to the account creator.',
              ),
            ),
          ),
          owner: v.pipe(
            v.pipe(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description(
                    "The owner's email address. A malformed address returns `422 Unprocessable Entity` (`Zendesk::Accounts::CreationParamsValidator#valid_owner_email`).",
                  ),
                ),
                is_verified: v.optional(
                  v.pipe(
                    v.union([
                      v.nullable(v.string()),
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ]),
                    v.description(
                      "Marks the owner's email as already verified. Only the values `1` and `true` (in their string, boolean or integer spellings) count as verified; the controller normalises whatever is supplied to a boolean before forwarding it, so any other value, `null`, and omitting the property, mean unverified.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description(
                    'The owner\'s full name. A missing or blank value returns `422 Unprocessable Entity` with "Owner name can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`).',
                  ),
                ),
                password: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Initial password for the owner. When omitted the owner is created without one and is expected to set it through the owner verification link returned in the response.',
                    ),
                  ),
                ),
              }),
              v.description(
                'Attributes of the owner to create alongside the trial account. Corresponds to `Api::V2::AccountsController::OWNER_PARAMETER`.',
              ),
            ),
            v.description('Attributes of the account owner to create.'),
          ),
          partner: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    TrialAccountPartnerInputSchema,
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(v.object({})),
                    ),
                  ]),
                ),
              ),
              v.description(
                'Reseller/partner attribution for the account. Accepted and forwarded to the account service verbatim; this controller does not read it. The `partner_name`/`partner_url` account settings these historically became were written on the Classic creation path, removed by PLATOPS-1372.',
              ),
            ),
          ),
          trial_extras: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(v.any()),
              ),
              v.description(
                'Free-form bag of trial metadata. Every value is coerced to a string, and the controller then injects `confirm_origin`, `creation_channel`, `original_remote_ip`, `region`, and copies `account.source` and `account.suite_trial` into it (`AccountsController#account_creation_params_trial_extras`). Declared as `Parameters.anything`, so a non-object value passes the parameter gate but then fails when the controller iterates it.',
              ),
            ),
          ),
        }),
        v.description(
          'Payload for provisioning a trial account through the reseller API. This controller does not filter the payload down before use: after the parameter gate it forwards the whole request body verbatim to the account creator, adding `skus`, `pod_id` and the derived `account.time_zone`, `account.locale`, `account.account_type` and `owner.is_verified`. Every request goes to `api/services/accounts` on the account service, with the SKU chosen by `account.zendesk_suite_trial` and `account.employee_service_suite_trial`; the multiproduct branch and the legacy Classic fallback that PLATOPS-1372 removed were the only alternatives. All requests merge a `trial_extras` bag into the payload. Unknown keys are stripped before the request is forwarded.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/available',
    sValidator('query', v.object({ subdomain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities',
    sValidator(
      'query',
      v.partial(
        v.object({
          since: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          sort: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          include: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities/:activity_id',
    sValidator(
      'param',
      v.object({
        activity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/activities/count', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/any_channel/channelback/report_error', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/any_channel/push', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/any_channel/validate_token', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/api_tokens',
    sValidator(
      'query',
      v.partial(
        v.object({
          include_users: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/api_tokens', sValidator('json', CreateApiTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/api_tokens/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdateApiTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/api_tokens/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval_clarification_flow_messages',
    sValidator(
      'json',
      v.object({
        approval_request_id: v.pipe(
          v.string(),
          v.description('The id of the approval request to add the message to'),
          v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('The content of the message'),
          v.metadata({ examples: ['Can you clarify the budget line?'] }),
        ),
        raw: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Slack rich-text blocks for the message. Only used when `via` is `SLACK`',
            ),
          ),
        ),
        via: v.optional(
          v.pipe(
            v.nullable(v.picklist(['SUPPORT', 'SLACK', ''])),
            v.description(
              'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_clarification_flow_messages/:approval_request_id',
    sValidator('param', v.object({ approval_request_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_requests',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[status]': v.string(),
          'filter[assignee_user_id]': v.string(),
          'filter[assignee_group_id]': v.string(),
          before_cursor: v.string(),
          after_cursor: v.string(),
          include: v.string(),
        }),
      ),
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
    sValidator('param', v.object({ workflow_instance_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id/decision',
    sValidator('param', v.object({ workflow_instance_id: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.object({
        notes: v.optional(
          v.pipe(v.string(), v.description('Optional notes to record with the decision')),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/withdraw',
    sValidator('param', v.object({ workflow_instance_id: v.string() })),
    sValidator(
      'json',
      v.object({
        withdrawn_reason: v.pipe(
          v.string(),
          v.description('Reason provided for withdrawing the approval request(s)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/attachments/:attachment_id',
    sValidator(
      'param',
      v.object({
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/attachments/:attachment_id',
    sValidator(
      'param',
      v.object({
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/attachments/:attachment_id',
    sValidator(
      'param',
      v.object({
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/audit_logs',
    sValidator(
      'query',
      v.partial(
        v.object({
          'ids[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          'filter[source_type]': v.string(),
          'filter[source_id]': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'filter[actor_id]': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'filter[ip_address]': v.string(),
          'filter[created_at]': v.string(),
          'filter[action]': v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          sort: v.string(),
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/audit_logs/:audit_log_id',
    sValidator(
      'param',
      v.object({
        audit_log_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/audit_logs/export',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[source_type]': v.string(),
          'filter[source_id]': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'filter[actor_id]': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'filter[ip_address]': v.string(),
          'filter[created_at]': v.string(),
          'filter[action]': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/autocomplete/tags',
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/autocomplete/tags',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({ name: v.pipe(v.string(), v.description('A substring of a tag to search for')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/automations', sValidator('json', AutomationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/automations/:automation_id',
    sValidator(
      'param',
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/automations/:automation_id',
    sValidator(
      'param',
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AutomationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/automations/:automation_id',
    sValidator(
      'param',
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/automations/active', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/automations/destroy_many',
    sValidator(
      'query',
      v.partial(
        v.object({
          ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations/search',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        include: v.optional(v.string()),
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
    sValidator(
      'param',
      v.object({
        bookmark_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brand_agents',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/brand_agents', sValidator('json', BrandAgentCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/brand_agents/:brand_agent_id',
    sValidator('param', v.object({ brand_agent_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brand_agents/:brand_agent_id',
    sValidator('param', v.object({ brand_agent_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Traditional offset pagination page number (marked internal-only because only supported for internal/bime requests, not general public API usage)',
              ),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          assignable_from: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          include_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include: v.literal('permissions'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/brands', sValidator('json', BrandCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/brands/:brand_id',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', BrandUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brands/:brand_id',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/agents',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/check_host_mapping',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id/logo',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        'brand[logo][uploaded_data]': v.pipe(v.file(), v.description('Brand logo image file')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brands/:brand_id/logo',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', BrandUserMigrationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
        status: v.optional(
          v.picklist(['not_started', 'in_progress', 'failed', 'conflicted', 'completed', 'all']),
          'not_started',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/inconsistent',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/migrate_many',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
      }),
    ),
    sValidator('json', BrandUserMigrationBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/preview_many',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
      }),
    ),
    sValidator('json', BrandUserMigrationBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/validations',
    sValidator(
      'param',
      v.object({
        brand_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/check_host_mapping',
    sValidator('query', v.object({ host_mapping: v.string(), subdomain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/channels/twitter/monitored_twitter_handles', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/channels/twitter/monitored_twitter_handles/:monitored_twitter_handle_id',
    sValidator(
      'param',
      v.object({
        monitored_twitter_handle_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/channels/twitter/tickets', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/channels/twitter/tickets/:comment_id/statuses',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/tickets/:ticket_id/display',
    sValidator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/users/:user_id/display',
    sValidator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/tickets',
    sValidator('json', TicketCreateVoicemailTicketRequestSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          display_to_agent: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Optional value such as the ID of the agent that will see the newly created ticket.',
            ),
          ),
          ticket: v.pipe(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    additional_collaborators: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.union([
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                                v.description('User ID'),
                              ),
                              v.pipe(
                                v.string(),
                                v.description('Email address or user ID as a string'),
                              ),
                              v.pipe(
                                v.looseObject({
                                  email: v.pipe(v.string(), v.email()),
                                  name: v.optional(v.string()),
                                }),
                                v.description('User with name and email'),
                              ),
                            ]),
                            v.description(
                              'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                            ),
                            v.metadata({
                              examples: [{ email: 'someone@example.com', name: 'Someone Special' }],
                            }),
                          ),
                        ),
                      ),
                      v.description(
                        'Write only. An array of numeric IDs, emails, or objects containing name and email properties. See [Setting Collaborators](/api-reference/ticketing/tickets/tickets/#setting-collaborators). An email notification is sent to them when the ticket is updated',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    allow_attachments: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'Permission for agents to add add attachments to a comment. Defaults to true',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    allow_channelback: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'Is false if channelback is disabled, true otherwise. Only applicable for channels framework ticket',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    assignee_email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description(
                        'Write only. The email address of the agent to assign the ticket to',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    assignee_id: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description('The agent currently assigned to the ticket'),
                    ),
                    attribute_value_ids: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        'Write only. An array of the IDs of attribute values to be associated with the ticket',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    brand_id: v.pipe(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.string(),
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.null(),
                        ),
                      ]),
                      v.description(
                        'The id of the brand this ticket is associated with. See [Setting up multiple brands](https://support.zendesk.com/hc/en-us/articles/4408829476378)',
                      ),
                    ),
                    collaborator_ids: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description("The ids of users currently CC'ed on the ticket"),
                    ),
                    collaborators: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.union([
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                                v.description('User ID'),
                              ),
                              v.pipe(
                                v.string(),
                                v.description('Email address or user ID as a string'),
                              ),
                              v.pipe(
                                v.looseObject({
                                  email: v.pipe(v.string(), v.email()),
                                  name: v.optional(v.string()),
                                }),
                                v.description('User with name and email'),
                              ),
                            ]),
                            v.description(
                              'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                            ),
                            v.metadata({
                              examples: [{ email: 'someone@example.com', name: 'Someone Special' }],
                            }),
                          ),
                        ),
                      ),
                      v.description(
                        "Write only. Users to add as cc's when creating a ticket. See [Setting Collaborators](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-collaborators)",
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    comment: v.pipe(
                      v.partial(
                        v.object({
                          add_short_url: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description('Internal flag for adding short URLs to the comment'),
                          ),
                          attachments: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.intersect([
                                    v.partial(
                                      v.object({
                                        content_type: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The content type of the image. Example value: "image/png"',
                                          ),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        content_url: v.pipe(
                                          v.string(),
                                          v.description(
                                            'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                                          ),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        deleted: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                          v.description('If true, the attachment has been deleted'),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        file_name: v.pipe(
                                          v.string(),
                                          v.description('The name of the image file'),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        height: v.pipe(
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === 'null' ? null : input,
                                            ),
                                            v.nullable(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({ type: 'integer' }),
                                                v.transform((input) => Number(input)),
                                                v.number(),
                                                v.safeInteger(),
                                              ),
                                            ),
                                          ),
                                          v.description(
                                            'The height of the image file in pixels. If height is unknown, returns null',
                                          ),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        id: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?\d+$/),
                                            v.transform((input) => BigInt(input)),
                                            v.minValue(-9223372036854775808n),
                                            v.maxValue(9223372036854775807n),
                                          ),
                                          v.description('Automatically assigned when created'),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        inline: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                          v.description(
                                            "If true, the attachment is excluded from the attachment list and the attachment's URL\ncan be referenced within the comment of a ticket. Default is false\n",
                                          ),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        malware_access_override: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                          v.description(
                                            "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment.",
                                          ),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        malware_scan_result: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                                          ),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        mapped_content_url: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The URL the attachment image file has been mapped to',
                                          ),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        size: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer' }),
                                            v.transform((input) => Number(input)),
                                            v.number(),
                                            v.safeInteger(),
                                          ),
                                          v.description('The size of the image file in bytes'),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        url: v.pipe(
                                          v.string(),
                                          v.description('A URL to access the attachment details'),
                                          v.metadata({ readOnly: true }),
                                        ),
                                        width: v.pipe(
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === 'null' ? null : input,
                                            ),
                                            v.nullable(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({ type: 'integer' }),
                                                v.transform((input) => Number(input)),
                                                v.number(),
                                                v.safeInteger(),
                                              ),
                                            ),
                                          ),
                                          v.description(
                                            'The width of the image file in pixels. If width is unknown, returns null',
                                          ),
                                          v.metadata({ readOnly: true }),
                                        ),
                                      }),
                                    ),
                                    v.partial(
                                      v.object({
                                        thumbnails: v.pipe(
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  content_type: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'The content type of the image. Example value: "image/png"',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  content_url: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  deleted: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(
                                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                      ),
                                                      v.transform((input) =>
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
                                                      ),
                                                    ),
                                                    v.description(
                                                      'If true, the attachment has been deleted',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  file_name: v.pipe(
                                                    v.string(),
                                                    v.description('The name of the image file'),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  height: v.pipe(
                                                    v.pipe(
                                                      v.unknown(),
                                                      v.transform((input) =>
                                                        input === 'null' ? null : input,
                                                      ),
                                                      v.nullable(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                          v.metadata({ type: 'integer' }),
                                                          v.transform((input) => Number(input)),
                                                          v.number(),
                                                          v.safeInteger(),
                                                        ),
                                                      ),
                                                    ),
                                                    v.description(
                                                      'The height of the image file in pixels. If height is unknown, returns null',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  id: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?\d+$/),
                                                      v.transform((input) => BigInt(input)),
                                                      v.minValue(-9223372036854775808n),
                                                      v.maxValue(9223372036854775807n),
                                                    ),
                                                    v.description(
                                                      'Automatically assigned when created',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  inline: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(
                                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                      ),
                                                      v.transform((input) =>
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
                                                      ),
                                                    ),
                                                    v.description(
                                                      "If true, the attachment is excluded from the attachment list and the attachment's URL\ncan be referenced within the comment of a ticket. Default is false\n",
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  malware_access_override: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(
                                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                      ),
                                                      v.transform((input) =>
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
                                                      ),
                                                    ),
                                                    v.description(
                                                      "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment.",
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  malware_scan_result: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  mapped_content_url: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'The URL the attachment image file has been mapped to',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  size: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                      v.metadata({ type: 'integer' }),
                                                      v.transform((input) => Number(input)),
                                                      v.number(),
                                                      v.safeInteger(),
                                                    ),
                                                    v.description(
                                                      'The size of the image file in bytes',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  url: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'A URL to access the attachment details',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                  width: v.pipe(
                                                    v.pipe(
                                                      v.unknown(),
                                                      v.transform((input) =>
                                                        input === 'null' ? null : input,
                                                      ),
                                                      v.nullable(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                          v.metadata({ type: 'integer' }),
                                                          v.transform((input) => Number(input)),
                                                          v.number(),
                                                          v.safeInteger(),
                                                        ),
                                                      ),
                                                    ),
                                                    v.description(
                                                      'The width of the image file in pixels. If width is unknown, returns null',
                                                    ),
                                                    v.metadata({ readOnly: true }),
                                                  ),
                                                }),
                                              ),
                                            ),
                                          ),
                                          v.description(
                                            'An array of attachment objects. Note that photo thumbnails do not have thumbnails',
                                          ),
                                          v.metadata({ readOnly: true }),
                                        ),
                                      }),
                                    ),
                                  ]),
                                  v.description(
                                    'A file represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object',
                                  ),
                                  v.metadata({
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
                              ),
                            ),
                            v.description(
                              'Attachments, if any. See [Attachment](/api-reference/ticketing/tickets/ticket-attachments/)',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          audit_id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The id of the ticket audit record. See [Show Audit](/api-reference/ticketing/tickets/ticket_audits/#show-audit)',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          author_id: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                              ),
                            ),
                            v.description(
                              'The id of the comment author. If null or omitted on create, defaults to the authenticated user. See [Author id](#author-id)',
                            ),
                          ),
                          body: v.pipe(
                            v.string(),
                            v.description('The comment string. See [Bodies](#bodies)'),
                          ),
                          channel_back: v.pipe(
                            v.string(),
                            v.description('Internal channel back identifier for the comment'),
                          ),
                          channel_source_id: v.pipe(
                            v.nullable(v.string()),
                            v.description('Internal channel source identifier for the comment'),
                          ),
                          created_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The time the comment was created'),
                            v.metadata({ readOnly: true }),
                          ),
                          html_body: v.pipe(
                            v.string(),
                            v.description('The comment formatted as HTML. See [Bodies](#bodies)'),
                          ),
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description('Automatically assigned when the comment is created'),
                            v.metadata({ readOnly: true }),
                          ),
                          metadata: v.pipe(
                            v.any(),
                            v.description(
                              'System information (web client, IP address, etc.) and comment flags, if any. See [Comment flags](#comment-flags)',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          plain_body: v.pipe(
                            v.string(),
                            v.description(
                              'The comment presented as plain text. See [Bodies](#bodies)',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          public: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              'true if a public comment; false if an internal note. The initial value set on ticket creation persists for any additional comment unless you change it',
                            ),
                          ),
                          translate_to: v.pipe(
                            v.nullable(v.string()),
                            v.description('The locale code to translate the comment body to.'),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              '`Comment` or `VoiceComment`. The JSON object for adding voice comments to tickets is different. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets)',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          uploads: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description(
                              'List of tokens received from [uploading files](/api-reference/ticketing/tickets/ticket-attachments/#upload-files) for comment attachments. The files are attached by creating or updating tickets with the tokens. See [Attaching files](/api-reference/ticketing/tickets/tickets/#attaching-files) in Tickets',
                            ),
                          ),
                          via: TicketAuditViaObjectSchema,
                        }),
                      ),
                      v.metadata({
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
                              via: {
                                channel: 'web',
                                source: { from: {}, rel: 'web_widget', to: {} },
                              },
                            },
                            public: true,
                            type: 'Comment',
                          },
                        ],
                      }),
                    ),
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When this record was created'),
                      v.metadata({ readOnly: true }),
                    ),
                    custom_fields: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.union([
                            v.pipe(
                              v.object({
                                id: v.pipe(
                                  v.union([
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.string(),
                                  ]),
                                  v.description('The ID of the custom field'),
                                  v.metadata({ examples: [27642] }),
                                ),
                                value: v.optional(
                                  v.pipe(
                                    v.union([
                                      v.string(),
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                        v.metadata({ type: 'number' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.finite(),
                                      ),
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(v.string()),
                                      ),
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.null(),
                                      ),
                                    ]),
                                    v.description(
                                      'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                    ),
                                    v.metadata({ examples: ['745'] }),
                                  ),
                                ),
                              }),
                              v.description('A ticket custom field value assignment'),
                            ),
                            v.pipe(
                              v.any(),
                              v.description(
                                'Alternative format using field ID as key, e.g. {"123": "value"}',
                              ),
                              v.check((input) => !v.safeParse(v.any(), input).success),
                            ),
                          ]),
                        ),
                      ),
                      v.description(
                        'Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\nSee [Setting custom field values](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-custom-field-values)\n',
                      ),
                    ),
                    custom_status_id: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        'The custom ticket status id of the ticket. See [custom ticket statuses](#custom-ticket-statuses)',
                      ),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description(
                        'The first comment on the ticket. When [creating a ticket](#create-ticket), use `comment` to set the description.\nSee [Description and first comment](#description-and-first-comment).\nOn create, can be set directly as an alternative to `comment`. Silently ignored on update.\n',
                      ),
                    ),
                    due_at: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description(
                        'If this is a ticket of type "task" it has a due date.  Due date format uses [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format',
                      ),
                    ),
                    email_cc_ids: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        "The ids of agents or end users currently CC'ed on the ticket. See [CCs and followers resources](https://support.zendesk.com/hc/en-us/articles/4408822451482) in the Support Help Center",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    email_ccs: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.intersect([
                                v.partial(
                                  v.object({
                                    action: v.picklist(['put', 'delete']),
                                    user_email: v.pipe(v.string(), v.email()),
                                    user_id: v.union([
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?\d+$/),
                                        v.transform((input) => BigInt(input)),
                                        v.minValue(-9223372036854775808n),
                                        v.maxValue(9223372036854775807n),
                                      ),
                                      v.string(),
                                    ]),
                                    user_name: v.nullable(v.string()),
                                  }),
                                ),
                                v.partial(
                                  v.object({
                                    action: v.picklist(['put', 'delete']),
                                    user_email: v.string(),
                                    user_name: v.string(),
                                  }),
                                ),
                              ]),
                            ),
                          ),
                        ),
                      ),
                      v.description(
                        'Write only. An array of objects that represent agent or end users email CCs to add or delete from the ticket. See [Setting email CCs](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-email-ccs). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    encoded_id: v.pipe(
                      v.string(),
                      v.description(
                        "An encoded string representing the ticket's unique identifier",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    external_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'An id you can use to link Zendesk Support tickets to local records',
                      ),
                    ),
                    fields: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.union([
                            v.pipe(
                              v.object({
                                id: v.pipe(
                                  v.union([
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.string(),
                                  ]),
                                  v.description('The ID of the custom field'),
                                  v.metadata({ examples: [27642] }),
                                ),
                                value: v.optional(
                                  v.pipe(
                                    v.union([
                                      v.string(),
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                        v.metadata({ type: 'number' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.finite(),
                                      ),
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(v.string()),
                                      ),
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.null(),
                                      ),
                                    ]),
                                    v.description(
                                      'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                    ),
                                    v.metadata({ examples: ['745'] }),
                                  ),
                                ),
                              }),
                              v.description('A ticket custom field value assignment'),
                            ),
                            v.pipe(
                              v.any(),
                              v.description(
                                'Alternative format using field ID as key, e.g. {"123": "value"}',
                              ),
                              v.check((input) => !v.safeParse(v.any(), input).success),
                            ),
                          ]),
                        ),
                      ),
                      v.description(
                        'Alias for custom_fields. Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\n',
                      ),
                    ),
                    follower_ids: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        'The ids of agents currently following the ticket. Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    followers: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.partial(
                            v.object({
                              action: v.picklist(['put', 'delete']),
                              user_email: v.pipe(v.string(), v.email()),
                              user_id: v.union([
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                                v.string(),
                              ]),
                              user_name: v.nullable(v.string()),
                            }),
                          ),
                        ),
                      ),
                      v.description(
                        'Write only. An array of objects that represents agent followers to add or delete from the ticket. See [Setting followers](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-followers). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    followup_ids: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        'The ids of the followups created from this ticket. Ids are only visible once the ticket is closed',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    forum_topic_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'The topic in the Zendesk Web portal this ticket originated from, if any. The Web portal is deprecated',
                      ),
                    ),
                    from_messaging_channel: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        "If true, the ticket's [via type](/documentation/ticketing/reference-guides/via-object-reference/) is a messaging channel.",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    generated_timestamp: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description(
                        'A Unix timestamp that represents the most accurate reading of when this record was last updated. It is updated for all ticket updates, including system updates',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    group_id: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description('The group this ticket is assigned to'),
                    ),
                    has_incidents: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'Is true if a ticket is a problem type and has one or more incidents linked to it. Otherwise, the value is false.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Automatically assigned when the ticket is created'),
                      v.metadata({ readOnly: true }),
                    ),
                    is_public: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Is true if any comments are public, false otherwise'),
                      v.metadata({ readOnly: true }),
                    ),
                    macro_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'Write only. A single macro ID to be recorded in the ticket audit',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    macro_ids: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.union([
                            v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.string(),
                          ]),
                        ),
                      ),
                      v.description(
                        'Write only. List of macro IDs to be recorded in the ticket audit',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    metadata: v.pipe(
                      v.any(),
                      v.description(
                        'Write only. Metadata for the audit. In the `audit` object, the data is specified in the `custom` property of the `metadata` object. See [Setting Metadata](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-metadata)',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    organization_id: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        'The organization of the requester. You can only specify the ID of an organization associated with the requester. See [Organization Memberships](/api-reference/ticketing/organizations/organization_memberships/)',
                      ),
                    ),
                    origin_zrn: v.pipe(
                      v.string(),
                      v.description(
                        'Write only. The Zendesk Resource Name (ZRN) of the origin for this ticket',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    priority: v.pipe(
                      v.nullable(v.picklist(['urgent', 'high', 'normal', 'low'])),
                      v.description('The urgency with which the ticket should be addressed'),
                    ),
                    problem_id: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        'For tickets of type "incident", the ID of the problem the incident is linked to',
                      ),
                    ),
                    raw_subject: v.pipe(
                      v.string(),
                      v.description(
                        'The dynamic content placeholder, if present, or the "subject" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen set on create or update, overrides the `subject` field.\n',
                      ),
                    ),
                    recipient: v.pipe(
                      v.union([
                        v.string(),
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.partial(
                          v.object({ email: v.pipe(v.string(), v.email()), name: v.string() }),
                        ),
                      ]),
                      v.description(
                        'The original recipient e-mail address of the ticket. Notification emails for the ticket are sent from this address',
                      ),
                    ),
                    requester: v.pipe(
                      v.union([
                        v.pipe(v.string(), v.description('Email address or username')),
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.description('User ID'),
                        ),
                        v.pipe(
                          v.partial(
                            v.object({
                              email: v.pipe(
                                v.pipe(v.string(), v.email()),
                                v.description("The user's primary email address"),
                              ),
                              locale: v.pipe(
                                v.string(),
                                v.description('The user\'s locale (e.g., "en-US")'),
                              ),
                              locale_id: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                                v.description("The user's locale ID"),
                              ),
                              name: v.pipe(v.string(), v.description("The user's name")),
                              organization_id: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                                v.description('The organization ID to associate with the user'),
                              ),
                              role: v.pipe(
                                v.string(),
                                v.description(
                                  'The user\'s role (e.g., "end-user", "agent", "admin")',
                                ),
                              ),
                              verified: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.description("Whether the user's email is verified"),
                              ),
                            }),
                          ),
                          v.description('User creation attributes'),
                        ),
                      ]),
                      v.description(
                        'Write only. Alternative to requester_id for specifying the ticket requester.\n\nCan be provided as:\n- Email string: "user@example.com"\n- User ID integer: 12345\n- User object: {name: "John Doe", email: "john@example.com"}\n\nIf both requester and requester_id are provided, requester_id takes precedence.\n\nWhen creating a ticket, if the user doesn\'t exist, they may be created\nautomatically depending on account settings.\n',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    requester_id: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description('The user who requested this ticket'),
                    ),
                    safe_update: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'Write only. Optional boolean. When true and an `updated_stamp` date is included, protects against ticket update collisions and returns a message to let you know if one occurs. See [Protecting against ticket update collisions](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#protecting-against-ticket-update-collisions). A value of false has the same effect as true. Omit the property to force the updates to not be safe',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    satisfaction_probability: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('The predicted satisfaction probability score'),
                      v.metadata({ readOnly: true }),
                    ),
                    satisfaction_rating: v.pipe(
                      v.any(),
                      v.description(
                        'The satisfaction rating of the ticket, if it exists, or the state of satisfaction, "offered" or "unoffered". The value is null for plan types that don\'t support CSAT',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    sharing_agreement_ids: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        'An array of the numeric IDs of sharing agreements. Note that this replaces any existing agreements',
                      ),
                    ),
                    sharing_agreements: v.pipe(
                      v.union([
                        v.pipe(
                          v.partial(
                            v.object({
                              custom_fields: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.object({
                                      id: v.pipe(
                                        v.union([
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?\d+$/),
                                            v.transform((input) => BigInt(input)),
                                            v.minValue(-9223372036854775808n),
                                            v.maxValue(9223372036854775807n),
                                          ),
                                          v.string(),
                                        ]),
                                        v.description('The ID of the custom field'),
                                        v.metadata({ examples: [27642] }),
                                      ),
                                      value: v.optional(
                                        v.pipe(
                                          v.union([
                                            v.string(),
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                              ),
                                              v.metadata({ type: 'number' }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.finite(),
                                            ),
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(v.string()),
                                            ),
                                            v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === 'null' ? null : input,
                                              ),
                                              v.null(),
                                            ),
                                          ]),
                                          v.description(
                                            'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                          ),
                                          v.metadata({ examples: ['745'] }),
                                        ),
                                      ),
                                    }),
                                    v.description('A ticket custom field value assignment'),
                                  ),
                                ),
                              ),
                              id: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                                v.description('The ID of the sharing agreement'),
                              ),
                            }),
                          ),
                          v.description('A sharing agreement configuration to apply to a ticket'),
                        ),
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  custom_fields: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.object({
                                          id: v.pipe(
                                            v.union([
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?\d+$/),
                                                v.transform((input) => BigInt(input)),
                                                v.minValue(-9223372036854775808n),
                                                v.maxValue(9223372036854775807n),
                                              ),
                                              v.string(),
                                            ]),
                                            v.description('The ID of the custom field'),
                                            v.metadata({ examples: [27642] }),
                                          ),
                                          value: v.optional(
                                            v.pipe(
                                              v.union([
                                                v.string(),
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                  ),
                                                  v.metadata({ type: 'number' }),
                                                  v.transform((input) => Number(input)),
                                                  v.number(),
                                                  v.finite(),
                                                ),
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(
                                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                  ),
                                                  v.transform((input) =>
                                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                  ),
                                                ),
                                                v.pipe(
                                                  v.unknown(),
                                                  v.transform((input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  ),
                                                  v.array(v.string()),
                                                ),
                                                v.pipe(
                                                  v.unknown(),
                                                  v.transform((input) =>
                                                    input === 'null' ? null : input,
                                                  ),
                                                  v.null(),
                                                ),
                                              ]),
                                              v.description(
                                                'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                              ),
                                              v.metadata({ examples: ['745'] }),
                                            ),
                                          ),
                                        }),
                                        v.description('A ticket custom field value assignment'),
                                      ),
                                    ),
                                  ),
                                  id: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.description('The ID of the sharing agreement'),
                                  ),
                                }),
                              ),
                              v.description(
                                'A sharing agreement configuration to apply to a ticket',
                              ),
                            ),
                          ),
                        ),
                      ]),
                      v.description(
                        'Write only. Sharing agreement configuration for the ticket.\nAccepts a single object or an array of objects.\n',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    status: v.pipe(
                      v.picklist(['new', 'open', 'pending', 'hold', 'solved', 'closed']),
                      v.description(
                        "The state of the ticket.\n\nIf your account has activated custom ticket statuses, this is the ticket's\nstatus category. See [custom ticket statuses](#custom-ticket-statuses)\n",
                      ),
                    ),
                    subject: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The value of the subject field for this ticket. See [Subject](/api-reference/ticketing/tickets/tickets/#subject)\n',
                      ),
                    ),
                    submitter_id: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        'The user who submitted the ticket. The submitter always becomes the\nauthor of the first comment on the ticket.\n\nIf not specified, defaults to the authenticated user.\n',
                      ),
                    ),
                    support_type: v.pipe(
                      v.nullable(v.picklist(['agent', 'ai_agent'])),
                      v.description('The type of support that handled the ticket'),
                    ),
                    suspended_ticket_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Write only. The ID of the suspended ticket being recovered'),
                      v.metadata({ writeOnly: true }),
                    ),
                    suspension_type_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'Write only. The suspension type ID when recovering a suspended ticket',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    system_metadata: v.pipe(
                      v.partial(v.object({ client: v.string(), ip_address: v.string() })),
                      v.description(
                        'Write only. System metadata for the ticket, typically set by internal clients',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    tags: v.pipe(
                      v.union([
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('An array of tag strings'),
                        ),
                        v.pipe(v.string(), v.description('A single tag string')),
                      ]),
                      v.description(
                        'The tags applied to this ticket. Unless otherwise specified, the [set tag](/api-reference/ticketing/ticket-management/tags/#set-tags) behavior is used, which overwrites and replaces existing tags',
                      ),
                    ),
                    tde_workspace: v.pipe(
                      v.partial(
                        v.object({
                          previous_workspace: v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              title: v.string(),
                            }),
                          ),
                          type: v.picklist(['ADD', 'CHANGE', 'DELETE']),
                          workspace: v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              title: v.string(),
                            }),
                          ),
                        }),
                      ),
                      v.description('Write only. TDE workspace information for the ticket'),
                      v.metadata({ writeOnly: true }),
                    ),
                    ticket_form_id: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      v.description(
                        'Enterprise only. The id of the ticket form to render for the ticket',
                      ),
                    ),
                    tpe_voice_comment: v.pipe(
                      v.partial(
                        v.object({
                          agent_id: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                            ),
                          ),
                          answering_machine_detection_status: v.nullable(v.string()),
                          app_id: v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          app_name: v.nullable(v.string()),
                          author_id: v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          call_connected_at: v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          call_disposition: v.nullable(v.string()),
                          call_ended_at: v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          call_id: v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          call_recording_consent: v.nullable(v.string()),
                          call_recording_consent_action: v.nullable(v.string()),
                          call_recording_consent_keypress: v.nullable(v.string()),
                          call_started_at: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          call_type: v.nullable(v.string()),
                          callback_number: v.nullable(v.string()),
                          callback_requested_at: v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          completion_status: v.nullable(v.string()),
                          connection_attempts: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          consultation_time: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          direction: v.string(),
                          disconnection_reason: v.nullable(v.string()),
                          dnis: v.nullable(v.string()),
                          duration: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          end_user_id: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                            ),
                          ),
                          end_user_location: v.nullable(v.string()),
                          exceeded_queue_time: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            ),
                          ),
                          extension: v.nullable(v.string()),
                          external_id: v.string(),
                          from_line: v.string(),
                          from_line_nickname: v.nullable(v.string()),
                          hold_time: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          intent: v.nullable(v.string()),
                          ivr_destination_group_name: v.nullable(v.string()),
                          ivr_time_spent: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          language: v.nullable(v.string()),
                          line_type: v.string(),
                          longest_hold_time: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          number_of_holds: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          outside_business_hours: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            ),
                          ),
                          overflowed_to: v.nullable(v.string()),
                          phone_name: v.nullable(v.string()),
                          public: v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          quality_score: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          queue_name: v.nullable(v.string()),
                          queue_time: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          recorded: v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          recording_time: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          recording_type: v.string(),
                          recording_url: v.nullable(v.string()),
                          sentiment_agent: v.nullable(v.string()),
                          sentiment_call: v.nullable(v.string()),
                          sentiment_customer: v.nullable(v.string()),
                          sentiment_trend: v.nullable(v.string()),
                          short_summary: v.nullable(v.string()),
                          summary: v.nullable(v.string()),
                          talk_time: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          time_to_answer: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          title: v.string(),
                          to_line: v.string(),
                          to_line_nickname: v.nullable(v.string()),
                          transcript: v.nullable(v.string()),
                          via_id: v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          video_recording_url: v.nullable(v.string()),
                          voicemail: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            ),
                          ),
                          voicemail_requested_at: v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          wait_time: v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Write only. A TPE voice comment for Talk Partner Edition tickets',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    type: v.pipe(
                      v.nullable(v.picklist(['problem', 'incident', 'question', 'task'])),
                      v.description('The type of this ticket'),
                    ),
                    updated_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'When this record last got updated. It is updated only if the update generates a [ticket event](#incremental-ticket-event-export)',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    updated_stamp: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Write only. Datetime of last update received from API. See the `safe_update` property',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('The API url of this ticket'),
                      v.metadata({ readOnly: true }),
                    ),
                    via: v.pipe(
                      v.partial(
                        v.object({
                          channel: v.pipe(
                            v.union([
                              v.string(),
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ]),
                            v.description(
                              'This tells you how the ticket or event was created. Examples: "web", "mobile", "rule", "system".\nMay be a string name or an integer channel ID.\n',
                            ),
                          ),
                          source: v.pipe(
                            v.partial(
                              v.looseObject({
                                from: v.partial(
                                  v.object({
                                    address: v.nullable(v.string()),
                                    id: v.pipe(
                                      v.unknown(),
                                      v.transform((input) => (input === 'null' ? null : input)),
                                      v.nullable(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                      ),
                                    ),
                                    name: v.nullable(v.string()),
                                    title: v.nullable(v.string()),
                                  }),
                                ),
                                rel: v.nullable(v.string()),
                                to: v.partial(v.object({ address: v.string(), name: v.string() })),
                              }),
                            ),
                            v.description(
                              'For some channels a source object gives more information about how or why the ticket or event was created\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'An object explaining how the ticket was created. See the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference)\n',
                      ),
                      v.metadata({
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
                      }),
                    ),
                    via_followup_source_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'Write only. The id of a closed ticket when creating a follow-up ticket. See [Creating a follow-up ticket](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#creating-a-follow-up-ticket)',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    via_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'Write only. For more information, see the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference/)',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                    voice_comment: v.pipe(
                      v.partial(
                        v.looseObject({
                          answered_by_id: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                              ),
                            ),
                            v.description('The agent who answered the call'),
                          ),
                          call_duration: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            v.description('Duration of the call in seconds'),
                          ),
                          from: v.pipe(v.string(), v.description('Incoming phone number')),
                          location: v.pipe(
                            v.nullable(v.string()),
                            v.description('Location of the caller'),
                          ),
                          recording_url: v.pipe(
                            v.nullable(v.string()),
                            v.description('URL of the recording'),
                          ),
                          to: v.pipe(v.string(), v.description('Dialed phone number')),
                          transcription_text: v.pipe(
                            v.nullable(v.string()),
                            v.description('Transcription of the call'),
                          ),
                        }),
                      ),
                      v.description(
                        'Write only. A voice comment for Talk tickets. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets/)',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                  }),
                ),
                v.metadata({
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
              ),
              v.partial(
                v.object({
                  additional_tags: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description('An array of tags to add to the ticket'),
                  ),
                  remove_tags: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description('An array of tags to remove from the ticket'),
                  ),
                  via_id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.union([v.literal(44n), v.literal(45n), v.literal(46n)]),
                    ),
                    v.description('Required for Create Ticket operation'),
                  ),
                  voice_comment: v.partial(
                    v.object({
                      answered_by_id: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('The agent who answered the call'),
                      ),
                      call_duration: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('Duration in seconds of the call'),
                      ),
                      from: v.pipe(v.string(), v.description('Incoming phone number')),
                      location: v.pipe(
                        v.string(),
                        v.description('Location of the caller (optional)'),
                      ),
                      public: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description('Whether the voice comment is public'),
                      ),
                      recording_type: v.pipe(
                        v.picklist(['call', 'voicemail', 'ai']),
                        v.description('Type of recording'),
                      ),
                      recording_url: v.pipe(v.string(), v.description('Incoming phone number')),
                      started_at: v.pipe(
                        v.string(),
                        v.description('Timestamp of the call starting time'),
                      ),
                      to: v.pipe(v.string(), v.description('Dialed phone number')),
                      transcription_text: v.pipe(
                        v.string(),
                        v.description('Transcription of the call (optional)'),
                      ),
                    }),
                  ),
                }),
              ),
            ]),
            v.description('Ticket object that lists the values to set when the ticket is created'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/channels/whatsapp_templates',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          integration_id: v.string(),
          is_active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          category: v.string(),
          language: v.string(),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/:template_id/toggle',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
      'json',
      v.object({
        is_active: v.pipe(
          v.boolean(),
          v.description('Whether the template should be enabled for the account'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/channels/whatsapp_templates/languages',
    sValidator('query', v.partial(v.object({ integration_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/toggle_many',
    sValidator(
      'json',
      v.object({
        is_active: v.pipe(
          v.boolean(),
          v.description('Whether the templates should be enabled for the account'),
        ),
        template_ids: v.pipe(
          v.array(v.string()),
          v.description('The WABA (WhatsApp) identifiers of the templates to update'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_file_redactions/:ticket_id',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.union([
        v.pipe(
          v.looseObject({}),
          v.check((input) => ['chat_indexes'].every((key) => key in input)),
        ),
        v.pipe(
          v.looseObject({}),
          v.check((input) => ['message_ids'].every((key) => key in input)),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_redactions/:ticket_id',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.union([
        v.pipe(
          v.looseObject({}),
          v.check((input) => ['chat_index'].every((key) => key in input)),
        ),
        v.pipe(
          v.looseObject({}),
          v.check((input) => ['message_id'].every((key) => key in input)),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/comment_redactions/:ticket_comment_id',
    sValidator(
      'param',
      v.object({
        ticket_comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        external_attachment_urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Array of attachment URLs belonging to the comment to be redacted.'),
          ),
        ),
        html_body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
            ),
          ),
        ),
        ticket_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the ticket.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/countries.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/countries/:id.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects',
    sValidator(
      'query',
      v.partial(
        v.object({
          include_ui_path: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/custom_objects', sValidator('json', CustomObjectsCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_permissions_metadata: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_ui_path: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('json', CustomObjectsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('json', AccessRuleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator('param', v.object({ custom_object_key: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator('param', v.object({ custom_object_key: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator('param', v.object({ custom_object_key: v.string(), id: v.string() })),
    sValidator('json', AccessRuleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/definitions',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_standard_fields: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/fields',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('json', CustomObjectFieldsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      v.object({ custom_object_key: v.string(), custom_object_field_key_or_id: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_standard_fields: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      v.object({ custom_object_key: v.string(), custom_object_field_key_or_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      v.object({ custom_object_key: v.string(), custom_object_field_key_or_id: v.string() }),
    ),
    sValidator('json', CustomObjectFieldsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/fields/reorder',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('json', CustomObjectFieldsReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/jobs',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('json', CustomObjectRecordsBulkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/limits/field_limit',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    sValidator('param', v.object({ custom_object_key: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    sValidator('param', v.object({ custom_object_key: v.string(), id: v.string() })),
    sValidator('json', PermissionPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[ids]': v.string(),
          'filter[external_ids]': v.string(),
          sort: v.string(),
          'page[before]': v.string(),
          'page[after]': v.string(),
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('json', CustomObjectRecordsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          external_id: v.string(),
          name: v.string(),
          unique_field_value: v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          external_id: v.string(),
          name: v.string(),
          unique_field_value: v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        }),
      ),
    ),
    sValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator(
      'param',
      v.object({ custom_object_key: v.string(), custom_object_record_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator(
      'param',
      v.object({ custom_object_key: v.string(), custom_object_record_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator(
      'param',
      v.object({ custom_object_key: v.string(), custom_object_record_id: v.string() }),
    ),
    sValidator('json', CustomObjectRecordsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    sValidator('param', v.object({ custom_object_key: v.string(), record_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    sValidator('param', v.object({ custom_object_key: v.string(), record_id: v.string() })),
    sValidator(
      'form',
      v.object({
        uploaded_data: v.pipe(v.file(), v.description('The file to upload as an attachment')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    sValidator(
      'param',
      v.object({ custom_object_key: v.string(), record_id: v.string(), id: v.string() }),
    ),
    sValidator('json', CustomObjectRecordAttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    sValidator(
      'param',
      v.object({ custom_object_key: v.string(), record_id: v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id/download',
    sValidator(
      'param',
      v.object({ custom_object_key: v.string(), record_id: v.string(), id: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        inline: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/autocomplete',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          'page[before]': v.string(),
          'page[after]': v.string(),
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          field_id: v.string(),
          source: v.string(),
          'filter[dynamic_values]': v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            v.metadata({ examples: [{ ticket_brand_id: 456, ticket_fields_123: 123 }] }),
          ),
          requester_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          assignee_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          organization_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/count',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          'page[before]': v.string(),
          'page[after]': v.string(),
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          'page[before]': v.string(),
          'page[after]': v.string(),
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        CustomObjectRecordsFilteredSearchRequestBasicSchema,
        CustomObjectRecordsFilteredSearchRequestComplexSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/show_by_unique_identifier',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          external_id: v.string(),
          name: v.string(),
          unique_field_value: v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          external_id: v.string(),
          name: v.string(),
          unique_field_value: v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        }),
      ),
    ),
    sValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          external_id: v.string(),
          name: v.string(),
          unique_field_value: v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        }),
      ),
    ),
    sValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort_by: v.string(),
          sort_order: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('json', ObjectTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      v.object({
        custom_object_key: v.string(),
        trigger_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      v.object({
        custom_object_key: v.string(),
        trigger_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ObjectTriggerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      v.object({
        custom_object_key: v.string(),
        trigger_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/active',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('query', v.partial(v.object({ sort_by: v.string(), sort_order: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/definitions',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/destroy_many',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/search',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          filter: v.string(),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort: v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          include: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/update_many',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator('json', ObjectTriggerBulkUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/custom_objects/limits/object_limit', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/custom_objects/limits/record_limit', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/custom_roles', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/custom_roles', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator(
      'param',
      v.object({
        custom_role_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator(
      'param',
      v.object({
        custom_role_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator(
      'param',
      v.object({
        custom_role_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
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
      v.partial(
        v.object({
          status_categories: v.string(),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          default: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/custom_statuses', sValidator('json', CustomStatusCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator(
      'param',
      v.object({
        custom_status_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator(
      'param',
      v.object({
        custom_status_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CustomStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator(
      'param',
      v.object({
        custom_status_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_statuses/:custom_status_id/ticket_form_statuses',
    sValidator(
      'param',
      v.object({
        custom_status_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ticket_form_status: v.array(
            v.partial(
              v.object({
                ticket_form_id: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The id of the ticket form'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_statuses/show_many',
    sValidator('query', v.partial(v.object({ ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_tickets',
    sValidator(
      'query',
      v.partial(
        v.object({
          sort_by: v.picklist([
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
          ]),
          sort_order: v.picklist(['asc', 'desc']),
          support_type_scope: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_tickets/:ticket_id',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/:ticket_id/restore',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_tickets/destroy_many',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/restore_many',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          order: v.picklist(['asc', 'desc', 'ASC', 'DESC']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users/:deleted_user_id',
    sValidator(
      'param',
      v.object({
        deleted_user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_users/:deleted_user_id',
    sValidator(
      'param',
      v.object({
        deleted_user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/deleted_users/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/deletion_schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/deletion_schedules',
    sValidator('json', v.partial(v.object({ deletion_schedule: DeletionScheduleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator(
      'param',
      v.object({
        deletion_schedule_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator(
      'param',
      v.object({
        deletion_schedule_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', v.partial(v.object({ deletion_schedule: DeletionScheduleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator(
      'param',
      v.object({
        deletion_schedule_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/dynamic_content/items', sValidator('json', DynamicContentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DynamicContentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DynamicContentVariantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        dynamic_content_variant_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        dynamic_content_variant_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DynamicContentVariantUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        dynamic_content_variant_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/create_many',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DynamicContentVariantsCreateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/update_many',
    sValidator(
      'param',
      v.object({
        dynamic_content_item_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DynamicContentVariantsUpdateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/show_many',
    sValidator('query', v.partial(v.object({ identifiers: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications',
    sValidator(
      'query',
      v.object({
        filter: v.partial(
          v.object({
            comment_id: v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            notification_id: v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            ticket_id: v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/:notification_id',
    sValidator(
      'param',
      v.object({
        notification_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/show_many',
    sValidator(
      'query',
      v.partial(v.object({ ids: v.string(), comment_ids: v.string(), ticket_ids: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'type[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['email', 'phone_number'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/end_users/:user_id/identities',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'type[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['email', 'phone_number'])),
          ),
          brand_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    sValidator('json', EndUserIdentityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/make_primary',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/request_verification',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/group_memberships',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include: v.string(),
        }),
      ),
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
    sValidator(
      'param',
      v.object({
        group_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_memberships/:group_membership_id',
    sValidator(
      'param',
      v.object({
        group_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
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
    sValidator('query', v.partial(v.object({ ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_slas/policies', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/group_slas/policies', sValidator('json', GroupSLAPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator('param', v.object({ group_sla_policy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator('param', v.object({ group_sla_policy_id: v.string() })),
    sValidator('json', GroupSLAPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator('param', v.object({ group_sla_policy_id: v.string() })),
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
      v.partial(
        v.object({
          exclude_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/groups', sValidator('json', CreateGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/groups/:group_id',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/groups/:group_id',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/groups/:group_id',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships/assignable',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.string(),
          'role[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          permission_set: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          external_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users/count',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.string(),
          'role[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          permission_set: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/groups/assignable', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/groups/autocomplete',
    sValidator('query', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/available_agents',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/groups/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/groups/default', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/imports/tickets',
    sValidator(
      'query',
      v.partial(
        v.object({
          archive_immediately: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', TicketImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/imports/tickets/create_many',
    sValidator(
      'query',
      v.partial(
        v.object({
          archive_immediately: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', TicketBulkImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/:incremental_resource/sample',
    sValidator('param', v.object({ incremental_resource: v.string() })),
    sValidator(
      'query',
      v.object({
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/custom_objects/:custom_object_key/cursor',
    sValidator('param', v.object({ custom_object_key: v.string() })),
    sValidator(
      'query',
      v.object({
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        'filter[exclude_deleted]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/organizations',
    sValidator(
      'query',
      v.object({
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        support_type_scope: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/ticket_metric_events',
    sValidator(
      'query',
      v.object({
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        include_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exclude_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets',
    sValidator(
      'query',
      v.object({
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        support_type_scope: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets/cursor',
    sValidator(
      'query',
      v.partial(
        v.object({
          start_time: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          support_type_scope: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users',
    sValidator(
      'query',
      v.object({
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users/cursor',
    sValidator(
      'query',
      v.partial(
        v.object({
          start_time: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    sValidator('param', v.object({ asset_type_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', v.object({ asset_type_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', v.object({ asset_type_id: v.string() })),
    sValidator('json', ItamAssetTypeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields',
    sValidator('param', v.object({ asset_type_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields/:asset_type_field_id',
    sValidator(
      'param',
      v.object({
        asset_type_id: v.string(),
        asset_type_field_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          'filter[ids]': v.string(),
          'filter[external_ids]': v.string(),
        }),
      ),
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
    sValidator('param', v.object({ asset_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', v.object({ asset_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', v.object({ asset_id: v.string() })),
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
      v.object({
        query: v.string(),
        sort: v.optional(v.string()),
        'page[before]': v.optional(v.string()),
        'page[after]': v.optional(v.string()),
        'page[size]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          'page[before]': v.string(),
          'page[after]': v.string(),
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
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
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        }),
      ),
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
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/fields/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/fields/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ItamAssetFieldGlobalUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/locations',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        }),
      ),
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
    sValidator('param', v.object({ location_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', v.object({ location_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', v.object({ location_id: v.string() })),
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
    sValidator('param', v.object({ status_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', v.object({ status_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', v.object({ status_id: v.string() })),
    sValidator('json', ItamAssetStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses/:job_status_id',
    sValidator('param', v.object({ job_status_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses/show_many',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/locales', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/locales/:locale_id',
    sValidator('param', v.object({ locale_id: v.string() })),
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
      v.partial(
        v.object({
          include: v.string(),
          access: v.string(),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          category: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          group_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          only_viewable: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort_by: v.string(),
          sort_order: v.string(),
          sort: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/macros',
    sValidator('json', v.partial(v.object({ macro: MacroInputSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id',
    sValidator(
      'param',
      v.object({
        macro_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/macros/:macro_id',
    sValidator(
      'param',
      v.object({
        macro_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', v.partial(v.object({ macro: MacroInputSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/macros/:macro_id',
    sValidator(
      'param',
      v.object({
        macro_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id/apply',
    sValidator(
      'param',
      v.object({
        macro_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          normalize_comment: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id/attachments',
    sValidator(
      'param',
      v.object({
        macro_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/macros/:macro_id/attachments',
    sValidator(
      'param',
      v.object({
        macro_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/actions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/active',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.string(),
          access: v.string(),
          category: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          group_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sort_by: v.string(),
          sort_order: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/macros/attachments', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/attachments/:attachment_id',
    sValidator(
      'param',
      v.object({
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/attachments/:attachment_id/content',
    sValidator(
      'param',
      v.object({
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/categories', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/macros/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/macros/destroy_many',
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/groups',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/most_used', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/new',
    sValidator(
      'query',
      v.object({
        macro_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/search',
    sValidator(
      'query',
      v.object({
        include: v.optional(v.string()),
        access: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        only_viewable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        query: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/macros/update_many', sValidator('json', MacroUpdateManyInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/oauth/clients', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator(
      'param',
      v.object({
        oauth_client_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator(
      'param',
      v.object({
        oauth_client_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator(
      'param',
      v.object({
        oauth_client_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id/generate_secret',
    sValidator(
      'param',
      v.object({
        oauth_client_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/:global_client_id',
    sValidator(
      'param',
      v.object({
        global_client_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/token_summary',
    sValidator(
      'query',
      v.partial(
        v.object({
          global_client_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          include_expired: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/tokens',
    sValidator(
      'query',
      v.partial(
        v.object({
          client_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          global_client_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/tokens/:oauth_token_id',
    sValidator(
      'param',
      v.object({
        oauth_token_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/tokens/:oauth_token_id',
    sValidator(
      'param',
      v.object({
        oauth_token_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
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
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          resolve_dc: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.object({
        organization_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      v.object({
        organization_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
    ),
    sValidator('json', OrganizationFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      v.object({
        organization_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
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
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include: v.string(),
        }),
      ),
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
      v.object({
        organization_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      v.object({
        organization_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
      v.partial(
        v.object({
          ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_merges/:organization_merge_id',
    sValidator('param', v.object({ organization_merge_id: v.string() })),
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
      v.object({
        organization_subscription_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    sValidator(
      'param',
      v.object({
        organization_subscription_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/organizations', sValidator('json', CreateOrganizationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/organizations/:organization_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/:organization_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdateOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/:organization_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/:organization_id/merge',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', OrganizationMergeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/merges',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/organization_memberships',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/related',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/requests',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ sort_by: v.string(), sort_order: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/subscriptions',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets/count',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        role: v.optional(v.string()),
        'role[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        permission_set: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        external_id: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['id', 'name', 'created_at', 'updated_at'])),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users/count',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.string(),
          'role[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          permission_set: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/autocomplete',
    sValidator(
      'query',
      v.object({
        name: v.string(),
        field_id: v.optional(v.string()),
        source: v.optional(v.string()),
        include_boundary_indicators: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_item_cursors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/count',
    sValidator(
      'query',
      v.partial(
        v.object({
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    sValidator('query', v.partial(v.object({ ids: v.string(), external_ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          external_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/show_many',
    sValidator('query', v.partial(v.object({ ids: v.string(), external_ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/update_many',
    sValidator('query', v.partial(v.object({ ids: v.string(), external_ids: v.string() }))),
    sValidator(
      'json',
      v.union([OrganizationBulkUpdateRequestSchema, OrganizationBatchUpdateRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/problems',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/problems/autocomplete',
    sValidator('query', v.partial(v.object({ text: v.string() }))),
    sValidator(
      'json',
      v.partial(v.object({ text: v.pipe(v.string(), v.description('The text to search for')) })),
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
    sValidator('param', v.object({ queue_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/queues/:queue_id',
    sValidator('param', v.object({ queue_id: v.string() })),
    sValidator('json', QueueUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/queues/:queue_id',
    sValidator('param', v.object({ queue_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/queues/definitions', (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/queues/order', sValidator('json', QueuesReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/recipient_addresses',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/recipient_addresses', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator(
      'param',
      v.object({
        support_address_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator(
      'param',
      v.object({
        support_address_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator(
      'param',
      v.object({
        support_address_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id/verify',
    sValidator(
      'param',
      v.object({
        support_address_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/relationships/definitions/:target_type',
    sValidator('param', v.object({ target_type: v.string() })),
    sValidator('query', v.partial(v.object({ source_type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/remote_authentications',
    sValidator(
      'query',
      v.partial(
        v.object({
          brand_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests',
    sValidator(
      'query',
      v.partial(
        v.object({
          sort_by: v.string(),
          sort_order: v.string(),
          status: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/requests', sValidator('json', RequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/requests/:request_id',
    sValidator(
      'param',
      v.object({
        request_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/requests/:request_id',
    sValidator(
      'param',
      v.object({
        request_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', RequestUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id/comments',
    sValidator(
      'param',
      v.object({
        request_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ since: v.string(), role: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id/comments/:ticket_comment_id',
    sValidator(
      'param',
      v.object({
        request_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/ccd',
    sValidator('query', v.partial(v.object({ sort_by: v.string(), sort_order: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/open',
    sValidator('query', v.partial(v.object({ sort_by: v.string(), sort_order: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/search',
    sValidator('query', v.partial(v.object({ query: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/solved',
    sValidator('query', v.partial(v.object({ sort_by: v.string(), sort_order: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/resource_collections',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/resource_collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator(
      'param',
      v.object({
        resource_collection_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator(
      'param',
      v.object({
        resource_collection_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator(
      'param',
      v.object({
        resource_collection_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/:user_id/instance_values',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/agents/:user_id/instance_values',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        attribute_value_ids: v.pipe(
          v.array(v.string()),
          v.description('The IDs of the attribute values to set for the agent'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/instance_values',
    sValidator(
      'query',
      v.object({
        'filter[agent_ids]': v.string(),
        'page[before]': v.optional(v.string()),
        'page[after]': v.optional(v.string()),
        'page[size]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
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
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/routing/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', v.object({ attribute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', v.object({ attribute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', v.object({ attribute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values',
    sValidator('param', v.object({ attribute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/attributes/:attribute_id/values',
    sValidator('param', v.object({ attribute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', v.object({ attribute_id: v.string(), attribute_value_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', v.object({ attribute_id: v.string(), attribute_value_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', v.object({ attribute_id: v.string(), attribute_value_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', v.object({ attribute_id: v.string(), attribute_value_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/routing/attributes/definitions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/requirements/fulfilled',
    sValidator(
      'query',
      v.object({
        ticket_ids: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SkillBasedRoutingAttributeValueIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/satisfaction_ratings',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/satisfaction_ratings/:satisfaction_rating_id',
    sValidator(
      'param',
      v.object({
        satisfaction_rating_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/satisfaction_ratings/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/satisfaction_reasons', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/satisfaction_reasons/:satisfaction_reason_id',
    sValidator(
      'param',
      v.object({
        satisfaction_reason_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/saved_searches', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/saved_searches', sValidator('json', SavedSearchInputSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/saved_searches/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/saved_searches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        brand_id: v.optional(
          v.union([
            v.literal('all'),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ]),
        ),
        include: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/count',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        brand_id: v.optional(
          v.union([
            v.literal('all'),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/export',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        'page[size]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'page[after]': v.optional(v.string()),
        'filter[type]': v.string(),
        include: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/security_settings',
    sValidator(
      'query',
      v.partial(
        v.object({
          brand_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sessions',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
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
    sValidator(
      'param',
      v.object({
        sharing_agreement_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    sValidator(
      'param',
      v.object({
        sharing_agreement_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SharingAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    sValidator(
      'param',
      v.object({
        sharing_agreement_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/skips',
    sValidator('query', v.partial(v.object({ sort_order: v.picklist(['asc', 'desc']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/skips',
    sValidator('query', v.partial(v.object({ sort_order: v.picklist(['asc', 'desc']) }))),
    sValidator('json', TicketSkipCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/slas/policies', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/slas/policies', sValidator('json', SLAPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator(
      'param',
      v.object({
        sla_policy_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator(
      'param',
      v.object({
        sla_policy_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SLAPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator(
      'param',
      v.object({
        sla_policy_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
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
      v.partial(
        v.object({
          sort_by: v.string(),
          sort_order: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/suspended_tickets/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/suspended_tickets/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/suspended_tickets/:id/recover',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/attachments', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/bulk_recover',
    sValidator('query', v.object({ ids: v.pipe(v.string(), v.metadata({ examples: ['1,2,3'] })) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          author: v.partial(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address to identify the author'),
              ),
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('User ID to set as the author of recovered tickets'),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/suspended_tickets/destroy_many',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/export', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/recover_many',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tags/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/target_failures', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/target_failures/:target_failure_id',
    sValidator(
      'param',
      v.object({
        target_failure_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/targets', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/targets', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/targets/:target_id',
    sValidator(
      'param',
      v.object({
        target_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/targets/:target_id',
    sValidator(
      'param',
      v.object({
        target_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/targets/:target_id',
    sValidator(
      'param',
      v.object({
        target_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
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
    sValidator('param', v.object({ task_list_template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator('param', v.object({ task_list_template_id: v.string() })),
    sValidator('json', TaskListTemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator('param', v.object({ task_list_template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id/tasks',
    sValidator('param', v.object({ task_list_template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', v.object({ task_list_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', v.object({ task_list_id: v.string() })),
    sValidator('json', TaskListInstanceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', v.object({ task_list_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items',
    sValidator('param', v.object({ task_list_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/task_lists/:task_list_id/task_items',
    sValidator('param', v.object({ task_list_id: v.string() })),
    sValidator('json', TaskItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator('param', v.object({ task_list_id: v.string(), task_item_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator('param', v.object({ task_list_id: v.string(), task_item_id: v.string() })),
    sValidator('json', TaskItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator('param', v.object({ task_list_id: v.string(), task_item_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_audits',
    sValidator(
      'query',
      v.partial(
        v.object({
          'page[before]': v.string(),
          'page[after]': v.string(),
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_content_pins',
    sValidator('query', v.partial(v.object({ ticket_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_content_pins',
    sValidator(
      'json',
      v.partial(
        v.object({
          ticket_content_pin: v.object({
            content_id: v.pipe(v.string(), v.description('The id of the content to pin')),
            content_type: v.pipe(v.string(), v.description('The type of content being pinned.')),
            locale: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The locale for the content pin. This is required only for articles.',
                ),
              ),
            ),
            ticket_id: v.pipe(
              v.string(),
              v.description('The id of the ticket to which the content pin will be added'),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_content_pins/:content_pin_id',
    sValidator('param', v.object({ content_pin_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields',
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.string(),
          creator: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          active_forms_count: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          only_system_fields: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_anonymous_availability: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/ticket_fields', sValidator('json', TicketFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator(
      'param',
      v.object({
        ticket_field_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          creator: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator(
      'param',
      v.object({
        ticket_field_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          creator: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', TicketFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator(
      'param',
      v.object({
        ticket_field_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          creator: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    sValidator(
      'param',
      v.object({
        ticket_field_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    sValidator(
      'param',
      v.object({
        ticket_field_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        custom_field_option: v.object({
          id: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
              v.description(
                'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
              ),
            ),
          ),
          name: v.pipe(v.string(), v.description('The display name of the option')),
          position: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The position of the option in the list. Defaults to the last position when omitted on create',
              ),
            ),
          ),
          value: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
              ),
            ),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    sValidator(
      'param',
      v.object({
        ticket_field_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_field_option_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    sValidator(
      'param',
      v.object({
        ticket_field_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_field_option_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/ticket_fields/count', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/ticket_fields/reorder',
    sValidator(
      'json',
      v.object({
        ticket_field_ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/show_many',
    sValidator(
      'query',
      v.partial(
        v.object({
          ids: v.string(),
          keys: v.string(),
          creator: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exclude_sub_selection_options: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_form_statuses',
    sValidator(
      'query',
      v.partial(
        v.object({
          ticket_form_id: v.string(),
          filter: v.partial(
            v.object({
              custom_status_id: v.pipe(
                v.string(),
                v.description('Filter by custom status ID (comma-separated)'),
              ),
              id: v.pipe(v.string(), v.description('Filter by status ID (comma-separated)')),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_form_statuses/show_many',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms',
    sValidator(
      'query',
      v.partial(
        v.object({
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          end_user_visible: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          fallback_to_default: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          form_type: v.picklist(['standard', 'service_catalog', 'all']),
          associated_to_brand: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          locale: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/ticket_forms', sValidator('json', TicketFormRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TicketFormUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/clone',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CloneTicketFormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdateTicketFormStatusesParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TicketFormStatusesParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({ id: v.pipe(v.array(v.string()), v.description('List of ids to delete')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_form_status_id: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({
        ticket_form_status: v.partial(
          v.object({
            _destroy: v.pipe(v.string(), v.description('Set to `"1"` to delete the association.')),
            custom_status_id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    sValidator(
      'param',
      v.object({
        ticket_form_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_form_status_id: v.string(),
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
      v.object({
        ids: v.string(),
        include_boundary_indicators: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_item_cursors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        end_user_visible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fallback_to_default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        associated_to_brand: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics/:ticket_metric_id',
    sValidator('param', v.object({ ticket_metric_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets',
    sValidator(
      'query',
      v.partial(
        v.object({
          external_id: v.string(),
          sort_by: v.picklist([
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
          ]),
          sort_order: v.picklist(['asc', 'desc']),
          support_type_scope: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets',
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator('json', TicketCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.string(),
          reduced_payload_size: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          remove_duplicate_fields: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TicketUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          sort: v.string(),
          include: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter_events: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort_order: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_audit_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id/make_private',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_audit_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/count',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/collaborators',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_inline_images: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort_order: v.picklist(['asc', 'desc']),
          sort: v.picklist(['created_at', '-created_at']),
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:comment_id/attachments/:attachment_id/redact',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/make_private',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/redact',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        text: v.pipe(
          v.string(),
          v.description('The word or string to permanently redact from the comment'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments/count',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/conversation_log',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/email_ccs',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/followers',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/group_slas/policy_metrics',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/incidents',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/macros/:macro_id/apply',
    sValidator(
      'param',
      v.object({
        macro_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          normalize_comment: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/mark_as_spam',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/merge',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TicketMergeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/metric_events',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/metrics',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/parent_ticket_tasks',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/related',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/satisfaction_rating',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SatisfactionRatingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/skips',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ sort_order: v.picklist(['asc', 'desc']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/slas/policy_metrics',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ tags: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/subticket',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        task_item_id: v.string(),
      }),
    ),
    sValidator('json', SubticketCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        task_item_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        task_item_id: v.string(),
      }),
    ),
    sValidator('json', TaskObjectLinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links/:task_object_link_id',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        task_item_id: v.string(),
        task_object_link_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_lists',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_lists',
    sValidator(
      'param',
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TaskListCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/autocomplete',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          support_type_scope: v.string(),
          field_id: v.string(),
          source: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/count', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/tickets/create_many', sValidator('json', TicketsCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/tickets/destroy_many',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/mark_many_as_spam',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/messaging/conversations/:conversation_id/ticket',
    sValidator(
      'param',
      v.object({
        conversation_id: v.pipe(v.string(), v.metadata({ examples: ['f82db38d3dbf67fe2d1e1233'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/recent', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tickets/show_many',
    sValidator('query', v.object({ ids: v.string(), include: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/update_many',
    sValidator('query', v.partial(v.object({ ids: v.string() }))),
    sValidator('json', TicketsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.string(),
              before: v.string(),
              size: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
          sort: v.picklist([
            'position',
            '-position',
            'name',
            '-name',
            'created_at',
            '-created_at',
            'updated_at',
            '-updated_at',
          ]),
          include: v.literal('rule_counts'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/trigger_categories',
    sValidator(
      'json',
      v.partial(
        v.object({
          trigger_category: v.object({
            name: v.string(),
            position: v.optional(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator('param', v.object({ trigger_category_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator('param', v.object({ trigger_category_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator('param', v.object({ trigger_category_id: v.string() })),
    sValidator('json', v.partial(v.object({ trigger_category: TriggerCategoryRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/trigger_categories/jobs', sValidator('json', BatchJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers',
    sValidator(
      'query',
      v.partial(
        v.object({
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort: v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          category_id: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          include: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/triggers', sValidator('json', TriggerWithCategoryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers/:trigger_id',
    sValidator(
      'param',
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/triggers/:trigger_id',
    sValidator(
      'param',
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TriggerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/triggers/:trigger_id',
    sValidator(
      'param',
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions',
    sValidator(
      'param',
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        cursor: v.optional(v.string()),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        include: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions/:trigger_revision_id',
    sValidator(
      'param',
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        trigger_revision_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/active',
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          category_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/triggers/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/triggers/destroy_many',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/triggers/limits', (c) => { throw new Error('Not implemented') })
  .put('/api/v2/triggers/reorder', sValidator('json', TriggerReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          filter: v.string(),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort: v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          include: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          fail_on_validate: v.pipe(
            v.boolean(),
            v.description(
              'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
            ),
          ),
          trigger: TriggerObjectSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/uploads', sValidator('query', v.object({ filename: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/uploads/:token', sValidator('param', v.object({ token: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/user_fields',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          resolve_dc: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/user_fields', sValidator('json', UserFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      v.object({
        user_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      v.object({
        user_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
    ),
    sValidator('json', UserFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      v.object({
        user_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options',
    sValidator(
      'param',
      v.object({
        user_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/user_fields/:user_field_id/options',
    sValidator(
      'param',
      v.object({
        user_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
    ),
    sValidator('json', UserFieldOptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    sValidator(
      'param',
      v.object({
        user_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        user_field_option_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    sValidator(
      'param',
      v.object({
        user_field_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        user_field_option_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/user_fields/reorder', sValidator('json', UserFieldsReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/user_fields/show_many',
    sValidator('query', v.partial(v.object({ keys: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.string(),
          'role[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          permission_set: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          external_id: v.string(),
          include: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          brand_id: v.union([
            v.literal('all'),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/users', sValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UserUpdateWithSeparationRequestSchema),
    sValidator(
      'form',
      v.pipe(v.object({}), v.description('Form data for file uploads (e.g., user photo)')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents/:brand_agent_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        brand_agent_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/clone',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UserCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/compliance_deletion_statuses',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ application: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/entitlements/full',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/group_memberships',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          include: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/group_memberships',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreateUserGroupMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id/make_default',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/groups',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          exclude_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/groups/count',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/identities',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          brand_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    sValidator('json', UserIdentityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UserIdentityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/make_primary',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/request_verification',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          brand_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/verify',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/merge',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        user: v.object({
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('ID of the selected destination user'),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/move_references',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UserMoveReferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/organization_memberships',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UserOrganizationMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id/make_default',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_membership_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_subscriptions',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sort: v.string(),
          include_boundary_indicators: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_item_cursors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/organizations/:organization_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organizations/:organization_id/make_default',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations/count',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/password',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          brand_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/password',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/password/requirements',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/related',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/requests',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ sort_by: v.string(), sort_order: v.string(), status: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions/:session_id',
    sValidator(
      'param',
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions/:session_id',
    sValidator(
      'param',
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/skips',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ sort_order: v.picklist(['asc', 'desc']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SuspensionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SuspensionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned/count',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd/count',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/followed',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort_by: v.picklist([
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
          ]),
          sort_order: v.picklist(['asc', 'desc']),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          exclude_archived: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/requested',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort_by: v.picklist([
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
          ]),
          sort_order: v.picklist(['asc', 'desc']),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          include: v.string(),
          exclude_archived: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exclude_count: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/autocomplete',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          phone: v.string(),
          filter: v.picklist(['assignable', 'requester']),
          field_id: v.string(),
          source: v.string(),
          include: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          brand_id: v.union([
            v.literal('all'),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/autocomplete',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.string(),
          filter: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          brand_id: v.pipe(
            v.union([
              v.literal('all'),
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ]),
            v.description(
              'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
            ),
          ),
          field_id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Field ID for lookup relationship autocomplete'),
          ),
          filter: v.pipe(
            v.union([
              v.picklist(['assignable', 'requester']),
              v.partial(v.object({ dynamic_values: v.object({}) })),
            ]),
            v.description('Filter to apply (assignable, requester, or dynamic_values)'),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name to search for the user'),
            v.metadata({ examples: ['gil'] }),
          ),
          phone: v.pipe(v.string(), v.description('The phone number to search for the user')),
          source: v.pipe(v.string(), v.description('Source for lookup relationship autocomplete')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/count',
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.string(),
          'role[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          permission_set: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          brand_id: v.union([
            v.literal('all'),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ]),
        }),
      ),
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
      v.partial(
        v.object({
          ids: v.string(),
          external_ids: v.string(),
          brand_id: v.union([
            v.literal('0'),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/logout_many',
    sValidator('query', v.partial(v.object({ ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/me',
    sValidator('query', v.partial(v.object({ include: v.string() }))),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          query: v.string(),
          external_id: v.string(),
          brand_id: v.union([
            v.literal('all'),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ]),
          include: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/show_many',
    sValidator(
      'query',
      v.partial(
        v.object({
          ids: v.string(),
          external_ids: v.string(),
          include_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          brand_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          include: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/update_many',
    sValidator(
      'query',
      v.partial(
        v.object({
          ids: v.string(),
          external_ids: v.string(),
          brand_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    sValidator('json', v.union([UserUpdateRequestSchema, UsersRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views',
    sValidator(
      'query',
      v.partial(
        v.object({
          access: v.string(),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          group_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sort: v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/views', sValidator('json', ViewRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      v.object({
        view_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      v.object({
        view_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.picklist(['incoming', 'my', 'my_groups']),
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
      v.object({
        view_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/count',
    sValidator(
      'param',
      v.object({
        view_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/execute',
    sValidator(
      'param',
      v.object({
        view_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          sort_by: v.string(),
          sort_order: v.string(),
          include: v.string(),
          exclude: v.string(),
          group_by: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/export',
    sValidator(
      'param',
      v.object({
        view_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/tickets',
    sValidator(
      'param',
      v.object({
        view_id: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
      }),
    ),
    sValidator('query', v.partial(v.object({ sort_by: v.string(), sort_order: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/active',
    sValidator(
      'query',
      v.partial(
        v.object({
          access: v.string(),
          group_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sort_by: v.string(),
          sort_order: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/views/compact', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/count_many', sValidator('query', v.object({ ids: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/views/destroy_many',
    sValidator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/views/preview',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          include: v.string(),
          exclude: v.string(),
        }),
      ),
    ),
    sValidator('json', ViewPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/views/preview/count', sValidator('json', ViewPreviewCountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/views/search',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        access: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/show_many',
    sValidator(
      'query',
      v.object({
        ids: v.string(),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/views/update_many', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/workspaces',
    sValidator('json', v.partial(v.object({ workspace: WorkspaceInputSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/workspaces/:workspace_id',
    sValidator(
      'param',
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/workspaces/:workspace_id',
    sValidator(
      'param',
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', v.partial(v.object({ workspace: WorkspaceInputSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/:workspace_id',
    sValidator(
      'param',
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/destroy_many',
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/workspaces/reorder',
    sValidator('json', v.partial(v.object({ ids: v.array(v.number()) }))),
    (c) => { throw new Error('Not implemented') },
  )
