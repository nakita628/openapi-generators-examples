import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        target_type: 'string',
        target_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        field_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        source_type: 'string',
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
    sValidator('query', type({ 'authenticity_token?': 'string' })),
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
      type({
        account: type({
          '_zd_choose_shard_udupi?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            )
              .or('null')
              .describe(
                'Preferred database shard for the new account. Formerly read by `Zendesk::Accounts::Initializer` on the Classic creation path, which PLATOPS-1372 removed; the value is now accepted and forwarded verbatim, and whether the account service honours it is outside this repository.',
              ),
          ),
          'currency?': type('string | null').describe('Currency code for the account.'),
          'employee_service_suite_trial?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                      /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  ).or('null'),
                ),
                type('string'),
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Provisions an Employee Service Suite trial (a professional-plan `employee_service_suite` SKU expiring in 14 days) with `account.account_type` set to `pre_spp`. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`). Takes effect only when `zendesk_suite_trial` is not set, which is evaluated first.',
            ),
          'google_apps_domain?': type('string | null').describe(
            'Google Workspace domain to associate with the account. Must not already be routed to another account and must not be `gmail.com`; either returns `409 Conflict`.',
          ),
          'help_desk_size?': type('string | null').describe(
            "Free-form description of the expected number of agents, for example `Small Team`, `1-9` or `Large group`. Surfaced verbatim as `company_size` in the signup tracking properties (`Account::Tracking`); any categorisation happens downstream of this repository. Not enforced by this controller's own gates; `Account` validates its presence on create, but the record is created by the account service, out of process. `null` and omission are indistinguishable here.",
          ),
          'language?': type('string | null').describe(
            'Locale for the new account, for example `ja`. Copied to `account.locale` before the payload is forwarded.',
          ),
          'multiproduct?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                      /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  ).or('null'),
                ),
                type('string'),
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              "Legacy switch for the account's product configuration. PLATOPS-1372 removed the multiproduct branch and the legacy Classic fallback from `create`, so this controller no longer reads the value and it has no effect on which service handles the request. It is still accepted by the parameter gate and forwarded verbatim to the account service like every other permitted property; whether it affects provisioning is decided by the account service, outside this repository. The value the account service returns is echoed back as `account.multiproduct` in the response body.",
            ),
          'name?': type('string | null').describe(
            "The name of the account. Not enforced by this controller's own gates; accepted and forwarded to the account service, which decides whether it is required. `null` and omission are indistinguishable here.",
          ),
          'remote_authentication?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    TrialAccountRemoteAuthenticationInputSchema,
                    type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(type({})).or('null'),
                    ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Single sign-on configuration for the new account. Accepted and forwarded to the account service verbatim; this controller does not read it.',
                ),
            ).or('null'),
          ),
          'remote_login_url?': type('string | null').describe(
            'Remote login URL for the account. Distinct from `remote_authentication.remote_login_url`; both are accepted and forwarded.',
          ),
          'source?': type('string | null').describe(
            'Provisioning channel this signup came from. Also copied into `trial_extras.source` when present.',
          ),
          subdomain: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe(
              'The subdomain to provision, and the only place this controller looks for it. Must match `^[a-z0-9][a-z0-9-]{1,}[a-z0-9]$` (`SUBDOMAIN_PATTERN`, lib/vars.rb), must not start with `xn--`, and must be neither taken nor reserved; the value is trimmed of surrounding whitespace before those checks run. A missing, blank, invalid, reserved or taken subdomain returns `409 Conflict` with a `success: false` body rather than a validation error. Note that a successful request locks the subdomain in the shared cache for 60 seconds *before* the account is created, so retrying a request that failed with a `422` returns a `409` until the lock expires.',
            ),
          'suite_trial?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                      /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  ).or('null'),
                ),
                type('string'),
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Provisions a `suite` trial SKU instead of the default `support` SKU. Also copied into `trial_extras.suite_trial` when present. Declared as a boolean in the parameter gate, which also accepts and coerces the string and integer spellings `"true"`, `"1"`, `"on"`, `1`, `"false"`, `"0"` and `0`.',
            ),
          'utc_offset?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                  ).or('null'),
                ),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Time zone for the new account, given either as a UTC offset (for example `7` or `"7"`) or as an ActiveSupport time zone name. Resolved by `Account::Localization.utc_to_tz` into `account.time_zone`; an unrecognised, empty or `null` value falls back to `Eastern Time (US & Canada)`.',
            ),
          'zendesk_suite_trial?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                      /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  ).or('null'),
                ),
                type('string'),
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Provisions a Zendesk Suite trial (a professional-plan `zendesk_suite` SKU expiring in 14 days) rather than the default SKU. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`); every other value is ignored. Evaluated before `employee_service_suite_trial`.',
            ),
        })
          .describe(
            'Attributes of the trial account to provision. Corresponds to `Api::V2::AccountsController::ACCOUNT_PARAMETER`.',
          )
          .describe('Attributes of the account to provision.'),
        address: type({
          'city?': type('string | null').describe('City.'),
          phone: type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Contact phone number. A missing or blank value returns `422 Unprocessable Entity` with "Address phone can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`). No format is enforced.',
            ),
          'province?': type('string | null').describe('State, province or region.'),
          'street?': type('string | null').describe('Street address.'),
          'zip?': type('string | null').describe('Postal code.'),
        })
          .describe(
            'Contact address for the trial account. Corresponds to `Api::V2::AccountsController::ADDRESS_PARAMETER`.',
          )
          .describe('Contact address of the account. Only `phone` is required.'),
        'agents?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TrialAccountAgentInputSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Additional agents to invite into the new account. Forwarded to the account creator; this controller does not read the value.',
            ),
        ),
        'force_pod_id?': type('string | null').describe(
          'Pins the new account to a specific pod. When present it is forwarded as `pod_id` to the account creator.',
        ),
        owner: type({
          email: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe(
              "The owner's email address. A malformed address returns `422 Unprocessable Entity` (`Zendesk::Accounts::CreationParamsValidator#valid_owner_email`).",
            ),
          'is_verified?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string | null'),
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              "Marks the owner's email as already verified. Only the values `1` and `true` (in their string, boolean or integer spellings) count as verified; the controller normalises whatever is supplied to a boolean before forwarding it, so any other value, `null`, and omitting the property, mean unverified.",
            ),
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe(
              'The owner\'s full name. A missing or blank value returns `422 Unprocessable Entity` with "Owner name can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`).',
            ),
          'password?': type('string | null').describe(
            'Initial password for the owner. When omitted the owner is created without one and is expected to set it through the owner verification link returned in the response.',
          ),
        })
          .describe(
            'Attributes of the owner to create alongside the trial account. Corresponds to `Api::V2::AccountsController::OWNER_PARAMETER`.',
          )
          .describe('Attributes of the account owner to create.'),
        'partner?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  TrialAccountPartnerInputSchema,
                  type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(type({})).or('null'),
                  ),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Reseller/partner attribution for the account. Accepted and forwarded to the account service verbatim; this controller does not read it. The `partner_name`/`partner_url` account settings these historically became were written on the Classic creation path, removed by PLATOPS-1372.',
              ),
          ).or('null'),
        ),
        'trial_extras?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type('unknown | null').describe(
            'Free-form bag of trial metadata. Every value is coerced to a string, and the controller then injects `confirm_origin`, `creation_channel`, `original_remote_ip`, `region`, and copies `account.source` and `account.suite_trial` into it (`AccountsController#account_creation_params_trial_extras`). Declared as `Parameters.anything`, so a non-object value passes the parameter gate but then fails when the controller iterates it.',
          ),
        ),
      }).describe(
        'Payload for provisioning a trial account through the reseller API. This controller does not filter the payload down before use: after the parameter gate it forwards the whole request body verbatim to the account creator, adding `skus`, `pod_id` and the derived `account.time_zone`, `account.locale`, `account.account_type` and `owner.is_verified`. Every request goes to `api/services/accounts` on the account service, with the SKU chosen by `account.zendesk_suite_trial` and `account.employee_service_suite_trial`; the multiproduct branch and the legacy Classic fallback that PLATOPS-1372 removed were the only alternatives. All requests merge a `trial_extras` bag into the payload. Unknown keys are stripped before the request is forwarded.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/accounts/available', sValidator('query', type({ subdomain: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/activities',
    sValidator(
      'query',
      type({
        'since?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sort?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/activities/:activity_id',
    sValidator(
      'param',
      type({
        activity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'include_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/api_tokens', sValidator('json', CreateApiTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/api_tokens/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval_clarification_flow_messages',
    sValidator(
      'json',
      type({
        approval_request_id: type('string').describe(
          'The id of the approval request to add the message to',
        ),
        message: type('string').describe('The content of the message'),
        'raw?': type('unknown | null').describe(
          'Slack rich-text blocks for the message. Only used when `via` is `SLACK`',
        ),
        'via?': type("'SUPPORT' | 'SLACK' | '' | null").describe(
          'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_clarification_flow_messages/:approval_request_id',
    sValidator('param', type({ approval_request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval_requests',
    sValidator(
      'query',
      type({
        'filter[status]?': 'string',
        'filter[assignee_user_id]?': 'string',
        'filter[assignee_group_id]?': 'string',
        'before_cursor?': 'string',
        'after_cursor?': 'string',
        'include?': 'string',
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
    sValidator('param', type({ workflow_instance_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id/decision',
    sValidator('param', type({ workflow_instance_id: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        'notes?': type('string').describe('Optional notes to record with the decision'),
        status: type('string').describe(
          'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/withdraw',
    sValidator('param', type({ workflow_instance_id: 'string' })),
    sValidator(
      'json',
      type({
        withdrawn_reason: type('string').describe(
          'Reason provided for withdrawing the approval request(s)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/attachments/:attachment_id',
    sValidator(
      'param',
      type({
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/attachments/:attachment_id',
    sValidator(
      'param',
      type({
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/audit_logs',
    sValidator(
      'query',
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'filter[source_type]?': 'string',
        'filter[source_id]?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter[actor_id]?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter[ip_address]?': 'string',
        'filter[created_at]?': 'string',
        'filter[action]?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'sort?': 'string',
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/audit_logs/:audit_log_id',
    sValidator(
      'param',
      type({
        audit_log_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/audit_logs/export',
    sValidator(
      'query',
      type({
        'filter[source_type]?': 'string',
        'filter[source_id]?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter[actor_id]?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter[ip_address]?': 'string',
        'filter[created_at]?': 'string',
        'filter[action]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/autocomplete/tags', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/autocomplete/tags',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    sValidator(
      'json',
      type({ 'name?': type('string').describe('A substring of a tag to search for') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/automations', sValidator('json', AutomationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/automations/:automation_id',
    sValidator(
      'param',
      type({
        automation_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/automations/:automation_id',
    sValidator(
      'param',
      type({
        automation_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        automation_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/automations/search',
    sValidator(
      'query',
      type({
        query: 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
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
      type({
        bookmark_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brand_agents',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/brand_agents', sValidator('json', BrandAgentCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/brand_agents/:brand_agent_id',
    sValidator('param', type({ brand_agent_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brand_agents/:brand_agent_id',
    sValidator('param', type({ brand_agent_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'Traditional offset pagination page number (marked internal-only because only supported for internal/bime requests, not general public API usage)',
              ),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'assignable_from?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': "'permissions'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/brands', sValidator('json', BrandCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/brands/:brand_id',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/agents',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/check_host_mapping',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/brands/:brand_id/logo',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'form',
      type({ 'brand[logo][uploaded_data]': type('File').describe('Brand logo image file') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/brands/:brand_id/logo',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'status?': "'not_started' | 'in_progress' | 'failed' | 'conflicted' | 'completed' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/inconsistent',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/migrate_many',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
      }),
    ),
    sValidator('json', BrandUserMigrationBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/preview_many',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
      }),
    ),
    sValidator('json', BrandUserMigrationBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/validations',
    sValidator(
      'param',
      type({
        brand_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/brands/check_host_mapping',
    sValidator('query', type({ host_mapping: 'string', subdomain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/channels/twitter/monitored_twitter_handles', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/channels/twitter/monitored_twitter_handles/:monitored_twitter_handle_id',
    sValidator(
      'param',
      type({
        monitored_twitter_handle_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        comment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/tickets/:ticket_id/display',
    sValidator(
      'param',
      type({
        agent_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/users/:user_id/display',
    sValidator(
      'param',
      type({
        agent_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'display_to_agent?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Optional value such as the ID of the agent that will see the newly created ticket.',
          ),
        'ticket?': type(
          type({
            'additional_collaborators?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('unknown')
                    .pipe((data, ctx) => {
                      for (const branch of [
                        type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('User ID'),
                        type('string').describe('Email address or user ID as a string'),
                        type({ email: 'string.email', 'name?': 'string', '+': 'delete' }).describe(
                          'User with name and email',
                        ),
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    })
                    .describe(
                      'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                    ),
                ).array(),
              )
              .describe(
                'Write only. An array of numeric IDs, emails, or objects containing name and email properties. See [Setting Collaborators](/api-reference/ticketing/tickets/tickets/#setting-collaborators). An email notification is sent to them when the ticket is updated',
              ),
            'allow_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                'Permission for agents to add add attachments to a comment. Defaults to true',
              ),
            'allow_channelback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                'Is false if channelback is disabled, true otherwise. Only applicable for channels framework ticket',
              ),
            'assignee_email?': type('string.email').describe(
              'Write only. The email address of the agent to assign the ticket to',
            ),
            'assignee_id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              )
                .or('null')
                .describe('The agent currently assigned to the ticket'),
            ),
            'attribute_value_ids?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              )
              .describe(
                'Write only. An array of the IDs of attribute values to be associated with the ticket',
              ),
            'brand_id?': type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  type('string'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'The id of the brand this ticket is associated with. See [Setting up multiple brands](https://support.zendesk.com/hc/en-us/articles/4408829476378)',
              ),
            'collaborator_ids?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              )
              .describe("The ids of users currently CC'ed on the ticket"),
            'collaborators?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('unknown')
                    .pipe((data, ctx) => {
                      for (const branch of [
                        type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('User ID'),
                        type('string').describe('Email address or user ID as a string'),
                        type({ email: 'string.email', 'name?': 'string', '+': 'delete' }).describe(
                          'User with name and email',
                        ),
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    })
                    .describe(
                      'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
                    ),
                ).array(),
              )
              .describe(
                "Write only. Users to add as cc's when creating a ticket. See [Setting Collaborators](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-collaborators)",
              ),
            'comment?': type({
              'add_short_url?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Internal flag for adding short URLs to the comment'),
              'attachments?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'content_type?': type('string').describe(
                          'The content type of the image. Example value: "image/png"',
                        ),
                        'content_url?': type('string').describe(
                          'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                        ),
                        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe('If true, the attachment has been deleted'),
                        'file_name?': type('string').describe('The name of the image file'),
                        'height?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            }),
                          )
                            .or('null')
                            .describe(
                              'The height of the image file in pixels. If height is unknown, returns null',
                            ),
                        ),
                        'id?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Automatically assigned when created'),
                        'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            "If true, the attachment is excluded from the attachment list and the attachment's URL\ncan be referenced within the comment of a ticket. Default is false\n",
                          ),
                        'malware_access_override?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment.",
                          ),
                        'malware_scan_result?': type('string').describe(
                          'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                        ),
                        'mapped_content_url?': type('string').describe(
                          'The URL the attachment image file has been mapped to',
                        ),
                        'size?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .describe('The size of the image file in bytes'),
                        'url?': type('string').describe('A URL to access the attachment details'),
                        'width?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            }),
                          )
                            .or('null')
                            .describe(
                              'The width of the image file in pixels. If width is unknown, returns null',
                            ),
                        ),
                      }),
                    )
                      .and(
                        type({
                          'thumbnails?': type('unknown')
                            .pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(
                                type({
                                  'content_type?': type('string').describe(
                                    'The content type of the image. Example value: "image/png"',
                                  ),
                                  'content_url?': type('string').describe(
                                    'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
                                  ),
                                  'deleted?': type(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  )
                                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                                    .describe('If true, the attachment has been deleted'),
                                  'file_name?': type('string').describe(
                                    'The name of the image file',
                                  ),
                                  'height?': type('unknown').pipe(
                                    (data) => (data === 'null' ? null : data),
                                    type(
                                      type('string').pipe((data, ctx) => {
                                        const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                          ? Number(data)
                                          : Number.NaN
                                        return Number.isSafeInteger(value)
                                          ? value
                                          : ctx.error('an integer')
                                      }),
                                    )
                                      .or('null')
                                      .describe(
                                        'The height of the image file in pixels. If height is unknown, returns null',
                                      ),
                                  ),
                                  'id?': type('string')
                                    .pipe((data, ctx) =>
                                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        (data >= -9223372036854775808n &&
                                          data <= 9223372036854775807n) ||
                                        ctx.mustBe('an int64'),
                                    )
                                    .describe('Automatically assigned when created'),
                                  'inline?': type(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  )
                                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                                    .describe(
                                      "If true, the attachment is excluded from the attachment list and the attachment's URL\ncan be referenced within the comment of a ticket. Default is false\n",
                                    ),
                                  'malware_access_override?': type(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  )
                                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                                    .describe(
                                      "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment.",
                                    ),
                                  'malware_scan_result?': type('string').describe(
                                    'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
                                  ),
                                  'mapped_content_url?': type('string').describe(
                                    'The URL the attachment image file has been mapped to',
                                  ),
                                  'size?': type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .describe('The size of the image file in bytes'),
                                  'url?': type('string').describe(
                                    'A URL to access the attachment details',
                                  ),
                                  'width?': type('unknown').pipe(
                                    (data) => (data === 'null' ? null : data),
                                    type(
                                      type('string').pipe((data, ctx) => {
                                        const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                          ? Number(data)
                                          : Number.NaN
                                        return Number.isSafeInteger(value)
                                          ? value
                                          : ctx.error('an integer')
                                      }),
                                    )
                                      .or('null')
                                      .describe(
                                        'The width of the image file in pixels. If width is unknown, returns null',
                                      ),
                                  ),
                                }),
                              ).array(),
                            )
                            .describe(
                              'An array of attachment objects. Note that photo thumbnails do not have thumbnails',
                            ),
                        }),
                      )
                      .describe(
                        'A file represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object',
                      ),
                  ).array(),
                )
                .describe(
                  'Attachments, if any. See [Attachment](/api-reference/ticketing/tickets/ticket-attachments/)',
                ),
              'audit_id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The id of the ticket audit record. See [Show Audit](/api-reference/ticketing/tickets/ticket_audits/#show-audit)',
                ),
              'author_id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                )
                  .or('null')
                  .describe(
                    'The id of the comment author. If null or omitted on create, defaults to the authenticated user. See [Author id](#author-id)',
                  ),
              ),
              'body?': type('string').describe('The comment string. See [Bodies](#bodies)'),
              'channel_back?': type('string').describe(
                'Internal channel back identifier for the comment',
              ),
              'channel_source_id?': type('string | null').describe(
                'Internal channel source identifier for the comment',
              ),
              'created_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The time the comment was created'),
              'html_body?': type('string').describe(
                'The comment formatted as HTML. See [Bodies](#bodies)',
              ),
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Automatically assigned when the comment is created'),
              'metadata?': type('unknown').describe(
                'System information (web client, IP address, etc.) and comment flags, if any. See [Comment flags](#comment-flags)',
              ),
              'plain_body?': type('string').describe(
                'The comment presented as plain text. See [Bodies](#bodies)',
              ),
              'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'true if a public comment; false if an internal note. The initial value set on ticket creation persists for any additional comment unless you change it',
                ),
              'translate_to?': type('string | null').describe(
                'The locale code to translate the comment body to.',
              ),
              'type?': type('string').describe(
                '`Comment` or `VoiceComment`. The JSON object for adding voice comments to tickets is different. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets)',
              ),
              'uploads?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'List of tokens received from [uploading files](/api-reference/ticketing/tickets/ticket-attachments/#upload-files) for comment attachments. The files are attached by creating or updating tickets with the tokens. See [Attaching files](/api-reference/ticketing/tickets/tickets/#attaching-files) in Tickets',
                ),
              'via?': TicketAuditViaObjectSchema,
            }),
            'created_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When this record was created'),
            'custom_fields?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('unknown').pipe((data, ctx) => {
                    for (const branch of [
                      type({
                        id: type('unknown')
                          .pipe((data, ctx) => {
                            for (const branch of [
                              type('string')
                                .pipe((data, ctx) =>
                                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                ),
                              type('string'),
                            ]) {
                              const out = branch(data)
                              if (!(out instanceof type.errors)) return out
                            }
                            return ctx.error('one of the members')
                          })
                          .describe('The ID of the custom field'),
                        'value?': type('unknown')
                          .pipe((data, ctx) => {
                            for (const branch of [
                              type('string'),
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                              ),
                              type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              type('unknown')
                                .pipe((data) => (data === 'null' ? null : data))
                                .to('null'),
                            ]) {
                              const out = branch(data)
                              if (!(out instanceof type.errors)) return out
                            }
                            return ctx.error('one of the members')
                          })
                          .describe(
                            'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                          ),
                      }).describe('A ticket custom field value assignment'),
                      type('unknown').describe(
                        'Alternative format using field ID as key, e.g. {"123": "value"}',
                      ),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  }),
                ).array(),
              )
              .describe(
                'Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\nSee [Setting custom field values](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-custom-field-values)\n',
              ),
            'custom_status_id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              )
                .or('null')
                .describe(
                  'The custom ticket status id of the ticket. See [custom ticket statuses](#custom-ticket-statuses)',
                ),
            ),
            'description?': type('string').describe(
              'The first comment on the ticket. When [creating a ticket](#create-ticket), use `comment` to set the description.\nSee [Description and first comment](#description-and-first-comment).\nOn create, can be set directly as an alternative to `comment`. Silently ignored on update.\n',
            ),
            'due_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'If this is a ticket of type "task" it has a due date.  Due date format uses [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format',
              ),
            'email_cc_ids?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              )
              .describe(
                "The ids of agents or end users currently CC'ed on the ticket. See [CCs and followers resources](https://support.zendesk.com/hc/en-us/articles/4408822451482) in the Support Help Center",
              ),
            'email_ccs?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'action?': "'put' | 'delete'",
                        'user_email?': 'string.email',
                        'user_id?': type('unknown').pipe((data, ctx) => {
                          for (const branch of [
                            type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              ),
                            type('string'),
                          ]) {
                            const out = branch(data)
                            if (!(out instanceof type.errors)) return out
                          }
                          return ctx.error('one of the members')
                        }),
                        'user_name?': 'string | null',
                      }),
                    ).and(
                      type({
                        'action?': "'put' | 'delete'",
                        'user_email?': 'string',
                        'user_name?': 'string',
                      }),
                    ),
                  ).array(),
                ),
              )
                .or('null')
                .describe(
                  'Write only. An array of objects that represent agent or end users email CCs to add or delete from the ticket. See [Setting email CCs](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-email-ccs). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
                ),
            ),
            'encoded_id?': type('string').describe(
              "An encoded string representing the ticket's unique identifier",
            ),
            'external_id?': type('string | null').describe(
              'An id you can use to link Zendesk Support tickets to local records',
            ),
            'fields?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('unknown').pipe((data, ctx) => {
                    for (const branch of [
                      type({
                        id: type('unknown')
                          .pipe((data, ctx) => {
                            for (const branch of [
                              type('string')
                                .pipe((data, ctx) =>
                                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                ),
                              type('string'),
                            ]) {
                              const out = branch(data)
                              if (!(out instanceof type.errors)) return out
                            }
                            return ctx.error('one of the members')
                          })
                          .describe('The ID of the custom field'),
                        'value?': type('unknown')
                          .pipe((data, ctx) => {
                            for (const branch of [
                              type('string'),
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                              ),
                              type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              type('unknown')
                                .pipe((data) => (data === 'null' ? null : data))
                                .to('null'),
                            ]) {
                              const out = branch(data)
                              if (!(out instanceof type.errors)) return out
                            }
                            return ctx.error('one of the members')
                          })
                          .describe(
                            'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                          ),
                      }).describe('A ticket custom field value assignment'),
                      type('unknown').describe(
                        'Alternative format using field ID as key, e.g. {"123": "value"}',
                      ),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  }),
                ).array(),
              )
              .describe(
                'Alias for custom_fields. Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\n',
              ),
            'follower_ids?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              )
              .describe(
                'The ids of agents currently following the ticket. Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
              ),
            'followers?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'action?': "'put' | 'delete'",
                    'user_email?': 'string.email',
                    'user_id?': type('unknown').pipe((data, ctx) => {
                      for (const branch of [
                        type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        type('string'),
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    }),
                    'user_name?': 'string | null',
                  }),
                ).array(),
              )
              .describe(
                'Write only. An array of objects that represents agent followers to add or delete from the ticket. See [Setting followers](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-followers). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
              ),
            'followup_ids?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              )
              .describe(
                'The ids of the followups created from this ticket. Ids are only visible once the ticket is closed',
              ),
            'forum_topic_id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The topic in the Zendesk Web portal this ticket originated from, if any. The Web portal is deprecated',
              ),
            'from_messaging_channel?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                "If true, the ticket's [via type](/documentation/ticketing/reference-guides/via-object-reference/) is a messaging channel.",
              ),
            'generated_timestamp?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'A Unix timestamp that represents the most accurate reading of when this record was last updated. It is updated for all ticket updates, including system updates',
              ),
            'group_id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              )
                .or('null')
                .describe('The group this ticket is assigned to'),
            ),
            'has_incidents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                'Is true if a ticket is a problem type and has one or more incidents linked to it. Otherwise, the value is false.',
              ),
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Automatically assigned when the ticket is created'),
            'is_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Is true if any comments are public, false otherwise'),
            'macro_id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Write only. A single macro ID to be recorded in the ticket audit'),
            'macro_ids?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('unknown').pipe((data, ctx) => {
                    for (const branch of [
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      type('string'),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  }),
                ).array(),
              )
              .describe('Write only. List of macro IDs to be recorded in the ticket audit'),
            'metadata?': type('unknown').describe(
              'Write only. Metadata for the audit. In the `audit` object, the data is specified in the `custom` property of the `metadata` object. See [Setting Metadata](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-metadata)',
            ),
            'organization_id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              )
                .or('null')
                .describe(
                  'The organization of the requester. You can only specify the ID of an organization associated with the requester. See [Organization Memberships](/api-reference/ticketing/organizations/organization_memberships/)',
                ),
            ),
            'origin_zrn?': type('string').describe(
              'Write only. The Zendesk Resource Name (ZRN) of the origin for this ticket',
            ),
            'priority?': type("'urgent' | 'high' | 'normal' | 'low' | null").describe(
              'The urgency with which the ticket should be addressed',
            ),
            'problem_id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              )
                .or('null')
                .describe(
                  'For tickets of type "incident", the ID of the problem the incident is linked to',
                ),
            ),
            'raw_subject?': type('string').describe(
              'The dynamic content placeholder, if present, or the "subject" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen set on create or update, overrides the `subject` field.\n',
            ),
            'recipient?': type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('string'),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type({ 'email?': 'string.email', 'name?': 'string' }),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'The original recipient e-mail address of the ticket. Notification emails for the ticket are sent from this address',
              ),
            'requester?': type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Email address or username'),
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe('User ID'),
                  type({
                    'email?': type('string.email').describe("The user's primary email address"),
                    'locale?': type('string').describe('The user\'s locale (e.g., "en-US")'),
                    'locale_id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe("The user's locale ID"),
                    'name?': type('string').describe("The user's name"),
                    'organization_id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('The organization ID to associate with the user'),
                    'role?': type('string').describe(
                      'The user\'s role (e.g., "end-user", "agent", "admin")',
                    ),
                    'verified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe("Whether the user's email is verified"),
                  }).describe('User creation attributes'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Write only. Alternative to requester_id for specifying the ticket requester.\n\nCan be provided as:\n- Email string: "user@example.com"\n- User ID integer: 12345\n- User object: {name: "John Doe", email: "john@example.com"}\n\nIf both requester and requester_id are provided, requester_id takes precedence.\n\nWhen creating a ticket, if the user doesn\'t exist, they may be created\nautomatically depending on account settings.\n',
              ),
            'requester_id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              )
                .or('null')
                .describe('The user who requested this ticket'),
            ),
            'safe_update?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                'Write only. Optional boolean. When true and an `updated_stamp` date is included, protects against ticket update collisions and returns a message to let you know if one occurs. See [Protecting against ticket update collisions](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#protecting-against-ticket-update-collisions). A value of false has the same effect as true. Omit the property to force the updates to not be safe',
              ),
            'satisfaction_probability?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('The predicted satisfaction probability score'),
            'satisfaction_rating?': type('unknown').describe(
              'The satisfaction rating of the ticket, if it exists, or the state of satisfaction, "offered" or "unoffered". The value is null for plan types that don\'t support CSAT',
            ),
            'sharing_agreement_ids?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              )
              .describe(
                'An array of the numeric IDs of sharing agreements. Note that this replaces any existing agreements',
              ),
            'sharing_agreements?': type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type({
                    'custom_fields?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          id: type('unknown')
                            .pipe((data, ctx) => {
                              for (const branch of [
                                type('string')
                                  .pipe((data, ctx) =>
                                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= -9223372036854775808n &&
                                        data <= 9223372036854775807n) ||
                                      ctx.mustBe('an int64'),
                                  ),
                                type('string'),
                              ]) {
                                const out = branch(data)
                                if (!(out instanceof type.errors)) return out
                              }
                              return ctx.error('one of the members')
                            })
                            .describe('The ID of the custom field'),
                          'value?': type('unknown')
                            .pipe((data, ctx) => {
                              for (const branch of [
                                type('string'),
                                type('string').pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                }),
                                type(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                                type('unknown')
                                  .pipe((data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  )
                                  .to('string[]'),
                                type('unknown')
                                  .pipe((data) => (data === 'null' ? null : data))
                                  .to('null'),
                              ]) {
                                const out = branch(data)
                                if (!(out instanceof type.errors)) return out
                              }
                              return ctx.error('one of the members')
                            })
                            .describe(
                              'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                            ),
                        }).describe('A ticket custom field value assignment'),
                      ).array(),
                    ),
                    'id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('The ID of the sharing agreement'),
                  }).describe('A sharing agreement configuration to apply to a ticket'),
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'custom_fields?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              id: type('unknown')
                                .pipe((data, ctx) => {
                                  for (const branch of [
                                    type('string')
                                      .pipe((data, ctx) =>
                                        /^-?\d+$/.test(data)
                                          ? BigInt(data)
                                          : ctx.error('an integer'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          (data >= -9223372036854775808n &&
                                            data <= 9223372036854775807n) ||
                                          ctx.mustBe('an int64'),
                                      ),
                                    type('string'),
                                  ]) {
                                    const out = branch(data)
                                    if (!(out instanceof type.errors)) return out
                                  }
                                  return ctx.error('one of the members')
                                })
                                .describe('The ID of the custom field'),
                              'value?': type('unknown')
                                .pipe((data, ctx) => {
                                  for (const branch of [
                                    type('string'),
                                    type('string').pipe((data, ctx) => {
                                      const value =
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                          ? Number(data)
                                          : Number.NaN
                                      return Number.isFinite(value) ? value : ctx.error('a number')
                                    }),
                                    type(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                                    type('unknown')
                                      .pipe((data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      )
                                      .to('string[]'),
                                    type('unknown')
                                      .pipe((data) => (data === 'null' ? null : data))
                                      .to('null'),
                                  ]) {
                                    const out = branch(data)
                                    if (!(out instanceof type.errors)) return out
                                  }
                                  return ctx.error('one of the members')
                                })
                                .describe(
                                  'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
                                ),
                            }).describe('A ticket custom field value assignment'),
                          ).array(),
                        ),
                        'id?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('The ID of the sharing agreement'),
                      }).describe('A sharing agreement configuration to apply to a ticket'),
                    ).array(),
                  ),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Write only. Sharing agreement configuration for the ticket.\nAccepts a single object or an array of objects.\n',
              ),
            'status?': type("'new' | 'open' | 'pending' | 'hold' | 'solved' | 'closed'").describe(
              "The state of the ticket.\n\nIf your account has activated custom ticket statuses, this is the ticket's\nstatus category. See [custom ticket statuses](#custom-ticket-statuses)\n",
            ),
            'subject?': type('string | null').describe(
              'The value of the subject field for this ticket. See [Subject](/api-reference/ticketing/tickets/tickets/#subject)\n',
            ),
            'submitter_id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              )
                .or('null')
                .describe(
                  'The user who submitted the ticket. The submitter always becomes the\nauthor of the first comment on the ticket.\n\nIf not specified, defaults to the authenticated user.\n',
                ),
            ),
            'support_type?': type("'agent' | 'ai_agent' | null").describe(
              'The type of support that handled the ticket',
            ),
            'suspended_ticket_id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Write only. The ID of the suspended ticket being recovered'),
            'suspension_type_id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Write only. The suspension type ID when recovering a suspended ticket'),
            'system_metadata?': type({ 'client?': 'string', 'ip_address?': 'string' }).describe(
              'Write only. System metadata for the ticket, typically set by internal clients',
            ),
            'tags?': type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('An array of tag strings'),
                  type('string').describe('A single tag string'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'The tags applied to this ticket. Unless otherwise specified, the [set tag](/api-reference/ticketing/ticket-management/tags/#set-tags) behavior is used, which overwrites and replaces existing tags',
              ),
            'tde_workspace?': type({
              'previous_workspace?': type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'title?': 'string',
              }),
              'type?': "'ADD' | 'CHANGE' | 'DELETE'",
              'workspace?': type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'title?': 'string',
              }),
            }).describe('Write only. TDE workspace information for the ticket'),
            'ticket_form_id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              )
                .or('null')
                .describe('Enterprise only. The id of the ticket form to render for the ticket'),
            ),
            'tpe_voice_comment?': type({
              'agent_id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
              ),
              'answering_machine_detection_status?': 'string | null',
              'app_id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'app_name?': 'string | null',
              'author_id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'call_connected_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'call_disposition?': 'string | null',
              'call_ended_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'call_id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'call_recording_consent?': 'string | null',
              'call_recording_consent_action?': 'string | null',
              'call_recording_consent_keypress?': 'string | null',
              'call_started_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'call_type?': 'string | null',
              'callback_number?': 'string | null',
              'callback_requested_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'completion_status?': 'string | null',
              'connection_attempts?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'consultation_time?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'direction?': 'string',
              'disconnection_reason?': 'string | null',
              'dnis?': 'string | null',
              'duration?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'end_user_id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
              ),
              'end_user_location?': 'string | null',
              'exceeded_queue_time?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).or('null'),
              ),
              'extension?': 'string | null',
              'external_id?': 'string',
              'from_line?': 'string',
              'from_line_nickname?': 'string | null',
              'hold_time?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'intent?': 'string | null',
              'ivr_destination_group_name?': 'string | null',
              'ivr_time_spent?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'language?': 'string | null',
              'line_type?': 'string',
              'longest_hold_time?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'number_of_holds?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'outside_business_hours?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).or('null'),
              ),
              'overflowed_to?': 'string | null',
              'phone_name?': 'string | null',
              'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'quality_score?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'queue_name?': 'string | null',
              'queue_time?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'recorded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'recording_time?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'recording_type?': 'string',
              'recording_url?': 'string | null',
              'sentiment_agent?': 'string | null',
              'sentiment_call?': 'string | null',
              'sentiment_customer?': 'string | null',
              'sentiment_trend?': 'string | null',
              'short_summary?': 'string | null',
              'summary?': 'string | null',
              'talk_time?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'time_to_answer?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              'title?': 'string',
              'to_line?': 'string',
              'to_line_nickname?': 'string | null',
              'transcript?': 'string | null',
              'via_id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'video_recording_url?': 'string | null',
              'voicemail?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).or('null'),
              ),
              'voicemail_requested_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'wait_time?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
            }).describe('Write only. A TPE voice comment for Talk Partner Edition tickets'),
            'type?': type("'problem' | 'incident' | 'question' | 'task' | null").describe(
              'The type of this ticket',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'When this record last got updated. It is updated only if the update generates a [ticket event](#incremental-ticket-event-export)',
            ),
            'updated_stamp?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'Write only. Datetime of last update received from API. See the `safe_update` property',
            ),
            'url?': type('string').describe('The API url of this ticket'),
            'via?': type({
              'channel?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type('string'),
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'This tells you how the ticket or event was created. Examples: "web", "mobile", "rule", "system".\nMay be a string name or an integer channel ID.\n',
                ),
              'source?': type({
                'from?': type({
                  'address?': 'string | null',
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    ).or('null'),
                  ),
                  'name?': 'string | null',
                  'title?': 'string | null',
                }),
                'rel?': 'string | null',
                'to?': type({ 'address?': 'string', 'name?': 'string' }),
                '+': 'delete',
              }).describe(
                'For some channels a source object gives more information about how or why the ticket or event was created\n',
              ),
            }).describe(
              'An object explaining how the ticket was created. See the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference)\n',
            ),
            'via_followup_source_id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Write only. The id of a closed ticket when creating a follow-up ticket. See [Creating a follow-up ticket](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#creating-a-follow-up-ticket)',
              ),
            'via_id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Write only. For more information, see the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference/)',
              ),
            'voice_comment?': type({
              'answered_by_id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                )
                  .or('null')
                  .describe('The agent who answered the call'),
              ),
              'call_duration?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Duration of the call in seconds'),
              'from?': type('string').describe('Incoming phone number'),
              'location?': type('string | null').describe('Location of the caller'),
              'recording_url?': type('string | null').describe('URL of the recording'),
              'to?': type('string').describe('Dialed phone number'),
              'transcription_text?': type('string | null').describe('Transcription of the call'),
              '+': 'delete',
            }).describe(
              'Write only. A voice comment for Talk tickets. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets/)',
            ),
          }),
        )
          .and(
            type({
              'additional_tags?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('An array of tags to add to the ticket'),
              'remove_tags?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('An array of tags to remove from the ticket'),
              'via_id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .to('44n | 45n | 46n')
                .describe('Required for Create Ticket operation'),
              'voice_comment?': type({
                'answered_by_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('The agent who answered the call'),
                'call_duration?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('Duration in seconds of the call'),
                'from?': type('string').describe('Incoming phone number'),
                'location?': type('string').describe('Location of the caller (optional)'),
                'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Whether the voice comment is public'),
                'recording_type?': type("'call' | 'voicemail' | 'ai'").describe(
                  'Type of recording',
                ),
                'recording_url?': type('string').describe('Incoming phone number'),
                'started_at?': type('string').describe('Timestamp of the call starting time'),
                'to?': type('string').describe('Dialed phone number'),
                'transcription_text?': type('string').describe(
                  'Transcription of the call (optional)',
                ),
              }),
            }),
          )
          .describe('Ticket object that lists the values to set when the ticket is created'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/channels/whatsapp_templates',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'integration_id?': 'string',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'category?': 'string',
        'language?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/:template_id/toggle',
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
      'json',
      type({
        is_active: type('boolean').describe(
          'Whether the template should be enabled for the account',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/channels/whatsapp_templates/languages',
    sValidator('query', type({ 'integration_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/channels/whatsapp_templates/toggle_many',
    sValidator(
      'json',
      type({
        is_active: type('boolean').describe(
          'Whether the templates should be enabled for the account',
        ),
        template_ids: type('string[]').describe(
          'The WABA (WhatsApp) identifiers of the templates to update',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_file_redactions/:ticket_id',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', type('unknown | unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/chat_redactions/:ticket_id',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', type('unknown | unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/comment_redactions/:ticket_comment_id',
    sValidator(
      'param',
      type({
        ticket_comment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'external_attachment_urls?': type('string[]').describe(
          'Array of attachment URLs belonging to the comment to be redacted.',
        ),
        'html_body?': type('string').describe(
          'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
        ),
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the ticket.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/countries.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/countries/:id.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects',
    sValidator(
      'query',
      type({
        'include_ui_path?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/custom_objects', sValidator('json', CustomObjectsCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'include_permissions_metadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_ui_path?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator('param', type({ custom_object_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator('json', CustomObjectsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    sValidator('param', type({ custom_object_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator('json', AccessRuleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator('param', type({ custom_object_key: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator('param', type({ custom_object_key: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    sValidator('param', type({ custom_object_key: 'string', id: 'string' })),
    sValidator('json', AccessRuleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/definitions',
    sValidator('param', type({ custom_object_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'include_standard_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/fields',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator('json', CustomObjectFieldsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      type({ custom_object_key: 'string', custom_object_field_key_or_id: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'include_standard_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      type({ custom_object_key: 'string', custom_object_field_key_or_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    sValidator(
      'param',
      type({ custom_object_key: 'string', custom_object_field_key_or_id: 'string' }),
    ),
    sValidator('json', CustomObjectFieldsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/fields/reorder',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator('json', CustomObjectFieldsReorderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/jobs',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator('json', CustomObjectRecordsBulkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/limits/field_limit',
    sValidator('param', type({ custom_object_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies',
    sValidator('param', type({ custom_object_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    sValidator('param', type({ custom_object_key: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    sValidator('param', type({ custom_object_key: 'string', id: 'string' })),
    sValidator('json', PermissionPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'filter[ids]?': 'string',
        'filter[external_ids]?': 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator('json', CustomObjectRecordsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
      }),
    ),
    sValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator('param', type({ custom_object_key: 'string', custom_object_record_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator('param', type({ custom_object_key: 'string', custom_object_record_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    sValidator('param', type({ custom_object_key: 'string', custom_object_record_id: 'string' })),
    sValidator('json', CustomObjectRecordsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    sValidator('param', type({ custom_object_key: 'string', record_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    sValidator('param', type({ custom_object_key: 'string', record_id: 'string' })),
    sValidator(
      'form',
      type({ uploaded_data: type('File').describe('The file to upload as an attachment') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    sValidator('param', type({ custom_object_key: 'string', record_id: 'string', id: 'string' })),
    sValidator('json', CustomObjectRecordAttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    sValidator('param', type({ custom_object_key: 'string', record_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id/download',
    sValidator('param', type({ custom_object_key: 'string', record_id: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/autocomplete',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'field_id?': 'string',
        'source?': 'string',
        'filter[dynamic_values]?': type({
          '[string]': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
        'requester_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'assignee_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'organization_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/count',
    sValidator('param', type({ custom_object_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type(CustomObjectRecordsFilteredSearchRequestBasicSchema).or(
        CustomObjectRecordsFilteredSearchRequestComplexSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/show_by_unique_identifier',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
      }),
    ),
    sValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
      }),
    ),
    sValidator('json', CustomObjectRecordsUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator('json', ObjectTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      type({
        custom_object_key: 'string',
        trigger_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    sValidator(
      'param',
      type({
        custom_object_key: 'string',
        trigger_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        custom_object_key: 'string',
        trigger_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/active',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator('query', type({ 'sort_by?': 'string', 'sort_order?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/definitions',
    sValidator('param', type({ custom_object_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/destroy_many',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator('query', type({ ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/search',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'filter?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/update_many',
    sValidator('param', type({ custom_object_key: 'string' })),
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
      type({
        custom_role_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator(
      'param',
      type({
        custom_role_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/custom_roles/:custom_role_id',
    sValidator(
      'param',
      type({
        custom_role_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'status_categories?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/custom_statuses', sValidator('json', CustomStatusCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator(
      'param',
      type({
        custom_status_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/custom_statuses/:custom_status_id',
    sValidator(
      'param',
      type({
        custom_status_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        custom_status_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/custom_statuses/:custom_status_id/ticket_form_statuses',
    sValidator(
      'param',
      type({
        custom_status_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'ticket_form_status?': type(
          type({
            'ticket_form_id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The id of the ticket form'),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/custom_statuses/show_many',
    sValidator('query', type({ 'ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_tickets',
    sValidator(
      'query',
      type({
        'sort_by?':
          "'id' | 'subject' | 'deleted_at' | 'created_at' | 'updated_at' | 'status' | 'requester' | 'requester.name' | 'group' | 'assignee' | 'assignee.name'",
        'sort_order?': "'asc' | 'desc'",
        'support_type_scope?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_tickets/:ticket_id',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/:ticket_id/restore',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_tickets/destroy_many',
    sValidator('query', type({ ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deleted_tickets/restore_many',
    sValidator('query', type({ ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deleted_users/:deleted_user_id',
    sValidator(
      'param',
      type({
        deleted_user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deleted_users/:deleted_user_id',
    sValidator(
      'param',
      type({
        deleted_user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/deleted_users/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/deletion_schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/deletion_schedules',
    sValidator('json', type({ 'deletion_schedule?': DeletionScheduleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator(
      'param',
      type({
        deletion_schedule_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator(
      'param',
      type({
        deletion_schedule_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', type({ 'deletion_schedule?': DeletionScheduleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    sValidator(
      'param',
      type({
        deletion_schedule_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/dynamic_content/items', sValidator('json', DynamicContentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator(
      'param',
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    sValidator(
      'param',
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    sValidator(
      'param',
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    sValidator(
      'param',
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        dynamic_content_variant_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    sValidator(
      'param',
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        dynamic_content_variant_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        dynamic_content_variant_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/create_many',
    sValidator(
      'param',
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        dynamic_content_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', DynamicContentVariantsUpdateManyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dynamic_content/items/show_many',
    sValidator('query', type({ 'identifiers?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications',
    sValidator(
      'query',
      type({
        filter: type({
          'comment_id?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'notification_id?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'ticket_id?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/:notification_id',
    sValidator(
      'param',
      type({
        notification_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/email_notifications/show_many',
    sValidator(
      'query',
      type({ 'ids?': 'string', 'comment_ids?': 'string', 'ticket_ids?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'type[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'email' | 'phone_number'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/end_users/:user_id/identities',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'type[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'email' | 'phone_number'").array(),
        ),
        'brand_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', EndUserIdentityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/make_primary',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/request_verification',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/group_memberships',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include?': 'string',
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
    sValidator(
      'param',
      type({
        group_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_memberships/:group_membership_id',
    sValidator(
      'param',
      type({
        group_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
    sValidator('query', type({ 'ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/group_slas/policies', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/group_slas/policies', sValidator('json', GroupSLAPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator('param', type({ group_sla_policy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator('param', type({ group_sla_policy_id: 'string' })),
    sValidator('json', GroupSLAPolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    sValidator('param', type({ group_sla_policy_id: 'string' })),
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
      type({
        'exclude_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/groups', sValidator('json', CreateGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/groups/:group_id',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/groups/:group_id',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/memberships/assignable',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'role?': 'string',
        'role[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'permission_set?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'external_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/groups/:group_id/users/count',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'role?': 'string',
        'role[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'permission_set?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/groups/assignable', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/groups/autocomplete', sValidator('query', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/groups/available_agents',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/groups/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/groups/default', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/imports/tickets',
    sValidator(
      'query',
      type({
        'archive_immediately?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', TicketImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/imports/tickets/create_many',
    sValidator(
      'query',
      type({
        'archive_immediately?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', TicketBulkImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/:incremental_resource/sample',
    sValidator('param', type({ incremental_resource: 'string' })),
    sValidator(
      'query',
      type({
        start_time: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/custom_objects/:custom_object_key/cursor',
    sValidator('param', type({ custom_object_key: 'string' })),
    sValidator(
      'query',
      type({
        'start_time?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'filter[exclude_deleted]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/organizations',
    sValidator(
      'query',
      type({
        start_time: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        start_time: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'support_type_scope?': 'string',
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/ticket_metric_events',
    sValidator(
      'query',
      type({
        start_time: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include_changes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets',
    sValidator(
      'query',
      type({
        start_time: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'support_type_scope?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/tickets/cursor',
    sValidator(
      'query',
      type({
        'start_time?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'support_type_scope?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users',
    sValidator(
      'query',
      type({
        start_time: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/incremental/users/cursor',
    sValidator(
      'query',
      type({
        'start_time?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    sValidator('param', type({ asset_type_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', type({ asset_type_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    sValidator('param', type({ asset_type_id: 'string' })),
    sValidator('json', ItamAssetTypeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields',
    sValidator('param', type({ asset_type_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields/:asset_type_field_id',
    sValidator(
      'param',
      type({
        asset_type_id: 'string',
        asset_type_field_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/assets',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'filter[ids]?': 'string',
        'filter[external_ids]?': 'string',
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
    sValidator('param', type({ asset_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', type({ asset_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/assets/:asset_id',
    sValidator('param', type({ asset_id: 'string' })),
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
      type({
        query: 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/it_asset_management/assets/search',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type(ItamAssetFilteredSearchRequestBasicSchema).or(
        ItamAssetFilteredSearchRequestComplexSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/it_asset_management/fields',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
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
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/fields/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/fields/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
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
    sValidator('param', type({ location_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', type({ location_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/locations/:location_id',
    sValidator('param', type({ location_id: 'string' })),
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
    sValidator('param', type({ status_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', type({ status_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/it_asset_management/statuses/:status_id',
    sValidator('param', type({ status_id: 'string' })),
    sValidator('json', ItamAssetStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/job_statuses/:job_status_id',
    sValidator('param', type({ job_status_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/job_statuses/show_many', sValidator('query', type({ ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/:locale_id', sValidator('param', type({ locale_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/agent', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/current', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/detect_best_locale', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/locales/public', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'access?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'category?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'group_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'only_viewable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': 'string',
        'sort?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/macros', sValidator('json', type({ 'macro?': MacroInputSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/:macro_id',
    sValidator(
      'param',
      type({
        macro_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/macros/:macro_id',
    sValidator(
      'param',
      type({
        macro_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', type({ 'macro?': MacroInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/macros/:macro_id',
    sValidator(
      'param',
      type({
        macro_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id/apply',
    sValidator(
      'param',
      type({
        macro_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'normalize_comment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/:macro_id/attachments',
    sValidator(
      'param',
      type({
        macro_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/macros/:macro_id/attachments',
    sValidator(
      'param',
      type({
        macro_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'include?': 'string',
        'access?': 'string',
        'category?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'group_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort_by?': 'string',
        'sort_order?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/macros/attachments', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/attachments/:attachment_id',
    sValidator(
      'param',
      type({
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/attachments/:attachment_id/content',
    sValidator(
      'param',
      type({
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/groups',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/macros/most_used', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/macros/new',
    sValidator(
      'query',
      type({
        macro_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/macros/search',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'access?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'category?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'group_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'only_viewable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': 'string',
        query: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/macros/update_many', sValidator('json', MacroUpdateManyInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/oauth/clients', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator(
      'param',
      type({
        oauth_client_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator(
      'param',
      type({
        oauth_client_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:oauth_client_id',
    sValidator(
      'param',
      type({
        oauth_client_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id/generate_secret',
    sValidator(
      'param',
      type({
        oauth_client_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/:global_client_id',
    sValidator(
      'param',
      type({
        global_client_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/global_clients/token_summary',
    sValidator(
      'query',
      type({
        'global_client_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/tokens',
    sValidator(
      'query',
      type({
        'client_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'global_client_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/tokens/:oauth_token_id',
    sValidator(
      'param',
      type({
        oauth_token_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/tokens/:oauth_token_id',
    sValidator(
      'param',
      type({
        oauth_token_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'resolve_dc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        organization_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      type({
        organization_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('json', OrganizationFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_fields/:organization_field_id',
    sValidator(
      'param',
      type({
        organization_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include?': 'string',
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
      type({
        organization_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      type({
        organization_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organization_merges/:organization_merge_id',
    sValidator('param', type({ organization_merge_id: 'string' })),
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
      type({
        organization_subscription_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    sValidator(
      'param',
      type({
        organization_subscription_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/organizations', sValidator('json', CreateOrganizationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/organizations/:organization_id',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'include?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/:organization_id',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/organizations/:organization_id/merge',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/organization_memberships',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/related',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/requests',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'sort_by?': 'string', 'sort_order?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/subscriptions',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/:organization_id/tags',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets/count',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'role?': 'string',
        'role[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'permission_set?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'external_id?': 'string',
        'sort_by?': "'id' | 'name' | 'created_at' | 'updated_at'",
        'sort_order?': "'asc' | 'desc'",
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/:organization_id/users/count',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'role?': 'string',
        'role[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'permission_set?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/autocomplete',
    sValidator(
      'query',
      type({
        name: 'string',
        'field_id?': 'string',
        'source?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/count',
    sValidator(
      'query',
      type({
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    sValidator('query', type({ 'ids?': 'string', 'external_ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/search',
    sValidator(
      'query',
      type({
        'external_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/organizations/show_many',
    sValidator('query', type({ 'ids?': 'string', 'external_ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/organizations/update_many',
    sValidator('query', type({ 'ids?': 'string', 'external_ids?': 'string' })),
    sValidator(
      'json',
      type(OrganizationBulkUpdateRequestSchema).or(OrganizationBatchUpdateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/problems',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/problems/autocomplete',
    sValidator('query', type({ 'text?': 'string' })),
    sValidator('json', type({ 'text?': type('string').describe('The text to search for') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/push_notification_devices/destroy_many',
    sValidator('json', PushNotificationDevicesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/queues', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/queues', sValidator('json', QueueRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/queues/:queue_id', sValidator('param', type({ queue_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/queues/:queue_id',
    sValidator('param', type({ queue_id: 'string' })),
    sValidator('json', QueueUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v2/queues/:queue_id', sValidator('param', type({ queue_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/queues/definitions', (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/queues/order', sValidator('json', QueuesReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/recipient_addresses',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/recipient_addresses', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator(
      'param',
      type({
        support_address_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator(
      'param',
      type({
        support_address_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/recipient_addresses/:support_address_id',
    sValidator(
      'param',
      type({
        support_address_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id/verify',
    sValidator(
      'param',
      type({
        support_address_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/relationships/definitions/:target_type',
    sValidator('param', type({ target_type: 'string' })),
    sValidator('query', type({ 'source_type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/remote_authentications',
    sValidator(
      'query',
      type({
        'brand_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests',
    sValidator(
      'query',
      type({
        'sort_by?': 'string',
        'sort_order?': 'string',
        'status?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/requests', sValidator('json', RequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/requests/:request_id',
    sValidator(
      'param',
      type({
        request_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/requests/:request_id',
    sValidator(
      'param',
      type({
        request_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        request_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'since?': 'string', 'role?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/:request_id/comments/:ticket_comment_id',
    sValidator(
      'param',
      type({
        request_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_comment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/ccd',
    sValidator('query', type({ 'sort_by?': 'string', 'sort_order?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requests/open',
    sValidator('query', type({ 'sort_by?': 'string', 'sort_order?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/requests/search', sValidator('query', type({ 'query?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/requests/solved',
    sValidator('query', type({ 'sort_by?': 'string', 'sort_order?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/resource_collections',
    sValidator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/resource_collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator(
      'param',
      type({
        resource_collection_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator(
      'param',
      type({
        resource_collection_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/resource_collections/:resource_collection_id',
    sValidator(
      'param',
      type({
        resource_collection_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/:user_id/instance_values',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/agents/:user_id/instance_values',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        attribute_value_ids: type('string[]').describe(
          'The IDs of the attribute values to set for the agent',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/agents/instance_values',
    sValidator(
      'query',
      type({
        'filter[agent_ids]': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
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
  .get('/api/v2/routing/attributes', sValidator('query', type({ 'include?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v2/routing/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', type({ attribute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', type({ attribute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id',
    sValidator('param', type({ attribute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values',
    sValidator('param', type({ attribute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/attributes/:attribute_id/values',
    sValidator('param', type({ attribute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', type({ attribute_id: 'string', attribute_value_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', type({ attribute_id: 'string', attribute_value_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', type({ attribute_id: 'string', attribute_value_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    sValidator('param', type({ attribute_id: 'string', attribute_value_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/routing/attributes/definitions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/routing/requirements/fulfilled',
    sValidator(
      'query',
      type({
        ticket_ids: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/satisfaction_ratings/:satisfaction_rating_id',
    sValidator(
      'param',
      type({
        satisfaction_rating_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        satisfaction_reason_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/saved_searches', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/saved_searches', sValidator('json', SavedSearchInputSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/saved_searches/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v2/saved_searches/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/search',
    sValidator(
      'query',
      type({
        query: 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'brand_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'all'"),
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/count',
    sValidator(
      'query',
      type({
        query: 'string',
        'brand_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'all'"),
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search/export',
    sValidator(
      'query',
      type({
        query: 'string',
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page[after]?': 'string',
        'filter[type]': 'string',
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/security_settings',
    sValidator(
      'query',
      type({
        'brand_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sessions',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'sort?': 'string',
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
    sValidator(
      'param',
      type({
        sharing_agreement_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    sValidator(
      'param',
      type({
        sharing_agreement_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        sharing_agreement_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/skips', sValidator('query', type({ 'sort_order?': "'asc' | 'desc'" })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/skips',
    sValidator('query', type({ 'sort_order?': "'asc' | 'desc'" })),
    sValidator('json', TicketSkipCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/slas/policies', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/slas/policies', sValidator('json', SLAPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator(
      'param',
      type({
        sla_policy_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/slas/policies/:sla_policy_id',
    sValidator(
      'param',
      type({
        sla_policy_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        sla_policy_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'sort_by?': 'string',
        'sort_order?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/suspended_tickets/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/suspended_tickets/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/suspended_tickets/:id/recover',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/attachments', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/bulk_recover',
    sValidator('query', type({ ids: 'string' })),
    sValidator(
      'json',
      type({
        'author?': type({
          'email?': type('string.email').describe('Email address to identify the author'),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('User ID to set as the author of recovered tickets'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/suspended_tickets/destroy_many',
    sValidator('query', type({ ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/suspended_tickets/export', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v2/suspended_tickets/recover_many',
    sValidator('query', type({ ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tags/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/target_failures', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/target_failures/:target_failure_id',
    sValidator(
      'param',
      type({
        target_failure_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        target_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/targets/:target_id',
    sValidator(
      'param',
      type({
        target_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/targets/:target_id',
    sValidator(
      'param',
      type({
        target_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
    sValidator('param', type({ task_list_template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator('param', type({ task_list_template_id: 'string' })),
    sValidator('json', TaskListTemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_list_templates/:task_list_template_id',
    sValidator('param', type({ task_list_template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id/tasks',
    sValidator('param', type({ task_list_template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', type({ task_list_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', type({ task_list_id: 'string' })),
    sValidator('json', TaskListInstanceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id',
    sValidator('param', type({ task_list_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items',
    sValidator('param', type({ task_list_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/task_lists/:task_list_id/task_items',
    sValidator('param', type({ task_list_id: 'string' })),
    sValidator('json', TaskItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator('param', type({ task_list_id: 'string', task_item_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator('param', type({ task_list_id: 'string', task_item_id: 'string' })),
    sValidator('json', TaskItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    sValidator('param', type({ task_list_id: 'string', task_item_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_audits',
    sValidator(
      'query',
      type({
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_content_pins',
    sValidator('query', type({ 'ticket_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_content_pins',
    sValidator(
      'json',
      type({
        'ticket_content_pin?': type({
          content_id: type('string').describe('The id of the content to pin'),
          content_type: type('string').describe('The type of content being pinned.'),
          'locale?': type('string').describe(
            'The locale for the content pin. This is required only for articles.',
          ),
          ticket_id: type('string').describe(
            'The id of the ticket to which the content pin will be added',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_content_pins/:content_pin_id',
    sValidator('param', type({ content_pin_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields',
    sValidator(
      'query',
      type({
        'locale?': 'string',
        'creator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'active_forms_count?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'only_system_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_anonymous_availability?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/ticket_fields', sValidator('json', TicketFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator(
      'param',
      type({
        ticket_field_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'creator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator(
      'param',
      type({
        ticket_field_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'creator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', TicketFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id',
    sValidator(
      'param',
      type({
        ticket_field_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'creator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    sValidator(
      'param',
      type({
        ticket_field_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    sValidator(
      'param',
      type({
        ticket_field_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        custom_field_option: type({
          'id?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe(
              'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
            ),
          name: type('string').describe('The display name of the option'),
          'position?': type('number.integer').describe(
            'The position of the option in the list. Defaults to the last position when omitted on create',
          ),
          'value?': type('string').describe(
            'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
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
      type({
        ticket_field_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_field_option_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    sValidator(
      'param',
      type({
        ticket_field_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_field_option_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_field_ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_fields/show_many',
    sValidator(
      'query',
      type({
        'ids?': 'string',
        'keys?': 'string',
        'creator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_sub_selection_options?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_form_statuses',
    sValidator(
      'query',
      type({
        'ticket_form_id?': 'string',
        'filter?': type({
          'custom_status_id?': type('string').describe(
            'Filter by custom status ID (comma-separated)',
          ),
          'id?': type('string').describe('Filter by status ID (comma-separated)'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_form_statuses/show_many',
    sValidator('query', type({ ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_forms',
    sValidator(
      'query',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end_user_visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fallback_to_default?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'form_type?': "'standard' | 'service_catalog' | 'all'",
        'associated_to_brand?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'locale?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/ticket_forms', sValidator('json', TicketFormRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator(
      'param',
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id',
    sValidator(
      'param',
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/clone',
    sValidator(
      'param',
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    sValidator(
      'param',
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', type({ 'id?': type('string[]').describe('List of ids to delete') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    sValidator(
      'param',
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_form_status_id: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        ticket_form_status: type({
          '_destroy?': type('string').describe('Set to `"1"` to delete the association.'),
          'custom_status_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    sValidator(
      'param',
      type({
        ticket_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_form_status_id: 'string',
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
      type({
        ids: 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end_user_visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fallback_to_default?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'associated_to_brand?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/ticket_metrics/:ticket_metric_id',
    sValidator('param', type({ ticket_metric_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets',
    sValidator(
      'query',
      type({
        'external_id?': 'string',
        'sort_by?':
          "'id' | 'subject' | 'deleted_at' | 'created_at' | 'updated_at' | 'status' | 'requester' | 'requester.name' | 'group' | 'assignee' | 'assignee.name'",
        'sort_order?': "'asc' | 'desc'",
        'support_type_scope?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('json', TicketCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'include?': 'string',
        'reduced_payload_size?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'remove_duplicate_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sort?': 'string',
        'include?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'filter_events?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort_order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_audit_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id/make_private',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_audit_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/count',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/collaborators',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'include_inline_images?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort_order?': "'asc' | 'desc'",
        'sort?': "'created_at' | '-created_at'",
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:comment_id/attachments/:attachment_id/redact',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        comment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/make_private',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_comment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/redact',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_comment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        text: type('string').describe('The word or string to permanently redact from the comment'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments/count',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/conversation_log',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/email_ccs',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/followers',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/group_slas/policy_metrics',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/incidents',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/macros/:macro_id/apply',
    sValidator(
      'param',
      type({
        macro_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'normalize_comment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/mark_as_spam',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/merge',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/metrics',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/parent_ticket_tasks',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/related',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/satisfaction_rating',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'sort_order?': "'asc' | 'desc'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/slas/policy_metrics',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/:ticket_id/tags',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'tags?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/subticket',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        task_item_id: 'string',
      }),
    ),
    sValidator('json', SubticketCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        task_item_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        task_item_id: 'string',
      }),
    ),
    sValidator('json', TaskObjectLinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links/:task_object_link_id',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        task_item_id: 'string',
        task_object_link_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_lists',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_lists',
    sValidator(
      'param',
      type({
        ticket_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'name?': 'string',
        'support_type_scope?': 'string',
        'field_id?': 'string',
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/count', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/tickets/create_many', sValidator('json', TicketsCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/tickets/destroy_many', sValidator('query', type({ ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/api/v2/tickets/mark_many_as_spam', sValidator('query', type({ ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tickets/messaging/conversations/:conversation_id/ticket',
    sValidator('param', type({ conversation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tickets/recent', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tickets/show_many',
    sValidator('query', type({ ids: 'string', 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/tickets/update_many',
    sValidator('query', type({ 'ids?': 'string' })),
    sValidator('json', TicketsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': 'string',
          'before?': 'string',
          'size?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
        'sort?':
          "'position' | '-position' | 'name' | '-name' | 'created_at' | '-created_at' | 'updated_at' | '-updated_at'",
        'include?': "'rule_counts'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/trigger_categories',
    sValidator(
      'json',
      type({
        'trigger_category?': type({
          name: 'string',
          'position?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator('param', type({ trigger_category_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator('param', type({ trigger_category_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/trigger_categories/:trigger_category_id',
    sValidator('param', type({ trigger_category_id: 'string' })),
    sValidator('json', type({ 'trigger_category?': TriggerCategoryRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/trigger_categories/jobs', sValidator('json', BatchJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers',
    sValidator(
      'query',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'category_id?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/triggers', sValidator('json', TriggerWithCategoryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers/:trigger_id',
    sValidator(
      'param',
      type({
        trigger_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/triggers/:trigger_id',
    sValidator(
      'param',
      type({
        trigger_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        trigger_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions',
    sValidator(
      'param',
      type({
        trigger_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'cursor?': 'string',
        'order?': "'asc' | 'desc'",
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions/:trigger_revision_id',
    sValidator(
      'param',
      type({
        trigger_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        trigger_revision_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/active',
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'category_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/triggers/definitions', (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/triggers/destroy_many', sValidator('query', type({ ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/triggers/limits', (c) => { throw new Error('Not implemented') })
  .put('/api/v2/triggers/reorder', sValidator('json', TriggerReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/triggers/search',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'filter?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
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
      type({
        'fail_on_validate?': type('boolean').describe(
          'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
        ),
        'trigger?': TriggerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/uploads', sValidator('query', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/uploads/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/user_fields',
    sValidator(
      'query',
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'resolve_dc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/user_fields', sValidator('json', UserFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      type({
        user_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      type({
        user_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('json', UserFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id',
    sValidator(
      'param',
      type({
        user_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options',
    sValidator(
      'param',
      type({
        user_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/user_fields/:user_field_id/options',
    sValidator(
      'param',
      type({
        user_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('json', UserFieldOptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    sValidator(
      'param',
      type({
        user_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        user_field_option_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    sValidator(
      'param',
      type({
        user_field_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        user_field_option_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/user_fields/reorder', sValidator('json', UserFieldsReorderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/user_fields/show_many', sValidator('query', type({ 'keys?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/users',
    sValidator(
      'query',
      type({
        'role?': 'string',
        'role[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'permission_set?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'external_id?': 'string',
        'include?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'brand_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'all'"),
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/users', sValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/users/:user_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', UserUpdateWithSeparationRequestSchema),
    sValidator('form', type({}).describe('Form data for file uploads (e.g., user photo)')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/brand_agents/:brand_agent_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        brand_agent_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/clone',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'application?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/entitlements/full',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/group_memberships',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'include?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/group_memberships',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        group_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        group_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id/make_default',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        group_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/groups',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'exclude_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/groups/count',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'agent_forwarding' | 'any_channel' | 'email' | 'facebook' | 'foreign' | 'messaging' | 'microsoft' | 'phone_number' | 'sdk' | 'twitter'",
          ).array(),
        ),
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Number of records per page'),
        }),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/identities',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'brand_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', UserIdentityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/make_primary',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/request_verification',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'brand_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/verify',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_identity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/merge',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        user: type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the selected destination user'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/move_references',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/organization_memberships',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        organization_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        organization_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id/make_default',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        organization_membership_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organization_subscriptions',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': 'string',
        'include_boundary_indicators?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_item_cursors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/organizations/:organization_id',
    sValidator(
      'param',
      type({
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/organizations/:organization_id/make_default',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        organization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/organizations/count',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/password',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'brand_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/:user_id/password',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/password/requirements',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/related',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/requests',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({ 'sort_by?': 'string', 'sort_order?': 'string', 'status?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/sessions/:session_id',
    sValidator(
      'param',
      type({
        session_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:user_id/sessions/:session_id',
    sValidator(
      'param',
      type({
        session_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/skips',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'sort_order?': "'asc' | 'desc'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/suspension',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:user_id/tags',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned/count',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd/count',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/followed',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'sort_by?':
          "'id' | 'subject' | 'deleted_at' | 'created_at' | 'updated_at' | 'status' | 'requester' | 'requester.name' | 'group' | 'assignee' | 'assignee.name'",
        'sort_order?': "'asc' | 'desc'",
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'exclude_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:user_id/tickets/requested',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'sort_by?':
          "'id' | 'subject' | 'deleted_at' | 'created_at' | 'updated_at' | 'status' | 'requester' | 'requester.name' | 'group' | 'assignee' | 'assignee.name'",
        'sort_order?': "'asc' | 'desc'",
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'include?': 'string',
        'exclude_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/autocomplete',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'phone?': 'string',
        'filter?': "'assignable' | 'requester'",
        'field_id?': 'string',
        'source?': 'string',
        'include?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'brand_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'all'"),
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/autocomplete',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'filter?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator(
      'json',
      type({
        'brand_id?': type("'all'")
          .or(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
          .describe(
            'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
          ),
        'field_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Field ID for lookup relationship autocomplete'),
        'filter?': type("'assignable' | 'requester'")
          .or(type({ 'dynamic_values?': type({}) }))
          .describe('Filter to apply (assignable, requester, or dynamic_values)'),
        'name?': type('string').describe('The name to search for the user'),
        'phone?': type('string').describe('The phone number to search for the user'),
        'source?': type('string').describe('Source for lookup relationship autocomplete'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/count',
    sValidator(
      'query',
      type({
        'role?': 'string',
        'role[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'permission_set?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'brand_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'all'"),
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        'ids?': 'string',
        'external_ids?': 'string',
        'brand_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'0'"),
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/users/logout_many', sValidator('query', type({ 'ids?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/users/me', sValidator('query', type({ 'include?': 'string' })), (c) => { throw new Error('Not implemented') })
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'query?': 'string',
        'external_id?': 'string',
        'brand_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'all'"),
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/show_many',
    sValidator(
      'query',
      type({
        'ids?': 'string',
        'external_ids?': 'string',
        'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'brand_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/update_many',
    sValidator(
      'query',
      type({
        'ids?': 'string',
        'external_ids?': 'string',
        'brand_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', type(UserUpdateRequestSchema).or(UsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views',
    sValidator(
      'query',
      type({
        'access?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'group_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/views', sValidator('json', ViewRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      type({
        view_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type("'incoming' | 'my' | 'my_groups'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      type({
        view_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type("'incoming' | 'my' | 'my_groups'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('json', ViewUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/views/:view_id',
    sValidator(
      'param',
      type({
        view_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type("'incoming' | 'my' | 'my_groups'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/count',
    sValidator(
      'param',
      type({
        view_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type("'incoming' | 'my' | 'my_groups'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/execute',
    sValidator(
      'param',
      type({
        view_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type("'incoming' | 'my' | 'my_groups'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
        'exclude?': 'string',
        'group_by?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/export',
    sValidator(
      'param',
      type({
        view_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/:view_id/tickets',
    sValidator(
      'param',
      type({
        view_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type("'incoming' | 'my' | 'my_groups'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('query', type({ 'sort_by?': 'string', 'sort_order?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/active',
    sValidator(
      'query',
      type({
        'access?': 'string',
        'group_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort_by?': 'string',
        'sort_order?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/views/compact', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/count', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/count_many', sValidator('query', type({ ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v2/views/definitions', (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/views/destroy_many', sValidator('query', type({ ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/views/preview',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Traditional offset pagination page number (non-negative integer)'),
            type({
              'after?': type('string').describe('Cursor token for next page'),
              'before?': type('string').describe('Cursor token for previous page'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe('Number of records per page'),
            }).describe('Cursor pagination parameters (JSON:API style)'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'include?': 'string',
        'exclude?': 'string',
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
      type({
        query: 'string',
        'access?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'group_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/views/show_many',
    sValidator(
      'query',
      type({
        ids: 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/views/update_many', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/workspaces',
    sValidator('json', type({ 'workspace?': WorkspaceInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/workspaces/:workspace_id',
    sValidator(
      'param',
      type({
        workspace_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/workspaces/:workspace_id',
    sValidator(
      'param',
      type({
        workspace_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', type({ 'workspace?': WorkspaceInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/:workspace_id',
    sValidator(
      'param',
      type({
        workspace_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/workspaces/destroy_many',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v2/workspaces/reorder', sValidator('json', type({ 'ids?': 'number[]' })), (c) => { throw new Error('Not implemented') })
