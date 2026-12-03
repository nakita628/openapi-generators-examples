import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_type: Schema.String,
          target_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          field_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          source_type: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/account/email_settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/account/email_settings',
    sValidator('json', Schema.toStandardSchemaV1(UpdateEmailSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authenticity_token: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/account/settings',
    sValidator('json', Schema.toStandardSchemaV1(AccountSettingsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/accounts',
    sValidator('json', Schema.toStandardSchemaV1(TrialAccountRequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.Struct({
            _zd_choose_shard_udupi: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                  ),
                ),
              ).annotate({
                description:
                  'Preferred database shard for the new account. Formerly read by `Zendesk::Accounts::Initializer` on the Classic creation path, which PLATOPS-1372 removed; the value is now accepted and forwarded verbatim, and whether the account service honours it is outside this repository.',
              }),
            ),
            currency: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Currency code for the account.',
              }),
            ),
            employee_service_suite_trial: Schema.optionalKey(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                Schema.String,
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ]).annotate({
                description:
                  'Provisions an Employee Service Suite trial (a professional-plan `employee_service_suite` SKU expiring in 14 days) with `account.account_type` set to `pre_spp`. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`). Takes effect only when `zendesk_suite_trial` is not set, which is evaluated first.',
              }),
            ),
            google_apps_domain: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Google Workspace domain to associate with the account. Must not already be routed to another account and must not be `gmail.com`; either returns `409 Conflict`.',
              }),
            ),
            help_desk_size: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  "Free-form description of the expected number of agents, for example `Small Team`, `1-9` or `Large group`. Surfaced verbatim as `company_size` in the signup tracking properties (`Account::Tracking`); any categorisation happens downstream of this repository. Not enforced by this controller's own gates; `Account` validates its presence on create, but the record is created by the account service, out of process. `null` and omission are indistinguishable here.",
              }),
            ),
            language: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Locale for the new account, for example `ja`. Copied to `account.locale` before the payload is forwarded.',
              }),
            ),
            multiproduct: Schema.optionalKey(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                Schema.String,
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ]).annotate({
                description:
                  "Legacy switch for the account's product configuration. PLATOPS-1372 removed the multiproduct branch and the legacy Classic fallback from `create`, so this controller no longer reads the value and it has no effect on which service handles the request. It is still accepted by the parameter gate and forwarded verbatim to the account service like every other permitted property; whether it affects provisioning is decided by the account service, outside this repository. The value the account service returns is echoed back as `account.multiproduct` in the response body.",
              }),
            ),
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  "The name of the account. Not enforced by this controller's own gates; accepted and forwarded to the account service, which decides whether it is required. `null` and omission are indistinguishable here.",
              }),
            ),
            remote_authentication: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
                    Schema.Union([
                      TrialAccountRemoteAuthenticationInputSchema,
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
                      ),
                    ]),
                  ),
                ),
              ).annotate({
                description:
                  'Single sign-on configuration for the new account. Accepted and forwarded to the account service verbatim; this controller does not read it.',
              }),
            ),
            remote_login_url: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Remote login URL for the account. Distinct from `remote_authentication.remote_login_url`; both are accepted and forwarded.',
              }),
            ),
            source: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Provisioning channel this signup came from. Also copied into `trial_extras.source` when present.',
              }),
            ),
            subdomain: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'The subdomain to provision, and the only place this controller looks for it. Must match `^[a-z0-9][a-z0-9-]{1,}[a-z0-9]$` (`SUBDOMAIN_PATTERN`, lib/vars.rb), must not start with `xn--`, and must be neither taken nor reserved; the value is trimmed of surrounding whitespace before those checks run. A missing, blank, invalid, reserved or taken subdomain returns `409 Conflict` with a `success: false` body rather than a validation error. Note that a successful request locks the subdomain in the shared cache for 60 seconds *before* the account is created, so retrying a request that failed with a `422` returns a `409` until the lock expires.',
            }),
            suite_trial: Schema.optionalKey(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                Schema.String,
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ]).annotate({
                description:
                  'Provisions a `suite` trial SKU instead of the default `support` SKU. Also copied into `trial_extras.suite_trial` when present. Declared as a boolean in the parameter gate, which also accepts and coerces the string and integer spellings `"true"`, `"1"`, `"on"`, `1`, `"false"`, `"0"` and `0`.',
              }),
            ),
            utc_offset: Schema.optionalKey(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
                Schema.String,
              ]).annotate({
                description:
                  'Time zone for the new account, given either as a UTC offset (for example `7` or `"7"`) or as an ActiveSupport time zone name. Resolved by `Account::Localization.utc_to_tz` into `account.time_zone`; an unrecognised, empty or `null` value falls back to `Eastern Time (US & Canada)`.',
              }),
            ),
            zendesk_suite_trial: Schema.optionalKey(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                Schema.String,
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ]).annotate({
                description:
                  'Provisions a Zendesk Suite trial (a professional-plan `zendesk_suite` SKU expiring in 14 days) rather than the default SKU. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`); every other value is ignored. Evaluated before `employee_service_suite_trial`.',
              }),
            ),
          })
            .annotate({
              description:
                'Attributes of the trial account to provision. Corresponds to `Api::V2::AccountsController::ACCOUNT_PARAMETER`.',
            })
            .annotate({ description: 'Attributes of the account to provision.' }),
          address: Schema.Struct({
            city: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'City.' }),
            ),
            phone: Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ]).annotate({
              description:
                'Contact phone number. A missing or blank value returns `422 Unprocessable Entity` with "Address phone can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`). No format is enforced.',
            }),
            province: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'State, province or region.' }),
            ),
            street: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Street address.' }),
            ),
            zip: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Postal code.' }),
            ),
          })
            .annotate({
              description:
                'Contact address for the trial account. Corresponds to `Api::V2::AccountsController::ADDRESS_PARAMETER`.',
            })
            .annotate({ description: 'Contact address of the account. Only `phone` is required.' }),
          agents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(TrialAccountAgentInputSchema)),
                  ),
                ),
              ),
            ).annotate({
              description:
                'Additional agents to invite into the new account. Forwarded to the account creator; this controller does not read the value.',
            }),
          ),
          force_pod_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Pins the new account to a specific pod. When present it is forwarded as `pod_id` to the account creator.',
            }),
          ),
          owner: Schema.Struct({
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "The owner's email address. A malformed address returns `422 Unprocessable Entity` (`Zendesk::Accounts::CreationParamsValidator#valid_owner_email`).",
            }),
            is_verified: Schema.optionalKey(
              Schema.Union([
                Schema.NullOr(Schema.String),
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ]).annotate({
                description:
                  "Marks the owner's email as already verified. Only the values `1` and `true` (in their string, boolean or integer spellings) count as verified; the controller normalises whatever is supplied to a boolean before forwarding it, so any other value, `null`, and omitting the property, mean unverified.",
              }),
            ),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'The owner\'s full name. A missing or blank value returns `422 Unprocessable Entity` with "Owner name can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`).',
            }),
            password: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Initial password for the owner. When omitted the owner is created without one and is expected to set it through the owner verification link returned in the response.',
              }),
            ),
          })
            .annotate({
              description:
                'Attributes of the owner to create alongside the trial account. Corresponds to `Api::V2::AccountsController::OWNER_PARAMETER`.',
            })
            .annotate({ description: 'Attributes of the account owner to create.' }),
          partner: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    TrialAccountPartnerInputSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description:
                'Reseller/partner attribution for the account. Accepted and forwarded to the account service verbatim; this controller does not read it. The `partner_name`/`partner_url` account settings these historically became were written on the Classic creation path, removed by PLATOPS-1372.',
            }),
          ),
          trial_extras: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Unknown)),
            ).annotate({
              description:
                'Free-form bag of trial metadata. Every value is coerced to a string, and the controller then injects `confirm_origin`, `creation_channel`, `original_remote_ip`, `region`, and copies `account.source` and `account.suite_trial` into it (`AccountsController#account_creation_params_trial_extras`). Declared as `Parameters.anything`, so a non-object value passes the parameter gate but then fails when the controller iterates it.',
            }),
          ),
        }).annotate({
          description:
            'Payload for provisioning a trial account through the reseller API. This controller does not filter the payload down before use: after the parameter gate it forwards the whole request body verbatim to the account creator, adding `skus`, `pod_id` and the derived `account.time_zone`, `account.locale`, `account.account_type` and `owner.is_verified`. Every request goes to `api/services/accounts` on the account service, with the SKU chosen by `account.zendesk_suite_trial` and `account.employee_service_suite_trial`; the multiproduct branch and the legacy Classic fallback that PLATOPS-1372 removed were the only alternatives. All requests merge a `trial_extras` bag into the payload. Unknown keys are stripped before the request is forwarded.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/available',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ subdomain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          sort: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities/:activity_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_users: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/api_tokens',
    sValidator('json', Schema.toStandardSchemaV1(CreateApiTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/api_tokens/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateApiTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/api_tokens/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval_clarification_flow_messages',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approval_request_id: Schema.String.annotate({
            description: 'The id of the approval request to add the message to',
            jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
          }),
          message: Schema.String.annotate({
            description: 'The content of the message',
            jsonSchemaExamples: ['Can you clarify the budget line?'],
          }),
          raw: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Slack rich-text blocks for the message. Only used when `via` is `SLACK`',
            }),
          ),
          via: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['SUPPORT', 'SLACK', ''])).annotate({
              description:
                'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_clarification_flow_messages/:approval_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ approval_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[status]': Schema.optionalKey(Schema.String),
          'filter[assignee_user_id]': Schema.optionalKey(Schema.String),
          'filter[assignee_group_id]': Schema.optionalKey(Schema.String),
          before_cursor: Schema.optionalKey(Schema.String),
          after_cursor: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval_requests',
    sValidator('json', Schema.toStandardSchemaV1(ApprovalRequestCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow_instance_id: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id/decision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow_instance_id: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional notes to record with the decision' }),
          ),
          status: Schema.String.annotate({
            description:
              'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/withdraw',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workflow_instance_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withdrawn_reason: Schema.String.annotate({
            description: 'Reason provided for withdrawing the approval request(s)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/attachments/:attachment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/attachments/:attachment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AttachmentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/attachments/:attachment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/audit_logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ),
          ),
          'filter[source_type]': Schema.optionalKey(Schema.String),
          'filter[source_id]': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'filter[actor_id]': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'filter[ip_address]': Schema.optionalKey(Schema.String),
          'filter[created_at]': Schema.optionalKey(Schema.String),
          'filter[action]': Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audit_log_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/audit_logs/export',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[source_type]': Schema.optionalKey(Schema.String),
          'filter[source_id]': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'filter[actor_id]': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'filter[ip_address]': Schema.optionalKey(Schema.String),
          'filter[created_at]': Schema.optionalKey(Schema.String),
          'filter[action]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/autocomplete/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/autocomplete/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A substring of a tag to search for' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/automations',
    sValidator('json', Schema.toStandardSchemaV1(AutomationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations/:automation_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/automations/:automation_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AutomationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/automations/:automation_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/automations/active', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/automations/destroy_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/automations/update_many',
    sValidator('json', Schema.toStandardSchemaV1(AutomationsUpdateManyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/bookmarks', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/bookmarks',
    sValidator('json', Schema.toStandardSchemaV1(BookmarkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/bookmarks/:bookmark_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brand_agents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brand_agents',
    sValidator('json', Schema.toStandardSchemaV1(BrandAgentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brand_agents/:brand_agent_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ brand_agent_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brand_agents/:brand_agent_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ brand_agent_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description:
                    'Traditional offset pagination page number (marked internal-only because only supported for internal/bime requests, not general public API usage)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          assignable_from: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          include_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include: Schema.optionalKey(Schema.Literal('permissions')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands',
    sValidator('json', Schema.toStandardSchemaV1(BrandCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrandUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brands/:brand_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/agents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/check_host_mapping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id/logo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'brand[logo][uploaded_data]': Schema.instanceOf(File).annotate({
            description: 'Brand logo image file',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brands/:brand_id/logo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrandUserMigrationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          migration_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          migration_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          status: Schema.Literals([
            'not_started',
            'in_progress',
            'failed',
            'conflicted',
            'completed',
            'all',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('not_started'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          migration_id: Schema.String,
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          migration_id: Schema.String,
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/inconsistent',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          migration_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          migration_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrandUserMigrationBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/preview_many',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          migration_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrandUserMigrationBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/validations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          migration_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/check_host_mapping',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ host_mapping: Schema.String, subdomain: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/channels/twitter/monitored_twitter_handles', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/channels/twitter/monitored_twitter_handles/:monitored_twitter_handle_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitored_twitter_handle_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/channels/twitter/tickets', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/channels/twitter/tickets/:comment_id/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/tickets/:ticket_id/display',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/users/:user_id/display',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/tickets',
    sValidator('json', Schema.toStandardSchemaV1(TicketCreateVoicemailTicketRequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_to_agent: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Optional value such as the ID of the agent that will see the newly created ticket.',
              }),
          ),
          ticket: Schema.optionalKey(
            Schema.Struct({
              ...Schema.Struct({
                additional_collaborators: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Union([
                          Schema.BigIntFromString.check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ).annotate({ description: 'User ID' }),
                          Schema.String.annotate({
                            description: 'Email address or user ID as a string',
                          }),
                          Schema.Struct({
                            email: Schema.String.check(
                              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                            ),
                            name: Schema.optionalKey(Schema.String),
                          }).annotate({ description: 'User with name and email' }),
                        ]).annotate({
                          description:
                            'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                          jsonSchemaExamples: [
                            { email: 'someone@example.com', name: 'Someone Special' },
                          ],
                        }),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Write only. An array of numeric IDs, emails, or objects containing name and email properties. See [Setting Collaborators](/api-reference/ticketing/tickets/tickets/#setting-collaborators). An email notification is sent to them when the ticket is updated',
                    writeOnly: true,
                  }),
                ),
                allow_attachments: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Permission for agents to add add attachments to a comment. Defaults to true',
                      readOnly: true,
                    }),
                ),
                allow_channelback: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Is false if channelback is disabled, true otherwise. Only applicable for channels framework ticket',
                      readOnly: true,
                    }),
                ),
                assignee_email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description:
                      'Write only. The email address of the agent to assign the ticket to',
                    writeOnly: true,
                  }),
                ),
                assignee_id: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({ description: 'The agent currently assigned to the ticket' }),
                ),
                attribute_value_ids: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Write only. An array of the IDs of attribute values to be associated with the ticket',
                    writeOnly: true,
                  }),
                ),
                brand_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                    Schema.String,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]).annotate({
                    description:
                      'The id of the brand this ticket is associated with. See [Setting up multiple brands](https://support.zendesk.com/hc/en-us/articles/4408829476378)',
                  }),
                ),
                collaborator_ids: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({ description: "The ids of users currently CC'ed on the ticket" }),
                ),
                collaborators: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Union([
                          Schema.BigIntFromString.check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ).annotate({ description: 'User ID' }),
                          Schema.String.annotate({
                            description: 'Email address or user ID as a string',
                          }),
                          Schema.Struct({
                            email: Schema.String.check(
                              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                            ),
                            name: Schema.optionalKey(Schema.String),
                          }).annotate({ description: 'User with name and email' }),
                        ]).annotate({
                          description:
                            'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                          jsonSchemaExamples: [
                            { email: 'someone@example.com', name: 'Someone Special' },
                          ],
                        }),
                      ),
                    ),
                  ).annotate({
                    description:
                      "Write only. Users to add as cc's when creating a ticket. See [Setting Collaborators](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-collaborators)",
                    writeOnly: true,
                  }),
                ),
                comment: Schema.optionalKey(
                  Schema.Struct({
                    add_short_url: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description: 'Internal flag for adding short URLs to the comment',
                        }),
                    ),
                    attachments: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              ...Schema.Struct({
                                content_type: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The content type of the image. Example value: "image/png"',
                                    readOnly: true,
                                  }),
                                ),
                                content_url: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                                    readOnly: true,
                                  }),
                                ),
                                deleted: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .annotate({
                                      description: 'If true, the attachment has been deleted',
                                      readOnly: true,
                                    }),
                                ),
                                file_name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The name of the image file',
                                    readOnly: true,
                                  }),
                                ),
                                height: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) => (input === 'null' ? null : input),
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.NullOr(
                                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                          .pipe(
                                            Schema.decodeTo(
                                              Schema.Finite,
                                              SchemaTransformation.transform({
                                                decode: (input) => Number(input),
                                                encode: (output) => String(output),
                                              }),
                                            ),
                                          )
                                          .check(Schema.isInt()),
                                      ),
                                    ),
                                  ).annotate({
                                    description:
                                      'The height of the image file in pixels. If height is unknown, returns null',
                                    readOnly: true,
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ).annotate({
                                    description: 'Automatically assigned when created',
                                    readOnly: true,
                                  }),
                                ),
                                inline: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .annotate({
                                      description:
                                        "If true, the attachment is excluded from the attachment list and the attachment's URL\ncan be referenced within the comment of a ticket. Default is false\n",
                                      readOnly: true,
                                    }),
                                ),
                                malware_access_override: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .annotate({
                                      description:
                                        "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment.",
                                      readOnly: true,
                                    }),
                                ),
                                malware_scan_result: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                                    readOnly: true,
                                  }),
                                ),
                                mapped_content_url: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The URL the attachment image file has been mapped to',
                                    readOnly: true,
                                  }),
                                ),
                                size: Schema.optionalKey(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt())
                                    .annotate({
                                      description: 'The size of the image file in bytes',
                                      readOnly: true,
                                    }),
                                ),
                                url: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'A URL to access the attachment details',
                                    readOnly: true,
                                  }),
                                ),
                                width: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) => (input === 'null' ? null : input),
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.NullOr(
                                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                          .pipe(
                                            Schema.decodeTo(
                                              Schema.Finite,
                                              SchemaTransformation.transform({
                                                decode: (input) => Number(input),
                                                encode: (output) => String(output),
                                              }),
                                            ),
                                          )
                                          .check(Schema.isInt()),
                                      ),
                                    ),
                                  ).annotate({
                                    description:
                                      'The width of the image file in pixels. If width is unknown, returns null',
                                    readOnly: true,
                                  }),
                                ),
                              }).fields,
                              ...Schema.Struct({
                                thumbnails: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          content_type: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The content type of the image. Example value: "image/png"',
                                              readOnly: true,
                                            }),
                                          ),
                                          content_url: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                                              readOnly: true,
                                            }),
                                          ),
                                          deleted: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              )
                                              .annotate({
                                                description:
                                                  'If true, the attachment has been deleted',
                                                readOnly: true,
                                              }),
                                          ),
                                          file_name: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description: 'The name of the image file',
                                              readOnly: true,
                                            }),
                                          ),
                                          height: Schema.optionalKey(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === 'null' ? null : input,
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(
                                                Schema.NullOr(
                                                  Schema.String.check(
                                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                                  )
                                                    .pipe(
                                                      Schema.decodeTo(
                                                        Schema.Finite,
                                                        SchemaTransformation.transform({
                                                          decode: (input) => Number(input),
                                                          encode: (output) => String(output),
                                                        }),
                                                      ),
                                                    )
                                                    .check(Schema.isInt()),
                                                ),
                                              ),
                                            ).annotate({
                                              description:
                                                'The height of the image file in pixels. If height is unknown, returns null',
                                              readOnly: true,
                                            }),
                                          ),
                                          id: Schema.optionalKey(
                                            Schema.BigIntFromString.check(
                                              Schema.isBetweenBigInt({
                                                minimum: -9223372036854775808n,
                                                maximum: 9223372036854775807n,
                                              }),
                                            ).annotate({
                                              description: 'Automatically assigned when created',
                                              readOnly: true,
                                            }),
                                          ),
                                          inline: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              )
                                              .annotate({
                                                description:
                                                  "If true, the attachment is excluded from the attachment list and the attachment's URL\ncan be referenced within the comment of a ticket. Default is false\n",
                                                readOnly: true,
                                              }),
                                          ),
                                          malware_access_override: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              )
                                              .annotate({
                                                description:
                                                  "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment.",
                                                readOnly: true,
                                              }),
                                          ),
                                          malware_scan_result: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                                              readOnly: true,
                                            }),
                                          ),
                                          mapped_content_url: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The URL the attachment image file has been mapped to',
                                              readOnly: true,
                                            }),
                                          ),
                                          size: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt())
                                              .annotate({
                                                description: 'The size of the image file in bytes',
                                                readOnly: true,
                                              }),
                                          ),
                                          url: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description: 'A URL to access the attachment details',
                                              readOnly: true,
                                            }),
                                          ),
                                          width: Schema.optionalKey(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === 'null' ? null : input,
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(
                                                Schema.NullOr(
                                                  Schema.String.check(
                                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                                  )
                                                    .pipe(
                                                      Schema.decodeTo(
                                                        Schema.Finite,
                                                        SchemaTransformation.transform({
                                                          decode: (input) => Number(input),
                                                          encode: (output) => String(output),
                                                        }),
                                                      ),
                                                    )
                                                    .check(Schema.isInt()),
                                                ),
                                              ),
                                            ).annotate({
                                              description:
                                                'The width of the image file in pixels. If width is unknown, returns null',
                                              readOnly: true,
                                            }),
                                          ),
                                        }),
                                      ),
                                    ),
                                  ).annotate({
                                    description:
                                      'An array of attachment objects. Note that photo thumbnails do not have thumbnails',
                                    readOnly: true,
                                  }),
                                ),
                              }).fields,
                            }).annotate({
                              description:
                                'A file represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object',
                              jsonSchemaExamples: [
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
                      ).annotate({
                        description:
                          'Attachments, if any. See [Attachment](/api-reference/ticketing/tickets/ticket-attachments/)',
                        readOnly: true,
                      }),
                    ),
                    audit_id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({
                        description:
                          'The id of the ticket audit record. See [Show Audit](/api-reference/ticketing/tickets/ticket_audits/#show-audit)',
                        readOnly: true,
                      }),
                    ),
                    author_id: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                        ),
                      ).annotate({
                        description:
                          'The id of the comment author. If null or omitted on create, defaults to the authenticated user. See [Author id](#author-id)',
                      }),
                    ),
                    body: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The comment string. See [Bodies](#bodies)',
                      }),
                    ),
                    channel_back: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Internal channel back identifier for the comment',
                      }),
                    ),
                    channel_source_id: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Internal channel source identifier for the comment',
                      }),
                    ),
                    created_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'The time the comment was created',
                        readOnly: true,
                      }),
                    ),
                    html_body: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The comment formatted as HTML. See [Bodies](#bodies)',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({
                        description: 'Automatically assigned when the comment is created',
                        readOnly: true,
                      }),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'System information (web client, IP address, etc.) and comment flags, if any. See [Comment flags](#comment-flags)',
                        readOnly: true,
                      }),
                    ),
                    plain_body: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The comment presented as plain text. See [Bodies](#bodies)',
                        readOnly: true,
                      }),
                    ),
                    public: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'true if a public comment; false if an internal note. The initial value set on ticket creation persists for any additional comment unless you change it',
                        }),
                    ),
                    translate_to: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The locale code to translate the comment body to.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          '`Comment` or `VoiceComment`. The JSON object for adding voice comments to tickets is different. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets)',
                        readOnly: true,
                      }),
                    ),
                    uploads: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'List of tokens received from [uploading files](/api-reference/ticketing/tickets/ticket-attachments/#upload-files) for comment attachments. The files are attached by creating or updating tickets with the tokens. See [Attaching files](/api-reference/ticketing/tickets/tickets/#attaching-files) in Tickets',
                      }),
                    ),
                    via: Schema.optionalKey(TicketAuditViaObjectSchema),
                  }).annotate({
                    jsonSchemaExamples: [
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
                  }),
                ),
                created_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When this record was created', readOnly: true }),
                ),
                custom_fields: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.Union([
                              Schema.BigIntFromString.check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ),
                              Schema.String,
                            ]).annotate({
                              description: 'The ID of the custom field',
                              jsonSchemaExamples: [27642],
                            }),
                            value: Schema.optionalKey(
                              Schema.Union([
                                Schema.String,
                                Schema.String.check(
                                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                ),
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) => (input === 'null' ? null : input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Null),
                                ),
                              ]).annotate({
                                description:
                                  'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                jsonSchemaExamples: ['745'],
                              }),
                            ),
                          }).annotate({ description: 'A ticket custom field value assignment' }),
                          Schema.Unknown.annotate({
                            description:
                              'Alternative format using field ID as key, e.g. {"123": "value"}',
                          }),
                        ]),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\nSee [Setting custom field values](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-custom-field-values)\n',
                  }),
                ),
                custom_status_id: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'The custom ticket status id of the ticket. See [custom ticket statuses](#custom-ticket-statuses)',
                  }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The first comment on the ticket. When [creating a ticket](#create-ticket), use `comment` to set the description.\nSee [Description and first comment](#description-and-first-comment).\nOn create, can be set directly as an alternative to `comment`. Silently ignored on update.\n',
                  }),
                ),
                due_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'If this is a ticket of type "task" it has a due date.  Due date format uses [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format',
                  }),
                ),
                email_cc_ids: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      "The ids of agents or end users currently CC'ed on the ticket. See [CCs and followers resources](https://support.zendesk.com/hc/en-us/articles/4408822451482) in the Support Help Center",
                    readOnly: true,
                  }),
                ),
                email_ccs: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Struct({
                                ...Schema.Struct({
                                  action: Schema.optionalKey(Schema.Literals(['put', 'delete'])),
                                  user_email: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                      ),
                                    ),
                                  ),
                                  user_id: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                      Schema.String,
                                    ]),
                                  ),
                                  user_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                }).fields,
                                ...Schema.Struct({
                                  action: Schema.optionalKey(Schema.Literals(['put', 'delete'])),
                                  user_email: Schema.optionalKey(Schema.String),
                                  user_name: Schema.optionalKey(Schema.String),
                                }).fields,
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Write only. An array of objects that represent agent or end users email CCs to add or delete from the ticket. See [Setting email CCs](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-email-ccs). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                    writeOnly: true,
                  }),
                ),
                encoded_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "An encoded string representing the ticket's unique identifier",
                    readOnly: true,
                  }),
                ),
                external_id: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'An id you can use to link Zendesk Support tickets to local records',
                  }),
                ),
                fields: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.Union([
                              Schema.BigIntFromString.check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ),
                              Schema.String,
                            ]).annotate({
                              description: 'The ID of the custom field',
                              jsonSchemaExamples: [27642],
                            }),
                            value: Schema.optionalKey(
                              Schema.Union([
                                Schema.String,
                                Schema.String.check(
                                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                ),
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) => (input === 'null' ? null : input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Null),
                                ),
                              ]).annotate({
                                description:
                                  'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                jsonSchemaExamples: ['745'],
                              }),
                            ),
                          }).annotate({ description: 'A ticket custom field value assignment' }),
                          Schema.Unknown.annotate({
                            description:
                              'Alternative format using field ID as key, e.g. {"123": "value"}',
                          }),
                        ]),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Alias for custom_fields. Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\n',
                  }),
                ),
                follower_ids: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'The ids of agents currently following the ticket. Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                    readOnly: true,
                  }),
                ),
                followers: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          action: Schema.optionalKey(Schema.Literals(['put', 'delete'])),
                          user_email: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                            ),
                          ),
                          user_id: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigIntFromString.check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ),
                              Schema.String,
                            ]),
                          ),
                          user_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        }),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Write only. An array of objects that represents agent followers to add or delete from the ticket. See [Setting followers](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-followers). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                    writeOnly: true,
                  }),
                ),
                followup_ids: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'The ids of the followups created from this ticket. Ids are only visible once the ticket is closed',
                    readOnly: true,
                  }),
                ),
                forum_topic_id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({
                    description:
                      'The topic in the Zendesk Web portal this ticket originated from, if any. The Web portal is deprecated',
                  }),
                ),
                from_messaging_channel: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        "If true, the ticket's [via type](/documentation/ticketing/reference-guides/via-object-reference/) is a messaging channel.",
                      readOnly: true,
                    }),
                ),
                generated_timestamp: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({
                      description:
                        'A Unix timestamp that represents the most accurate reading of when this record was last updated. It is updated for all ticket updates, including system updates',
                      readOnly: true,
                    }),
                ),
                group_id: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({ description: 'The group this ticket is assigned to' }),
                ),
                has_incidents: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Is true if a ticket is a problem type and has one or more incidents linked to it. Otherwise, the value is false.',
                      readOnly: true,
                    }),
                ),
                id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({
                    description: 'Automatically assigned when the ticket is created',
                    readOnly: true,
                  }),
                ),
                is_public: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Is true if any comments are public, false otherwise',
                      readOnly: true,
                    }),
                ),
                macro_id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({
                    description: 'Write only. A single macro ID to be recorded in the ticket audit',
                    writeOnly: true,
                  }),
                ),
                macro_ids: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Union([
                          Schema.BigIntFromString.check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ),
                          Schema.String,
                        ]),
                      ),
                    ),
                  ).annotate({
                    description: 'Write only. List of macro IDs to be recorded in the ticket audit',
                    writeOnly: true,
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'Write only. Metadata for the audit. In the `audit` object, the data is specified in the `custom` property of the `metadata` object. See [Setting Metadata](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-metadata)',
                    writeOnly: true,
                  }),
                ),
                organization_id: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'The organization of the requester. You can only specify the ID of an organization associated with the requester. See [Organization Memberships](/api-reference/ticketing/organizations/organization_memberships/)',
                  }),
                ),
                origin_zrn: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Write only. The Zendesk Resource Name (ZRN) of the origin for this ticket',
                    writeOnly: true,
                  }),
                ),
                priority: Schema.optionalKey(
                  Schema.NullOr(Schema.Literals(['urgent', 'high', 'normal', 'low'])).annotate({
                    description: 'The urgency with which the ticket should be addressed',
                  }),
                ),
                problem_id: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'For tickets of type "incident", the ID of the problem the incident is linked to',
                  }),
                ),
                raw_subject: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The dynamic content placeholder, if present, or the "subject" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen set on create or update, overrides the `subject` field.\n',
                  }),
                ),
                recipient: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ),
                    Schema.Struct({
                      email: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                        ),
                      ),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ]).annotate({
                    description:
                      'The original recipient e-mail address of the ticket. Notification emails for the ticket are sent from this address',
                  }),
                ),
                requester: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: 'Email address or username' }),
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ description: 'User ID' }),
                    Schema.Struct({
                      email: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                        ).annotate({ description: "The user's primary email address" }),
                      ),
                      locale: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The user\'s locale (e.g., "en-US")',
                        }),
                      ),
                      locale_id: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ).annotate({ description: "The user's locale ID" }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: "The user's name" }),
                      ),
                      organization_id: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ).annotate({
                          description: 'The organization ID to associate with the user',
                        }),
                      ),
                      role: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The user\'s role (e.g., "end-user", "agent", "admin")',
                        }),
                      ),
                      verified: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          )
                          .annotate({ description: "Whether the user's email is verified" }),
                      ),
                    }).annotate({ description: 'User creation attributes' }),
                  ]).annotate({
                    description:
                      'Write only. Alternative to requester_id for specifying the ticket requester.\n\nCan be provided as:\n- Email string: "user@example.com"\n- User ID integer: 12345\n- User object: {name: "John Doe", email: "john@example.com"}\n\nIf both requester and requester_id are provided, requester_id takes precedence.\n\nWhen creating a ticket, if the user doesn\'t exist, they may be created\nautomatically depending on account settings.\n',
                    writeOnly: true,
                  }),
                ),
                requester_id: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({ description: 'The user who requested this ticket' }),
                ),
                safe_update: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Write only. Optional boolean. When true and an `updated_stamp` date is included, protects against ticket update collisions and returns a message to let you know if one occurs. See [Protecting against ticket update collisions](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#protecting-against-ticket-update-collisions). A value of false has the same effect as true. Omit the property to force the updates to not be safe',
                      writeOnly: true,
                    }),
                ),
                satisfaction_probability: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'The predicted satisfaction probability score',
                      readOnly: true,
                    }),
                ),
                satisfaction_rating: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'The satisfaction rating of the ticket, if it exists, or the state of satisfaction, "offered" or "unoffered". The value is null for plan types that don\'t support CSAT',
                    readOnly: true,
                  }),
                ),
                sharing_agreement_ids: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'An array of the numeric IDs of sharing agreements. Note that this replaces any existing agreements',
                  }),
                ),
                sharing_agreements: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      custom_fields: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.Union([
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                  Schema.String,
                                ]).annotate({
                                  description: 'The ID of the custom field',
                                  jsonSchemaExamples: [27642],
                                }),
                                value: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.String,
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(Schema.Array(Schema.String)),
                                    ),
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) => (input === 'null' ? null : input),
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(Schema.Null),
                                    ),
                                  ]).annotate({
                                    description:
                                      'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                    jsonSchemaExamples: ['745'],
                                  }),
                                ),
                              }).annotate({
                                description: 'A ticket custom field value assignment',
                              }),
                            ),
                          ),
                        ),
                      ),
                      id: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ).annotate({ description: 'The ID of the sharing agreement' }),
                      ),
                    }).annotate({
                      description: 'A sharing agreement configuration to apply to a ticket',
                    }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.Struct({
                            custom_fields: Schema.optionalKey(
                              Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.Struct({
                                      id: Schema.Union([
                                        Schema.BigIntFromString.check(
                                          Schema.isBetweenBigInt({
                                            minimum: -9223372036854775808n,
                                            maximum: 9223372036854775807n,
                                          }),
                                        ),
                                        Schema.String,
                                      ]).annotate({
                                        description: 'The ID of the custom field',
                                        jsonSchemaExamples: [27642],
                                      }),
                                      value: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.String,
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Finite,
                                              SchemaTransformation.transform({
                                                decode: (input) => Number(input),
                                                encode: (output) => String(output),
                                              }),
                                            ),
                                          ),
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === 'null' ? null : input,
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Null),
                                          ),
                                        ]).annotate({
                                          description:
                                            'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                          jsonSchemaExamples: ['745'],
                                        }),
                                      ),
                                    }).annotate({
                                      description: 'A ticket custom field value assignment',
                                    }),
                                  ),
                                ),
                              ),
                            ),
                            id: Schema.optionalKey(
                              Schema.BigIntFromString.check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ).annotate({ description: 'The ID of the sharing agreement' }),
                            ),
                          }).annotate({
                            description: 'A sharing agreement configuration to apply to a ticket',
                          }),
                        ),
                      ),
                    ),
                  ]).annotate({
                    description:
                      'Write only. Sharing agreement configuration for the ticket.\nAccepts a single object or an array of objects.\n',
                    writeOnly: true,
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['new', 'open', 'pending', 'hold', 'solved', 'closed']).annotate({
                    description:
                      "The state of the ticket.\n\nIf your account has activated custom ticket statuses, this is the ticket's\nstatus category. See [custom ticket statuses](#custom-ticket-statuses)\n",
                  }),
                ),
                subject: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The value of the subject field for this ticket. See [Subject](/api-reference/ticketing/tickets/tickets/#subject)\n',
                  }),
                ),
                submitter_id: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'The user who submitted the ticket. The submitter always becomes the\nauthor of the first comment on the ticket.\n\nIf not specified, defaults to the authenticated user.\n',
                  }),
                ),
                support_type: Schema.optionalKey(
                  Schema.NullOr(Schema.Literals(['agent', 'ai_agent'])).annotate({
                    description: 'The type of support that handled the ticket',
                  }),
                ),
                suspended_ticket_id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({
                    description: 'Write only. The ID of the suspended ticket being recovered',
                    writeOnly: true,
                  }),
                ),
                suspension_type_id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({
                    description:
                      'Write only. The suspension type ID when recovering a suspended ticket',
                    writeOnly: true,
                  }),
                ),
                system_metadata: Schema.optionalKey(
                  Schema.Struct({
                    client: Schema.optionalKey(Schema.String),
                    ip_address: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'Write only. System metadata for the ticket, typically set by internal clients',
                    writeOnly: true,
                  }),
                ),
                tags: Schema.optionalKey(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ).annotate({ description: 'An array of tag strings' }),
                    Schema.String.annotate({ description: 'A single tag string' }),
                  ]).annotate({
                    description:
                      'The tags applied to this ticket. Unless otherwise specified, the [set tag](/api-reference/ticketing/ticket-management/tags/#set-tags) behavior is used, which overwrites and replaces existing tags',
                  }),
                ),
                tde_workspace: Schema.optionalKey(
                  Schema.Struct({
                    previous_workspace: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.BigIntFromString.check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ),
                        ),
                        title: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    type: Schema.optionalKey(Schema.Literals(['ADD', 'CHANGE', 'DELETE'])),
                    workspace: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.BigIntFromString.check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ),
                        ),
                        title: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }).annotate({
                    description: 'Write only. TDE workspace information for the ticket',
                    writeOnly: true,
                  }),
                ),
                ticket_form_id: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Enterprise only. The id of the ticket form to render for the ticket',
                  }),
                ),
                tpe_voice_comment: Schema.optionalKey(
                  Schema.Struct({
                    agent_id: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                    answering_machine_detection_status: Schema.optionalKey(
                      Schema.NullOr(Schema.String),
                    ),
                    app_id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                    app_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    author_id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                    call_connected_at: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    call_disposition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    call_ended_at: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    call_id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                    call_recording_consent: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    call_recording_consent_action: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    call_recording_consent_keypress: Schema.optionalKey(
                      Schema.NullOr(Schema.String),
                    ),
                    call_started_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    call_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    callback_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    callback_requested_at: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    completion_status: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    connection_attempts: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    consultation_time: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    direction: Schema.optionalKey(Schema.String),
                    disconnection_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    dnis: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    duration: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    end_user_id: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                    end_user_location: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    exceeded_queue_time: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    extension: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    external_id: Schema.optionalKey(Schema.String),
                    from_line: Schema.optionalKey(Schema.String),
                    from_line_nickname: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    hold_time: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    intent: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    ivr_destination_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    ivr_time_spent: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    line_type: Schema.optionalKey(Schema.String),
                    longest_hold_time: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    number_of_holds: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    outside_business_hours: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    overflowed_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    phone_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    public: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    quality_score: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    queue_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    queue_time: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    recorded: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    recording_time: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    recording_type: Schema.optionalKey(Schema.String),
                    recording_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    sentiment_agent: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    sentiment_call: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    sentiment_customer: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    sentiment_trend: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    short_summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    talk_time: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    time_to_answer: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                    title: Schema.optionalKey(Schema.String),
                    to_line: Schema.optionalKey(Schema.String),
                    to_line_nickname: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    transcript: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    via_id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                    video_recording_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    voicemail: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    voicemail_requested_at: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    wait_time: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ),
                    ),
                  }).annotate({
                    description: 'Write only. A TPE voice comment for Talk Partner Edition tickets',
                    writeOnly: true,
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals(['problem', 'incident', 'question', 'task']),
                  ).annotate({ description: 'The type of this ticket' }),
                ),
                updated_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'When this record last got updated. It is updated only if the update generates a [ticket event](#incremental-ticket-event-export)',
                    readOnly: true,
                  }),
                ),
                updated_stamp: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'Write only. Datetime of last update received from API. See the `safe_update` property',
                    writeOnly: true,
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The API url of this ticket',
                    readOnly: true,
                  }),
                ),
                via: Schema.optionalKey(
                  Schema.Struct({
                    channel: Schema.optionalKey(
                      Schema.Union([
                        Schema.String,
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt()),
                      ]).annotate({
                        description:
                          'This tells you how the ticket or event was created. Examples: "web", "mobile", "rule", "system".\nMay be a string name or an integer channel ID.\n',
                      }),
                    ),
                    source: Schema.optionalKey(
                      Schema.Struct({
                        from: Schema.optionalKey(
                          Schema.Struct({
                            address: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            id: Schema.optionalKey(
                              Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) => (input === 'null' ? null : input),
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.NullOr(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          }),
                        ),
                        rel: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        to: Schema.optionalKey(
                          Schema.Struct({
                            address: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }).annotate({
                        description:
                          'For some channels a source object gives more information about how or why the ticket or event was created\n',
                      }),
                    ),
                  }).annotate({
                    description:
                      'An object explaining how the ticket was created. See the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference)\n',
                    jsonSchemaExamples: [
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
                via_followup_source_id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({
                    description:
                      'Write only. The id of a closed ticket when creating a follow-up ticket. See [Creating a follow-up ticket](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#creating-a-follow-up-ticket)',
                    writeOnly: true,
                  }),
                ),
                via_id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({
                    description:
                      'Write only. For more information, see the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference/)',
                    writeOnly: true,
                  }),
                ),
                voice_comment: Schema.optionalKey(
                  Schema.Struct({
                    answered_by_id: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                        ),
                      ).annotate({ description: 'The agent who answered the call' }),
                    ),
                    call_duration: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({ description: 'Duration of the call in seconds' }),
                    ),
                    from: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Incoming phone number' }),
                    ),
                    location: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Location of the caller',
                      }),
                    ),
                    recording_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'URL of the recording',
                      }),
                    ),
                    to: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Dialed phone number' }),
                    ),
                    transcription_text: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Transcription of the call',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Write only. A voice comment for Talk tickets. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets/)',
                    writeOnly: true,
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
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
              }).fields,
              ...Schema.Struct({
                additional_tags: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'An array of tags to add to the ticket' }),
                ),
                remove_tags: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'An array of tags to remove from the ticket' }),
                ),
                via_id: Schema.optionalKey(
                  Schema.BigIntFromString.pipe(
                    Schema.decodeTo(Schema.Literals([44n, 45n, 46n])),
                  ).annotate({ description: 'Required for Create Ticket operation' }),
                ),
                voice_comment: Schema.optionalKey(
                  Schema.Struct({
                    answered_by_id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({ description: 'The agent who answered the call' }),
                    ),
                    call_duration: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({ description: 'Duration in seconds of the call' }),
                    ),
                    from: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Incoming phone number' }),
                    ),
                    location: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Location of the caller (optional)' }),
                    ),
                    public: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({ description: 'Whether the voice comment is public' }),
                    ),
                    recording_type: Schema.optionalKey(
                      Schema.Literals(['call', 'voicemail', 'ai']).annotate({
                        description: 'Type of recording',
                      }),
                    ),
                    recording_url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Incoming phone number' }),
                    ),
                    started_at: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Timestamp of the call starting time',
                      }),
                    ),
                    to: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Dialed phone number' }),
                    ),
                    transcription_text: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Transcription of the call (optional)',
                      }),
                    ),
                  }),
                ),
              }).fields,
            }).annotate({
              description: 'Ticket object that lists the values to set when the ticket is created',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          integration_id: Schema.optionalKey(Schema.String),
          is_active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          category: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/:template_id/toggle',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_active: Schema.Boolean.annotate({
            description: 'Whether the template should be enabled for the account',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/channels/whatsapp_templates/languages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/toggle_many',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_active: Schema.Boolean.annotate({
            description: 'Whether the templates should be enabled for the account',
          }),
          template_ids: Schema.Array(Schema.String).annotate({
            description: 'The WABA (WhatsApp) identifiers of the templates to update',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_file_redactions/:ticket_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => ['chat_indexes'].every((key) => key in input))),
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => ['message_ids'].every((key) => key in input))),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_redactions/:ticket_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => ['chat_index'].every((key) => key in input))),
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => ['message_id'].every((key) => key in input))),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/comment_redactions/:ticket_comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_attachment_urls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of attachment URLs belonging to the comment to be redacted.',
            }),
          ),
          html_body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
            }),
          ),
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The ID of the ticket.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/countries.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/countries/:id.json',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_ui_path: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects',
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_permissions_metadata: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_ui_path: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccessRuleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccessRuleUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/definitions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_standard_fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectFieldsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_field_key_or_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_standard_fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_field_key_or_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_field_key_or_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectFieldsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/fields/reorder',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectFieldsReorderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/jobs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectRecordsBulkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/limits/field_limit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionPolicyUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[ids]': Schema.optionalKey(Schema.String),
          'filter[external_ids]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectRecordsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectRecordsUpsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, custom_object_record_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, custom_object_record_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, custom_object_record_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectRecordsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, record_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, record_id: Schema.String }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uploaded_data: Schema.instanceOf(File).annotate({
            description: 'The file to upload as an attachment',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          record_id: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectRecordAttachmentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          record_id: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          record_id: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/autocomplete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          field_id: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          'filter[dynamic_values]': Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ).annotate({ jsonSchemaExamples: [{ ticket_brand_id: 456, ticket_fields_123: 123 }] }),
          ),
          requester_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          assignee_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          organization_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          CustomObjectRecordsFilteredSearchRequestBasicSchema,
          CustomObjectRecordsFilteredSearchRequestComplexSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/show_by_unique_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectRecordsUpsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomObjectRecordsUpsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ObjectTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          trigger_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          trigger_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ObjectTriggerUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          trigger_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/active',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/definitions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/destroy_many',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/update_many',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ObjectTriggerBulkUpdateRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_role_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_role_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_role_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_status/default',
    sValidator('json', Schema.toStandardSchemaV1(BulkUpdateDefaultCustomStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_statuses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_categories: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          default: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_statuses',
    sValidator('json', Schema.toStandardSchemaV1(CustomStatusCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_status_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_status_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomStatusUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_status_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_statuses/:custom_status_id/ticket_form_statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_status_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_status: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ticket_form_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description: 'The id of the ticket form',
                      jsonSchemaExamples: [1],
                    }),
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_tickets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(
            Schema.Literals([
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
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          support_type_scope: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/:ticket_id/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_tickets/destroy_many',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/restore_many',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users/:deleted_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted_user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_users/:deleted_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted_user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/deleted_users/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/deletion_schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/deletion_schedules',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deletion_schedule: Schema.optionalKey(DeletionScheduleSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletion_schedule_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletion_schedule_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deletion_schedule: Schema.optionalKey(DeletionScheduleSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletion_schedule_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items',
    sValidator('json', Schema.toStandardSchemaV1(DynamicContentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DynamicContentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DynamicContentVariantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          dynamic_content_variant_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          dynamic_content_variant_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DynamicContentVariantUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          dynamic_content_variant_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/create_many',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DynamicContentVariantsCreateManyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/update_many',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DynamicContentVariantsUpdateManyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/show_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ identifiers: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Struct({
            comment_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            notification_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            ticket_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          }),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/:notification_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notification_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/show_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          comment_ids: Schema.optionalKey(Schema.String),
          ticket_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'type[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['email', 'phone_number']))),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'type[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['email', 'phone_number']))),
            ),
          ),
          brand_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndUserIdentityCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/make_primary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/request_verification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/group_memberships',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/group_memberships',
    sValidator('json', Schema.toStandardSchemaV1(CreateGroupMembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/group_memberships/:group_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_memberships/:group_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_memberships/assignable', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/group_memberships/create_many',
    sValidator('json', Schema.toStandardSchemaV1(BulkCreateGroupMembershipsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_memberships/destroy_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_slas/policies', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/group_slas/policies',
    sValidator('json', Schema.toStandardSchemaV1(GroupSLAPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_sla_policy_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_sla_policy_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupSLAPolicyUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_sla_policy_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_slas/policies/definitions', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/group_slas/policies/reorder',
    sValidator('json', Schema.toStandardSchemaV1(GroupSLAPolicyReorderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclude_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/groups',
    sValidator('json', Schema.toStandardSchemaV1(CreateGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/groups/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/groups/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships/assignable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          permission_set: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          external_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          permission_set: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/groups/assignable', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/groups/autocomplete',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/available_agents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archive_immediately: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/imports/tickets/create_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archive_immediately: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketBulkImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/:incremental_resource/sample',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ incremental_resource: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/custom_objects/:custom_object_key/cursor',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          'filter[exclude_deleted]': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/organizations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          support_type_scope: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/ticket_metric_events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          include_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          exclude_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          support_type_scope: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets/cursor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          support_type_scope: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users/cursor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/it_asset_management/asset_types', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/it_asset_management/asset_types',
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetTypeCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ asset_type_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ asset_type_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ asset_type_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetTypeUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ asset_type_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields/:asset_type_field_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_type_id: Schema.String,
          asset_type_field_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          'filter[ids]': Schema.optionalKey(Schema.String),
          'filter[external_ids]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets',
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets/jobs',
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetBulkJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          ItamAssetFilteredSearchRequestBasicSchema,
          ItamAssetFilteredSearchRequestComplexSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/fields',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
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
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetFieldGlobalCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/fields/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/fields/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/fields/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetFieldGlobalUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/locations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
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
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetLocationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetLocationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/it_asset_management/statuses', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/it_asset_management/statuses',
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetStatusCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ status_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ status_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ status_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ItamAssetStatusUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_status_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses/show_many',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/locales', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/locales/:locale_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ locale_id: Schema.String }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          category: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          group_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          only_viewable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/macros',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ macro: Schema.optionalKey(MacroInputSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/macros/:macro_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ macro: Schema.optionalKey(MacroInputSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/macros/:macro_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id/apply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normalize_comment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/macros/:macro_id/attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/actions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          group_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/attachments/:attachment_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/categories', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/macros/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/macros/destroy_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          category: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          group_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          only_viewable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          query: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/macros/update_many',
    sValidator('json', Schema.toStandardSchemaV1(MacroUpdateManyInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/clients',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id/generate_secret',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/:global_client_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global_client_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/token_summary',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global_client_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          include_expired: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          global_client_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/tokens/:oauth_token_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_token_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/tokens/:oauth_token_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_token_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/oauth/tokens/current', (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/oauth/tokens/current', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/oauth/tokens/delete_many',
    sValidator('json', Schema.toStandardSchemaV1(OAuthTokensDeleteManyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_fields',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          resolve_dc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organization_fields',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationFieldUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organization_fields/reorder',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationFieldsReorderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_memberships',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organization_memberships',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationMembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organization_memberships/create_many',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationMembershipCreateManyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_memberships/destroy_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_merge_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/organization_subscriptions', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/organization_subscriptions',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationSubscriptionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_subscription_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_subscription_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations',
    sValidator('json', Schema.toStandardSchemaV1(CreateOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/:organization_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/:organization_id/merge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationMergeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/merges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/organization_memberships',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/related',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagsAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          permission_set: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          external_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.Literals(['id', 'name', 'created_at', 'updated_at'])),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          permission_set: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          field_id: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/count',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/create_many',
    sValidator('json', Schema.toStandardSchemaV1(CreateManyOrganizationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/create_or_update',
    sValidator('json', Schema.toStandardSchemaV1(CreateOrUpdateOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organizations/destroy_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/show_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/update_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([OrganizationBulkUpdateRequestSchema, OrganizationBatchUpdateRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/problems',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/problems/autocomplete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text to search for' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/push_notification_devices/destroy_many',
    sValidator('json', Schema.toStandardSchemaV1(PushNotificationDevicesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/queues', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/queues',
    sValidator('json', Schema.toStandardSchemaV1(QueueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/queues/:queue_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queue_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/queues/:queue_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queue_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(QueueUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/queues/:queue_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queue_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/queues/definitions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/v2/queues/order',
    sValidator('json', Schema.toStandardSchemaV1(QueuesReorderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/recipient_addresses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          support_address_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          support_address_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          support_address_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id/verify',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          support_address_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/relationships/definitions/:target_type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_type: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ source_type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/remote_authentications',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/requests',
    sValidator('json', Schema.toStandardSchemaV1(RequestCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/requests/:request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id/comments/:ticket_comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/ccd',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/open',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/solved',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/resource_collections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_collection_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_collection_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_collection_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/:user_id/instance_values',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/agents/:user_id/instance_values',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attribute_value_ids: Schema.Array(Schema.String).annotate({
            description: 'The IDs of the attribute values to set for the agent',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/instance_values',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[agent_ids]': Schema.String,
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/agents/instance_values/jobs',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BulkSkillBasedRoutingAttributeValuesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/routing/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/attributes/:attribute_id/values',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String, attribute_value_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String, attribute_value_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String, attribute_value_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String, attribute_value_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/routing/attributes/definitions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/requirements/fulfilled',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_ids: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValueIdsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/satisfaction_ratings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/satisfaction_ratings/:satisfaction_rating_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          satisfaction_rating_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/satisfaction_ratings/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/satisfaction_reasons', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/satisfaction_reasons/:satisfaction_reason_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          satisfaction_reason_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/saved_searches', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/saved_searches',
    sValidator('json', Schema.toStandardSchemaV1(SavedSearchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/saved_searches/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SavedSearchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/saved_searches/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ]),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/count',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/export',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'page[after]': Schema.optionalKey(Schema.String),
          'filter[type]': Schema.String,
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/security_settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/sharing_agreements', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/sharing_agreements',
    sValidator('json', Schema.toStandardSchemaV1(SharingAgreementCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharing_agreement_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharing_agreement_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SharingAgreementUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharing_agreement_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/skips',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/skips',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketSkipCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/slas/policies', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/slas/policies',
    sValidator('json', Schema.toStandardSchemaV1(SLAPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sla_policy_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sla_policy_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SLAPolicyUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sla_policy_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/slas/policies/definitions', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/slas/policies/reorder',
    sValidator('json', Schema.toStandardSchemaV1(SLAPoliciesReorderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/suspended_tickets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/suspended_tickets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/suspended_tickets/:id/recover',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/attachments', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/bulk_recover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.String.annotate({ jsonSchemaExamples: ['1,2,3'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          author: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address to identify the author' }),
              ),
              id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'User ID to set as the author of recovered tickets' }),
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
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/export', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/recover_many',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_failure_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/targets', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/targets', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/targets/:target_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/targets/:target_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/targets/:target_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/task_list_templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/task_list_templates',
    sValidator('json', Schema.toStandardSchemaV1(TaskListTemplateCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_list_template_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_list_template_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskListTemplateUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_list_template_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id/tasks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_list_template_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_list_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_list_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TaskListInstanceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_list_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_list_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/task_lists/:task_list_id/task_items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_list_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TaskItemCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ task_list_id: Schema.String, task_item_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ task_list_id: Schema.String, task_item_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskItemUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ task_list_id: Schema.String, task_item_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_audits',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_content_pins',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_content_pins',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_content_pin: Schema.optionalKey(
            Schema.Struct({
              content_id: Schema.String.annotate({ description: 'The id of the content to pin' }),
              content_type: Schema.String.annotate({
                description: 'The type of content being pinned.',
              }),
              locale: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The locale for the content pin. This is required only for articles.',
                }),
              ),
              ticket_id: Schema.String.annotate({
                description: 'The id of the ticket to which the content pin will be added',
              }),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_content_pins/:content_pin_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ content_pin_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(Schema.String),
          creator: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          active_forms_count: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          only_system_fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_anonymous_availability: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_fields',
    sValidator('json', Schema.toStandardSchemaV1(TicketFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creator: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creator: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketFieldUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creator: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_option: Schema.Struct({
            id: Schema.optionalKey(
              Schema.NullOr(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ).annotate({
                description:
                  'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
              }),
            ),
            name: Schema.String.annotate({ description: 'The display name of the option' }),
            position: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The position of the option in the list. Defaults to the last position when omitted on create',
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
              }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_field_option_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_field_option_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/ticket_fields/count', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/ticket_fields/reorder',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_ids: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description:
              'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/show_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          keys: Schema.optionalKey(Schema.String),
          creator: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          exclude_sub_selection_options: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(
            Schema.Struct({
              custom_status_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by custom status ID (comma-separated)',
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by status ID (comma-separated)' }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_form_statuses/show_many',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          end_user_visible: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fallback_to_default: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          form_type: Schema.optionalKey(Schema.Literals(['standard', 'service_catalog', 'all'])),
          associated_to_brand: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          locale: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms',
    sValidator('json', Schema.toStandardSchemaV1(TicketFormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketFormUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CloneTicketFormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTicketFormStatusesParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketFormStatusesParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of ids to delete' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_form_status_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_status: Schema.Struct({
            _destroy: Schema.optionalKey(
              Schema.String.annotate({ description: 'Set to `"1"` to delete the association.' }),
            ),
            custom_status_id: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_form_status_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/reorder',
    sValidator('json', Schema.toStandardSchemaV1(ReorderTicketFormsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms/show_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          end_user_visible: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fallback_to_default: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          associated_to_brand: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics/:ticket_metric_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_metric_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(
            Schema.Literals([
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
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          support_type_scope: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          reduced_payload_size: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          remove_duplicate_fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filter_events: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_audit_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id/make_private',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_audit_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/collaborators',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_inline_images: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          sort: Schema.optionalKey(Schema.Literals(['created_at', '-created_at'])),
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/make_private',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/redact',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.annotate({
            description: 'The word or string to permanently redact from the comment',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/conversation_log',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/email_ccs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/followers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/group_slas/policy_metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/incidents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/macros/:macro_id/apply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normalize_comment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/merge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketMergeInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/metric_events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/parent_ticket_tasks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/related',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/satisfaction_rating',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SatisfactionRatingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/skips',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/slas/policy_metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagsAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ tags: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/subticket',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          task_item_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubticketCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          task_item_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          task_item_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskObjectLinkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links/:task_object_link_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          task_item_id: Schema.String,
          task_object_link_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_lists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_lists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskListCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/autocomplete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          support_type_scope: Schema.optionalKey(Schema.String),
          field_id: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/count', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/tickets/create_many',
    sValidator('json', Schema.toStandardSchemaV1(TicketsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/destroy_many',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/mark_many_as_spam',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/messaging/conversations/:conversation_id/ticket',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            jsonSchemaExamples: ['f82db38d3dbf67fe2d1e1233'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/recent', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tickets/show_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.String, include: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/update_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(Schema.String),
              before: Schema.optionalKey(Schema.String),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'position',
              '-position',
              'name',
              '-name',
              'created_at',
              '-created_at',
              'updated_at',
              '-updated_at',
            ]),
          ),
          include: Schema.optionalKey(Schema.Literal('rule_counts')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/trigger_categories',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_category: Schema.optionalKey(
            Schema.Struct({
              name: Schema.String,
              position: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ trigger_category_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ trigger_category_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ trigger_category_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ trigger_category: Schema.optionalKey(TriggerCategoryRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/trigger_categories/jobs',
    sValidator('json', Schema.toStandardSchemaV1(BatchJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          category_id: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/triggers',
    sValidator('json', Schema.toStandardSchemaV1(TriggerWithCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/triggers/:trigger_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TriggerUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/triggers/:trigger_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          cursor: Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions/:trigger_revision_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          trigger_revision_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          category_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/triggers/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/triggers/destroy_many',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/triggers/limits', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/triggers/reorder',
    sValidator('json', Schema.toStandardSchemaV1(TriggerReorderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/triggers/update_many',
    sValidator('json', Schema.toStandardSchemaV1(TriggerBulkUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/triggers/validate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fail_on_validate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
            }),
          ),
          trigger: Schema.optionalKey(TriggerObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/uploads',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/uploads/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          resolve_dc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/user_fields',
    sValidator('json', Schema.toStandardSchemaV1(UserFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserFieldUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/user_fields/:user_field_id/options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserFieldOptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
          user_field_option_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
          user_field_option_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/user_fields/reorder',
    sValidator('json', Schema.toStandardSchemaV1(UserFieldsReorderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/show_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ keys: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          permission_set: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          external_id: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users',
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserUpdateWithSeparationRequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          description: 'Form data for file uploads (e.g., user photo)',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents/:brand_agent_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          brand_agent_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserCloneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/compliance_deletion_statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ application: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/entitlements/full',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/group_memberships',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          include: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUserGroupMembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          group_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          group_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id/make_default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          group_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclude_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [100],
                  }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserIdentityCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserIdentityUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/make_primary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/request_verification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_identity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/merge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.Struct({
            id: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'ID of the selected destination user' }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/move_references',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserMoveReferencesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/organization_memberships',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserOrganizationMembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          organization_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          organization_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id/make_default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          organization_membership_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_item_cursors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organizations/:organization_id/make_default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          organization_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/password/requirements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/related',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions/:session_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions/:session_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/skips',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SuspensionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SuspensionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagsAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/followed',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(
            Schema.Literals([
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
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          exclude_archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(
            Schema.Literals([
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
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          include: Schema.optionalKey(Schema.String),
          exclude_archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          exclude_count: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.Literals(['assignable', 'requester'])),
          field_id: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/autocomplete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ]).annotate({
              description:
                'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
            }),
          ),
          field_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Field ID for lookup relationship autocomplete' }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['assignable', 'requester']),
              Schema.Struct({ dynamic_values: Schema.optionalKey(Schema.Struct({})) }),
            ]).annotate({
              description: 'Filter to apply (assignable, requester, or dynamic_values)',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name to search for the user',
              jsonSchemaExamples: ['gil'],
            }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The phone number to search for the user' }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({ description: 'Source for lookup relationship autocomplete' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/count',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          permission_set: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/create_many',
    sValidator('json', Schema.toStandardSchemaV1(UsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/create_or_update',
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/create_or_update_many',
    sValidator('json', Schema.toStandardSchemaV1(UsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/destroy_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('0'),
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/logout_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/me',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v2/users/me/logout', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/oauth/clients', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/session', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/session/renew', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/users/me/settings',
    sValidator('json', Schema.toStandardSchemaV1(UserSettingsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/request_create',
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          query: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ]),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/show_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
          include_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          brand_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/update_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
          brand_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([UserUpdateRequestSchema, UsersRequestSchema])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          group_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/views',
    sValidator('json', Schema.toStandardSchemaV1(ViewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/execute',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          group_by: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/tickets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/views/compact', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/views/count_many',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/views/definitions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/views/destroy_many',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/views/preview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description: 'Traditional offset pagination page number (non-negative integer)',
                  jsonSchemaExamples: [1],
                }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description: 'Number of records per page',
                      jsonSchemaExamples: [50],
                    }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          include: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewPreviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/views/preview/count',
    sValidator('json', Schema.toStandardSchemaV1(ViewPreviewCountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          access: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          group_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/show_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/views/update_many', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/workspaces',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.optionalKey(WorkspaceInputSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/workspaces/:workspace_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/workspaces/:workspace_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.optionalKey(WorkspaceInputSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/:workspace_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/destroy_many',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/workspaces/reorder',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.optionalKey(Schema.Array(Schema.Number)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
