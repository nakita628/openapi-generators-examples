import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        target_type: Type.String(),
        target_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        source_type: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/account/email_settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/account/email_settings',
    tbValidator('json', UpdateEmailSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/settings',
    tbValidator('query', Type.Object({ authenticity_token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/account/settings',
    tbValidator('json', AccountSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/accounts',
    tbValidator('json', TrialAccountRequestSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          account: Type.Object(
            {
              _zd_choose_shard_udupi: Type.Optional(
                Type.Union([
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Null(),
                ]),
              ),
              currency: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Currency code for the account.' }),
                  Type.Null(),
                ]),
              ),
              employee_service_suite_trial: Type.Optional(
                Type.Union(
                  [
                    Type.Union([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Null(),
                    ]),
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'Provisions an Employee Service Suite trial (a professional-plan `employee_service_suite` SKU expiring in 14 days) with `account.account_type` set to `pre_spp`. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`). Takes effect only when `zendesk_suite_trial` is not set, which is evaluated first.',
                  },
                ),
              ),
              google_apps_domain: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Google Workspace domain to associate with the account. Must not already be routed to another account and must not be `gmail.com`; either returns `409 Conflict`.',
                  }),
                  Type.Null(),
                ]),
              ),
              help_desk_size: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "Free-form description of the expected number of agents, for example `Small Team`, `1-9` or `Large group`. Surfaced verbatim as `company_size` in the signup tracking properties (`Account::Tracking`); any categorisation happens downstream of this repository. Not enforced by this controller's own gates; `Account` validates its presence on create, but the record is created by the account service, out of process. `null` and omission are indistinguishable here.",
                  }),
                  Type.Null(),
                ]),
              ),
              language: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Locale for the new account, for example `ja`. Copied to `account.locale` before the payload is forwarded.',
                  }),
                  Type.Null(),
                ]),
              ),
              multiproduct: Type.Optional(
                Type.Union(
                  [
                    Type.Union([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Null(),
                    ]),
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      "Legacy switch for the account's product configuration. PLATOPS-1372 removed the multiproduct branch and the legacy Classic fallback from `create`, so this controller no longer reads the value and it has no effect on which service handles the request. It is still accepted by the parameter gate and forwarded verbatim to the account service like every other permitted property; whether it affects provisioning is decided by the account service, outside this repository. The value the account service returns is echoed back as `account.multiproduct` in the response body.",
                  },
                ),
              ),
              name: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "The name of the account. Not enforced by this controller's own gates; accepted and forwarded to the account service, which decides whether it is required. `null` and omission are indistinguishable here.",
                  }),
                  Type.Null(),
                ]),
              ),
              remote_authentication: Type.Optional(
                Type.Union(
                  [
                    TrialAccountRemoteAuthenticationInputSchema,
                    Type.Union([Type.Object({}), Type.Null()]),
                  ],
                  {
                    description:
                      'Single sign-on configuration for the new account. Accepted and forwarded to the account service verbatim; this controller does not read it.',
                  },
                ),
              ),
              remote_login_url: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Remote login URL for the account. Distinct from `remote_authentication.remote_login_url`; both are accepted and forwarded.',
                  }),
                  Type.Null(),
                ]),
              ),
              source: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Provisioning channel this signup came from. Also copied into `trial_extras.source` when present.',
                  }),
                  Type.Null(),
                ]),
              ),
              subdomain: Type.String({
                minLength: 1,
                description:
                  'The subdomain to provision, and the only place this controller looks for it. Must match `^[a-z0-9][a-z0-9-]{1,}[a-z0-9]$` (`SUBDOMAIN_PATTERN`, lib/vars.rb), must not start with `xn--`, and must be neither taken nor reserved; the value is trimmed of surrounding whitespace before those checks run. A missing, blank, invalid, reserved or taken subdomain returns `409 Conflict` with a `success: false` body rather than a validation error. Note that a successful request locks the subdomain in the shared cache for 60 seconds *before* the account is created, so retrying a request that failed with a `422` returns a `409` until the lock expires.',
              }),
              suite_trial: Type.Optional(
                Type.Union(
                  [
                    Type.Union([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Null(),
                    ]),
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'Provisions a `suite` trial SKU instead of the default `support` SKU. Also copied into `trial_extras.suite_trial` when present. Declared as a boolean in the parameter gate, which also accepts and coerces the string and integer spellings `"true"`, `"1"`, `"on"`, `1`, `"false"`, `"0"` and `0`.',
                  },
                ),
              ),
              utc_offset: Type.Optional(
                Type.Union(
                  [
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ]),
                    Type.String(),
                  ],
                  {
                    description:
                      'Time zone for the new account, given either as a UTC offset (for example `7` or `"7"`) or as an ActiveSupport time zone name. Resolved by `Account::Localization.utc_to_tz` into `account.time_zone`; an unrecognised, empty or `null` value falls back to `Eastern Time (US & Canada)`.',
                  },
                ),
              ),
              zendesk_suite_trial: Type.Optional(
                Type.Union(
                  [
                    Type.Union([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Null(),
                    ]),
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'Provisions a Zendesk Suite trial (a professional-plan `zendesk_suite` SKU expiring in 14 days) rather than the default SKU. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`); every other value is ignored. Evaluated before `employee_service_suite_trial`.',
                  },
                ),
              ),
            },
            {
              description:
                'Attributes of the trial account to provision. Corresponds to `Api::V2::AccountsController::ACCOUNT_PARAMETER`.',
            },
          ),
          address: Type.Object(
            {
              city: Type.Optional(Type.Union([Type.String({ description: 'City.' }), Type.Null()])),
              phone: Type.Union(
                [
                  Type.String({ minLength: 1 }),
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ],
                {
                  description:
                    'Contact phone number. A missing or blank value returns `422 Unprocessable Entity` with "Address phone can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`). No format is enforced.',
                },
              ),
              province: Type.Optional(
                Type.Union([
                  Type.String({ description: 'State, province or region.' }),
                  Type.Null(),
                ]),
              ),
              street: Type.Optional(
                Type.Union([Type.String({ description: 'Street address.' }), Type.Null()]),
              ),
              zip: Type.Optional(
                Type.Union([Type.String({ description: 'Postal code.' }), Type.Null()]),
              ),
            },
            {
              description:
                'Contact address for the trial account. Corresponds to `Api::V2::AccountsController::ADDRESS_PARAMETER`.',
            },
          ),
          agents: Type.Optional(
            Type.Union([
              Type.Array(TrialAccountAgentInputSchema, {
                description:
                  'Additional agents to invite into the new account. Forwarded to the account creator; this controller does not read the value.',
              }),
              Type.Null(),
            ]),
          ),
          force_pod_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Pins the new account to a specific pod. When present it is forwarded as `pod_id` to the account creator.',
              }),
              Type.Null(),
            ]),
          ),
          owner: Type.Object(
            {
              email: Type.String({
                minLength: 1,
                description:
                  "The owner's email address. A malformed address returns `422 Unprocessable Entity` (`Zendesk::Accounts::CreationParamsValidator#valid_owner_email`).",
              }),
              is_verified: Type.Optional(
                Type.Union(
                  [
                    Type.Union([Type.String(), Type.Null()]),
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      "Marks the owner's email as already verified. Only the values `1` and `true` (in their string, boolean or integer spellings) count as verified; the controller normalises whatever is supplied to a boolean before forwarding it, so any other value, `null`, and omitting the property, mean unverified.",
                  },
                ),
              ),
              name: Type.String({
                minLength: 1,
                description:
                  'The owner\'s full name. A missing or blank value returns `422 Unprocessable Entity` with "Owner name can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`).',
              }),
              password: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Initial password for the owner. When omitted the owner is created without one and is expected to set it through the owner verification link returned in the response.',
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'Attributes of the owner to create alongside the trial account. Corresponds to `Api::V2::AccountsController::OWNER_PARAMETER`.',
            },
          ),
          partner: Type.Optional(
            Type.Union(
              [TrialAccountPartnerInputSchema, Type.Union([Type.Object({}), Type.Null()])],
              {
                description:
                  'Reseller/partner attribution for the account. Accepted and forwarded to the account service verbatim; this controller does not read it. The `partner_name`/`partner_url` account settings these historically became were written on the Classic creation path, removed by PLATOPS-1372.',
              },
            ),
          ),
          trial_extras: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Free-form bag of trial metadata. Every value is coerced to a string, and the controller then injects `confirm_origin`, `creation_channel`, `original_remote_ip`, `region`, and copies `account.source` and `account.suite_trial` into it (`AccountsController#account_creation_params_trial_extras`). Declared as `Parameters.anything`, so a non-object value passes the parameter gate but then fails when the controller iterates it.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          description:
            'Payload for provisioning a trial account through the reseller API. This controller does not filter the payload down before use: after the parameter gate it forwards the whole request body verbatim to the account creator, adding `skus`, `pod_id` and the derived `account.time_zone`, `account.locale`, `account.account_type` and `owner.is_verified`. Every request goes to `api/services/accounts` on the account service, with the SKU chosen by `account.zendesk_suite_trial` and `account.employee_service_suite_trial`; the multiproduct branch and the legacy Classic fallback that PLATOPS-1372 removed were the only alternatives. All requests merge a `trial_extras` bag into the payload. Unknown keys are stripped before the request is forwarded.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/available',
    tbValidator('query', Type.Object({ subdomain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        sort: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities/:activity_id',
    tbValidator(
      'param',
      Type.Object({
        activity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    tbValidator(
      'query',
      Type.Object({
        include_users: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/api_tokens', tbValidator('json', CreateApiTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/api_tokens/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateApiTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/api_tokens/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval_clarification_flow_messages',
    tbValidator(
      'json',
      Type.Object({
        approval_request_id: Type.String({
          description: 'The id of the approval request to add the message to',
          examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        }),
        message: Type.String({
          description: 'The content of the message',
          examples: ['Can you clarify the budget line?'],
        }),
        raw: Type.Optional(
          Type.Union([
            Type.Any({
              description:
                'Slack rich-text blocks for the message. Only used when `via` is `SLACK`',
            }),
            Type.Null(),
          ]),
        ),
        via: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('SUPPORT'), Type.Literal('SLACK'), Type.Literal('')], {
              description:
                'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_clarification_flow_messages/:approval_request_id',
    tbValidator('param', Type.Object({ approval_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_requests',
    tbValidator(
      'query',
      Type.Object({
        'filter[status]': Type.Optional(Type.String()),
        'filter[assignee_user_id]': Type.Optional(Type.String()),
        'filter[assignee_group_id]': Type.Optional(Type.String()),
        before_cursor: Type.Optional(Type.String()),
        after_cursor: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval_requests',
    tbValidator('json', ApprovalRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id',
    tbValidator('param', Type.Object({ workflow_instance_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id/decision',
    tbValidator('param', Type.Object({ workflow_instance_id: Type.String(), id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        notes: Type.Optional(
          Type.String({ description: 'Optional notes to record with the decision' }),
        ),
        status: Type.String({
          description:
            'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/withdraw',
    tbValidator('param', Type.Object({ workflow_instance_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        withdrawn_reason: Type.String({
          description: 'Reason provided for withdrawing the approval request(s)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/attachments/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/attachments/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/attachments/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/audit_logs',
    tbValidator(
      'query',
      Type.Object({
        'ids[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        'filter[source_type]': Type.Optional(Type.String()),
        'filter[source_id]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[actor_id]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[ip_address]': Type.Optional(Type.String()),
        'filter[created_at]': Type.Optional(Type.String()),
        'filter[action]': Type.Optional(Type.String()),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/audit_logs/:audit_log_id',
    tbValidator(
      'param',
      Type.Object({
        audit_log_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/audit_logs/export',
    tbValidator(
      'query',
      Type.Object({
        'filter[source_type]': Type.Optional(Type.String()),
        'filter[source_id]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[actor_id]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[ip_address]': Type.Optional(Type.String()),
        'filter[created_at]': Type.Optional(Type.String()),
        'filter[action]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/autocomplete/tags',
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/autocomplete/tags',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'A substring of a tag to search for' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/automations', tbValidator('json', AutomationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/automations/:automation_id',
    tbValidator(
      'param',
      Type.Object({
        automation_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/automations/:automation_id',
    tbValidator(
      'param',
      Type.Object({
        automation_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AutomationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/automations/:automation_id',
    tbValidator(
      'param',
      Type.Object({
        automation_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/automations/active', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/automations/destroy_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/automations/update_many',
    tbValidator('json', AutomationsUpdateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/bookmarks', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/bookmarks', tbValidator('json', BookmarkCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/bookmarks/:bookmark_id',
    tbValidator(
      'param',
      Type.Object({
        bookmark_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brand_agents',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/brand_agents', tbValidator('json', BrandAgentCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/brand_agents/:brand_agent_id',
    tbValidator('param', Type.Object({ brand_agent_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brand_agents/:brand_agent_id',
    tbValidator('param', Type.Object({ brand_agent_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        assignable_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include: Type.Optional(Type.Literal('permissions')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/brands', tbValidator('json', BrandCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/brands/:brand_id',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', BrandUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brands/:brand_id',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/agents',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/check_host_mapping',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id/logo',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        'brand[logo][uploaded_data]': Type.String({ description: 'Brand logo image file' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brands/:brand_id/logo',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', BrandUserMigrationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        migration_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        migration_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('not_started'),
              Type.Literal('in_progress'),
              Type.Literal('failed'),
              Type.Literal('conflicted'),
              Type.Literal('completed'),
              Type.Literal('all'),
            ],
            { default: 'not_started' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        migration_id: Type.String(),
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        migration_id: Type.String(),
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/inconsistent',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        migration_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/migrate_many',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        migration_id: Type.String(),
      }),
    ),
    tbValidator('json', BrandUserMigrationBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/preview_many',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        migration_id: Type.String(),
      }),
    ),
    tbValidator('json', BrandUserMigrationBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/validations',
    tbValidator(
      'param',
      Type.Object({
        brand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        migration_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/check_host_mapping',
    tbValidator('query', Type.Object({ host_mapping: Type.String(), subdomain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/channels/twitter/monitored_twitter_handles', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/channels/twitter/monitored_twitter_handles/:monitored_twitter_handle_id',
    tbValidator(
      'param',
      Type.Object({
        monitored_twitter_handle_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/channels/twitter/tickets', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/channels/twitter/tickets/:comment_id/statuses',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ ids: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/tickets/:ticket_id/display',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/users/:user_id/display',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/tickets',
    tbValidator('json', TicketCreateVoicemailTicketRequestSchema),
    tbValidator(
      'form',
      Type.Object({
        display_to_agent: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ticket: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                additional_collaborators: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.String({ description: 'Email address or user ID as a string' }),
                        Type.Object(
                          {
                            email: Type.String({ format: 'email' }),
                            name: Type.Optional(Type.String()),
                          },
                          { description: 'User with name and email' },
                        ),
                      ],
                      {
                        description:
                          'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                        examples: [{ email: 'someone@example.com', name: 'Someone Special' }],
                      },
                    ),
                    {
                      description:
                        'Write only. An array of numeric IDs, emails, or objects containing name and email properties. See [Setting Collaborators](/api-reference/ticketing/tickets/tickets/#setting-collaborators). An email notification is sent to them when the ticket is updated',
                      writeOnly: true,
                    },
                  ),
                ),
                allow_attachments: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                allow_channelback: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                assignee_email: Type.Optional(
                  Type.String({
                    format: 'email',
                    description:
                      'Write only. The email address of the agent to assign the ticket to',
                    writeOnly: true,
                  }),
                ),
                assignee_id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                attribute_value_ids: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'Write only. An array of the IDs of attribute values to be associated with the ticket',
                      writeOnly: true,
                    },
                  ),
                ),
                brand_id: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.String(),
                      Type.Null(),
                    ],
                    {
                      description:
                        'The id of the brand this ticket is associated with. See [Setting up multiple brands](https://support.zendesk.com/hc/en-us/articles/4408829476378)',
                    },
                  ),
                ),
                collaborator_ids: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: "The ids of users currently CC'ed on the ticket" },
                  ),
                ),
                collaborators: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.String({ description: 'Email address or user ID as a string' }),
                        Type.Object(
                          {
                            email: Type.String({ format: 'email' }),
                            name: Type.Optional(Type.String()),
                          },
                          { description: 'User with name and email' },
                        ),
                      ],
                      {
                        description:
                          'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                        examples: [{ email: 'someone@example.com', name: 'Someone Special' }],
                      },
                    ),
                    {
                      description:
                        "Write only. Users to add as cc's when creating a ticket. See [Setting Collaborators](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-collaborators)",
                      writeOnly: true,
                    },
                  ),
                ),
                comment: Type.Optional(
                  Type.Object(
                    {
                      add_short_url: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      attachments: Type.Optional(
                        Type.Array(
                          Type.Intersect(
                            [
                              Type.Object({
                                content_type: Type.Optional(
                                  Type.String({
                                    description:
                                      'The content type of the image. Example value: "image/png"',
                                    readOnly: true,
                                  }),
                                ),
                                content_url: Type.Optional(
                                  Type.String({
                                    description:
                                      'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                                    readOnly: true,
                                  }),
                                ),
                                deleted: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                file_name: Type.Optional(
                                  Type.String({
                                    description: 'The name of the image file',
                                    readOnly: true,
                                  }),
                                ),
                                height: Type.Optional(
                                  Type.Union([
                                    Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    Type.Null(),
                                  ]),
                                ),
                                id: Type.Optional(
                                  Codec(
                                    Type.Refine(
                                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                      (value) => Number.isSafeInteger(Number(value)),
                                      () => 'must be a safe integer',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                ),
                                inline: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                malware_access_override: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                malware_scan_result: Type.Optional(
                                  Type.String({
                                    description:
                                      'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                                    readOnly: true,
                                  }),
                                ),
                                mapped_content_url: Type.Optional(
                                  Type.String({
                                    description:
                                      'The URL the attachment image file has been mapped to',
                                    readOnly: true,
                                  }),
                                ),
                                size: Type.Optional(
                                  Codec(
                                    Type.Refine(
                                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                      (value) => Number.isSafeInteger(Number(value)),
                                      () => 'must be a safe integer',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                ),
                                url: Type.Optional(
                                  Type.String({
                                    description: 'A URL to access the attachment details',
                                    readOnly: true,
                                  }),
                                ),
                                width: Type.Optional(
                                  Type.Union([
                                    Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                              Type.Object({
                                thumbnails: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      content_type: Type.Optional(
                                        Type.String({
                                          description:
                                            'The content type of the image. Example value: "image/png"',
                                          readOnly: true,
                                        }),
                                      ),
                                      content_url: Type.Optional(
                                        Type.String({
                                          description:
                                            'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                                          readOnly: true,
                                        }),
                                      ),
                                      deleted: Type.Optional(
                                        Codec(
                                          Type.String({
                                            pattern:
                                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                          }),
                                        )
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
                                          .Encode((value) => (value ? 'true' : 'false')),
                                      ),
                                      file_name: Type.Optional(
                                        Type.String({
                                          description: 'The name of the image file',
                                          readOnly: true,
                                        }),
                                      ),
                                      height: Type.Optional(
                                        Type.Union([
                                          Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          Type.Null(),
                                        ]),
                                      ),
                                      id: Type.Optional(
                                        Codec(
                                          Type.Refine(
                                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                            (value) => Number.isSafeInteger(Number(value)),
                                            () => 'must be a safe integer',
                                          ),
                                        )
                                          .Decode((value) => Number(value))
                                          .Encode((value) => String(value)),
                                      ),
                                      inline: Type.Optional(
                                        Codec(
                                          Type.String({
                                            pattern:
                                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                          }),
                                        )
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
                                          .Encode((value) => (value ? 'true' : 'false')),
                                      ),
                                      malware_access_override: Type.Optional(
                                        Codec(
                                          Type.String({
                                            pattern:
                                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                          }),
                                        )
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
                                          .Encode((value) => (value ? 'true' : 'false')),
                                      ),
                                      malware_scan_result: Type.Optional(
                                        Type.String({
                                          description:
                                            'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                                          readOnly: true,
                                        }),
                                      ),
                                      mapped_content_url: Type.Optional(
                                        Type.String({
                                          description:
                                            'The URL the attachment image file has been mapped to',
                                          readOnly: true,
                                        }),
                                      ),
                                      size: Type.Optional(
                                        Codec(
                                          Type.Refine(
                                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                            (value) => Number.isSafeInteger(Number(value)),
                                            () => 'must be a safe integer',
                                          ),
                                        )
                                          .Decode((value) => Number(value))
                                          .Encode((value) => String(value)),
                                      ),
                                      url: Type.Optional(
                                        Type.String({
                                          description: 'A URL to access the attachment details',
                                          readOnly: true,
                                        }),
                                      ),
                                      width: Type.Optional(
                                        Type.Union([
                                          Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          Type.Null(),
                                        ]),
                                      ),
                                    }),
                                    {
                                      description:
                                        'An array of attachment objects. Note that photo thumbnails do not have thumbnails',
                                      readOnly: true,
                                    },
                                  ),
                                ),
                              }),
                            ],
                            {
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
                            },
                          ),
                          {
                            description:
                              'Attachments, if any. See [Attachment](/api-reference/ticketing/tickets/ticket-attachments/)',
                            readOnly: true,
                          },
                        ),
                      ),
                      audit_id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      author_id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      body: Type.Optional(
                        Type.String({ description: 'The comment string. See [Bodies](#bodies)' }),
                      ),
                      channel_back: Type.Optional(
                        Type.String({
                          description: 'Internal channel back identifier for the comment',
                        }),
                      ),
                      channel_source_id: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'Internal channel source identifier for the comment',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      created_at: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The time the comment was created',
                          readOnly: true,
                        }),
                      ),
                      html_body: Type.Optional(
                        Type.String({
                          description: 'The comment formatted as HTML. See [Bodies](#bodies)',
                        }),
                      ),
                      id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      metadata: Type.Optional(
                        Type.Any({
                          description:
                            'System information (web client, IP address, etc.) and comment flags, if any. See [Comment flags](#comment-flags)',
                          readOnly: true,
                        }),
                      ),
                      plain_body: Type.Optional(
                        Type.String({
                          description: 'The comment presented as plain text. See [Bodies](#bodies)',
                          readOnly: true,
                        }),
                      ),
                      public: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      translate_to: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'The locale code to translate the comment body to.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      type: Type.Optional(
                        Type.String({
                          description:
                            '`Comment` or `VoiceComment`. The JSON object for adding voice comments to tickets is different. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets)',
                          readOnly: true,
                        }),
                      ),
                      uploads: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'List of tokens received from [uploading files](/api-reference/ticketing/tickets/ticket-attachments/#upload-files) for comment attachments. The files are attached by creating or updating tickets with the tokens. See [Attaching files](/api-reference/ticketing/tickets/tickets/#attaching-files) in Tickets',
                        }),
                      ),
                      via: Type.Optional(TicketAuditViaObjectSchema),
                    },
                    {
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
                    },
                  ),
                ),
                created_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'When this record was created',
                    readOnly: true,
                  }),
                ),
                custom_fields: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Object(
                        {
                          id: Type.Union(
                            [
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.String(),
                            ],
                            { description: 'The ID of the custom field', examples: [27642] },
                          ),
                          value: Type.Optional(
                            Type.Union(
                              [
                                Type.String(),
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                Type.Array(Type.String()),
                                Type.Null(),
                              ],
                              {
                                description:
                                  'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                examples: ['745'],
                              },
                            ),
                          ),
                        },
                        { description: 'A ticket custom field value assignment' },
                      ),
                      Type.Any({
                        description:
                          'Alternative format using field ID as key, e.g. {"123": "value"}',
                      }),
                    ]),
                    {
                      description:
                        'Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\nSee [Setting custom field values](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-custom-field-values)\n',
                    },
                  ),
                ),
                custom_status_id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                description: Type.Optional(
                  Type.String({
                    description:
                      'The first comment on the ticket. When [creating a ticket](#create-ticket), use `comment` to set the description.\nSee [Description and first comment](#description-and-first-comment).\nOn create, can be set directly as an alternative to `comment`. Silently ignored on update.\n',
                  }),
                ),
                due_at: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'If this is a ticket of type "task" it has a due date.  Due date format uses [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format',
                    }),
                    Type.Null(),
                  ]),
                ),
                email_cc_ids: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        "The ids of agents or end users currently CC'ed on the ticket. See [CCs and followers resources](https://support.zendesk.com/hc/en-us/articles/4408822451482) in the Support Help Center",
                      readOnly: true,
                    },
                  ),
                ),
                email_ccs: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Intersect([
                        Type.Object({
                          action: Type.Optional(
                            Type.Union([Type.Literal('put'), Type.Literal('delete')]),
                          ),
                          user_email: Type.Optional(Type.String({ format: 'email' })),
                          user_id: Type.Optional(
                            Type.Union([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.String(),
                            ]),
                          ),
                          user_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        }),
                        Type.Object({
                          action: Type.Optional(
                            Type.Union([Type.Literal('put'), Type.Literal('delete')]),
                          ),
                          user_email: Type.Optional(Type.String()),
                          user_name: Type.Optional(Type.String()),
                        }),
                      ]),
                      {
                        description:
                          'Write only. An array of objects that represent agent or end users email CCs to add or delete from the ticket. See [Setting email CCs](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-email-ccs). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                        writeOnly: true,
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                encoded_id: Type.Optional(
                  Type.String({
                    description: "An encoded string representing the ticket's unique identifier",
                    readOnly: true,
                  }),
                ),
                external_id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'An id you can use to link Zendesk Support tickets to local records',
                    }),
                    Type.Null(),
                  ]),
                ),
                fields: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Object(
                        {
                          id: Type.Union(
                            [
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.String(),
                            ],
                            { description: 'The ID of the custom field', examples: [27642] },
                          ),
                          value: Type.Optional(
                            Type.Union(
                              [
                                Type.String(),
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                Type.Array(Type.String()),
                                Type.Null(),
                              ],
                              {
                                description:
                                  'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                examples: ['745'],
                              },
                            ),
                          ),
                        },
                        { description: 'A ticket custom field value assignment' },
                      ),
                      Type.Any({
                        description:
                          'Alternative format using field ID as key, e.g. {"123": "value"}',
                      }),
                    ]),
                    {
                      description:
                        'Alias for custom_fields. Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\n',
                    },
                  ),
                ),
                follower_ids: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The ids of agents currently following the ticket. Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                      readOnly: true,
                    },
                  ),
                ),
                followers: Type.Optional(
                  Type.Array(
                    Type.Object({
                      action: Type.Optional(
                        Type.Union([Type.Literal('put'), Type.Literal('delete')]),
                      ),
                      user_email: Type.Optional(Type.String({ format: 'email' })),
                      user_id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.String(),
                        ]),
                      ),
                      user_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                    {
                      description:
                        'Write only. An array of objects that represents agent followers to add or delete from the ticket. See [Setting followers](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-followers). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                      writeOnly: true,
                    },
                  ),
                ),
                followup_ids: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The ids of the followups created from this ticket. Ids are only visible once the ticket is closed',
                      readOnly: true,
                    },
                  ),
                ),
                forum_topic_id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                from_messaging_channel: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                generated_timestamp: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                group_id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                has_incidents: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                is_public: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                macro_id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                macro_ids: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.String(),
                    ]),
                    {
                      description:
                        'Write only. List of macro IDs to be recorded in the ticket audit',
                      writeOnly: true,
                    },
                  ),
                ),
                metadata: Type.Optional(
                  Type.Any({
                    description:
                      'Write only. Metadata for the audit. In the `audit` object, the data is specified in the `custom` property of the `metadata` object. See [Setting Metadata](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-metadata)',
                    writeOnly: true,
                  }),
                ),
                organization_id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                origin_zrn: Type.Optional(
                  Type.String({
                    description:
                      'Write only. The Zendesk Resource Name (ZRN) of the origin for this ticket',
                    writeOnly: true,
                  }),
                ),
                priority: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal('urgent'),
                        Type.Literal('high'),
                        Type.Literal('normal'),
                        Type.Literal('low'),
                      ],
                      { description: 'The urgency with which the ticket should be addressed' },
                    ),
                    Type.Null(),
                  ]),
                ),
                problem_id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                raw_subject: Type.Optional(
                  Type.String({
                    description:
                      'The dynamic content placeholder, if present, or the "subject" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen set on create or update, overrides the `subject` field.\n',
                  }),
                ),
                recipient: Type.Optional(
                  Type.Union(
                    [
                      Type.String(),
                      Type.Array(Type.String()),
                      Type.Object({
                        email: Type.Optional(Type.String({ format: 'email' })),
                        name: Type.Optional(Type.String()),
                      }),
                    ],
                    {
                      description:
                        'The original recipient e-mail address of the ticket. Notification emails for the ticket are sent from this address',
                    },
                  ),
                ),
                requester: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ description: 'Email address or username' }),
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: "The user's primary email address",
                            }),
                          ),
                          locale: Type.Optional(
                            Type.String({ description: 'The user\'s locale (e.g., "en-US")' }),
                          ),
                          locale_id: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          name: Type.Optional(Type.String({ description: "The user's name" })),
                          organization_id: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          role: Type.Optional(
                            Type.String({
                              description: 'The user\'s role (e.g., "end-user", "agent", "admin")',
                            }),
                          ),
                          verified: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                        },
                        { description: 'User creation attributes' },
                      ),
                    ],
                    {
                      description:
                        'Write only. Alternative to requester_id for specifying the ticket requester.\n\nCan be provided as:\n- Email string: "user@example.com"\n- User ID integer: 12345\n- User object: {name: "John Doe", email: "john@example.com"}\n\nIf both requester and requester_id are provided, requester_id takes precedence.\n\nWhen creating a ticket, if the user doesn\'t exist, they may be created\nautomatically depending on account settings.\n',
                      writeOnly: true,
                    },
                  ),
                ),
                requester_id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                safe_update: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                satisfaction_probability: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                satisfaction_rating: Type.Optional(
                  Type.Any({
                    description:
                      'The satisfaction rating of the ticket, if it exists, or the state of satisfaction, "offered" or "unoffered". The value is null for plan types that don\'t support CSAT',
                    readOnly: true,
                  }),
                ),
                sharing_agreement_ids: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'An array of the numeric IDs of sharing agreements. Note that this replaces any existing agreements',
                    },
                  ),
                ),
                sharing_agreements: Type.Optional(
                  Type.Union(
                    [
                      Type.Object(
                        {
                          custom_fields: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  id: Type.Union(
                                    [
                                      Codec(
                                        Type.Refine(
                                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                          (value) => Number.isSafeInteger(Number(value)),
                                          () => 'must be a safe integer',
                                        ),
                                      )
                                        .Decode((value) => Number(value))
                                        .Encode((value) => String(value)),
                                      Type.String(),
                                    ],
                                    {
                                      description: 'The ID of the custom field',
                                      examples: [27642],
                                    },
                                  ),
                                  value: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Codec(
                                          Type.Refine(
                                            Type.String({
                                              pattern:
                                                '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                            }),
                                            (value) => Number.isFinite(Number(value)),
                                            () => 'must be a finite number',
                                          ),
                                        )
                                          .Decode((value) => Number(value))
                                          .Encode((value) => String(value)),
                                        Codec(
                                          Type.String({
                                            pattern:
                                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                          }),
                                        )
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
                                          .Encode((value) => (value ? 'true' : 'false')),
                                        Type.Array(Type.String()),
                                        Type.Null(),
                                      ],
                                      {
                                        description:
                                          'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                        examples: ['745'],
                                      },
                                    ),
                                  ),
                                },
                                { description: 'A ticket custom field value assignment' },
                              ),
                            ),
                          ),
                          id: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        },
                        { description: 'A sharing agreement configuration to apply to a ticket' },
                      ),
                      Type.Array(
                        Type.Object(
                          {
                            custom_fields: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    id: Type.Union(
                                      [
                                        Codec(
                                          Type.Refine(
                                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                            (value) => Number.isSafeInteger(Number(value)),
                                            () => 'must be a safe integer',
                                          ),
                                        )
                                          .Decode((value) => Number(value))
                                          .Encode((value) => String(value)),
                                        Type.String(),
                                      ],
                                      {
                                        description: 'The ID of the custom field',
                                        examples: [27642],
                                      },
                                    ),
                                    value: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.String(),
                                          Codec(
                                            Type.Refine(
                                              Type.String({
                                                pattern:
                                                  '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                              }),
                                              (value) => Number.isFinite(Number(value)),
                                              () => 'must be a finite number',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          Type.Array(Type.String()),
                                          Type.Null(),
                                        ],
                                        {
                                          description:
                                            'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                          examples: ['745'],
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'A ticket custom field value assignment' },
                                ),
                              ),
                            ),
                            id: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          },
                          { description: 'A sharing agreement configuration to apply to a ticket' },
                        ),
                      ),
                    ],
                    {
                      description:
                        'Write only. Sharing agreement configuration for the ticket.\nAccepts a single object or an array of objects.\n',
                      writeOnly: true,
                    },
                  ),
                ),
                status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('new'),
                      Type.Literal('open'),
                      Type.Literal('pending'),
                      Type.Literal('hold'),
                      Type.Literal('solved'),
                      Type.Literal('closed'),
                    ],
                    {
                      description:
                        "The state of the ticket.\n\nIf your account has activated custom ticket statuses, this is the ticket's\nstatus category. See [custom ticket statuses](#custom-ticket-statuses)\n",
                    },
                  ),
                ),
                subject: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The value of the subject field for this ticket. See [Subject](/api-reference/ticketing/tickets/tickets/#subject)\n',
                    }),
                    Type.Null(),
                  ]),
                ),
                submitter_id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                support_type: Type.Optional(
                  Type.Union([
                    Type.Union([Type.Literal('agent'), Type.Literal('ai_agent')], {
                      description: 'The type of support that handled the ticket',
                    }),
                    Type.Null(),
                  ]),
                ),
                suspended_ticket_id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                suspension_type_id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                system_metadata: Type.Optional(
                  Type.Object(
                    {
                      client: Type.Optional(Type.String()),
                      ip_address: Type.Optional(Type.String()),
                    },
                    {
                      description:
                        'Write only. System metadata for the ticket, typically set by internal clients',
                      writeOnly: true,
                    },
                  ),
                ),
                tags: Type.Optional(
                  Type.Union(
                    [
                      Type.Array(Type.String(), { description: 'An array of tag strings' }),
                      Type.String({ description: 'A single tag string' }),
                    ],
                    {
                      description:
                        'The tags applied to this ticket. Unless otherwise specified, the [set tag](/api-reference/ticketing/ticket-management/tags/#set-tags) behavior is used, which overwrites and replaces existing tags',
                    },
                  ),
                ),
                tde_workspace: Type.Optional(
                  Type.Object(
                    {
                      previous_workspace: Type.Optional(
                        Type.Object({
                          id: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          title: Type.Optional(Type.String()),
                        }),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('ADD'),
                          Type.Literal('CHANGE'),
                          Type.Literal('DELETE'),
                        ]),
                      ),
                      workspace: Type.Optional(
                        Type.Object({
                          id: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          title: Type.Optional(Type.String()),
                        }),
                      ),
                    },
                    {
                      description: 'Write only. TDE workspace information for the ticket',
                      writeOnly: true,
                    },
                  ),
                ),
                ticket_form_id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                tpe_voice_comment: Type.Optional(
                  Type.Object(
                    {
                      agent_id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      answering_machine_detection_status: Type.Optional(
                        Type.Union([Type.String(), Type.Null()]),
                      ),
                      app_id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      app_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      author_id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      call_connected_at: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      call_disposition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      call_ended_at: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      call_id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      call_recording_consent: Type.Optional(
                        Type.Union([Type.String(), Type.Null()]),
                      ),
                      call_recording_consent_action: Type.Optional(
                        Type.Union([Type.String(), Type.Null()]),
                      ),
                      call_recording_consent_keypress: Type.Optional(
                        Type.Union([Type.String(), Type.Null()]),
                      ),
                      call_started_at: Type.Optional(Type.String({ format: 'date-time' })),
                      call_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      callback_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      callback_requested_at: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      completion_status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      connection_attempts: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      consultation_time: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      direction: Type.Optional(Type.String()),
                      disconnection_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      dnis: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      duration: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      end_user_id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      end_user_location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      exceeded_queue_time: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                          Type.Null(),
                        ]),
                      ),
                      extension: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      external_id: Type.Optional(Type.String()),
                      from_line: Type.Optional(Type.String()),
                      from_line_nickname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      hold_time: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      intent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      ivr_destination_group_name: Type.Optional(
                        Type.Union([Type.String(), Type.Null()]),
                      ),
                      ivr_time_spent: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      line_type: Type.Optional(Type.String()),
                      longest_hold_time: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      number_of_holds: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      outside_business_hours: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                          Type.Null(),
                        ]),
                      ),
                      overflowed_to: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      phone_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      public: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      quality_score: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      queue_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      queue_time: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      recorded: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      recording_time: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      recording_type: Type.Optional(Type.String()),
                      recording_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      sentiment_agent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      sentiment_call: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      sentiment_customer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      sentiment_trend: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      short_summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      talk_time: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      time_to_answer: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      title: Type.Optional(Type.String()),
                      to_line: Type.Optional(Type.String()),
                      to_line_nickname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      transcript: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      via_id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      video_recording_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      voicemail: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                          Type.Null(),
                        ]),
                      ),
                      voicemail_requested_at: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      wait_time: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                    },
                    {
                      description:
                        'Write only. A TPE voice comment for Talk Partner Edition tickets',
                      writeOnly: true,
                    },
                  ),
                ),
                type: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal('problem'),
                        Type.Literal('incident'),
                        Type.Literal('question'),
                        Type.Literal('task'),
                      ],
                      { description: 'The type of this ticket' },
                    ),
                    Type.Null(),
                  ]),
                ),
                updated_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'When this record last got updated. It is updated only if the update generates a [ticket event](#incremental-ticket-event-export)',
                    readOnly: true,
                  }),
                ),
                updated_stamp: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'Write only. Datetime of last update received from API. See the `safe_update` property',
                    writeOnly: true,
                  }),
                ),
                url: Type.Optional(
                  Type.String({ description: 'The API url of this ticket', readOnly: true }),
                ),
                via: Type.Optional(
                  Type.Object(
                    {
                      channel: Type.Optional(
                        Type.Union(
                          [
                            Type.String(),
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ],
                          {
                            description:
                              'This tells you how the ticket or event was created. Examples: "web", "mobile", "rule", "system".\nMay be a string name or an integer channel ID.\n',
                          },
                        ),
                      ),
                      source: Type.Optional(
                        Type.Object(
                          {
                            from: Type.Optional(
                              Type.Object({
                                address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                id: Type.Optional(
                                  Type.Union([
                                    Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    Type.Null(),
                                  ]),
                                ),
                                name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              }),
                            ),
                            rel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            to: Type.Optional(
                              Type.Object({
                                address: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                          },
                          {
                            description:
                              'For some channels a source object gives more information about how or why the ticket or event was created\n',
                          },
                        ),
                      ),
                    },
                    {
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
                    },
                  ),
                ),
                via_followup_source_id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                via_id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                voice_comment: Type.Optional(
                  Type.Object(
                    {
                      answered_by_id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      call_duration: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      from: Type.Optional(Type.String({ description: 'Incoming phone number' })),
                      location: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Location of the caller' }),
                          Type.Null(),
                        ]),
                      ),
                      recording_url: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'URL of the recording' }),
                          Type.Null(),
                        ]),
                      ),
                      to: Type.Optional(Type.String({ description: 'Dialed phone number' })),
                      transcription_text: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Transcription of the call' }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    {
                      description:
                        'Write only. A voice comment for Talk tickets. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets/)',
                      writeOnly: true,
                    },
                  ),
                ),
              },
              {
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
              },
            ),
            Type.Object({
              additional_tags: Type.Optional(
                Type.Array(Type.String(), { description: 'An array of tags to add to the ticket' }),
              ),
              remove_tags: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'An array of tags to remove from the ticket',
                }),
              ),
              via_id: Type.Optional(
                Type.Union([Type.Literal(44), Type.Literal(45), Type.Literal(46)], {
                  description: 'Required for Create Ticket operation',
                }),
              ),
              voice_comment: Type.Optional(
                Type.Object({
                  answered_by_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  call_duration: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  from: Type.Optional(Type.String({ description: 'Incoming phone number' })),
                  location: Type.Optional(
                    Type.String({ description: 'Location of the caller (optional)' }),
                  ),
                  public: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  recording_type: Type.Optional(
                    Type.Union(
                      [Type.Literal('call'), Type.Literal('voicemail'), Type.Literal('ai')],
                      { description: 'Type of recording' },
                    ),
                  ),
                  recording_url: Type.Optional(
                    Type.String({ description: 'Incoming phone number' }),
                  ),
                  started_at: Type.Optional(
                    Type.String({ description: 'Timestamp of the call starting time' }),
                  ),
                  to: Type.Optional(Type.String({ description: 'Dialed phone number' })),
                  transcription_text: Type.Optional(
                    Type.String({ description: 'Transcription of the call (optional)' }),
                  ),
                }),
              ),
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/channels/whatsapp_templates',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        integration_id: Type.Optional(Type.String()),
        is_active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        category: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/:template_id/toggle',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        is_active: Type.Boolean({
          description: 'Whether the template should be enabled for the account',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/channels/whatsapp_templates/languages',
    tbValidator('query', Type.Object({ integration_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/toggle_many',
    tbValidator(
      'json',
      Type.Object({
        is_active: Type.Boolean({
          description: 'Whether the templates should be enabled for the account',
        }),
        template_ids: Type.Array(Type.String(), {
          description: 'The WABA (WhatsApp) identifiers of the templates to update',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_file_redactions/:ticket_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_redactions/:ticket_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/comment_redactions/:ticket_comment_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        external_attachment_urls: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Array of attachment URLs belonging to the comment to be redacted.',
          }),
        ),
        html_body: Type.Optional(
          Type.String({
            description:
              'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
          }),
        ),
        ticket_id: Type.Integer({ description: 'The ID of the ticket.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/countries.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/countries/:id.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects',
    tbValidator(
      'query',
      Type.Object({
        include_ui_path: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/custom_objects', tbValidator('json', CustomObjectsCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_objects/:custom_object_key',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_permissions_metadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_ui_path: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator('json', CustomObjectsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator('json', AccessRuleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    tbValidator('param', Type.Object({ custom_object_key: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    tbValidator('param', Type.Object({ custom_object_key: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    tbValidator('param', Type.Object({ custom_object_key: Type.String(), id: Type.String() })),
    tbValidator('json', AccessRuleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/definitions',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_standard_fields: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/fields',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator('json', CustomObjectFieldsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_key: Type.String(),
        custom_object_field_key_or_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_standard_fields: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_key: Type.String(),
        custom_object_field_key_or_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_key: Type.String(),
        custom_object_field_key_or_id: Type.String(),
      }),
    ),
    tbValidator('json', CustomObjectFieldsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/fields/reorder',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator('json', CustomObjectFieldsReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/jobs',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator('json', CustomObjectRecordsBulkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/limits/field_limit',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    tbValidator('param', Type.Object({ custom_object_key: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    tbValidator('param', Type.Object({ custom_object_key: Type.String(), id: Type.String() })),
    tbValidator('json', PermissionPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[ids]': Type.Optional(Type.String()),
        'filter[external_ids]': Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        'page[before]': Type.Optional(Type.String()),
        'page[after]': Type.Optional(Type.String()),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator('json', CustomObjectRecordsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        external_id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        unique_field_value: Type.Optional(
          Type.Record(Type.String(), Type.String(), { examples: [{ vin: '1HGCM82633A004352' }] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        external_id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        unique_field_value: Type.Optional(
          Type.Record(Type.String(), Type.String(), { examples: [{ vin: '1HGCM82633A004352' }] }),
        ),
      }),
    ),
    tbValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    tbValidator(
      'param',
      Type.Object({ custom_object_key: Type.String(), custom_object_record_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    tbValidator(
      'param',
      Type.Object({ custom_object_key: Type.String(), custom_object_record_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    tbValidator(
      'param',
      Type.Object({ custom_object_key: Type.String(), custom_object_record_id: Type.String() }),
    ),
    tbValidator('json', CustomObjectRecordsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    tbValidator(
      'param',
      Type.Object({ custom_object_key: Type.String(), record_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    tbValidator(
      'param',
      Type.Object({ custom_object_key: Type.String(), record_id: Type.String() }),
    ),
    tbValidator(
      'form',
      Type.Object({
        uploaded_data: Type.String({ description: 'The file to upload as an attachment' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_key: Type.String(),
        record_id: Type.String(),
        id: Type.String(),
      }),
    ),
    tbValidator('json', CustomObjectRecordAttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_key: Type.String(),
        record_id: Type.String(),
        id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id/download',
    tbValidator(
      'param',
      Type.Object({
        custom_object_key: Type.String(),
        record_id: Type.String(),
        id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        inline: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/autocomplete',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        'page[before]': Type.Optional(Type.String()),
        'page[after]': Type.Optional(Type.String()),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        field_id: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
        'filter[dynamic_values]': Type.Optional(
          Type.Record(
            Type.String(),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { examples: [{ ticket_brand_id: 456, ticket_fields_123: 123 }] },
          ),
        ),
        requester_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        organization_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/count',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        'page[before]': Type.Optional(Type.String()),
        'page[after]': Type.Optional(Type.String()),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        'page[before]': Type.Optional(Type.String()),
        'page[after]': Type.Optional(Type.String()),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        CustomObjectRecordsFilteredSearchRequestBasicSchema,
        CustomObjectRecordsFilteredSearchRequestComplexSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/show_by_unique_identifier',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        external_id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        unique_field_value: Type.Optional(
          Type.Record(Type.String(), Type.String(), { examples: [{ vin: '1HGCM82633A004352' }] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        external_id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        unique_field_value: Type.Optional(
          Type.Record(Type.String(), Type.String(), { examples: [{ vin: '1HGCM82633A004352' }] }),
        ),
      }),
    ),
    tbValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        external_id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        unique_field_value: Type.Optional(
          Type.Record(Type.String(), Type.String(), { examples: [{ vin: '1HGCM82633A004352' }] }),
        ),
      }),
    ),
    tbValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator('json', ObjectTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_key: Type.String(),
        trigger_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_key: Type.String(),
        trigger_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ObjectTriggerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_key: Type.String(),
        trigger_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/active',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/definitions',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/destroy_many',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/search',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(Type.String()),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/update_many',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator('json', ObjectTriggerBulkUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/custom_objects/limits/object_limit', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/custom_objects/limits/record_limit', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/custom_roles', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/custom_roles', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_roles/:custom_role_id',
    tbValidator(
      'param',
      Type.Object({
        custom_role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_roles/:custom_role_id',
    tbValidator(
      'param',
      Type.Object({
        custom_role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_roles/:custom_role_id',
    tbValidator(
      'param',
      Type.Object({
        custom_role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_status/default',
    tbValidator('json', BulkUpdateDefaultCustomStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_statuses',
    tbValidator(
      'query',
      Type.Object({
        status_categories: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        default: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/custom_statuses', tbValidator('json', CustomStatusCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_statuses/:custom_status_id',
    tbValidator(
      'param',
      Type.Object({
        custom_status_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_statuses/:custom_status_id',
    tbValidator(
      'param',
      Type.Object({
        custom_status_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CustomStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_statuses/:custom_status_id',
    tbValidator(
      'param',
      Type.Object({
        custom_status_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_statuses/:custom_status_id/ticket_form_statuses',
    tbValidator(
      'param',
      Type.Object({
        custom_status_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ticket_form_status: Type.Optional(
          Type.Array(
            Type.Object({
              ticket_form_id: Type.Optional(
                Type.Integer({ description: 'The id of the ticket form', examples: [1] }),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_statuses/show_many',
    tbValidator('query', Type.Object({ ids: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_tickets',
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('subject'),
            Type.Literal('deleted_at'),
            Type.Literal('created_at'),
            Type.Literal('updated_at'),
            Type.Literal('status'),
            Type.Literal('requester'),
            Type.Literal('requester.name'),
            Type.Literal('group'),
            Type.Literal('assignee'),
            Type.Literal('assignee.name'),
          ]),
        ),
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        support_type_scope: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_tickets/:ticket_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/:ticket_id/restore',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_tickets/destroy_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/restore_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([
            Type.Literal('asc'),
            Type.Literal('desc'),
            Type.Literal('ASC'),
            Type.Literal('DESC'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users/:deleted_user_id',
    tbValidator(
      'param',
      Type.Object({
        deleted_user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_users/:deleted_user_id',
    tbValidator(
      'param',
      Type.Object({
        deleted_user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/deleted_users/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/deletion_schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/deletion_schedules',
    tbValidator('json', Type.Object({ deletion_schedule: Type.Optional(DeletionScheduleSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    tbValidator(
      'param',
      Type.Object({
        deletion_schedule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    tbValidator(
      'param',
      Type.Object({
        deletion_schedule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ deletion_schedule: Type.Optional(DeletionScheduleSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    tbValidator(
      'param',
      Type.Object({
        deletion_schedule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items',
    tbValidator('json', DynamicContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DynamicContentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DynamicContentVariantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        dynamic_content_variant_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        dynamic_content_variant_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DynamicContentVariantUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        dynamic_content_variant_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/create_many',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DynamicContentVariantsCreateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/update_many',
    tbValidator(
      'param',
      Type.Object({
        dynamic_content_item_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DynamicContentVariantsUpdateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/show_many',
    tbValidator('query', Type.Object({ identifiers: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Object({
          comment_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          notification_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ticket_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/:notification_id',
    tbValidator(
      'param',
      Type.Object({
        notification_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/show_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.String()),
        comment_ids: Type.Optional(Type.String()),
        ticket_ids: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'type[]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('email'), Type.Literal('phone_number')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/end_users/:user_id/identities',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'type[]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('email'), Type.Literal('phone_number')])),
        ),
        brand_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', EndUserIdentityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/make_primary',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/request_verification',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/group_memberships',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/group_memberships',
    tbValidator('json', CreateGroupMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/group_memberships/:group_membership_id',
    tbValidator(
      'param',
      Type.Object({
        group_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_memberships/:group_membership_id',
    tbValidator(
      'param',
      Type.Object({
        group_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_memberships/assignable', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/group_memberships/create_many',
    tbValidator('json', BulkCreateGroupMembershipsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_memberships/destroy_many',
    tbValidator('query', Type.Object({ ids: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_slas/policies', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/group_slas/policies', tbValidator('json', GroupSLAPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    tbValidator('param', Type.Object({ group_sla_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    tbValidator('param', Type.Object({ group_sla_policy_id: Type.String() })),
    tbValidator('json', GroupSLAPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    tbValidator('param', Type.Object({ group_sla_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_slas/policies/definitions', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/group_slas/policies/reorder',
    tbValidator('json', GroupSLAPolicyReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups',
    tbValidator(
      'query',
      Type.Object({
        exclude_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/groups', tbValidator('json', CreateGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/groups/:group_id',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/groups/:group_id',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/groups/:group_id',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships/assignable',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(Type.String()),
        'role[]': Type.Optional(Type.Array(Type.String())),
        permission_set: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        external_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users/count',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(Type.String()),
        'role[]': Type.Optional(Type.Array(Type.String())),
        permission_set: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/groups/assignable', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/groups/autocomplete',
    tbValidator('query', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/available_agents',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/groups/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/groups/default', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/imports/tickets',
    tbValidator(
      'query',
      Type.Object({
        archive_immediately: Type.Optional(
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
    tbValidator('json', TicketImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/imports/tickets/create_many',
    tbValidator(
      'query',
      Type.Object({
        archive_immediately: Type.Optional(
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
    tbValidator('json', TicketBulkImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/:incremental_resource/sample',
    tbValidator('param', Type.Object({ incremental_resource: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/custom_objects/:custom_object_key/cursor',
    tbValidator('param', Type.Object({ custom_object_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[exclude_deleted]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/organizations',
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        support_type_scope: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/ticket_metric_events',
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        include_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets',
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        support_type_scope: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets/cursor',
    tbValidator(
      'query',
      Type.Object({
        start_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        support_type_scope: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users',
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users/cursor',
    tbValidator(
      'query',
      Type.Object({
        start_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/it_asset_management/asset_types', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/it_asset_management/asset_types',
    tbValidator('json', ItamAssetTypeCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    tbValidator('param', Type.Object({ asset_type_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    tbValidator('param', Type.Object({ asset_type_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    tbValidator('param', Type.Object({ asset_type_id: Type.String() })),
    tbValidator('json', ItamAssetTypeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields',
    tbValidator('param', Type.Object({ asset_type_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields/:asset_type_field_id',
    tbValidator(
      'param',
      Type.Object({
        asset_type_id: Type.String(),
        asset_type_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        'filter[ids]': Type.Optional(Type.String()),
        'filter[external_ids]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets',
    tbValidator('json', ItamAssetCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets/:asset_id',
    tbValidator('param', Type.Object({ asset_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/assets/:asset_id',
    tbValidator('param', Type.Object({ asset_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/assets/:asset_id',
    tbValidator('param', Type.Object({ asset_id: Type.String() })),
    tbValidator('json', ItamAssetUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets/jobs',
    tbValidator('json', ItamAssetBulkJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        sort: Type.Optional(Type.String()),
        'page[before]': Type.Optional(Type.String()),
        'page[after]': Type.Optional(Type.String()),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        'page[before]': Type.Optional(Type.String()),
        'page[after]': Type.Optional(Type.String()),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        ItamAssetFilteredSearchRequestBasicSchema,
        ItamAssetFilteredSearchRequestComplexSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/fields',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/fields',
    tbValidator('json', ItamAssetFieldGlobalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/fields/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/fields/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/fields/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ItamAssetFieldGlobalUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/locations',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/locations',
    tbValidator('json', ItamAssetLocationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/locations/:location_id',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/locations/:location_id',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/locations/:location_id',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator('json', ItamAssetLocationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/it_asset_management/statuses', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/it_asset_management/statuses',
    tbValidator('json', ItamAssetStatusCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/statuses/:status_id',
    tbValidator('param', Type.Object({ status_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/statuses/:status_id',
    tbValidator('param', Type.Object({ status_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/statuses/:status_id',
    tbValidator('param', Type.Object({ status_id: Type.String() })),
    tbValidator('json', ItamAssetStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses/:job_status_id',
    tbValidator('param', Type.Object({ job_status_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses/show_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/locales', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/locales/:locale_id',
    tbValidator('param', Type.Object({ locale_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/locales/agent', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/current', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/detect_best_locale', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/public', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        access: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        group_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        only_viewable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/macros',
    tbValidator('json', Type.Object({ macro: Type.Optional(MacroInputSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id',
    tbValidator(
      'param',
      Type.Object({
        macro_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/macros/:macro_id',
    tbValidator(
      'param',
      Type.Object({
        macro_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ macro: Type.Optional(MacroInputSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/macros/:macro_id',
    tbValidator(
      'param',
      Type.Object({
        macro_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id/apply',
    tbValidator(
      'param',
      Type.Object({
        macro_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        normalize_comment: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id/attachments',
    tbValidator(
      'param',
      Type.Object({
        macro_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/macros/:macro_id/attachments',
    tbValidator(
      'param',
      Type.Object({
        macro_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/actions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/active',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        access: Type.Optional(Type.String()),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        group_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/macros/attachments', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/attachments/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/attachments/:attachment_id/content',
    tbValidator(
      'param',
      Type.Object({
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/categories', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/macros/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/macros/destroy_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/groups',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/most_used', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/new',
    tbValidator(
      'query',
      Type.Object({
        macro_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/search',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        access: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        group_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        only_viewable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        query: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/macros/update_many', tbValidator('json', MacroUpdateManyInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/oauth/clients', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients/:oauth_client_id',
    tbValidator(
      'param',
      Type.Object({
        oauth_client_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id',
    tbValidator(
      'param',
      Type.Object({
        oauth_client_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:oauth_client_id',
    tbValidator(
      'param',
      Type.Object({
        oauth_client_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id/generate_secret',
    tbValidator(
      'param',
      Type.Object({
        oauth_client_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/:global_client_id',
    tbValidator(
      'param',
      Type.Object({
        global_client_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/token_summary',
    tbValidator(
      'query',
      Type.Object({
        global_client_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_expired: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/tokens',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        global_client_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/tokens/:oauth_token_id',
    tbValidator(
      'param',
      Type.Object({
        oauth_token_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/tokens/:oauth_token_id',
    tbValidator(
      'param',
      Type.Object({
        oauth_token_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/oauth/tokens/current', (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/oauth/tokens/current', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/oauth/tokens/delete_many',
    tbValidator('json', OAuthTokensDeleteManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_fields',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        resolve_dc: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organization_fields',
    tbValidator('json', OrganizationFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_fields/:organization_field_id',
    tbValidator(
      'param',
      Type.Object({
        organization_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organization_fields/:organization_field_id',
    tbValidator(
      'param',
      Type.Object({
        organization_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    tbValidator('json', OrganizationFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_fields/:organization_field_id',
    tbValidator(
      'param',
      Type.Object({
        organization_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organization_fields/reorder',
    tbValidator('json', OrganizationFieldsReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_memberships',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organization_memberships',
    tbValidator('json', OrganizationMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_memberships/:organization_membership_id',
    tbValidator(
      'param',
      Type.Object({
        organization_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_memberships/:organization_membership_id',
    tbValidator(
      'param',
      Type.Object({
        organization_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organization_memberships/create_many',
    tbValidator('json', OrganizationMembershipCreateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_memberships/destroy_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_merges/:organization_merge_id',
    tbValidator('param', Type.Object({ organization_merge_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/organization_subscriptions', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/organization_subscriptions',
    tbValidator('json', OrganizationSubscriptionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    tbValidator(
      'param',
      Type.Object({
        organization_subscription_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    tbValidator(
      'param',
      Type.Object({
        organization_subscription_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/organizations', tbValidator('json', CreateOrganizationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/organizations/:organization_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/:organization_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/:organization_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/:organization_id/merge',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', OrganizationMergeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/merges',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/organization_memberships',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/related',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/requests',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/subscriptions',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tags',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/:organization_id/tags',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/:organization_id/tags',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/:organization_id/tags',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets/count',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(Type.String()),
        'role[]': Type.Optional(Type.Array(Type.String())),
        permission_set: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        external_id: Type.Optional(Type.String()),
        sort_by: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('name'),
            Type.Literal('created_at'),
            Type.Literal('updated_at'),
          ]),
        ),
        sort_order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
        ),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users/count',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(Type.String()),
        'role[]': Type.Optional(Type.Array(Type.String())),
        permission_set: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/autocomplete',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        field_id: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/count',
    tbValidator(
      'query',
      Type.Object({
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/create_many',
    tbValidator('json', CreateManyOrganizationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/create_or_update',
    tbValidator('json', CreateOrUpdateOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/destroy_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.String()),
        external_ids: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/search',
    tbValidator(
      'query',
      Type.Object({
        external_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/show_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.String()),
        external_ids: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/update_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.String()),
        external_ids: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([OrganizationBulkUpdateRequestSchema, OrganizationBatchUpdateRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/problems',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/problems/autocomplete',
    tbValidator('query', Type.Object({ text: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({ text: Type.Optional(Type.String({ description: 'The text to search for' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/push_notification_devices/destroy_many',
    tbValidator('json', PushNotificationDevicesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/queues', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/queues', tbValidator('json', QueueRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/queues/:queue_id',
    tbValidator('param', Type.Object({ queue_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/queues/:queue_id',
    tbValidator('param', Type.Object({ queue_id: Type.String() })),
    tbValidator('json', QueueUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/queues/:queue_id',
    tbValidator('param', Type.Object({ queue_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/queues/definitions', (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/queues/order', tbValidator('json', QueuesReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/recipient_addresses',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/recipient_addresses', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/recipient_addresses/:support_address_id',
    tbValidator(
      'param',
      Type.Object({
        support_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id',
    tbValidator(
      'param',
      Type.Object({
        support_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/recipient_addresses/:support_address_id',
    tbValidator(
      'param',
      Type.Object({
        support_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id/verify',
    tbValidator(
      'param',
      Type.Object({
        support_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/relationships/definitions/:target_type',
    tbValidator('param', Type.Object({ target_type: Type.String() })),
    tbValidator('query', Type.Object({ source_type: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/remote_authentications',
    tbValidator(
      'query',
      Type.Object({
        brand_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests',
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/requests', tbValidator('json', RequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/requests/:request_id',
    tbValidator(
      'param',
      Type.Object({
        request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/requests/:request_id',
    tbValidator(
      'param',
      Type.Object({
        request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RequestUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id/comments',
    tbValidator(
      'param',
      Type.Object({
        request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ since: Type.Optional(Type.String()), role: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id/comments/:ticket_comment_id',
    tbValidator(
      'param',
      Type.Object({
        request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/ccd',
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/open',
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/search',
    tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/solved',
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/resource_collections',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/resource_collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/resource_collections/:resource_collection_id',
    tbValidator(
      'param',
      Type.Object({
        resource_collection_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/resource_collections/:resource_collection_id',
    tbValidator(
      'param',
      Type.Object({
        resource_collection_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/resource_collections/:resource_collection_id',
    tbValidator(
      'param',
      Type.Object({
        resource_collection_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/:user_id/instance_values',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/agents/:user_id/instance_values',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        attribute_value_ids: Type.Array(Type.String(), {
          description: 'The IDs of the attribute values to set for the agent',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/instance_values',
    tbValidator(
      'query',
      Type.Object({
        'filter[agent_ids]': Type.String(),
        'page[before]': Type.Optional(Type.String()),
        'page[after]': Type.Optional(Type.String()),
        'page[size]': Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/agents/instance_values/jobs',
    tbValidator('json', BulkSkillBasedRoutingAttributeValuesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes',
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/routing/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/attributes/:attribute_id',
    tbValidator('param', Type.Object({ attribute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id',
    tbValidator('param', Type.Object({ attribute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id',
    tbValidator('param', Type.Object({ attribute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values',
    tbValidator('param', Type.Object({ attribute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/attributes/:attribute_id/values',
    tbValidator('param', Type.Object({ attribute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    tbValidator(
      'param',
      Type.Object({ attribute_id: Type.String(), attribute_value_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    tbValidator(
      'param',
      Type.Object({ attribute_id: Type.String(), attribute_value_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    tbValidator(
      'param',
      Type.Object({ attribute_id: Type.String(), attribute_value_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    tbValidator(
      'param',
      Type.Object({ attribute_id: Type.String(), attribute_value_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/routing/attributes/definitions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/requirements/fulfilled',
    tbValidator(
      'query',
      Type.Object({
        ticket_ids: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SkillBasedRoutingAttributeValueIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/satisfaction_ratings',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/satisfaction_ratings/:satisfaction_rating_id',
    tbValidator(
      'param',
      Type.Object({
        satisfaction_rating_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/satisfaction_ratings/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/satisfaction_reasons', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/satisfaction_reasons/:satisfaction_reason_id',
    tbValidator(
      'param',
      Type.Object({
        satisfaction_reason_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/saved_searches', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/saved_searches', tbValidator('json', SavedSearchInputSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/saved_searches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/saved_searches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        brand_id: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/count',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        brand_id: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/export',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[after]': Type.Optional(Type.String()),
        'filter[type]': Type.String(),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/security_settings',
    tbValidator(
      'query',
      Type.Object({
        brand_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sessions',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/sharing_agreements', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/sharing_agreements',
    tbValidator('json', SharingAgreementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    tbValidator(
      'param',
      Type.Object({
        sharing_agreement_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    tbValidator(
      'param',
      Type.Object({
        sharing_agreement_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SharingAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    tbValidator(
      'param',
      Type.Object({
        sharing_agreement_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/skips',
    tbValidator(
      'query',
      Type.Object({
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/skips',
    tbValidator(
      'query',
      Type.Object({
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    tbValidator('json', TicketSkipCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/slas/policies', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/slas/policies', tbValidator('json', SLAPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/slas/policies/:sla_policy_id',
    tbValidator(
      'param',
      Type.Object({
        sla_policy_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/slas/policies/:sla_policy_id',
    tbValidator(
      'param',
      Type.Object({
        sla_policy_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SLAPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/slas/policies/:sla_policy_id',
    tbValidator(
      'param',
      Type.Object({
        sla_policy_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/slas/policies/definitions', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/slas/policies/reorder',
    tbValidator('json', SLAPoliciesReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/suspended_tickets',
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/suspended_tickets/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/suspended_tickets/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/suspended_tickets/:id/recover',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/attachments', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/bulk_recover',
    tbValidator('query', Type.Object({ ids: Type.String({ examples: ['1,2,3'] }) })),
    tbValidator(
      'json',
      Type.Object({
        author: Type.Optional(
          Type.Object({
            email: Type.Optional(
              Type.String({ format: 'email', description: 'Email address to identify the author' }),
            ),
            id: Type.Optional(
              Type.Integer({ description: 'User ID to set as the author of recovered tickets' }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/suspended_tickets/destroy_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/export', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/recover_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tags/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/target_failures', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/target_failures/:target_failure_id',
    tbValidator(
      'param',
      Type.Object({
        target_failure_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/targets', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/targets', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/targets/:target_id',
    tbValidator(
      'param',
      Type.Object({
        target_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/targets/:target_id',
    tbValidator(
      'param',
      Type.Object({
        target_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/targets/:target_id',
    tbValidator(
      'param',
      Type.Object({
        target_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/task_list_templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/task_list_templates',
    tbValidator('json', TaskListTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id',
    tbValidator('param', Type.Object({ task_list_template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_list_templates/:task_list_template_id',
    tbValidator('param', Type.Object({ task_list_template_id: Type.String() })),
    tbValidator('json', TaskListTemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_list_templates/:task_list_template_id',
    tbValidator('param', Type.Object({ task_list_template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id/tasks',
    tbValidator('param', Type.Object({ task_list_template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id',
    tbValidator('param', Type.Object({ task_list_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id',
    tbValidator('param', Type.Object({ task_list_id: Type.String() })),
    tbValidator('json', TaskListInstanceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id',
    tbValidator('param', Type.Object({ task_list_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items',
    tbValidator('param', Type.Object({ task_list_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/task_lists/:task_list_id/task_items',
    tbValidator('param', Type.Object({ task_list_id: Type.String() })),
    tbValidator('json', TaskItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    tbValidator('param', Type.Object({ task_list_id: Type.String(), task_item_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    tbValidator('param', Type.Object({ task_list_id: Type.String(), task_item_id: Type.String() })),
    tbValidator('json', TaskItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    tbValidator('param', Type.Object({ task_list_id: Type.String(), task_item_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_audits',
    tbValidator(
      'query',
      Type.Object({
        'page[before]': Type.Optional(Type.String()),
        'page[after]': Type.Optional(Type.String()),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_content_pins',
    tbValidator('query', Type.Object({ ticket_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_content_pins',
    tbValidator(
      'json',
      Type.Object({
        ticket_content_pin: Type.Optional(
          Type.Object({
            content_id: Type.String({ description: 'The id of the content to pin' }),
            content_type: Type.String({ description: 'The type of content being pinned.' }),
            locale: Type.Optional(
              Type.String({
                description: 'The locale for the content pin. This is required only for articles.',
              }),
            ),
            ticket_id: Type.String({
              description: 'The id of the ticket to which the content pin will be added',
            }),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_content_pins/:content_pin_id',
    tbValidator('param', Type.Object({ content_pin_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields',
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String()),
        creator: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        active_forms_count: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        only_system_fields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_anonymous_availability: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/ticket_fields', tbValidator('json', TicketFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/ticket_fields/:ticket_field_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        creator: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_fields/:ticket_field_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        creator: Type.Optional(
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
    tbValidator('json', TicketFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        creator: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    tbValidator(
      'param',
      Type.Object({
        ticket_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    tbValidator(
      'param',
      Type.Object({
        ticket_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        custom_field_option: Type.Object({
          id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
              }),
              Type.Null(),
            ]),
          ),
          name: Type.String({ description: 'The display name of the option' }),
          position: Type.Optional(
            Type.Integer({
              description:
                'The position of the option in the list. Defaults to the last position when omitted on create',
            }),
          ),
          value: Type.Optional(
            Type.String({
              description:
                'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
            }),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_field_option_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_field_option_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/ticket_fields/count', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/ticket_fields/reorder',
    tbValidator(
      'json',
      Type.Object({
        ticket_field_ids: Type.Array(Type.Integer(), {
          description:
            'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/show_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.String()),
        keys: Type.Optional(Type.String()),
        creator: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_sub_selection_options: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_form_statuses',
    tbValidator(
      'query',
      Type.Object({
        ticket_form_id: Type.Optional(Type.String()),
        filter: Type.Optional(
          Type.Object({
            custom_status_id: Type.Optional(
              Type.String({ description: 'Filter by custom status ID (comma-separated)' }),
            ),
            id: Type.Optional(
              Type.String({ description: 'Filter by status ID (comma-separated)' }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_form_statuses/show_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms',
    tbValidator(
      'query',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        end_user_visible: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fallback_to_default: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        form_type: Type.Optional(
          Type.Union([
            Type.Literal('standard'),
            Type.Literal('service_catalog'),
            Type.Literal('all'),
          ]),
        ),
        associated_to_brand: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        locale: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/ticket_forms', tbValidator('json', TicketFormRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/ticket_forms/:ticket_form_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TicketFormUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/clone',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CloneTicketFormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateTicketFormStatusesParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TicketFormStatusesParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { description: 'List of ids to delete' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_form_status_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ticket_form_status: Type.Object({
          _destroy: Type.Optional(
            Type.String({ description: 'Set to `"1"` to delete the association.' }),
          ),
          custom_status_id: Type.Optional(Type.Integer()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_form_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_form_status_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/reorder',
    tbValidator('json', ReorderTicketFormsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms/show_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.String(),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        end_user_visible: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fallback_to_default: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        associated_to_brand: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics/:ticket_metric_id',
    tbValidator('param', Type.Object({ ticket_metric_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets',
    tbValidator(
      'query',
      Type.Object({
        external_id: Type.Optional(Type.String()),
        sort_by: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('subject'),
            Type.Literal('deleted_at'),
            Type.Literal('created_at'),
            Type.Literal('updated_at'),
            Type.Literal('status'),
            Type.Literal('requester'),
            Type.Literal('requester.name'),
            Type.Literal('group'),
            Type.Literal('assignee'),
            Type.Literal('assignee.name'),
          ]),
        ),
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        support_type_scope: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets',
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator('json', TicketCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        reduced_payload_size: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        remove_duplicate_fields: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TicketUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        sort: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter_events: Type.Optional(Type.Array(Type.String())),
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_audit_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id/make_private',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_audit_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/count',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/collaborators',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_inline_images: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        sort: Type.Optional(Type.Union([Type.Literal('created_at'), Type.Literal('-created_at')])),
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:comment_id/attachments/:attachment_id/redact',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/make_private',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/redact',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        text: Type.String({
          description: 'The word or string to permanently redact from the comment',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments/count',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/conversation_log',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/email_ccs',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/followers',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/group_slas/policy_metrics',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/incidents',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/macros/:macro_id/apply',
    tbValidator(
      'param',
      Type.Object({
        macro_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        normalize_comment: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/mark_as_spam',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/merge',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TicketMergeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/metric_events',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/metrics',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/parent_ticket_tasks',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/related',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/satisfaction_rating',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SatisfactionRatingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/skips',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/slas/policy_metrics',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/tags',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/tags',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/tags',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/tags',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ tags: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/subticket',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        task_item_id: Type.String(),
      }),
    ),
    tbValidator('json', SubticketCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        task_item_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        task_item_id: Type.String(),
      }),
    ),
    tbValidator('json', TaskObjectLinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links/:task_object_link_id',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        task_item_id: Type.String(),
        task_object_link_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_lists',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_lists',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TaskListCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/autocomplete',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        support_type_scope: Type.Optional(Type.String()),
        field_id: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/count', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/tickets/create_many', tbValidator('json', TicketsCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/tickets/destroy_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/mark_many_as_spam',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/messaging/conversations/:conversation_id/ticket',
    tbValidator(
      'param',
      Type.Object({ conversation_id: Type.String({ examples: ['f82db38d3dbf67fe2d1e1233'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/recent', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tickets/show_many',
    tbValidator(
      'query',
      Type.Object({ ids: Type.String(), include: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/update_many',
    tbValidator('query', Type.Object({ ids: Type.Optional(Type.String()) })),
    tbValidator('json', TicketsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(Type.String()),
            before: Type.Optional(Type.String()),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('position'),
            Type.Literal('-position'),
            Type.Literal('name'),
            Type.Literal('-name'),
            Type.Literal('created_at'),
            Type.Literal('-created_at'),
            Type.Literal('updated_at'),
            Type.Literal('-updated_at'),
          ]),
        ),
        include: Type.Optional(Type.Literal('rule_counts')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/trigger_categories',
    tbValidator(
      'json',
      Type.Object({
        trigger_category: Type.Optional(
          Type.Object({ name: Type.String(), position: Type.Optional(Type.Integer()) }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories/:trigger_category_id',
    tbValidator('param', Type.Object({ trigger_category_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/trigger_categories/:trigger_category_id',
    tbValidator('param', Type.Object({ trigger_category_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/trigger_categories/:trigger_category_id',
    tbValidator('param', Type.Object({ trigger_category_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ trigger_category: Type.Optional(TriggerCategoryRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/trigger_categories/jobs', tbValidator('json', BatchJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers',
    tbValidator(
      'query',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(Type.String()),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        category_id: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/triggers', tbValidator('json', TriggerWithCategoryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers/:trigger_id',
    tbValidator(
      'param',
      Type.Object({
        trigger_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/triggers/:trigger_id',
    tbValidator(
      'param',
      Type.Object({
        trigger_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TriggerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/triggers/:trigger_id',
    tbValidator(
      'param',
      Type.Object({
        trigger_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions',
    tbValidator(
      'param',
      Type.Object({
        trigger_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions/:trigger_revision_id',
    tbValidator(
      'param',
      Type.Object({
        trigger_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        trigger_revision_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/active',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String()),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        category_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/triggers/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/triggers/destroy_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/triggers/limits', (c) => { throw new Error('Not implemented') })
  .put('/api/v2/triggers/reorder', tbValidator('json', TriggerReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(Type.String()),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/triggers/update_many',
    tbValidator('json', TriggerBulkUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/triggers/validate',
    tbValidator(
      'json',
      Type.Object({
        fail_on_validate: Type.Optional(
          Type.Boolean({
            description:
              'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
          }),
        ),
        trigger: Type.Optional(TriggerObjectSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/uploads',
    tbValidator('query', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/uploads/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        resolve_dc: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/user_fields', tbValidator('json', UserFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/user_fields/:user_field_id',
    tbValidator(
      'param',
      Type.Object({
        user_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/user_fields/:user_field_id',
    tbValidator(
      'param',
      Type.Object({
        user_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    tbValidator('json', UserFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id',
    tbValidator(
      'param',
      Type.Object({
        user_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options',
    tbValidator(
      'param',
      Type.Object({
        user_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/user_fields/:user_field_id/options',
    tbValidator(
      'param',
      Type.Object({
        user_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    tbValidator('json', UserFieldOptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    tbValidator(
      'param',
      Type.Object({
        user_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
        user_field_option_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    tbValidator(
      'param',
      Type.Object({
        user_field_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
        user_field_option_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/user_fields/reorder',
    tbValidator('json', UserFieldsReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/show_many',
    tbValidator('query', Type.Object({ keys: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users',
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(Type.String()),
        'role[]': Type.Optional(Type.Array(Type.String())),
        permission_set: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        external_id: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        brand_id: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/users', tbValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserUpdateWithSeparationRequestSchema),
    tbValidator(
      'form',
      Type.Object({}, { description: 'Form data for file uploads (e.g., user photo)' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents/:brand_agent_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        brand_agent_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/clone',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/compliance_deletion_statuses',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ application: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/entitlements/full',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/group_memberships',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        include: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/group_memberships',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreateUserGroupMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        group_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        group_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id/make_default',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        group_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/groups',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        exclude_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/groups/count',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('agent_forwarding'),
              Type.Literal('any_channel'),
              Type.Literal('email'),
              Type.Literal('facebook'),
              Type.Literal('foreign'),
              Type.Literal('messaging'),
              Type.Literal('microsoft'),
              Type.Literal('phone_number'),
              Type.Literal('sdk'),
              Type.Literal('twitter'),
            ]),
          ),
        ),
        page: Type.Optional(
          Type.Object({
            after: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            before: Type.Optional(
              Type.String({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              }),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/identities',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        brand_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', UserIdentityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserIdentityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/make_primary',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/request_verification',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        brand_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/verify',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_identity_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/merge',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        user: Type.Object({
          id: Type.Integer({ description: 'ID of the selected destination user' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/move_references',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserMoveReferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/organization_memberships',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserOrganizationMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        organization_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        organization_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id/make_default',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        organization_membership_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_subscriptions',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        include_boundary_indicators: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_item_cursors: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/organizations/:organization_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organizations/:organization_id/make_default',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        organization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations/count',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/password',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        brand_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/password',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/password/requirements',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/related',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/requests',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions/:session_id',
    tbValidator(
      'param',
      Type.Object({
        session_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions/:session_id',
    tbValidator(
      'param',
      Type.Object({
        session_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/skips',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/suspension',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/suspension',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SuspensionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/suspension',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SuspensionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/suspension',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tags',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/tags',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/tags',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/tags',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned/count',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd/count',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/followed',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('subject'),
            Type.Literal('deleted_at'),
            Type.Literal('created_at'),
            Type.Literal('updated_at'),
            Type.Literal('status'),
            Type.Literal('requester'),
            Type.Literal('requester.name'),
            Type.Literal('group'),
            Type.Literal('assignee'),
            Type.Literal('assignee.name'),
          ]),
        ),
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        exclude_archived: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/requested',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('subject'),
            Type.Literal('deleted_at'),
            Type.Literal('created_at'),
            Type.Literal('updated_at'),
            Type.Literal('status'),
            Type.Literal('requester'),
            Type.Literal('requester.name'),
            Type.Literal('group'),
            Type.Literal('assignee'),
            Type.Literal('assignee.name'),
          ]),
        ),
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.String()),
        exclude_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_count: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/autocomplete',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        phone: Type.Optional(Type.String()),
        filter: Type.Optional(Type.Union([Type.Literal('assignable'), Type.Literal('requester')])),
        field_id: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        brand_id: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/autocomplete',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        brand_id: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Integer()], {
            description:
              'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
          }),
        ),
        field_id: Type.Optional(
          Type.Integer({ description: 'Field ID for lookup relationship autocomplete' }),
        ),
        filter: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.Literal('assignable'), Type.Literal('requester')]),
              Type.Object({ dynamic_values: Type.Optional(Type.Object({})) }),
            ],
            { description: 'Filter to apply (assignable, requester, or dynamic_values)' },
          ),
        ),
        name: Type.Optional(
          Type.String({ description: 'The name to search for the user', examples: ['gil'] }),
        ),
        phone: Type.Optional(
          Type.String({ description: 'The phone number to search for the user' }),
        ),
        source: Type.Optional(
          Type.String({ description: 'Source for lookup relationship autocomplete' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/count',
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(Type.String()),
        'role[]': Type.Optional(Type.Array(Type.String())),
        permission_set: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        brand_id: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/users/create_many', tbValidator('json', UsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v2/users/create_or_update', tbValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v2/users/create_or_update_many', tbValidator('json', UsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/users/destroy_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.String()),
        external_ids: Type.Optional(Type.String()),
        brand_id: Type.Optional(
          Type.Union([
            Type.Literal('0'),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/logout_many',
    tbValidator('query', Type.Object({ ids: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/me',
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v2/users/me/logout', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/oauth/clients', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/session', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/session/renew', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/settings', (c) => { throw new Error('Not implemented') })
  .put('/api/v2/users/me/settings', tbValidator('json', UserSettingsUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v2/users/request_create', tbValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/users/search',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        external_id: Type.Optional(Type.String()),
        brand_id: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/show_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.String()),
        external_ids: Type.Optional(Type.String()),
        include_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        brand_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/update_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.String()),
        external_ids: Type.Optional(Type.String()),
        brand_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', Type.Union([UserUpdateRequestSchema, UsersRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views',
    tbValidator(
      'query',
      Type.Object({
        access: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        group_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/views', tbValidator('json', ViewRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/views/:view_id',
    tbValidator(
      'param',
      Type.Object({
        view_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Union([Type.Literal('incoming'), Type.Literal('my'), Type.Literal('my_groups')]),
        ]),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/views/:view_id',
    tbValidator(
      'param',
      Type.Object({
        view_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Union([Type.Literal('incoming'), Type.Literal('my'), Type.Literal('my_groups')]),
        ]),
      }),
    ),
    tbValidator('json', ViewUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/views/:view_id',
    tbValidator(
      'param',
      Type.Object({
        view_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Union([Type.Literal('incoming'), Type.Literal('my'), Type.Literal('my_groups')]),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/count',
    tbValidator(
      'param',
      Type.Object({
        view_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Union([Type.Literal('incoming'), Type.Literal('my'), Type.Literal('my_groups')]),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/execute',
    tbValidator(
      'param',
      Type.Object({
        view_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Union([Type.Literal('incoming'), Type.Literal('my'), Type.Literal('my_groups')]),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        exclude: Type.Optional(Type.String()),
        group_by: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/export',
    tbValidator(
      'param',
      Type.Object({
        view_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/tickets',
    tbValidator(
      'param',
      Type.Object({
        view_id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Union([Type.Literal('incoming'), Type.Literal('my'), Type.Literal('my_groups')]),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/active',
    tbValidator(
      'query',
      Type.Object({
        access: Type.Optional(Type.String()),
        group_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/views/compact', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/views/count_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/views/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/views/destroy_many',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/views/preview',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Type.Optional(
                  Type.String({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Cursor pagination parameters (JSON:API style)' },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.String()),
        exclude: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ViewPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/views/preview/count',
    tbValidator('json', ViewPreviewCountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        access: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        group_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/show_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.String(),
        active: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/views/update_many', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/workspaces',
    tbValidator('json', Type.Object({ workspace: Type.Optional(WorkspaceInputSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/workspaces/:workspace_id',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/workspaces/:workspace_id',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ workspace: Type.Optional(WorkspaceInputSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/:workspace_id',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/destroy_many',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/workspaces/reorder',
    tbValidator('json', Type.Object({ ids: Type.Optional(Type.Array(Type.Number())) })),
    (c) => { throw new Error('Not implemented') },
  )
