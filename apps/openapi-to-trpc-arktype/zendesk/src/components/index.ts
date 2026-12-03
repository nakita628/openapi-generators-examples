import { type } from 'arktype'

export const AccessRuleConditionSchema = type({
  'field?': type('string').describe('The field to evaluate in the condition'),
  'operator?': type(
    "'is' | 'is_not' | 'greater_than' | 'less_than' | 'greater_than_equal' | 'less_than_equal' | 'includes' | 'not_includes' | 'matches' | 'present'",
  ).describe('The comparison operator to use. Not all field types support all operators.'),
  'value?': type('string | number.integer | number | boolean | null').describe(
    "The value to compare against. Can be null for terminal operators like 'present' and 'not_present'",
  ),
})

export type AccessRuleConditionSchema = typeof AccessRuleConditionSchema.infer

export const AccessRuleSchema = type({
  'conditions?': type({
    'all?': type(AccessRuleConditionSchema)
      .array()
      .describe('All conditions must be true (AND logic)'),
    'any?': type(AccessRuleConditionSchema)
      .array()
      .describe('Any condition can be true (OR logic)'),
  }).describe('The conditions that define when this rule applies'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the access rule was created'),
  'description?': type('string').describe('A description of what this access rule does'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The access rule ID'),
  'title?': type('string').describe('The title of the access rule'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the access rule was last updated'),
})

export type AccessRuleSchema = typeof AccessRuleSchema.infer

export const AccessRuleCreateRequestSchema = type({
  'access_rule?': type({
    'conditions?': type({
      'all?': type(AccessRuleConditionSchema)
        .array()
        .describe('All conditions must be true (AND logic)'),
      'any?': type(AccessRuleConditionSchema)
        .array()
        .describe('Any condition can be true (OR logic)'),
    }).describe('The conditions that define when this rule applies'),
    'description?': type('string').describe('A description of what this access rule does'),
    'title?': type('string').describe('The title of the access rule'),
  }),
})

export type AccessRuleCreateRequestSchema = typeof AccessRuleCreateRequestSchema.infer

export const AccessRuleFieldDefinitionSchema = type({
  'group?': 'string',
  'metadata?': type({
    'collection_key?': 'string',
    'field_id?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('null'),
    'item_key?': 'string',
    'source?': 'string | null',
    'url?': 'string',
  }),
  'nullable?': 'boolean',
  'operators?': type(
    type({ 'format?': 'string', 'terminal?': 'boolean', 'title?': 'string', 'value?': 'string' }),
  ).array(),
  'repeatable?': 'boolean',
  'subject?': 'string',
  'title?': 'string',
  'type?': 'string',
  'values?': type(
    type({ 'dynamic?': 'boolean', 'enabled?': 'boolean', 'title?': 'string', 'value?': 'string' }),
  ).array(),
})

export type AccessRuleFieldDefinitionSchema = typeof AccessRuleFieldDefinitionSchema.infer

export const AccessRuleDefinitionsResponseSchema = type({
  'definitions?': type({
    'conditions_all?': type(AccessRuleFieldDefinitionSchema)
      .array()
      .describe("Available field definitions for 'all' conditions (AND logic)"),
    'conditions_any?': type(AccessRuleFieldDefinitionSchema)
      .array()
      .describe("Available field definitions for 'any' conditions (OR logic)"),
  }),
})

export type AccessRuleDefinitionsResponseSchema = typeof AccessRuleDefinitionsResponseSchema.infer

export const AccessRuleResponseSchema = type({ 'access_rule?': AccessRuleSchema })

export type AccessRuleResponseSchema = typeof AccessRuleResponseSchema.infer

export const AccessRuleUpdateRequestSchema = type({
  'access_rule?': type({
    'conditions?': type({
      'all?': type(AccessRuleConditionSchema)
        .array()
        .describe('All conditions must be true (AND logic)'),
      'any?': type(AccessRuleConditionSchema)
        .array()
        .describe('Any condition can be true (OR logic)'),
    }).describe('The conditions that define when this rule applies'),
    'description?': type('string').describe('A description of what this access rule does'),
    'title?': type('string').describe('The title of the access rule'),
  }),
})

export type AccessRuleUpdateRequestSchema = typeof AccessRuleUpdateRequestSchema.infer

export const AccessRulesResponseSchema = type({ 'access_rules?': type(AccessRuleSchema).array() })

export type AccessRulesResponseSchema = typeof AccessRulesResponseSchema.infer

export const AccountExploreSubscriptionPlanObjectSchema = type({
  'active?': type('boolean').describe(
    'Whether the Explore subscription is active (subscribed, free, or in an unexpired trial)',
  ),
  'boost_expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the boost expires, or null when the plan is not boosted'),
  'boosted_name?': type('string | null').describe(
    'The name of the boosted plan, or null when the plan is not boosted',
  ),
  'boosted_plan_type?': type('number.integer | null').describe(
    'The plan type id of the active boost, or null when the plan is not boosted',
  ),
  'boosted_weight?': type('number.integer | null').describe(
    'The weight of the boosted plan, or null when the plan is not boosted',
  ),
  'days_left_in_trial?': type('number.integer').describe(
    'Days left in the Explore trial. -1 when there is no trial or it has expired',
  ),
  'onboarded_status?': type('unknown').describe(
    "The account's Explore onboarding status, as returned by Explore.\nAn empty object if Explore is unavailable.\n",
  ),
  'plan_name?': type('string').describe('The Explore plan name, for example "Professional"'),
  'plan_type?': type('number.integer').describe('The Explore plan type id'),
  'plan_weight?': type('number.integer').describe(
    'The relative weight of the plan, used to order plans',
  ),
  'precanned_dashboards?': type('unknown[]').describe(
    'The precanned dashboards available to the requesting user, as returned by Explore.\nAn empty array if Explore is unavailable.\n',
  ),
  'state?': type('string').describe('The state of the Explore subscription'),
  'trial?': type('boolean').describe('Whether the Explore subscription is a trial'),
  'trial_expires_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the Explore trial expires'),
}).describe(
  'The Explore plan of the account. An empty object when the account has no recognised Explore plan type.\n',
)

export type AccountExploreSubscriptionPlanObjectSchema =
  typeof AccountExploreSubscriptionPlanObjectSchema.infer

export const AccountExploreSubscriptionResponseSchema = type({
  'subscription?': type({
    'plans?': type({ 'explore?': AccountExploreSubscriptionPlanObjectSchema }),
  }),
})

export type AccountExploreSubscriptionResponseSchema =
  typeof AccountExploreSubscriptionResponseSchema.infer

export const AccountSettingsActiveFeaturesInputSchema = type({
  'access_logs_enabled?': type('boolean').describe(
    'Only takes effect for accounts with at least one Advanced Data Protection\nSKU product; otherwise silently dropped before the setting is saved\n(`settings_controller_support.rb`, `products.none?(&:advanced_data_protection_sku?)`).\n',
  ),
  'agent_task_lists?': 'boolean',
  'allow_ccs?': 'boolean',
  'approvals_activated?': type('boolean').describe(
    'Rejected with a 422 ("Approvals cannot be activated for this account") unless\nthe account has `has_activate_approvals?` (`validate_approvals_settings`,\n`settings_controller.rb`). Setting it to `true` also activates approval-related\nviews and object triggers as a side effect.\n',
  ),
  'approvers_as_end_users?': type('boolean').describe(
    'Rejected with a 422 unless the account has `has_activate_approvals?`\n(`validate_end_user_approvers`, `settings_controller.rb`).\n',
  ),
  'audit_logs_gdpr?': 'boolean',
  'automatic_answers?': 'boolean',
  'business_hours?': 'boolean',
  'custom_objects_activated?': 'boolean',
  'customer_satisfaction?': 'boolean',
  'release_control_enabled?': 'boolean',
  'ticket_tagging?': 'boolean',
  'user_tagging?': 'boolean',
}).describe(
  "Feature toggles for the account. See `Zendesk::Accounts::SettingsControllerSupport`\n(`args_transformation_map['active_features']`), `app/controllers/api/v2/account/settings_controller.rb`.\n",
)

export type AccountSettingsActiveFeaturesInputSchema =
  typeof AccountSettingsActiveFeaturesInputSchema.infer

export const AccountSettingsActiveFeaturesObjectSchema = type({
  'agent_forwarding?': 'boolean',
  'allow_ccs?': 'boolean',
  'allow_email_template_customization?': 'boolean',
  'automatic_answers?': 'boolean',
  'bcc_archiving?': 'boolean',
  'benchmark_opt_out?': 'boolean',
  'business_hours?': 'boolean',
  'chat?': 'boolean',
  'chat_about_my_ticket?': 'boolean',
  'csat_reason_code?': 'boolean',
  'custom_dkim_domain?': 'boolean',
  'customer_context_as_default?': 'boolean',
  'customer_satisfaction?': 'boolean',
  'customer_satisfaction_survey?': 'boolean',
  'dynamic_contents?': 'boolean',
  'explore?': 'boolean',
  'explore_on_support_ent_plan?': 'boolean',
  'explore_on_support_pro_plan?': 'boolean',
  'facebook?': 'boolean',
  'facebook_login?': 'boolean',
  'fallback_composer?': 'boolean',
  'forum_analytics?': 'boolean',
  'good_data_and_explore?': 'boolean',
  'google_login?': 'boolean',
  'is_abusive?': 'boolean',
  'light_agents?': 'boolean',
  'markdown?': 'boolean',
  'on_hold_status?': 'boolean',
  'organization_access_enabled?': 'boolean',
  'rich_content_in_emails?': 'boolean',
  'sandbox?': 'boolean',
  'satisfaction_prediction?': 'boolean',
  'suspended_ticket_notification?': 'boolean',
  'ticket_forms?': 'boolean',
  'ticket_tagging?': 'boolean',
  'topic_suggestion?': 'boolean',
  'twitter?': 'boolean',
  'twitter_login?': 'boolean',
  'user_org_fields?': 'boolean',
  'user_tagging?': 'boolean',
  'voice?': 'boolean',
}).describe('The active features for an account. See [Active Features](#active-features)')

export type AccountSettingsActiveFeaturesObjectSchema =
  typeof AccountSettingsActiveFeaturesObjectSchema.infer

export const AccountSettingsAgentObjectSchema = type({
  'agent_home?': 'boolean',
  'agent_workspace?': 'boolean',
  'aw_self_serve_migration_enabled?': 'boolean',
  'focus_mode?': 'boolean',
  'idle_timeout_enabled?': type('boolean').describe(
    'Deprecated. Idle timeout is now managed via Admin Center status timeout settings.',
  ),
  'unified_agent_statuses?': 'boolean',
}).describe('Configuration for the agent workspace. See [Agents](#agents)')

export type AccountSettingsAgentObjectSchema = typeof AccountSettingsAgentObjectSchema.infer

export const AccountSettingsAgentsInputSchema = type({
  'agent_dashboard_enabled?': 'boolean',
  'agent_home?': 'boolean',
  'agent_workspace?': type('boolean').describe(
    "May be silently dropped without effect in either direction\n(`validate_agent_workspace_update`, `settings_controller_support.rb`):\nturning it on is dropped unless the account is `agent_workspace_compatible?`\nand has `aw_self_serve_migration_enabled`, and (if Groups & Departments\naren't migrated) dropped outright when the account has a Chat product,\notherwise `groups.check_group_name_uniqueness` is forced to `true` as a side\neffect; turning it off is dropped if the account has native messaging or\n`aw_prevent_opt_out` without the auto-activation override. Setting it to\n`false` also forces `routing.enabled` to `false`\n(`settings_controller_support.rb:481-483`).\n",
  ),
  'ai_async_comment_translations_eap_enabled?': 'boolean',
  'ai_translation_disclosure_enabled?': 'boolean',
  'dark_mode_agent_workspace?': 'boolean',
  'dark_mode_terms_and_conditions_accepted?': 'boolean',
  'explore_zra_monitoring_assistant_enabled?': 'boolean',
  'focus_mode?': 'boolean',
  'idle_timeout_enabled?': type('boolean').describe(
    'Deprecated: silently dropped without effect for accounts with the\n`deprecate_idle_timeout_from_settings_api` Arturo\n(`has_deprecate_idle_timeout_from_settings_api?`,\n`settings_controller_support.rb`).\n',
  ),
  'show_user_profile_page_toggle?': type('boolean').describe(
    'Silently dropped without effect unless the account has\n`has_ocp_customer_profile?` (`settings_controller_support.rb`).\n',
  ),
  'spell_checker_enabled?': 'boolean',
  'split_view_enabled?': type('boolean').describe(
    'Writing this also writes the canonical EAP setting\n`split_view_eap_enabled` to the same value unless\n`split_view_eap_enabled` itself is explicitly set in the same request\n(`synchronize_split_view_eap_settings`,\n`settings_controller_support.rb`).\n',
  ),
  'split_view_tos_accepted?': type('boolean').describe(
    'Writing this also writes the canonical EAP setting\n`split_view_eap_tos_accepted` to the same value unless\n`split_view_eap_tos_accepted` itself is explicitly set in the same request\n(`synchronize_split_view_eap_settings`,\n`settings_controller_support.rb`).\n',
  ),
  'suggested_assignees_all_groups?': 'boolean',
  'suggested_assignees_eap_enabled?': 'boolean',
  'suggested_assignees_group_ids?': type('number.integer >= 1[]').describe(
    'Each id must be a positive integer (`Parameters.gt(0)`). Duplicates are\nremoved before persistence (`settings_controller_support.rb`).\n',
  ),
  'unified_agent_statuses?': type('boolean').describe(
    'For accounts with `has_omnichannel_contact_centre_enabled?`, this is\noverwritten to match `routing.enabled` whenever `routing.enabled` is\npresent in the same request — even if this request does not otherwise\ntouch `agents` (`sync_routing_and_unified_agent_statuses`,\n`settings_controller_support.rb`).\n',
  ),
  'unified_navigation_enabled?': 'boolean',
  'unified_navigation_terms_and_conditions_accepted?': 'boolean',
  '+': 'delete',
}).describe(
  "Agent workspace/UI settings. See `settings_controller_support.rb`\n(`args_transformation_map['agents']`).\n\nA non-admin agent may update this category alone or alongside `tickets`, but\nonly when every key is one of `spell_checker_enabled`,\n`ai_async_comment_translations_eap_enabled` or\n`ai_translation_disclosure_enabled` — any other key in the same request falls\nback to requiring full admin (`tickets_settings_payload?`,\n`settings_controller.rb`).\n\n`additionalProperties: true`: the controller also dynamically permits two\nboolean keys per active, non-excluded EAP feature — `<feature>_tos_accepted`\nand `<feature>_enabled` for each `Zendesk::Eap::Catalog.writable_account_settings`\nentry (`eap_feature_parameters`/`writable_account_setting_binding`,\nmerged into both the outer gate and this category's write map). That set is not\nenumerable statically — it depends on which EAP features exist and are not\nexcluded at request time — so it is intentionally left open here rather than\nlisted.\n",
)

export type AccountSettingsAgentsInputSchema = typeof AccountSettingsAgentsInputSchema.infer

export const AccountSettingsAiInputSchema = type({
  'admin_copilot_conversational_enabled?': 'boolean',
  'macro_content_suggestions_title_gen_enabled?': type('boolean').describe(
    "Restricted to the account owner: the controller attaches `current_user` to\nthis setting's record so its validation can check ownership\n(`ACCT_OWNER_RESTRICTED_SETTINGS`, `settings_controller_support.rb`).\n",
  ),
}).describe(
  "AI feature settings. See `settings_controller_support.rb`\n(`args_transformation_map['ai']`).\n",
)

export type AccountSettingsAiInputSchema = typeof AccountSettingsAiInputSchema.infer

export const AccountSettingsApiInputSchema = type({
  'accepted_api_agreement?': type('true').describe(
    'Can only be accepted, never revoked — the controller declares this parameter\nas `Parameters.enum(true)`, so `false` is rejected at the gate\n(`settings_controller.rb`).\n',
  ),
  'api_password_access?': type('boolean').describe(
    'Coupled to two-step verification enforcement as a side effect: disabling\nthis while 2SV enforcement is on turns 2SV enforcement off, and enabling it\nwhile 2SV enforcement is off turns 2SV enforcement on\n(`update_two_step_verification_enforce`, `settings_controller_support.rb`).\n',
  ),
  'api_password_access_end_users?': 'boolean',
  'api_token_access?': 'boolean',
}).describe(
  "API access settings. See `settings_controller_support.rb`\n(`args_transformation_map['api']`).\n",
)

export type AccountSettingsApiInputSchema = typeof AccountSettingsApiInputSchema.infer

export const AccountSettingsApiObjectSchema = type({
  'accepted_api_agreement?': 'boolean',
  'api_password_access_end_users?': 'boolean',
  'api_token_access?': 'string',
}).describe('API configuration options. See [API](#api)')

export type AccountSettingsApiObjectSchema = typeof AccountSettingsApiObjectSchema.infer

export const AccountSettingsApprovalsInputSchema = type({
  'slack_workspace?': type('string').describe(
    'Slack workspace identifier for the Approvals Slack integration.\n',
  ),
}).describe(
  "Approvals integration settings. See `settings_controller_support.rb`\n(`args_transformation_map['approvals']`).\n",
)

export type AccountSettingsApprovalsInputSchema = typeof AccountSettingsApprovalsInputSchema.infer

export const AccountSettingsAppsObjectSchema = type({
  'create_private?': 'boolean',
  'create_public?': 'boolean',
  'use?': 'boolean',
}).describe('Apps configuration options. See [Apps](#apps)')

export type AccountSettingsAppsObjectSchema = typeof AccountSettingsAppsObjectSchema.infer

export const AccountSettingsAutomaticAnswersInputSchema = type({
  'threshold?': type('string').describe(
    'Must resolve via `Zendesk::Types::PredictionThresholdType.find`; a value\nthat does not resolve is silently ignored rather than rejected\n(`update_automatic_answers_settings`, `settings_controller_support.rb`).\n',
  ),
}).describe(
  'Automatic Answers settings. See `update_automatic_answers_settings`,\n`settings_controller_support.rb`. Unlike every other category, this one is not\nin `args_transformation_map` — it is special-cased directly in\n`normalize_and_update_settings`.\n',
)

export type AccountSettingsAutomaticAnswersInputSchema =
  typeof AccountSettingsAutomaticAnswersInputSchema.infer

export const AccountSettingsBillingObjectSchema = type({ 'backend?': 'string' }).describe(
  'Billing configuration options. See [Billing](#billing)',
)

export type AccountSettingsBillingObjectSchema = typeof AccountSettingsBillingObjectSchema.infer

export const AccountSettingsBrandingInputSchema = type({
  'header_color?': type('string').describe(
    '6-character hex color, no leading `#` (`Branding.validate`). Omitted or\ninvalid ⇒ reset to the hardcoded default `03363D`, not left unchanged. See\nthe destructive-partial note on the parent object.\n',
  ),
  'page_background_color?': type('string').describe(
    '6-character hex color, no leading `#`. Omitted or invalid ⇒ reset to the\nhardcoded default `333333`, not left unchanged. See the destructive-partial\nnote on the parent object.\n',
  ),
  'tab_background_color?': type('string').describe(
    '6-character hex color, no leading `#`. Omitted or invalid ⇒ reset to the\nhardcoded default `7FA239`, not left unchanged. See the destructive-partial\nnote on the parent object.\n',
  ),
  'text_color?': type('string').describe(
    '6-character hex color, no leading `#`. Omitted or invalid ⇒ reset to the\nhardcoded default `FFFFFF`, not left unchanged. See the destructive-partial\nnote on the parent object.\n',
  ),
}).describe(
  "Branding colors. See `Branding.from_hash` (`lib/branding.rb`), invoked from\n`settings_controller_support.rb` as\n`current_account.branding = Branding.from_hash(setting_arguments['branding'])`.\n\n**Destructive partial**: `Branding.from_hash` builds a brand-new `Branding`\ninstance seeded with hardcoded defaults (`03363D` / `7FA239` / `FFFFFF` /\n`333333`), then overwrites only the keys present and valid in this payload — it\ndoes not start from the account's current branding. Any property omitted from\nthis object, or supplied with an invalid value (must be a 6-character hex\nstring), is silently reset to that hardcoded default rather than left\nunchanged. Sending only one color resets the other three.\n\n**Two `Branding` attributes are not exposed here at all**: `tab_hover_color`\n(default `ACC76B`) and `sidebox_color` (default `F6F6F6`) exist on the model\n(`lib/branding.rb`) but have no corresponding key in this endpoint's parameter\ngate (`settings_controller.rb`). Because `Branding.from_hash` always\nconstructs a fresh instance rather than seeding from the account's current\nbranding, **any request that includes a `branding` key at all unconditionally\nresets both of these to their hardcoded defaults** — there is no way to\npreserve the account's current `tab_hover_color`/`sidebox_color` through this\nendpoint. This is pre-existing behavior, not introduced by this change; flagged\nhere so a caller reading this schema isn't surprised by it.\n",
)

export type AccountSettingsBrandingInputSchema = typeof AccountSettingsBrandingInputSchema.infer

export const AccountSettingsBrandingObjectSchema = type({
  'favicon_url?': 'string | null',
  'header_color?': 'string',
  'header_logo_url?': 'string | null',
  'page_background_color?': 'string',
  'tab_background_color?': 'string',
  'text_color?': 'string',
}).describe('Branding settings. See [Branding](#branding)')

export type AccountSettingsBrandingObjectSchema = typeof AccountSettingsBrandingObjectSchema.infer

export const AccountSettingsBrandsInputSchema = type({
  'brand_user_separation_scope_query_default?': type('string').describe(
    'Silently dropped without effect unless the account has\n`has_brand_user_separation_scope_query_param?`\n(`settings_controller_support.rb`).\n',
  ),
  'default_brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'end_user_across_brand_requests?': 'boolean',
  'end_user_upgrade_brand_association_behavior?': 'string',
  'new_agent_brand_association_behavior?': 'string',
  'require_brand_on_new_tickets?': 'boolean',
}).describe(
  "Multi-brand settings. See `settings_controller_support.rb`\n(`args_transformation_map['brands']`).\n",
)

export type AccountSettingsBrandsInputSchema = typeof AccountSettingsBrandsInputSchema.infer

export const AccountSettingsBrandsObjectSchema = type({
  'brand_user_separation_scope_query_default?': type(
    "'0' | 'default_brand' | 'all' | 'error'",
  ).describe(
    'Controls which users the [List Users](/api-reference/ticketing/users/users/#list-users),\n[Count Users](/api-reference/ticketing/users/users/#count-users),\n[Search Users](/api-reference/ticketing/users/users/#search-users) and\n[Autocomplete Users](/api-reference/ticketing/users/users/#autocomplete-users) endpoints\nreturn when an external request omits `brand_id`.\n\n* `"0"` — customers in non-separated brands and all team members (default). A string,\n  matching the `brand_id=0` (account scope) value of the users endpoints.\n* `"default_brand"` — customers in the default brand and all team members. Falls back to `"0"`\n  if the default brand doesn\'t have user separation enabled.\n* `"all"` — customers and team members across all brands, within the caller\'s permissions.\n* `"error"` — reject the request with `400 Bad Request` and\n  `{"error": "brand_id parameter is required"}`. Integrations that don\'t send\n  `brand_id` stop working.\n\nOnly returned, and only writable, when brand separation is available on the account.\nOnly admins can update it. Any other stored value is treated as `"0"`.\n',
  ),
  'default_brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'end_user_across_brand_requests?': 'boolean',
  'end_user_upgrade_brand_association_behavior?': type('string').describe(
    'Controls how end users are associated with brands when upgraded to agents.',
  ),
  'new_agent_brand_association_behavior?': type('string').describe(
    'Controls how new agents are associated with brands. Determines the default brand assignment for newly created agents.',
  ),
  'require_brand_on_new_tickets?': 'boolean',
}).describe('Brand settings. See [Brands](#brands)')

export type AccountSettingsBrandsObjectSchema = typeof AccountSettingsBrandsObjectSchema.infer

export const AccountSettingsCdnObjectSchema = type({
  'cdn_provider?': 'string',
  'fallback_cdn_provider?': 'string',
  'hosts?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
}).describe('CDN settings')

export type AccountSettingsCdnObjectSchema = typeof AccountSettingsCdnObjectSchema.infer

export const AccountSettingsChatObjectSchema = type({
  'available?': 'boolean',
  'enabled?': 'boolean',
  'integrated?': 'boolean',
  'maximum_request_count?': 'number.integer',
  'welcome_message?': 'string',
}).describe('Zendesk Chat settings. See [Chat](#chat)')

export type AccountSettingsChatObjectSchema = typeof AccountSettingsChatObjectSchema.infer

export const AccountSettingsCrossSellInputSchema = type({
  'show_chat_tooltip?': 'boolean',
}).describe(
  "Cross-sell settings. See `settings_controller_support.rb`\n(`args_transformation_map['cross_sell']`).\n",
)

export type AccountSettingsCrossSellInputSchema = typeof AccountSettingsCrossSellInputSchema.infer

export const AccountSettingsCrossSellObjectSchema = type({
  'show_chat_tooltip?': 'boolean',
  'xsell_source?': 'string | null',
}).describe('Cross Sell settings')

export type AccountSettingsCrossSellObjectSchema = typeof AccountSettingsCrossSellObjectSchema.infer

export const AccountSettingsDeviceMetadataInputSchema = type({
  'enabled?': 'boolean',
  'hide_ip?': 'boolean',
  'hide_location?': 'boolean',
}).describe(
  "Device metadata collection settings. See `settings_controller_support.rb`\n(`args_transformation_map['device_metadata']`).\n",
)

export type AccountSettingsDeviceMetadataInputSchema =
  typeof AccountSettingsDeviceMetadataInputSchema.infer

export const AccountSettingsDeviceObjectSchema = type({
  'enabled?': 'boolean',
  'hide_ip?': 'boolean',
  'hide_location?': 'boolean',
}).describe('End user device settings. See [Device Metadata](#device-metadata)')

export type AccountSettingsDeviceObjectSchema = typeof AccountSettingsDeviceObjectSchema.infer

export const AccountSettingsEmailInputSchema = type({
  'accept_wildcard_emails?': 'boolean',
  'custom_dkim_domain?': 'boolean',
  'email_category_outcome_overrides?': type({
    'adult_content?': "'default' | 'accept' | 'suspend'",
    'blocklisted?': "'default' | 'accept' | 'suspend'",
    'marketing?': "'default' | 'accept' | 'suspend'",
    'phishing?': "'default' | 'accept' | 'suspend'",
    'scam?': "'default' | 'accept' | 'suspend'",
    'slightly_spam?': "'default' | 'accept' | 'suspend'",
    'spam?': "'default' | 'accept' | 'suspend'",
  }).describe(
    'Whether emails that match given categories follow the default outcome or experience overrides to accept or suspend. Only present when the feature is available for the account.',
  ),
  'email_hc_ai_agent_comments?': type('boolean').describe(
    'Deleted from the request before processing unless the account has\n`has_email_ai_agent_comment_notifications?` (`settings_controller.rb#update`).\n',
  ),
  'email_sender_authentication?': 'boolean',
  'email_sender_authentication_profile?': "'default' | 'enhanced' | 'enhancedAllTraffic'",
  'email_status?': 'boolean',
  'email_template_photos?': 'boolean',
  'email_template_selection?': 'boolean',
  'email_voice_ai_agent_comments?': type('boolean').describe(
    'Deleted from the request before processing unless the account has\n`has_email_voice_ai_agent_comment_notifications?`\n(`settings_controller.rb#update`).\n',
  ),
  'gmail_actions?': 'boolean',
  'gmail_fallback_enabled?': 'boolean',
  'html_mail_template?': type('string').describe(
    'Silently dropped without effect unless the account has\n`allow_email_template_customization?` (`settings_controller_support.rb`).\n',
  ),
  'mail_delimiter?': type('string').describe(
    'Silently dropped without effect unless the account has\n`allow_email_template_customization?` (`settings_controller_support.rb`).\n',
  ),
  'modern_email_template?': 'boolean',
  'multi_recipient_email_tickets?': 'boolean',
  'no_mail_delimiter?': 'boolean',
  'personalized_replies?': 'boolean',
  'rich_content_in_emails?': 'boolean',
  'send_gmail_messages_via_gmail?': 'boolean',
  'text_mail_template?': type('string').describe(
    'Silently dropped without effect unless the account has\n`allow_email_template_customization?` (`settings_controller_support.rb`).\n',
  ),
}).describe(
  "Email settings. See `settings_controller_support.rb`\n(`args_transformation_map['email']`) and\n`app/controllers/api/v2/account/settings_controller.rb#update`.\n",
)

export type AccountSettingsEmailInputSchema = typeof AccountSettingsEmailInputSchema.infer

export const AccountSettingsEmailObjectSchema = type({
  'accept_wildcard_emails?': 'boolean',
  'custom_dkim_domain?': 'boolean',
  'email_category_outcome_overrides?': type({
    'adult_content?': "'default' | 'accept' | 'suspend'",
    'blocklisted?': "'default' | 'accept' | 'suspend'",
    'marketing?': "'default' | 'accept' | 'suspend'",
    'phishing?': "'default' | 'accept' | 'suspend'",
    'scam?': "'default' | 'accept' | 'suspend'",
    'slightly_spam?': "'default' | 'accept' | 'suspend'",
    'spam?': "'default' | 'accept' | 'suspend'",
  }).describe(
    'Whether emails that match given categories follow the default outcome or experience overrides to accept or suspend. Only present when the feature is available for the account.',
  ),
  'email_hc_ai_agent_comments?': type('boolean').describe(
    'Whether AI agent comments are included in email notifications for Help Center tickets. Only present when the feature is available for the account.',
  ),
  'email_sender_authentication?': type('boolean').describe(
    "Whether incoming email is subjected to sender authentication checks (SPF, DKIM). This setting is deprecated and will be removed soon. It can still be turned on, but after it's on you can't turn it off",
  ),
  'email_sender_authentication_profile?': type(
    "'default' | 'enhanced' | 'enhancedAllTraffic'",
  ).describe('The sender authentication profile in use.'),
  'email_status?': type('boolean').describe(
    'Whether email status and delivery information is shown in the Agent Workspace',
  ),
  'email_template_photos?': 'boolean',
  'email_template_selection?': 'boolean',
  'email_voice_ai_agent_comments?': type('boolean').describe(
    'Whether AI agent comments are included in email notifications for voice tickets. Only present when the feature is available for the account.',
  ),
  'gmail_actions?': 'boolean',
  'gmail_fallback_enabled?': type('boolean').describe(
    'Whether Gmail messages that cannot be delivered via Gmail are retried via SMTP',
  ),
  'html_mail_template?': 'string',
  'mail_delimiter?': 'string',
  'modern_email_template?': 'boolean',
  'multi_recipient_email_tickets?': type('boolean').describe(
    'Whether a separate ticket is created for each support address that receives the same inbound email. [Learn about multi-recipient email tickets](https://support.zendesk.com/hc/en-us/articles/10584454777370)',
  ),
  'no_mail_delimiter?': 'boolean',
  'personalized_replies?': 'boolean',
  'rich_content_in_emails?': 'boolean',
  'send_gmail_messages_via_gmail?': 'boolean',
  'text_mail_template?': 'string',
}).describe('Email settings')

export type AccountSettingsEmailObjectSchema = typeof AccountSettingsEmailObjectSchema.infer

export const AccountSettingsGoogleAppsInputSchema = type({
  'has_google_apps_admin?': 'boolean',
}).describe(
  "Google Apps integration settings. See `settings_controller_support.rb`\n(`args_transformation_map['google_apps']`).\n",
)

export type AccountSettingsGoogleAppsInputSchema = typeof AccountSettingsGoogleAppsInputSchema.infer

export const AccountSettingsGoogleAppsObjectSchema = type({
  'has_google_apps?': 'boolean',
  'has_google_apps_admin?': 'boolean',
}).describe('Google Apps configuration. See [G Suite](#g-suite)')

export type AccountSettingsGoogleAppsObjectSchema =
  typeof AccountSettingsGoogleAppsObjectSchema.infer

export const AccountSettingsGroupObjectSchema = type({
  'check_group_name_uniqueness?': 'boolean',
}).describe('Group configuration')

export type AccountSettingsGroupObjectSchema = typeof AccountSettingsGroupObjectSchema.infer

export const AccountSettingsGroupsInputSchema = type({
  'check_group_name_uniqueness?': type('boolean').describe(
    "Also written as a side effect of `agents.agent_workspace`: enabling Agent\nWorkspace when Groups & Departments aren't yet migrated and the account has\nno Chat product forces this to `true`\n(`validate_agent_workspace_update`, `settings_controller_support.rb`).\n",
  ),
}).describe(
  "Group settings. See `settings_controller_support.rb`\n(`args_transformation_map['groups']`).\n",
)

export type AccountSettingsGroupsInputSchema = typeof AccountSettingsGroupsInputSchema.infer

export const AccountSettingsItAssetManagementInputSchema = type({
  'enabled?': 'boolean',
  'universal_import_enabled?': type('boolean').describe(
    'Silently dropped without effect unless the account has the\n`itam_universal_import` Arturo — the key is only registered in the write\nmap when that Arturo is enabled\n(`settings_controller_support.rb`).\n',
  ),
}).describe(
  "IT Asset Management settings. See `settings_controller_support.rb`\n(`args_transformation_map['it_asset_management']`).\n",
)

export type AccountSettingsItAssetManagementInputSchema =
  typeof AccountSettingsItAssetManagementInputSchema.infer

export const AccountSettingsKnowledgeInputSchema = type({
  'default_search_filters_brands?': 'string',
  'default_search_filters_categories?': 'string',
  'default_search_filters_external_content_sources?': 'string',
  'default_search_filters_locales?': 'string',
  'default_search_filters_sections?': 'string',
  'generative_answers?': 'boolean',
  'require_article_templates?': 'boolean',
  'search_articles?': 'boolean',
  'search_community_posts?': 'boolean',
  'search_external_content?': 'boolean',
}).describe(
  "Knowledge base search settings. See `settings_controller_support.rb`\n(`args_transformation_map['knowledge']`).\n",
)

export type AccountSettingsKnowledgeInputSchema = typeof AccountSettingsKnowledgeInputSchema.infer

export const AccountSettingsKnowledgeObjectSchema = type({
  'default_search_filters_brands?': 'string',
  'default_search_filters_categories?': 'string',
  'default_search_filters_external_content_sources?': 'string',
  'default_search_filters_locales?': 'string',
  'default_search_filters_sections?': 'string',
  'generative_answers?': 'boolean',
  'require_article_templates?': 'boolean',
  'search_articles?': 'boolean',
  'search_community_posts?': 'boolean',
  'search_external_content?': 'boolean',
}).describe("Account's knowledge management and search capabilities. See [Knowledge](#knowledge)")

export type AccountSettingsKnowledgeObjectSchema = typeof AccountSettingsKnowledgeObjectSchema.infer

export const AccountSettingsLimitsObjectSchema = type({
  'attachment_size?': 'number.integer',
}).describe('Account limits configuration. See [Limits](#limits)')

export type AccountSettingsLimitsObjectSchema = typeof AccountSettingsLimitsObjectSchema.infer

export const AccountSettingsLocalizationInputSchema = type({
  'default_locale_identifier?': type('string').describe(
    'Must resolve via `TranslationLocale.find_by_locale`; a value that does not\nresolve to a known locale is silently ignored rather than rejected\n(`settings_controller_support.rb`).\n',
  ),
  'locale_ids?': 'number.integer[]',
  'time_zone?': 'string',
  'uses_12_hour_clock?': 'boolean',
}).describe(
  "Localization settings. See `settings_controller_support.rb`\n(`args_transformation_map['localization']` and the `default_locale_identifier`\nspecial case).\n",
)

export type AccountSettingsLocalizationInputSchema =
  typeof AccountSettingsLocalizationInputSchema.infer

export const AccountSettingsLocalizationObjectSchema = type({
  'locale_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
}).describe('Internationalization configuration settings. See [Localization](#localization)')

export type AccountSettingsLocalizationObjectSchema =
  typeof AccountSettingsLocalizationObjectSchema.infer

export const AccountSettingsLotusObjectSchema = type({
  'pod_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'prefer_lotus?': 'boolean',
  'reporting?': 'boolean',
}).describe('Support UI settings. See [Lotus](#lotus)')

export type AccountSettingsLotusObjectSchema = typeof AccountSettingsLotusObjectSchema.infer

export const AccountSettingsMessageInactivityObjectSchema = type({
  'default_localized_messages?': type({
    'pre_solved_message_1?': type('string').describe('The first pre-solved message'),
    'pre_solved_message_2?': type('string').describe('The second pre-solved message'),
    'solved_message?': type('string').describe('The solved message'),
  }),
  'enabled?': type('boolean').describe('Whether the messaging inactivity feature is enabled'),
  'end_session?': type('boolean').describe(
    'Whether messaging session should end with the final reminder',
  ),
  'reminders?': type(
    type({
      message: type('string').describe('Mandatory message for the reminder'),
      'tags?': type('string[]').describe(
        'Array of strings, tags added to ticket with each reminder. Can be empty',
      ),
      'ticket_status_id?': type(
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
          'Ticket status id, available and mandatory for the 2nd and 3rd reminders, if the reminder is configured. The field can be null to indicate no status change',
        ),
      'timeout?': type('number.integer | null').describe(
        'Reminder timeout in seconds, available and mandatory for the 2nd and 3rd reminders, if the reminder is configured',
      ),
    }),
  ).array(),
  'ticket_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Ticket status id to apply on the ticket when it is marked as inactive'),
  'timeout?': type('number.integer').describe(
    'Timeout in minutes after which the ticket will be marked as inactive',
  ),
}).describe('Auto-release capacity settings. See [Messaging inactivity](#messaging-inactivity)')

export type AccountSettingsMessageInactivityObjectSchema =
  typeof AccountSettingsMessageInactivityObjectSchema.infer

export const AccountSettingsMessagingInactivityInputSchema = type({
  'enabled?': 'boolean',
  'end_session?': 'boolean',
  'reminders?': type(
    type(
      type({
        message: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'tags?': 'string[]',
        'ticket_status_id?': type('number.integer | null').describe(
          "The only property in this entire payload where an explicit `null` is\ngenuinely accepted: the controller declares this parameter\nas `Parameters.integer | Parameters.nil` in the gate itself\n(`settings_controller.rb`), which is unaffected by the action's\n`forbid_nil_parameters` opt-in — that opt-in only disables the\nprocess-wide `allow_nil_for_everything` short-circuit, not an\nexplicit `| Parameters.nil` declared on this one field. Null (or\nomission) is accepted for reminders at index 0 or 1; a reminder at\nindex 2 that has a null or missing `ticket_status_id` fails\n`MessagingInactivityValidator`'s presence check with a 400.\n",
        ),
        'timeout?': type('number.integer >= 60 & number.integer <= 900').describe(
          'Seconds (note: the top-level `timeout` sibling is minutes). Enforced\nat the parameter gate as `60..900`.\n',
        ),
      }).describe(
        "See the positional requirements on the parent `reminders` array — which\nfields are required depends on this item's position in the array, not on\nthe item's own contents. `message` is the one exception: it is required\nat every position — the gate declares it `Parameters.string.required`,\nso a reminder without a `message` is rejected with a 400 before the\npositional validator runs.\n",
      ),
    ).array(),
  )
    .and(type('unknown[] <= 3'))
    .describe(
      "At most 3 reminders. Tags on each reminder are lower-cased, split on commas\nand whitespace, deduplicated and compacted before validation\n(`sanitize_tags`, `settings_controller.rb`). Then validated positionally by\n`MessagingInactivityValidator` — the array's index, not any field on the\nitem, decides which fields are required: the first reminder (index 0) must\nomit both `timeout` and `ticket_status_id`; the second (index 1) must\nsupply `timeout`; the third (index 2) must supply both `timeout` and a\nnon-null `ticket_status_id`. A validation failure on any reminder renders a\n400 for the whole request.\n",
    ),
  'ticket_status_id?': 'number.integer',
  'timeout?': type('number.integer >= 3 & number.integer <= 15').describe(
    'Minutes. Enforced at the parameter gate as `3..15`.',
  ),
}).describe(
  "Messaging inactivity (capacity release) settings. See\n`settings_controller_support.rb` (`args_transformation_map['messaging_inactivity']`),\n`app/validators/messaging_inactivity_validator.rb`, and\n`settings_controller.rb#update`.\n",
)

export type AccountSettingsMessagingInactivityInputSchema =
  typeof AccountSettingsMessagingInactivityInputSchema.infer

export const AccountSettingsMessagingInputSchema = type({
  'messaging_end_session?': type('boolean').describe(
    "Setting this to `false` also forces `routing.transform_to_email_enabled` to\n`false` in the same request (`settings_controller_support.rb:485-487`), and\nis itself required (this request's value, or the account's existing\nsetting) for `routing.transform_to_email_enabled` to be enabled\n(`validate_assignment_setting_set`, `settings_controller.rb`).\n",
  ),
  'messaging_end_user_presence?': 'boolean',
  'messaging_ticket_subject_template?': type("'requester_name' | 'requester_id'").describe(
    'Silently dropped without effect unless the account has\n`has_permissions_data_masking_adpp?` — the controller only registers this\nkey in its write map for accounts with that capability\n(`settings_controller_support.rb`).\n',
  ),
  'messaging_trust_unverified_claim?': 'boolean',
  'messaging_use_unverified_email?': 'boolean',
}).describe(
  "Messaging settings. See `settings_controller_support.rb`\n(`args_transformation_map['messaging']`).\n",
)

export type AccountSettingsMessagingInputSchema = typeof AccountSettingsMessagingInputSchema.infer

export const AccountSettingsMessagingRoutingInputSchema = type({
  'agents_can_set_max_chats?': 'boolean',
  'auto_accept?': 'boolean',
  'distribution_method?': "'pull' | 'push'",
  'enable_pull_at_max?': 'boolean',
  'enabled?': 'boolean',
  'idle_reassignment?': 'boolean',
  'idle_timeout?': type('number.integer >= 10 & number.integer <= 120').describe(
    'Minutes. Enforced at the parameter gate as `10..120`.',
  ),
  'limit_type?': "'account' | 'agent'",
  'max_concurrent_chats?': 'number.integer <= 20',
  'pause_idle_agents?': 'boolean',
  'pause_idle_chats?': 'number.integer >= 1 & number.integer <= 20',
  'pause_idle_status?': "'away' | 'invisible'",
  'pull?': type({ 'limit_concurrent_chats?': 'boolean' }).describe(
    'Flattened before persistence: `limit_concurrent_chats` is written to the\n`messaging_routing_pull_limit_concurrent_chats` account setting\n(`flatten_messaging_routing_settings`, `settings_controller_support.rb`).\n',
  ),
  'push?': type({ 'limit_concurrent_chats?': 'boolean' }).describe(
    'Flattened before persistence: `limit_concurrent_chats` is written to the\n`messaging_routing_push_limit_concurrent_chats` account setting\n(`flatten_messaging_routing_settings`, `settings_controller_support.rb`).\n',
  ),
}).describe(
  "Messaging routing (concurrent-chat capacity) settings. See\n`settings_controller_support.rb` (`args_transformation_map['messaging_routing']`\nand `flatten_messaging_routing_settings`).\n",
)

export type AccountSettingsMessagingRoutingInputSchema =
  typeof AccountSettingsMessagingRoutingInputSchema.infer

export const AccountSettingsMetricsObjectSchema = type({ 'account_size?': 'string' }).describe(
  'Account metrics settings. See [Metrics](#metrics)',
)

export type AccountSettingsMetricsObjectSchema = typeof AccountSettingsMetricsObjectSchema.infer

export const AccountSettingsNotificationsInputSchema = type({
  'notifications_preference_admin_setting?': type('boolean').describe(
    'The entire `notifications` object is deleted from the request before\nprocessing unless the account has the `admin_center_framework_api_notifications_setting`\nArturo — the same one gating the Admin Center notifications settings UI\n(`settings_controller.rb#update`).\n',
  ),
}).describe(
  "Admin Center notification preference settings. See\n`settings_controller_support.rb` (`args_transformation_map['notifications']`).\n",
)

export type AccountSettingsNotificationsInputSchema =
  typeof AccountSettingsNotificationsInputSchema.infer

export const AccountSettingsOnboardingObjectSchema = type({
  'checklist_onboarding_version?': 'number.integer',
  'onboarding_segments?': 'string | null',
  'product_sign_up?': 'string | null',
}).describe('Onboarding settings')

export type AccountSettingsOnboardingObjectSchema =
  typeof AccountSettingsOnboardingObjectSchema.infer

export const AccountSettingsRoutingObjectSchema = type({
  'autorouting_tag?': 'string',
  'enabled?': 'boolean',
  'max_email_capacity?': 'number.integer',
  'max_messaging_capacity?': 'number.integer',
  'reassignment_messaging_enabled?': 'boolean',
  'reassignment_messaging_timeout?': 'number.integer',
  'reassignment_talk_timeout?': 'number.integer',
}).describe('Configuration for routing. See [Routing](#routing)')

export type AccountSettingsRoutingObjectSchema = typeof AccountSettingsRoutingObjectSchema.infer

export const AccountSettingsRuleObjectSchema = type({
  'macro_most_used?': 'boolean',
  'macro_order?': 'string',
  'skill_based_filtered_views?': 'unknown[]',
  'using_skill_based_routing?': 'boolean',
}).describe('Rules settings for triggers, macros, views, and automations. See [Rules](#rules)')

export type AccountSettingsRuleObjectSchema = typeof AccountSettingsRuleObjectSchema.infer

export const AccountSettingsSideConversationsObjectSchema = type({
  'email_channel?': 'boolean',
  'msteams_channel?': 'boolean',
  'show_in_context_panel?': 'boolean',
  'slack_channel?': 'boolean',
  'tickets_channel?': 'boolean',
}).describe('Side conversations settings')

export type AccountSettingsSideConversationsObjectSchema =
  typeof AccountSettingsSideConversationsObjectSchema.infer

export const AccountSettingsStatisticsObjectSchema = type({
  'forum?': 'boolean',
  'rule_usage?': 'boolean',
  'search?': 'boolean',
}).describe('Account statistics settings. See [Statistics](#statistics)')

export type AccountSettingsStatisticsObjectSchema =
  typeof AccountSettingsStatisticsObjectSchema.infer

export const AccountSettingsTicketFormObjectSchema = type({
  'raw_ticket_forms_instructions?': 'string',
  'ticket_forms_instructions?': 'string',
}).describe('Ticket form settings. See [Ticket Form](#ticket-form)')

export type AccountSettingsTicketFormObjectSchema =
  typeof AccountSettingsTicketFormObjectSchema.infer

export const AccountSettingsTicketObjectSchema = type({
  'accepted_new_collaboration_tos?': 'boolean',
  'agent_collision?': 'boolean',
  'agent_invitation_enabled?': 'boolean',
  'agent_ticket_deletion?': 'boolean',
  'allow_group_reset?': 'boolean',
  'assign_default_organization?': 'boolean',
  'assign_tickets_upon_solve?': 'boolean',
  'auto_translation_enabled?': 'boolean',
  'auto_updated_ccs_followers_rules?': 'boolean',
  'chat_sla_enablement?': 'boolean',
  'collaboration?': 'boolean',
  'comments_public_by_default?': 'boolean',
  'default_solved_ticket_reassignment_strategy?': 'string',
  'default_to_draft_mode?': 'boolean',
  'email_attachments?': 'boolean',
  'email_redact_attachments_when_placeholders_disallow?': 'boolean',
  'emoji_autocompletion?': 'boolean',
  'follower_and_email_cc_collaborations?': 'boolean',
  'has_color_text?': 'boolean',
  'is_first_comment_private_enabled?': 'boolean',
  'light_agent_email_ccs_allowed?': 'boolean',
  'list_empty_views?': 'boolean',
  'list_newest_comments_first?': 'boolean',
  'markdown_ticket_comments?': 'boolean',
  'maximum_personal_views_to_list?': 'number.integer',
  'modern_ticket_reassignment?': 'boolean',
  'private_attachments?': 'boolean',
  'rich_text_comments?': 'boolean',
  'show_modern_ticket_reassignment?': 'boolean',
  'status_hold?': 'boolean',
  'tagging?': 'boolean',
  'using_skill_based_routing?': 'boolean',
}).describe('Ticket settings. See [Tickets](#tickets)')

export type AccountSettingsTicketObjectSchema = typeof AccountSettingsTicketObjectSchema.infer

export const AccountSettingsTwitterObjectSchema = type({ 'shorten_url?': 'string' }).describe(
  'X (formerly Twitter) settings. See [X](#x-formerly-twitter)',
)

export type AccountSettingsTwitterObjectSchema = typeof AccountSettingsTwitterObjectSchema.infer

export const AccountSettingsUserObjectSchema = type({
  'agent_created_welcome_emails?': 'boolean',
  'end_user_phone_number_validation?': 'boolean',
  'have_gravatars_enabled?': 'boolean',
  'language_selection?': 'boolean',
  'multiple_organizations?': 'boolean',
  'tagging?': 'boolean',
  'time_zone_selection?': 'boolean',
}).describe('User settings. See [Users](#users)')

export type AccountSettingsUserObjectSchema = typeof AccountSettingsUserObjectSchema.infer

export const AccountSettingsVoiceObjectSchema = type({
  'agent_confirmation_when_forwarding?': 'boolean',
  'agent_wrap_up_after_calls?': 'boolean',
  'enabled?': 'boolean',
  'logging?': 'boolean',
  'maximum_queue_size?': 'number.integer',
  'maximum_queue_wait_time?': 'number.integer',
  'only_during_business_hours?': 'boolean',
  'outbound_enabled?': 'boolean',
  'recordings_public?': 'boolean',
  'uk_mobile_forwarding?': 'boolean',
}).describe('Zendesk Talk settings. See [Voice](#voice)')

export type AccountSettingsVoiceObjectSchema = typeof AccountSettingsVoiceObjectSchema.infer

export const AccountSettingsObjectSchema = type({
  'active_features?': AccountSettingsActiveFeaturesObjectSchema,
  'agents?': AccountSettingsAgentObjectSchema,
  'api?': AccountSettingsApiObjectSchema,
  'apps?': AccountSettingsAppsObjectSchema,
  'billing?': AccountSettingsBillingObjectSchema,
  'branding?': AccountSettingsBrandingObjectSchema,
  'brands?': AccountSettingsBrandsObjectSchema,
  'cdn?': AccountSettingsCdnObjectSchema,
  'chat?': AccountSettingsChatObjectSchema,
  'cross_sell?': AccountSettingsCrossSellObjectSchema,
  'device_metadata?': AccountSettingsDeviceObjectSchema,
  'email?': AccountSettingsEmailObjectSchema,
  'google_apps?': AccountSettingsGoogleAppsObjectSchema,
  'groups?': AccountSettingsGroupObjectSchema,
  'knowledge?': AccountSettingsKnowledgeObjectSchema,
  'limits?': AccountSettingsLimitsObjectSchema,
  'localization?': AccountSettingsLocalizationObjectSchema,
  'lotus?': AccountSettingsLotusObjectSchema,
  'messaging_inactivity?': AccountSettingsMessageInactivityObjectSchema,
  'metrics?': AccountSettingsMetricsObjectSchema,
  'onboarding?': AccountSettingsOnboardingObjectSchema,
  'routing?': AccountSettingsRoutingObjectSchema,
  'rule?': AccountSettingsRuleObjectSchema,
  'side_conversations?': AccountSettingsSideConversationsObjectSchema,
  'statistics?': AccountSettingsStatisticsObjectSchema,
  'ticket_form?': AccountSettingsTicketFormObjectSchema,
  'tickets?': AccountSettingsTicketObjectSchema,
  'twitter?': AccountSettingsTwitterObjectSchema,
  'user?': AccountSettingsUserObjectSchema,
  'voice?': AccountSettingsVoiceObjectSchema,
})

export type AccountSettingsObjectSchema = typeof AccountSettingsObjectSchema.infer

export const AccountSettingsOnboardingInputSchema = type({
  'checklist_onboarding_version?': 'number.integer',
  'onboarding_segments?': type('string').describe(
    'Sanitized before saving: split on commas, deduplicated, and intersected\nwith `Users::OnboardingSupport::SEGMENTS` — unrecognized segments are\nsilently dropped (`sanitize_onboarding_segments`,\n`settings_controller_support.rb`).\n',
  ),
}).describe(
  "Onboarding settings. See `settings_controller_support.rb`\n(`args_transformation_map['onboarding']`).\n",
)

export type AccountSettingsOnboardingInputSchema = typeof AccountSettingsOnboardingInputSchema.infer

export const AccountSettingsQaInputSchema = type({
  'quality_score_opted_out?': 'boolean',
}).describe(
  "Zendesk Quality Assurance (ZQA) settings. See `settings_controller_support.rb`\n(`args_transformation_map['qa']`).\n",
)

export type AccountSettingsQaInputSchema = typeof AccountSettingsQaInputSchema.infer

export const AccountSettingsRealtimeInsightsInputSchema = type({
  'anomaly_detection?': 'boolean',
  'enabled?': 'boolean',
  'trending_topics_summary?': 'boolean',
}).describe(
  "Realtime Insights settings. See `settings_controller_support.rb`\n(`args_transformation_map['realtime_insights']`).\n",
)

export type AccountSettingsRealtimeInsightsInputSchema =
  typeof AccountSettingsRealtimeInsightsInputSchema.infer

export const AccountSettingsResponseSchema = type({ 'settings?': AccountSettingsObjectSchema })

export type AccountSettingsResponseSchema = typeof AccountSettingsResponseSchema.infer

export const AccountSettingsRoutingInputSchema = type({
  'assignment_method?':
    "'highest_spare_capacity' | 'round_robin' | 'highest_percentage_spare_capacity'",
  'auto_accept_messaging_enabled?': type('boolean').describe(
    'Rejected with a 422 if this and `reassignment_messaging_enabled` would both\nend up enabled together (`validate_assignment_setting_set`,\n`settings_controller.rb`).\n',
  ),
  'auto_open_email_enabled?': 'boolean',
  'autorouting_tag?': type('string').describe('Lower-cased before being saved.'),
  'enabled?': type('boolean').describe(
    'For accounts with `has_omnichannel_contact_centre_enabled?`, sending this\nalso overwrites `agents.unified_agent_statuses` to the same value, even if\nthis request does not otherwise touch `agents`\n(`sync_routing_and_unified_agent_statuses`, `settings_controller_support.rb`).\n',
  ),
  'focus_mode_enabled?': 'boolean',
  'max_email_capacity?': 'number.integer',
  'max_messaging_capacity?': 'number.integer',
  'messaging_activity_routing_enabled?': 'boolean',
  'missed_messaging_assignments?': type({
    'agent_unified_status_id?': type('number.integer <= 4294967295').describe(
      'Unsigned 32-bit integer (`Parameters.uid`).',
    ),
    'enabled?': 'boolean',
    'limit?': type('number.integer <= 4294967295').describe(
      'Unsigned 32-bit integer (`Parameters.uid`).',
    ),
  }).describe(
    "Both this key and `missed_talk_assignments` are dropped from the request\nbefore any validation or processing unless the account has the\n`ocr_missed_assignments_limit` Arturo\n(`has_ocr_missed_assignments_limit?`, `settings_controller.rb`). Unlike\nevery other property in this payload, only the keys supplied here are\nwritten — they are merged into the account's existing stored\n`routing_missed_messaging_assignments` hash, so omitted keys keep their\nstored values (`merge_missed_assignments_settings`,\n`settings_controller_support.rb`).\n",
  ),
  'missed_talk_assignments?': type({
    'agent_unified_status_id?': type('number.integer <= 4294967295').describe(
      'Unsigned 32-bit integer (`Parameters.uid`).',
    ),
    'enabled?': 'boolean',
    'limit?': type('number.integer <= 4294967295').describe(
      'Unsigned 32-bit integer (`Parameters.uid`).',
    ),
  }).describe(
    'Dropped from the request before any validation or processing unless the\naccount has the `ocr_missed_assignments_limit` Arturo\n(`has_ocr_missed_assignments_limit?`, `settings_controller.rb`) — see\n`missed_messaging_assignments` for the merge-into-stored-hash semantics.\n',
  ),
  'reassignment_agent_status_change_enabled?': 'boolean',
  'reassignment_agent_status_change_messaging_agent_statuses?': 'number.integer[]',
  'reassignment_agent_status_change_messaging_enabled?': 'boolean',
  'reassignment_agent_status_change_messaging_ticket_priorities?': 'number.integer[]',
  'reassignment_agent_status_change_support_agent_statuses?': 'number.integer[]',
  'reassignment_agent_status_change_support_enabled?': 'boolean',
  'reassignment_agent_status_change_support_ticket_priorities?': 'number.integer[]',
  'reassignment_messaging_enabled?': type('boolean').describe(
    'Rejected with a 422 if this and `auto_accept_messaging_enabled` would both\nend up enabled together (`validate_assignment_setting_set`,\n`settings_controller.rb`).\n',
  ),
  'reassignment_messaging_timeout?': 'number.integer',
  'reassignment_reopened_tickets_enabled?': 'boolean',
  'reassignment_reopened_tickets_messaging_enabled?': 'boolean',
  'reassignment_reopened_tickets_messaging_statuses?': 'number.integer[]',
  'reassignment_reopened_tickets_support_enabled?': 'boolean',
  'reassignment_reopened_tickets_support_statuses?': 'number.integer[]',
  'reassignment_talk_timeout?': 'number.integer',
  'reassignment_through_queues_enabled?': 'boolean',
  'skills_enabled?': 'boolean',
  'skills_timeout_enabled?': 'boolean',
  'skills_timeout_messaging?': 'number.integer',
  'skills_timeout_support?': 'number.integer',
  'skills_timeout_talk?': 'number.integer',
  'throttle_cool_down_time?': type('number.integer').describe(
    'Validated to 30-720; an out-of-range update fails the save\n(`register_property :routing_throttle_cool_down_time`,\n`app/models/account_setting.rb`).\n',
  ),
  'throttle_enabled_email?': 'boolean',
  'throttle_enabled_messaging?': 'boolean',
  'throttle_percentage_email?': type('number.integer').describe(
    'Validated to 1-99; an out-of-range update fails the save\n(`register_property :routing_throttle_percentage_email`,\n`app/models/account_setting.rb`).\n',
  ),
  'throttle_percentage_messaging?': type('number.integer').describe(
    'Validated to 1-99; an out-of-range update fails the save\n(`register_property :routing_throttle_percentage_messaging`,\n`app/models/account_setting.rb`).\n',
  ),
  'throttle_ramp_up_time_email?': type('number.integer').describe(
    'Validated to 5-180; an out-of-range update fails the save\n(`register_property :routing_throttle_ramp_up_time_email`,\n`app/models/account_setting.rb`).\n',
  ),
  'throttle_ramp_up_time_messaging?': type('number.integer').describe(
    'Validated to 5-180; an out-of-range update fails the save\n(`register_property :routing_throttle_ramp_up_time_messaging`,\n`app/models/account_setting.rb`).\n',
  ),
  'ticket_sorting_prioritize_sla?': 'boolean',
  'transform_to_email_enabled?': type('boolean').describe(
    "Rejected with a 422 unless `messaging.messaging_end_session` (this\nrequest's value, or the account's existing\n`messaging_end_session_enabled` setting) is enabled\n(`validate_assignment_setting_set`, `settings_controller.rb`). Also forced\nto `false` as a side effect whenever `messaging.messaging_end_session` is\nexplicitly set to `false` in the same request\n(`settings_controller_support.rb:485-487`).\n",
  ),
}).describe(
  "Omnichannel routing settings. See `settings_controller_support.rb`\n(`args_transformation_map['routing']`) and\n`validate_assignment_setting_set`/`settings_controller.rb`.\n",
)

export type AccountSettingsRoutingInputSchema = typeof AccountSettingsRoutingInputSchema.infer

export const AccountSettingsRuleInputSchema = type({
  'enable_macro_suggestions?': type('boolean').describe(
    'Silently dropped without effect unless the account has\n`has_macro_suggestions?` — the feature is still in EAP\n(`settings_controller_support.rb`).\n',
  ),
  'macro_most_used?': 'boolean',
  'macro_order?': "'alphabetical' | 'position'",
  'skill_based_filtered_views?': type('number.integer[] | number.integer').describe(
    'Only one view can be a skill-filtered view today: an array with more than\none element is silently discarded (not clamped, not rejected) rather than\nsaved, and a single value (or single-element array) is normalized and\nstored as a one-element array (`settings_controller_support.rb`).\n',
  ),
}).describe(
  "Rules (triggers/macros/views/automations) settings. See\n`settings_controller_support.rb` (`args_transformation_map['rule']`).\n",
)

export type AccountSettingsRuleInputSchema = typeof AccountSettingsRuleInputSchema.infer

export const AccountSettingsSandboxInputSchema = type({
  'creation_in_progress?': 'boolean',
}).describe(
  "Sandbox settings. See `settings_controller_support.rb`\n(`args_transformation_map['sandbox']`).\n",
)

export type AccountSettingsSandboxInputSchema = typeof AccountSettingsSandboxInputSchema.infer

export const AccountSettingsSideConversationsInputSchema = type({
  'email_channel?': 'boolean',
  'msteams_channel?': 'boolean',
  'show_in_context_panel?': 'boolean',
  'slack_channel?': 'boolean',
  'tickets_channel?': 'boolean',
}).describe(
  "Side conversations channel settings. See `settings_controller_support.rb`\n(`args_transformation_map['side_conversations']`).\n",
)

export type AccountSettingsSideConversationsInputSchema =
  typeof AccountSettingsSideConversationsInputSchema.infer

export const AccountSettingsSurveysInputSchema = type({
  'theming_integration_enabled?': 'boolean',
}).describe(
  "Surveys settings. See `settings_controller_support.rb`\n(`args_transformation_map['surveys']`).\n",
)

export type AccountSettingsSurveysInputSchema = typeof AccountSettingsSurveysInputSchema.infer

export const AccountSettingsTicketFormInputSchema = type({
  'ticket_forms_instructions?': 'string',
}).describe(
  "Ticket form settings. See `settings_controller_support.rb`\n(`args_transformation_map['ticket_form']`).\n",
)

export type AccountSettingsTicketFormInputSchema = typeof AccountSettingsTicketFormInputSchema.infer

export const AccountSettingsTicketsInputSchema = type({
  'accepted_new_collaboration_tos?': 'boolean',
  'agent_can_change_requester?': 'boolean',
  'agent_email_ccs_become_followers?': type('boolean').describe(
    'Forced to `false` whenever `comment_email_ccs_allowed` is explicitly set to\n`false` in the same request, overriding any other value sent for this\nproperty in that request (`settings_controller_support.rb:383-386`).\n',
  ),
  'agent_invitation_enabled?': 'boolean',
  'agent_ticket_deletion?': 'boolean',
  'allow_group_reset?': 'boolean',
  'app_shortcuts_context_panel_enabled?': 'boolean',
  'assign_tickets_upon_solve?': 'boolean',
  'attachment_otp?': type('boolean').describe(
    'Silently dropped without effect, together with `attachment_otp_duration`,\nunless the account has the `attachment_otp_challenge` capability\n(`has_attachment_otp_challenge?`, `settings_controller_support.rb`).\n',
  ),
  'attachment_otp_duration?': type('number.integer').describe(
    'Silently dropped without effect, together with `attachment_otp`, unless the\naccount has the `attachment_otp_challenge` capability\n(`has_attachment_otp_challenge?`, `settings_controller_support.rb`). The\nsaved value is validated to 1-720 (`register_property\n:attachment_otp_duration`, `app/models/account_setting.rb`); an out-of-range\nupdate fails the save.\n',
  ),
  'attachment_public_duration?': 'number.integer',
  'attachment_public_expiration?': 'boolean',
  'audio_recorder_enabled?': 'boolean',
  'auto_translation_enabled?': 'boolean',
  'auto_updated_ccs_followers_rules?': type('boolean').describe(
    "Sending `false` is a no-op: the key is dropped before persisting unless\ntruthy (`acct_settings.delete('auto_updated_ccs_followers_rules') unless\nacct_settings['auto_updated_ccs_followers_rules']`,\n`settings_controller_support.rb`), so this setting can be turned on via this\nendpoint but not turned off.\n",
  ),
  'bcc_archive_address?': 'string',
  'cc_blacklist?': 'string',
  'cc_email_template?': type('string').describe(
    'Only takes effect when `new_collaboration_disabled?` is true — see\n`collaboration` above.\n',
  ),
  'cc_subject_template?': type('string').describe(
    'Only takes effect when `new_collaboration_disabled?` is true — see\n`collaboration` above.\n',
  ),
  'ccs_followers_no_rollback?': 'boolean',
  'ccs_requester_excluded_public_comments?': 'boolean',
  'chat_sla_enablement?': 'boolean',
  'collaboration?': type('boolean').describe(
    'Only takes effect for accounts where new-collaboration is disabled, i.e.\n`new_collaboration_disabled?` is true — the account has neither\n`has_follower_and_email_cc_collaborations_enabled?` nor accepted the\nnew-collaboration EAP ToS (`settings_controller_support.rb`). Accepted at\nthe gate regardless of account state; silently has no effect otherwise.\n',
  ),
  'collaborators_addable_only_by_agents?': type('boolean').describe(
    'Only takes effect when `new_collaboration_disabled?` is true — see\n`collaboration` above.\n',
  ),
  'collaborators_settable_in_help_center?': 'boolean',
  'comment_email_ccs_allowed?': type('boolean').describe(
    'Setting this to `false` also forces `agent_email_ccs_become_followers` and\n`light_agent_email_ccs_allowed` to `false` in the same request, even if this\nrequest explicitly supplies a different value for either of them\n(`settings_controller_support.rb:383-386`).\n',
  ),
  'comments_public_by_default?': 'boolean',
  'copy_original_assignee_and_group_to_followup?': 'boolean',
  'custom_allowed_attachment_file_types_list?': 'string',
  'custom_statuses_enabled?': 'boolean',
  'default_solved_ticket_reassignment_strategy?': 'string',
  'default_to_draft_mode?': 'boolean',
  'edit_ticket_skills_permission?': type('number.integer').describe(
    'Any integer is accepted at the gate, but only `0`-`3` are meaningful\n(`EDITABLE_BY_ADMINS`/`VISIBLE_TO_AGENTS`/`HIDDEN_FOR_ALL`/`EDITABLE_BY_ALL`).\nAny other value is silently coerced to `0` before being saved\n(`settings_controller_support.rb`).\n',
  ),
  'email_attachments?': 'boolean',
  'email_ccs_addable_only_by_agents_via_email?': 'boolean',
  'email_comments_public?': 'boolean',
  'email_redact_attachments_when_placeholders_disallow?': 'boolean',
  'emoji_autocompletion?': 'boolean',
  'end_user_attachments?': 'boolean',
  'follower_and_email_cc_collaborations?': 'boolean',
  'follower_email_template?': 'string',
  'follower_subject_template?': 'string',
  'has_color_text?': 'boolean',
  'is_first_comment_private_enabled?': 'boolean',
  'light_agent_email_ccs_allowed?': type('boolean').describe(
    'Forced to `false` whenever `comment_email_ccs_allowed` is explicitly set to\n`false` in the same request, overriding any other value sent for this\nproperty in that request (`settings_controller_support.rb:383-386`).\n',
  ),
  'list_empty_views?': 'boolean',
  'list_newest_comments_first?': 'boolean',
  'markdown_ticket_comments?': 'boolean',
  'messaging_transcript_public?': 'boolean',
  'modern_ticket_reassignment?': 'boolean',
  'modify_closed_tickets_customer_setting?': 'boolean',
  'only_allowed_attachment_file_types?': type('string | boolean').describe(
    "When set to the string `custom`, `custom_allowed_attachment_file_types_list`\n(this request's value, or the account's existing one) must be non-blank or\nthe update raises (`settings_controller_support.rb`).\n",
  ),
  'only_allowed_attachment_file_types_agreement?': 'string',
  'private_attachments?': 'boolean',
  'private_end_user_attachments?': 'boolean',
  'push_solved_ticket_reassignment_strategy_now?': type('boolean').describe(
    'Not stored as a setting: a truthy value enqueues a one-off\n`GroupDefaultReassignmentStrategyJob`, throttled per-account\n(`settings_controller_support.rb`).\n',
  ),
  'reengagement?': 'boolean',
  'render_custom_uri_hyperlinks?': 'string',
  'rich_text_comments?': 'boolean',
  'show_modern_ticket_reassignment?': 'boolean',
  'slack_reaction_ticket_creation?': 'boolean',
  'sunco_private_attachments_enabled?': 'boolean',
  'suspended_ticket_notification?': type({
    'email_list?': 'string',
    'frequency?': 'number.integer',
  }).describe(
    "Merged (not replaced) onto the account's existing suspended-ticket\nnotification record via `ActiveRecord#update`\n(`update_suspended_notification`, `settings_controller_support.rb`), so\nomitted keys are left unchanged rather than cleared.\n",
  ),
  'tagging?': 'boolean',
  'third_party_end_user_public_comments?': 'boolean',
  'ticket_auto_tagging?': 'boolean',
  'ticket_email_ccs_suspension_threshold?': 'number.integer',
  'ticket_followers_allowed?': 'boolean',
  'ticket_id_sequence?': type('string').describe(
    "Only takes effect when it parses to an integer greater than the account's\ncurrent ticket-id sequence position; otherwise silently ignored\n(`update_ticket_id_sequence`, `settings_controller_support.rb`). Cannot lower\nthe sequence.\n",
  ),
  'ticket_tags_via_widget?': 'boolean',
}).describe(
  "Ticket behavior settings. See `settings_controller_support.rb`\n(`args_transformation_map['tickets']`, including its `.merge!` block and the\n`new_collaboration_disabled?` conditional block). This is also the one category a\nnon-admin agent may update alone or alongside a restricted `agents` subset — see\n`conditional_require_permission_or_admin!`/`tickets_settings_payload?`,\n`settings_controller.rb`.\n",
)

export type AccountSettingsTicketsInputSchema = typeof AccountSettingsTicketsInputSchema.infer

export const AccountSettingsUserInputSchema = type({
  'agent_created_welcome_emails?': 'boolean',
  'end_user_phone_number_validation?': 'boolean',
  'have_gravatars_enabled?': 'boolean',
  'tagging?': 'boolean',
}).describe(
  "End-user settings. See `settings_controller_support.rb`\n(`args_transformation_map['user']`).\n",
)

export type AccountSettingsUserInputSchema = typeof AccountSettingsUserInputSchema.infer

export const AccountSettingsUpdateInputSchema = type({
  'active_features?': AccountSettingsActiveFeaturesInputSchema,
  'agents?': AccountSettingsAgentsInputSchema.describe(
    'See the authorization note on the parent object: a non-admin agent may\nonly send this key when every property in it is one of\n`spell_checker_enabled`, `ai_async_comment_translations_eap_enabled` or\n`ai_translation_disclosure_enabled`.\n',
  ),
  'ai?': AccountSettingsAiInputSchema,
  'api?': AccountSettingsApiInputSchema,
  'approvals?': AccountSettingsApprovalsInputSchema,
  'automatic_answers?': AccountSettingsAutomaticAnswersInputSchema,
  'branding?': AccountSettingsBrandingInputSchema,
  'brands?': AccountSettingsBrandsInputSchema,
  'cross_sell?': AccountSettingsCrossSellInputSchema,
  'device_metadata?': AccountSettingsDeviceMetadataInputSchema,
  'email?': AccountSettingsEmailInputSchema,
  'google_apps?': AccountSettingsGoogleAppsInputSchema,
  'groups?': AccountSettingsGroupsInputSchema,
  'it_asset_management?': AccountSettingsItAssetManagementInputSchema,
  'knowledge?': AccountSettingsKnowledgeInputSchema,
  'localization?': AccountSettingsLocalizationInputSchema,
  'messaging?': AccountSettingsMessagingInputSchema,
  'messaging_inactivity?': AccountSettingsMessagingInactivityInputSchema,
  'messaging_routing?': AccountSettingsMessagingRoutingInputSchema.describe(
    'The whole key is deleted from the request without effect unless the\naccount has `messaging_routing_enabled` (`has_messaging_routing_enabled?`,\n`settings_controller.rb`).\n',
  ),
  'notifications?': AccountSettingsNotificationsInputSchema.describe(
    'The whole object is dropped without effect unless the account has the\n`admin_center_framework_api_notifications_setting` Arturo — see\n`AccountSettingsNotificationsInput.yaml`.\n',
  ),
  'onboarding?': AccountSettingsOnboardingInputSchema,
  'qa?': AccountSettingsQaInputSchema,
  'realtime_insights?': AccountSettingsRealtimeInsightsInputSchema,
  'routing?': AccountSettingsRoutingInputSchema,
  'rule?': AccountSettingsRuleInputSchema,
  'saas_management_enabled?': type('boolean').describe(
    'Top-level setting, not nested under a category\n(`settings_controller_support.rb`).\n',
  ),
  'sandbox?': AccountSettingsSandboxInputSchema,
  'side_conversations?': AccountSettingsSideConversationsInputSchema,
  'surveys?': AccountSettingsSurveysInputSchema,
  'ticket_form?': AccountSettingsTicketFormInputSchema,
  'tickets?': AccountSettingsTicketsInputSchema.describe(
    'See the authorization note on the parent object: a non-admin agent may\nsend this key alone (or with a restricted `agents` subset).\n',
  ),
  'user?': AccountSettingsUserInputSchema,
}).describe(
  'The account settings to update. Every category and property is optional — a\nrequest only needs to include the settings it wants to change; omitted\ncategories and properties are left unchanged. See\n`allow_parameters :update`, `app/controllers/api/v2/account/settings_controller.rb`,\nand `Zendesk::Accounts::SettingsControllerSupport.normalize_and_update_settings`,\n`lib/zendesk/accounts/settings_controller_support.rb`, for the full trace.\n\nA non-admin agent may only update this object when it is either `{"tickets": ...}`\nalone, or `{"agents": ...}` (or both `agents` and `tickets`) where every `agents`\nkey is one of `spell_checker_enabled`, `ai_async_comment_translations_eap_enabled`\nor `ai_translation_disclosure_enabled` — any other combination of top-level keys\nrequires full admin (`conditional_require_permission_or_admin!`/\n`tickets_settings_payload?`, `settings_controller.rb`). This authorization rule\nranges over the whole request body, not any single property, and cannot be\nexpressed as a schema constraint here — see the property descriptions on\n`agents`/`tickets` instead.\n',
)

export type AccountSettingsUpdateInputSchema = typeof AccountSettingsUpdateInputSchema.infer

export const AccountSettingsUpdateRequestSchema = type({
  settings: AccountSettingsUpdateInputSchema,
})

export type AccountSettingsUpdateRequestSchema = typeof AccountSettingsUpdateRequestSchema.infer

export const AccountSubscriptionCancelRequestSchema = type({
  confirm: type('string').describe(
    "The account's current subdomain, as confirmation of the cancellation",
  ),
})

export type AccountSubscriptionCancelRequestSchema =
  typeof AccountSubscriptionCancelRequestSchema.infer

export const AccountSubscriptionCreateRequestSchema = type({
  subscription: type({
    'billing_cycle_type?': type('number.integer').describe(
      'The billing cycle id, for example 1 for monthly',
    ),
    'max_agents?': type('number.integer').describe('The number of Zendesk agents'),
    'payment_method_reference_id?': type('string').describe('The payment method reference id'),
    'plan_type?': type('number.integer').describe('The plan type id'),
    'voice_max_agents?': type('number.integer').describe(
      'The number of voice agents. Must be less than or equal to max_agents',
    ),
    '+': 'delete',
  }).describe('The desired subscription configuration'),
})

export type AccountSubscriptionCreateRequestSchema =
  typeof AccountSubscriptionCreateRequestSchema.infer

export const AccountSubscriptionCreateResponseSchema = type({
  'message?': type('string').describe('Confirmation message'),
})

export type AccountSubscriptionCreateResponseSchema =
  typeof AccountSubscriptionCreateResponseSchema.infer

export const AccountSubscriptionErrorResponseSchema = type({
  'description?': type('string').describe('A human-readable description of the error'),
  'details?': type('unknown[]').describe(
    'Additional error details, present for invalid plan configurations',
  ),
  'error?': type('string').describe('The error class name'),
  'message?': type('string').describe('The underlying error message'),
  '+': 'reject',
}).describe('Error returned when the plan change or purchase cannot be applied')

export type AccountSubscriptionErrorResponseSchema =
  typeof AccountSubscriptionErrorResponseSchema.infer

export const AccountSubscriptionObjectSchema = type({
  'account_type?': type('string').describe(
    'The account type, for example "trial", "spoke", "customer", "sandbox", "sponsored" or "unknown"',
  ),
  'active?': type('boolean').describe("The account's active status"),
  'add_agents_available?': type('boolean').describe(
    'Whether agents can be added to the subscription',
  ),
  'base_agents?': type('number.integer').describe(
    'The number of Zendesk agents without any secondary agents included',
  ),
  'billing_backend?': type('string').describe("The account's billing backend"),
  'collect_vat?': type('boolean').describe('Whether VAT is collected for the subscription'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the subscription was created'),
  'days_left_in_trial?': type('number.integer').describe(
    'Days left in the trial period. 0 if the account is not in a trial',
  ),
  'dunning?': type('string').describe(
    'The account\'s dunning status, for example "OK", "WARNING", "SECONDCHANCE", "LASTCHANCE" or "SUSPENDED"',
  ),
  'file_upload_cap?': type('number.integer').describe('The maximum attachment size in megabytes'),
  'future_subscription_exists?': type('boolean').describe(
    'Whether a future-dated subscription exists in Zuora',
  ),
  'help_desk_size?': type('string').describe(
    'The account\'s help desk size, for example "Small team"',
  ),
  'is_elite?': type('boolean').describe("The account's elite status"),
  'max_agents?': type('number.integer').describe('The total number of Zendesk agents'),
  'plan_name?': type('string').describe(
    'The plan name, for example "Starter", "Regular", "Plus" or "Enterprise" (depends on the pricing model)',
  ),
  'plan_type?': type('string').describe(
    'The plan type, for example "Small", "Medium", "Large" or "ExtraLarge"',
  ),
  'plans?': type({ '[string]': 'unknown' }).describe(
    'Per-product plan details. The `zendesk`, `zopim`, `voice`, `guide`, `tpe`, `explore`,\n`answer_bot` and `outbound` keys are present. `guide`, `explore`, `answer_bot` and `outbound`\nare empty objects unless the `pricing` side-load is requested.\n',
  ),
  'pricing_model_revision?': type('number.integer').describe(
    'The id of the pricing model used for this subscription',
  ),
  'sales_model?': type('string').describe("The account's sales model"),
  'source?': type('string | null').describe(
    'The lead source through which the account was created',
  ),
  'suite_active?': type('boolean | null').describe(
    'Whether the account has a suite trial or paid suite',
  ),
  'suite_allowed?': type('boolean').describe('Whether the account is allowed to use the Suite'),
  'support_experience_type?': type('string').describe(
    'The support experience type, for example "CX" or "ES"',
  ),
  'suspended?': type('boolean').describe("The account's suspension status"),
  'term_end_date?': type('string | null').describe('The end date of the current subscription term'),
  'trial?': type('boolean').describe("The account's trial status"),
  'trial_expires_on?': type('string | null').describe('The end date of the trial'),
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the subscription was last updated'),
  'voice_customer?': type('boolean').describe('Whether the account is a voice customer'),
  'zuora_payment_method_type?': type('string | null').describe(
    'The payment method type in Zuora, for example "manual invoice", "paypal", "credit card" or "none"',
  ),
}).describe('The current subscription configuration of the account')

export type AccountSubscriptionObjectSchema = typeof AccountSubscriptionObjectSchema.infer

export const AccountSubscriptionPreviewResponseSchema = type({
  'pricing?': type('unknown').describe(
    'Pricing details for the previewed configuration, present when the `eaa_pricing` side-load is requested',
  ),
  'subscription?': AccountSubscriptionObjectSchema,
})

export type AccountSubscriptionPreviewResponseSchema =
  typeof AccountSubscriptionPreviewResponseSchema.infer

export const AccountSubscriptionResponseSchema = type({
  'subscription?': AccountSubscriptionObjectSchema,
  'voice?': type('unknown').describe(
    'Voice details, present when the `voice` side-load is requested',
  ),
})

export type AccountSubscriptionResponseSchema = typeof AccountSubscriptionResponseSchema.infer

export const AccountSubscriptionStatusResponseSchema = type({
  'status?': type('string').describe('The result of the operation, or the reason it was refused'),
  '+': 'reject',
})

export type AccountSubscriptionStatusResponseSchema =
  typeof AccountSubscriptionStatusResponseSchema.infer

export const AcknowledgedRiskDurationSchema = type("'P1M' | 'P1Y' | 'INDEFINITE'").describe(
  'How long the dismissal lasts, as an ISO 8601 duration. "INDEFINITE" never expires',
)

export type AcknowledgedRiskDurationSchema = typeof AcknowledgedRiskDurationSchema.infer

export const AcknowledgedRiskSettingCodeSchema = type
  .enumerated(
    'admin-set-passwords',
    'require-2fa',
    'session-expiry-agent',
    'session-expiry-enduser',
    'agent-zendesk-auth',
    'agent-external-auth',
    'agent-sso',
    'enduser-sso',
    'require-2fa-enduser',
    'zendesk-auth-enduser',
    'external-auth-enduser',
    'token-access',
    'api-tokens',
    'oauth-tokens',
    'account-assumption',
    'ip-restrictions',
    'support-mobile-app-access',
    'composer-public',
    'help-center-enable-ccs',
    'public-cc-comments',
    'authenticate-email',
    'customer-attachments',
    'secure-downloads',
    'deletion-schedules',
    'redact-cc',
    'admin-users',
    'audit-logs',
    'delete-pii',
    'security-email',
    'email-notifications',
  )
  .describe('The code of a security setting that can be acknowledged')

export type AcknowledgedRiskSettingCodeSchema = typeof AcknowledgedRiskSettingCodeSchema.infer

export const AcknowledgedRiskCreateInputSchema = type({
  duration: AcknowledgedRiskDurationSchema,
  reason: type('string').describe(
    'Why the risk is being accepted. Maximum length is 500 characters',
  ),
  setting_code: AcknowledgedRiskSettingCodeSchema,
  severity_at_dismissal: type(
    "'critical' | 'recommended' | 'healthy' | 'unavailable' | 'informational'",
  ).describe('The severity of the risk at the time of dismissal, as assessed by the client'),
})

export type AcknowledgedRiskCreateInputSchema = typeof AcknowledgedRiskCreateInputSchema.infer

export const AcknowledgedRiskCreateRequestSchema = type({
  'acknowledged_risk?': AcknowledgedRiskCreateInputSchema,
})

export type AcknowledgedRiskCreateRequestSchema = typeof AcknowledgedRiskCreateRequestSchema.infer

export const AcknowledgedRiskObjectSchema = type({
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the account the dismissal belongs to'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the risk was acknowledged'),
  'dismissed_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the user who acknowledged the risk'),
  duration: AcknowledgedRiskDurationSchema,
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the dismissal lapses. Null when "duration" is "INDEFINITE"'),
  'id?': type('string').describe('Automatically assigned ULID when the risk is acknowledged'),
  reason: type('string').describe('Why the risk was accepted. Maximum length is 500 characters'),
  setting_code: type('string').describe(
    'The code of the security setting whose risk was acknowledged',
  ),
  severity_at_dismissal: type(
    "'critical' | 'recommended' | 'healthy' | 'unavailable' | 'informational'",
  ).describe('The severity of the risk at the time it was acknowledged, as assessed by the client'),
  'status?': type("'active' | 'expired' | 'withdrawn'").describe(
    'The lifecycle state of the dismissal',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the acknowledged risk was last updated'),
  'url?': type('string').describe('The API url of this acknowledged risk'),
})

export type AcknowledgedRiskObjectSchema = typeof AcknowledgedRiskObjectSchema.infer

export const AcknowledgedRiskResponseSchema = type({
  'acknowledged_risk?': AcknowledgedRiskObjectSchema,
})

export type AcknowledgedRiskResponseSchema = typeof AcknowledgedRiskResponseSchema.infer

export const AcknowledgedRiskUpdateInputSchema = type({
  'duration?': AcknowledgedRiskDurationSchema,
  'reason?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Why the risk was accepted. Maximum length is 500 characters'),
})

export type AcknowledgedRiskUpdateInputSchema = typeof AcknowledgedRiskUpdateInputSchema.infer

export const AcknowledgedRiskUpdateRequestSchema = type({
  acknowledged_risk: AcknowledgedRiskUpdateInputSchema,
})

export type AcknowledgedRiskUpdateRequestSchema = typeof AcknowledgedRiskUpdateRequestSchema.infer

export const CursorPaginationMetaSchema = type({
  'links?': type({ next: 'string | null', prev: 'string | null' }),
  'meta?': type({
    after_cursor: 'string | null',
    before_cursor: 'string | null',
    has_more: 'boolean',
  }),
})

export type CursorPaginationMetaSchema = typeof CursorPaginationMetaSchema.infer

export const AcknowledgedRisksResponseSchema = type(CursorPaginationMetaSchema).and(
  type({ 'acknowledged_risks?': type(AcknowledgedRiskObjectSchema).array() }),
)

export type AcknowledgedRisksResponseSchema = typeof AcknowledgedRisksResponseSchema.infer

export const ActionObjectSchema = type({
  'field?': type('string').describe('The name of a ticket field to modify'),
  'value?': type(
    type(
      type('string').or(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    ).or('boolean'),
  )
    .or('string[]')
    .describe(
      'The new value of the field. Type depends on the action:\n- Most field-setting actions: string\n- Checkbox fields: boolean\n- id-valued fields: integer or numeric string\n- Notification actions (`notification_user`, `notification_group`, `notification_target`): array of strings\n',
    ),
})

export type ActionObjectSchema = typeof ActionObjectSchema.infer

export const ActionsObjectSchema = type({ 'actions?': type(ActionObjectSchema).array() })

export type ActionsObjectSchema = typeof ActionsObjectSchema.infer

export const ActivitiesCountResponseSchema = type({
  'count?': type({
    'refreshed_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'value?': 'number.integer',
  }),
})

export type ActivitiesCountResponseSchema = typeof ActivitiesCountResponseSchema.infer

export const UserForAdminSchema = type({
  'active?': type('boolean').describe('false if the user has been deleted'),
  'agent_brand_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'PUT or POST requests only. Assigns agent or agents to a brand. For more information, see [Agent brand ids](#agent-brand-ids)',
    ),
  'alias?': type('string').describe('An alias displayed to end users'),
  'chat_only?': type('boolean').describe('Whether or not the user is a chat-only agent'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the user was created'),
  'custom_role_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('A custom role if the user is an agent on the Enterprise plan or above'),
  'default_group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The id of the user's default group"),
  'details?': type('string').describe(
    'Any details you want to store about the user, such as an address',
  ),
  'email?': type('string').describe(
    "In responses, the user's email address selected for notifications. This can differ from the primary email address if the primary email is unverified or undeliverable. Writeable on create only. On update, a secondary email is added. See [Email Address](#email-address)",
  ),
  'external_id?': type('string | null').describe(
    'A unique identifier from another system. The API treats the id as case insensitive. Example: "ian1" and "IAN1" are the same value.',
  ),
  'iana_time_zone?': type('string').describe('The time zone for the user'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the user is created'),
  'last_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Last time the user signed in to Zendesk Support or made an API request\nusing an API token\n',
  ),
  'locale?': type('string').describe(
    'The user\'s locale. A BCP-47 compliant tag for the locale. If both "locale" and "locale_id" are present on create or update, "locale_id" is ignored and only "locale" is used.',
  ),
  'locale_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The user's language identifier"),
  'moderator?': type('boolean').describe(
    'Designates whether the user has forum moderation capabilities',
  ),
  name: type('string').describe("The user's name"),
  'notes?': type('string').describe('Any notes you want to store about the user'),
  'only_private_comments?': type('boolean').describe(
    'true if the user can only create private comments',
  ),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "The id of the user's organization. If the user has more than one [organization memberships](/api-reference/ticketing/organizations/organization_memberships/), the id of the user's default organization. If updating, see [Organization ID](#organization-id)",
    ),
  'phone?': type('string | null').describe(
    "The user's primary phone number. See [Phone Number](#phone-number) below",
  ),
  'photo?': type('unknown | null').describe(
    "The user's profile picture represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object",
  ),
  'remote_photo_url?': type('string').describe("A URL pointing to the user's profile picture."),
  'report_csv?': type('boolean').describe(
    'This parameter is inert and has no effect. It may be deprecated in the\nfuture.\n\nPreviously, this parameter determined whether a user could access a CSV\nreport in a legacy Guide dashboard. This dashboard has been removed. See\n[Announcing Guide legacy reporting upgrade to\nExplore](https://support.zendesk.com/hc/en-us/articles/4762263171610-Announcing-Guide-legacy-reporting-upgrade-to-Explore-)\n',
  ),
  'restricted_agent?': type('boolean').describe(
    'If the agent has any restrictions; false for admins and unrestricted agents, true for other agents',
  ),
  'role?': type('string').describe(
    'The user\'s role. Possible values are "end-user", "agent", or "admin"',
  ),
  'role_type?': type('number.integer | null').describe(
    "The user's role id. 0 for a custom agent, 1 for a light agent, 2 for a chat agent, 3 for a chat agent added to the Support account as a contributor ([Chat Phase 4](https://support.zendesk.com/hc/en-us/articles/4408836197658#topic_p1h_sx4_pgb)), 4 for an admin, and 5 for a billing admin",
  ),
  'separation?': type({
    'brand_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The id of the brand the user is scoped to. Only present when "scope" is "brand".'),
    scope: type("'account' | 'brand'").describe(
      'The separation scope. "account" means account-level access; "brand" means access limited to a specific brand.',
    ),
  }).describe(
    'The brand separation scope for the user. Only present when the account has brand separation enabled.\nFor end users, indicates whether they are scoped to the full account or a specific brand.\nStaff users (agents and admins) always have `scope: "account"`.\n',
  ),
  'shared?': type('boolean').describe(
    'If the user is shared from a different Zendesk Support instance. Shared users can be added to organizations but cannot be modified through update requests. Any attempt to update a shared user results in a 403 Forbidden error. Ticket sharing accounts only',
  ),
  'shared_agent?': type('boolean').describe(
    'If the user is a shared agent from a different Zendesk Support instance. Ticket sharing accounts only',
  ),
  'shared_phone_number?': type('boolean | null').describe(
    'Whether the `phone` number is shared or not. See [Phone Number](#phone-number) below',
  ),
  'signature?': type('string').describe(
    "The user's signature. Only agents and admins can have signatures",
  ),
  'suspended?': type('boolean').describe(
    'If the agent is suspended. Tickets from suspended users are also suspended, and these users cannot sign in to the end user portal',
  ),
  'suspension_details?': type(
    type({
      channels: type(type("'all' | 'messaging'").array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Channels on which the user is suspended. `["all"]` means suspended across every channel. If "all" is present, it must be the only element',
        ),
    }),
  )
    .or('null')
    .describe(
      'Channel-level suspension state for the user. The value is null if the user has no active channel-level suspension',
    ),
  'tags?': type('string[]').describe(
    "The user's tags. Only present if your account has user tagging enabled",
  ),
  'ticket_restriction?': type('string | null').describe(
    'Specifies which tickets the user has access to. Possible values are: "organization", "groups", "assigned", "requested", null. "groups" and "assigned" are valid only for agents. If you pass an invalid value to an end user (for example, "groups"), they will be assigned to "requested", regardless of their previous access',
  ),
  'time_zone?': type('string').describe("The user's time zone. See [Time Zone](#time-zone)"),
  'two_factor_auth_enabled?': type('boolean | null').describe(
    'If two factor authentication is enabled',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the user was last updated'),
  'url?': type('string').describe("The user's API url"),
  'user_fields?': type('unknown').describe(
    "Values of custom fields in the user's profile. See [User Fields](#user-fields)",
  ),
  'verified?': type('boolean').describe(
    "Any of the user's identities is verified. See [User Identities](/api-reference/ticketing/users/user_identities)",
  ),
})

export type UserForAdminSchema = typeof UserForAdminSchema.infer

export const UserForEndUserSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the user was created'),
  'email?': type('string').describe(
    "The user's email address selected for notifications. This can differ from the primary email address if the primary email is unverified or undeliverable.",
  ),
  'iana_time_zone?': type('string').describe('The time zone for the user'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when creating users'),
  'locale?': type('string').describe('The locale for this user'),
  'locale_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The language identifier for this user'),
  name: type('string').describe('The name of the user'),
  'organization_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The id of the user's organization. If the user has more than one [organization memberships](/api-reference/ticketing/organizations/organization_memberships/), the id of the user's default organization. If updating, see [Organization ID](/api-reference/ticketing/users/users/#organization-id)",
    ),
  'phone?': type('string').describe(
    'The primary phone number of this user. See [Phone Number](/api-reference/ticketing/users/users/#phone-number) in the Users API',
  ),
  'photo?': type('unknown').describe(
    "The user's profile picture represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object",
  ),
  'role?': type('string').describe(
    'The role of the user. Possible values: `"end-user"`, `"agent"`, `"admin"`',
  ),
  'shared_phone_number?': type('boolean').describe(
    'Whether the `phone` number is shared or not. See [Phone Number](/api-reference/ticketing/users/users/#phone-number) in the Users API',
  ),
  'time_zone?': type('string').describe('The time-zone of this user'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the user'),
  'url?': type('string').describe('The API url of this user'),
  'verified?': type('boolean').describe(
    "Any of the user's identities is verified. See [User Identities](/api-reference/ticketing/users/user_identities)",
  ),
})

export type UserForEndUserSchema = typeof UserForEndUserSchema.infer

export const UserObjectSchema = type(UserForAdminSchema).or(UserForEndUserSchema)

export type UserObjectSchema = typeof UserObjectSchema.infer

export const ActivityObjectSchema = type({
  'actor?': UserObjectSchema.describe(
    'The full user record of the user responsible for the ticket activity. See [Users](/api-reference/ticketing/users/users/)',
  ),
  'actor_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the user responsible for the ticket activity. An `actor_id` of "-1" is a Zendesk system user, such as an automations action.',
    ),
  'created_at?': type('string').describe('When the record was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned on creation'),
  'object?': type('unknown').describe(
    'The content of the activity. Can be a ticket, comment, or change.',
  ),
  'target?': type('unknown').describe('The target of the activity, a ticket.'),
  'title?': type('string').describe('Description of the activity'),
  'updated_at?': type('string').describe('When the record was last updated'),
  'url?': type('string').describe('The API url of the activity'),
  'user?': UserObjectSchema.describe(
    'The full user record of the agent making the request. See [Users](/api-reference/ticketing/users/users/)',
  ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the agent making the request'),
  'verb?': type('string').describe(
    'The type of activity. Can be "tickets.assignment", "tickets.comment", or "tickets.priority_increase"',
  ),
})

export type ActivityObjectSchema = typeof ActivityObjectSchema.infer

export const ActivitiesResponseSchema = type({
  'activities?': type(ActivityObjectSchema).array(),
  'actors?': 'unknown[]',
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'users?': 'unknown[]',
})

export type ActivitiesResponseSchema = typeof ActivitiesResponseSchema.infer

export const ActivityResponseSchema = type({ 'activity?': ActivityObjectSchema })

export type ActivityResponseSchema = typeof ActivityResponseSchema.infer

export const UserMigrationExecutionResultSchema = type(
  type(
    type(
      type(
        type(
          type({
            action: "'update' | 'clone' | 'merge' | 'move_references'",
            'status?': "'completed'",
            'success?': 'true',
            brand_user_migration_id: 'unknown',
            migrated_user_id: 'unknown',
            '+': 'delete',
          }).narrow(
            (data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data),
          ),
        ).or(
          type({
            action: "'conflict'",
            'status?': "'conflicted'",
            'success?': 'false',
            error: 'unknown',
            '+': 'delete',
          }).narrow(
            (data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data),
          ),
        ),
      ).or(
        type({
          action: "'ignore'",
          error: type({
            'code?':
              "'already_at_target_scope' | 'user_not_found' | 'user_not_end_user' | 'user_not_in_source_scope'",
            '+': 'delete',
          }),
          'status?': "'ignored'",
          'success?': 'false',
          '+': 'delete',
        }).narrow(
          (data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data),
        ),
      ),
    ).or(
      type({
        action: "'ignore'",
        error: type({ 'code?': "'no_brand_interaction'", '+': 'delete' }),
        'status?': "'ignored'",
        'success?': 'false',
        '+': 'delete',
      }).narrow(
        (data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data),
      ),
    ),
  ).or(
    type({
      error: type({ 'code?': "'migration_already_in_progress'", '+': 'delete' }),
      'status?': "'already_in_flight'",
      'success?': 'false',
      '+': 'delete',
    }).narrow((data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data)),
  ),
)
  .or(
    type({
      'action?': "'update' | 'clone' | 'merge' | 'move_references'",
      'status?': "'failed'",
      'success?': 'false',
      error: 'unknown',
      '+': 'delete',
    }).narrow((data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data)),
  )
  .describe(
    'Final per-user execution outcome from UserMigratorJob or a bulk migration.\nOptional attempt IDs identify a row only when that row records this outcome.\n',
  )

export type UserMigrationExecutionResultSchema = typeof UserMigrationExecutionResultSchema.infer

export const BrandUserMigrationPlaceholderUserSchema = type({
  created_at: 'null | null',
  email: 'null | null',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string | null',
  updated_at: 'null | null',
  'url?': 'string',
  '+': 'delete',
}).describe(
  "Placeholder presented only for an ignore decision when a bulk-preview user ID\ncannot be found in the account. It is not another account's user record.\nExamples are selected-field excerpts, not full presenter captures.\nAdditional standard user fields may appear. Email and timestamps are null\nwhen the requested user cannot be found in the account.\n",
)

export type BrandUserMigrationPlaceholderUserSchema =
  typeof BrandUserMigrationPlaceholderUserSchema.infer

export const BrandUserMigrationScopeSchema = type(type({ scope: "'account'" }))
  .or(
    type({
      brand_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      scope: "'brand'",
    }),
  )
  .describe('Stored user or identity separation scope; account scope has no brand_id')

export type BrandUserMigrationScopeSchema = typeof BrandUserMigrationScopeSchema.infer

export const BrandUserMigrationUserSchema = type({
  'active?': type('boolean').describe('Whether the user is active'),
  'alias?': type('string | null').describe('Display alias, if any'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the persisted user was created'),
  'custom_role_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Custom role ID, if applicable'),
  'default_group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Default group ID, if any'),
  'details?': type('string | null').describe('Additional user details, if any'),
  'email?': type('string | null').describe(
    'Email address selected for display, or null when unavailable',
  ),
  'external_id?': type('string | null').describe('External identifier, if any'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the user'),
  'last_login_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last sign-in time, or null if none is recorded'),
  'locale?': type('string').describe('User locale'),
  'locale_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('User locale ID'),
  name: type('string').describe('Display name of the user'),
  'notes?': type('string | null').describe('User notes, if any'),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Default organization ID, if any'),
  'phone?': type('string | null').describe('Displayed phone number, or null when unavailable'),
  'photo?': type('unknown | null').describe(
    'Profile photo attributes, or null when no photo is available',
  ),
  'role?': type('string | null').describe('User role'),
  'role_type?': type('number.integer | null').describe('Role type, if applicable'),
  'separation?': BrandUserMigrationScopeSchema,
  'shared_phone_number?': type('boolean | null').describe('Whether the phone number is shared'),
  'signature?': type('string | null').describe(
    'Signature, or null when no signature is configured',
  ),
  'tags?': type('string[]').describe('User tags, when included'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the persisted user was last updated'),
  'url?': type('string').describe('API URL of the user'),
  'user_fields?': type('unknown').describe('Custom user field values, when included'),
  'verified?': type('boolean').describe('Whether the user has a verified identity'),
  '+': 'delete',
}).describe(
  "The standard User JSON returned by the caller's normal user presenter\n(AgentPresenter for admin callers), not a minimal migration-specific user.\nCommon attributes are listed here; the full response also includes standard\nUser fields according to caller permissions and account configuration. See\nthe [Users JSON format](/api-reference/ticketing/users/users/#json-format).\nSynthetic migration examples show selected-field excerpts, not full captures.\nA user without an email address can have a null email value.\n",
)

export type BrandUserMigrationUserSchema = typeof BrandUserMigrationUserSchema.infer

export const UserIdentityObjectSchema = type({
  'brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The brand ID associated with this identity. Only present when brand separation is enabled.',
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the identity was created'),
  'deliverable_state?': type('string').describe(
    'Email identity type only. Indicates if Zendesk sends notifications to the email address. See [Deliverable state](#deliverable-state)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned on creation'),
  'ownership?': type("'owned' | 'shared'").describe(
    'Indicates whether the email identity is "owned" or "shared". Only returned to non-end-user callers. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'primary?': type('boolean').describe(
    'If the identity is the primary identity. *Writable only when creating, not when updating. Use the [Make Identity Primary](#make-identity-primary) endpoint instead',
  ),
  type: type(
    "'email' | 'twitter' | 'facebook' | 'google' | 'phone_number' | 'agent_forwarding' | 'any_channel' | 'foreign' | 'sdk' | 'messaging'",
  ).describe('The type of this identity'),
  'undeliverable_count?': type('number.integer').describe(
    'The number of times a soft-bounce response was received at that address',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the identity was updated'),
  'url?': type('string').describe('The API url of this identity'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the user'),
  value: type('string').describe('The identifier for this identity, such as an email address'),
  'verification_method?': type("'none' | 'low' | 'sso' | 'embed' | 'full'").describe(
    'Indicates the state of user identity verification. See [Verification method](#verification-method).',
  ),
  'verified?': type('boolean').describe(
    "If the identity has been verified. Deprecated. Use `verification_method` as a more accurate representation of a user's state of verification.",
  ),
  'verified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last time a full verification flow was completed for the identity'),
})

export type UserIdentityObjectSchema = typeof UserIdentityObjectSchema.infer

export const BrandUserMigrationPreviewSchema = type(
  type(
    type(
      type(type({ 'action?': "'ignore' | 'update'", '+': 'delete' })).or(
        type({ 'action?': "'clone'", interacted_brands: 'unknown', '+': 'delete' }),
      ),
    ).or(type({ 'action?': "'merge'", matching_users: 'unknown', '+': 'delete' })),
  ).or(
    type({
      'action?': "'move_references'",
      matching_users: 'unknown',
      interacted_brands: 'unknown',
      '+': 'delete',
    }),
  ),
)
  .or(
    type({
      'action?': "'conflict'",
      matching_users: 'unknown',
      user_identities: 'unknown',
      '+': 'delete',
    }),
  )
  .describe(
    'A read-only migration decision. The action determines the additional fields:\n`ignore` and `update` have only the common fields; `clone` adds\n`interacted_brands`; `merge` adds `matching_users`; `move_references` adds\nboth; `conflict` adds `matching_users` and `user_identities`.\n',
  )

export type BrandUserMigrationPreviewSchema = typeof BrandUserMigrationPreviewSchema.infer

export const BrandUserMigrationPreviewJobResultSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    success: 'true',
    user_migration: BrandUserMigrationPreviewSchema,
    '+': 'reject',
  }),
)
  .or(
    type({
      error: type({ code: 'string', '+': 'reject' }),
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      success: 'false',
      '+': 'reject',
    }).narrow((data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data)),
  )
  .describe(
    'A read-only bulk preview result; ignore and conflict decisions are successful previews',
  )

export type BrandUserMigrationPreviewJobResultSchema =
  typeof BrandUserMigrationPreviewJobResultSchema.infer

export const BrandUserMigrationJobResultSchema = type(UserMigrationExecutionResultSchema)
  .or(BrandUserMigrationPreviewJobResultSchema)
  .describe('A per-user result from a bulk migration or bulk preview job')

export type BrandUserMigrationJobResultSchema = typeof BrandUserMigrationJobResultSchema.infer

export const BrandUserMigrationValidationResultSchema = type(
  type(
    type(
      type({ 'status?': "'users_migrations_complete'", 'success?': 'true', '+': 'delete' }).narrow(
        (data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data),
      ),
    ).or(
      type({
        'next_job_id?': 'null | null',
        'status?': "'users_migrations_incomplete' | 'invalid_migration_status' | 'job_disabled'",
        'success?': 'false',
        '+': 'delete',
      }).narrow(
        (data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data),
      ),
    ),
  ).or(
    type({
      inconsistencies_count: '0',
      'next_job_id?': 'null | null',
      'status?': "'no_inconsistencies_detected'",
      'success?': 'true',
      '+': 'delete',
    }),
  ),
)
  .or(
    type({
      inconsistencies_count: 'number.integer >= 1',
      'next_job_id?': 'null | null',
      'status?': "'inconsistencies_detected'",
      'success?': 'false',
      '+': 'delete',
    }),
  )
  .describe(
    'Result of user or reference validation, not a per-user execution result.\nThe ID is the parent migration ULID. Reference validation includes\ninconsistencies_count only when findings were evaluated.\n',
  )

export type BrandUserMigrationValidationResultSchema =
  typeof BrandUserMigrationValidationResultSchema.infer

export const UserMigrationJobStatusSchema = type({
  id: type('string').describe(
    'Job ID, distinct from the parent migration and individual attempt IDs',
  ),
  'job_type?': type('string').describe('Localized job type label'),
  'message?': type('string | null').describe(
    'Worker message, or the completion timestamp when no worker message exists',
  ),
  'progress?': type('number.integer | null').describe(
    'Completed bulk tasks; null while queued and for non-bulk jobs',
  ),
  'results?': type(
    type(type(type(BrandUserMigrationJobResultSchema).array()).or('null')).or(
      UserMigrationExecutionResultSchema,
    ),
  )
    .or(BrandUserMigrationValidationResultSchema)
    .describe(
      'Bulk preview and execution jobs return arrays. Individual execution and\nvalidation jobs return a single object. Results are null before any result\nis available; a completed outer status does not imply every item succeeded.\n',
    ),
  status: "'queued' | 'working' | 'failed' | 'completed'",
  'total?': type('number.integer | null').describe(
    'Number of tasks for a bulk job; null for a non-bulk job',
  ),
  url: type('string').describe('URL to poll for progress and results'),
  '+': 'reject',
}).describe(
  'Job status for a user migration or brand-migration validation job. This\nmigration-specific view does not extend the shared schema used by unrelated\njobs. Poll the returned URL and inspect results as well as the outer status.\n',
)

export type UserMigrationJobStatusSchema = typeof UserMigrationJobStatusSchema.infer

export const AdHocUserMigrationResponseSchema = type({
  brand_user_migration: type({
    id: 'string',
    job_status: UserMigrationJobStatusSchema,
    migration_action: "'clone'",
    migration_id: 'null | null',
    source_user: BrandUserMigrationUserSchema,
    status: "'in_progress' | 'completed' | 'failed'",
    '+': 'reject',
  }).describe(
    'An asynchronous ad-hoc Clone, independent of a brand migration run.\nmigration_id is null and the recorded action remains clone. Normal\nacceptance is in_progress; because the row is reloaded after enqueue,\na fast worker may already have completed or failed it. The response\nincludes job_status instead of migrated_user regardless of this snapshot.\n',
  ),
})

export type AdHocUserMigrationResponseSchema = typeof AdHocUserMigrationResponseSchema.infer

export const AiAgentChannelCodedErrorSchema = type({ description: 'string', error: 'string' })

export type AiAgentChannelCodedErrorSchema = typeof AiAgentChannelCodedErrorSchema.infer

export const AiAgentChannelFailureSchema = type({
  error: type({ message: 'string', title: 'string' }),
})

export type AiAgentChannelFailureSchema = typeof AiAgentChannelFailureSchema.infer

export const AiAgentChannelObjectSchema = type({
  'channel_identifier?': type('string').describe(
    "Support address email, `<ticket_form_id>:<brand_id>` (using the channel's stored brand), or brand id.\nOmitted when a support address can no longer be resolved.\n",
  ),
  channel_type: type("'email_support_address' | 'email_web_form' | 'email_web_service'").describe(
    'Channel kind',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: type('string').describe('Channel ID'),
  service: type('string').describe('Owning AI Agent service'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: type('string').describe('API URL of the channel record'),
})

export type AiAgentChannelObjectSchema = typeof AiAgentChannelObjectSchema.infer

export const AiAgentChannelRecordInvalidErrorSchema = type({
  description: type('string').describe('Human-readable error message'),
  details: type({
    '[string]': type(type({ 'description?': 'string', 'error?': 'string' })).array(),
  }),
  error: type('string').describe('Error code'),
})

export type AiAgentChannelRecordInvalidErrorSchema =
  typeof AiAgentChannelRecordInvalidErrorSchema.infer

export const AiAgentChannelResponseSchema = type({ ai_agent_channel: AiAgentChannelObjectSchema })

export type AiAgentChannelResponseSchema = typeof AiAgentChannelResponseSchema.infer

export const AiAgentChannelsCollectionSchema = type({
  ai_agent_channels: type(AiAgentChannelObjectSchema).array().describe('AI agent channel records'),
  'count?': type('number.integer').describe('Number of records in this response'),
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
})

export type AiAgentChannelsCollectionSchema = typeof AiAgentChannelsCollectionSchema.infer

export const AiAgentChannelsResponseSchema = type(AiAgentChannelsCollectionSchema).and(
  CursorPaginationMetaSchema,
)

export type AiAgentChannelsResponseSchema = typeof AiAgentChannelsResponseSchema.infer

export const AiAgentChannelsWriteRequestSchema = type({
  ai_agent_channels: type(
    type(
      type({
        channel_identifier: type('string').describe(
          'Support address email for `email_support_address`.\n`<ticket_form_id>:<brand_id>` for `email_web_form`.\nBrand id for `email_web_service`.\n',
        ),
        channel_type: type(
          "'email_support_address' | 'email_web_form' | 'email_web_service'",
        ).describe('Channel kind'),
        'service?': type('string').describe(
          'Accepted but ignored. The owning service is always the authenticated system user; it cannot be set or changed through the payload.\n',
        ),
      }),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'Channel records to write or delete. An empty array, or more than 100 items, is rejected.',
    ),
})

export type AiAgentChannelsWriteRequestSchema = typeof AiAgentChannelsWriteRequestSchema.infer

export const AiAgentProfileCreateRequestSchema = type({
  ai_agent_profile: type({
    'avatar_upload_id?': type('string | null').describe(
      'Id of an avatar the caller already uploaded. This request does not accept a file.\nSend null or omit this field to create the profile without an avatar.\n',
    ),
    'name?': type('string | null').describe(
      'Display name of the AI agent profile. Send null to store no name.',
    ),
    'service?': type('string | null').describe(
      'Deprecated and ignored. The owning service is the authenticated system user.',
    ),
  })
    .narrow((data) => Object.keys(data).length >= 1)
    .describe(
      '`name` and `avatar_upload_id` are each optional. `service` is deprecated and ignored. At least one field must be present.\nSend null to store that field as null. Omit `avatar_upload_id` or send null to create the profile without an avatar.\nAn empty object is rejected.\n',
    ),
})

export type AiAgentProfileCreateRequestSchema = typeof AiAgentProfileCreateRequestSchema.infer

export const AiAgentProfileMessageErrorSchema = type({
  'error?': type({
    'message?': type('string').describe('Human-readable error message'),
    'title?': type('string').describe('Error title'),
  }),
})

export type AiAgentProfileMessageErrorSchema = typeof AiAgentProfileMessageErrorSchema.infer

export const AiAgentProfileNotFoundErrorSchema = type({
  'error?': type({
    'message?': type('string').describe('Human-readable error message'),
    'title?': type('string').describe('Error title'),
  }),
})

export type AiAgentProfileNotFoundErrorSchema = typeof AiAgentProfileNotFoundErrorSchema.infer

export const AiAgentProfileObjectSchema = type({
  'avatar_upload_id?': type('string | null').describe(
    'Id of an avatar the caller already uploaded. This API does not accept a file.\nWhen this is set, `avatar_url` is present. When it is omitted or blank, `avatar_url` is null.\n',
  ),
  'avatar_url?': type('string.url | null').describe(
    'URL that serves the profile avatar, `{account}/api/v2/avatar_images/{id}`.\n`{id}` is the profile id, not the upload id. Null when `avatar_upload_id` is blank.\n',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this profile was created'),
  'id?': type('string').describe('Id of the profile. Assigned when the profile is created.'),
  'name?': type('string | null').describe('Display name of the AI agent profile'),
  'service?': type('string | null').describe(
    'Name of the service that owns this profile. Set from the authenticated system user when the profile is created, and never changed afterwards.\nCallers only see profiles owned by their own service.\n',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this profile was last updated'),
  'url?': type('string.url').describe('The API URL of this AI agent profile'),
})

export type AiAgentProfileObjectSchema = typeof AiAgentProfileObjectSchema.infer

export const AiAgentProfileRecordInvalidErrorSchema = type({
  'description?': type('string').describe('Error summary'),
  'details?': type({
    '[string]': type(type({ 'description?': 'string', 'error?': 'string' })).array(),
  }).describe(
    'Validation messages keyed by attribute. Each entry has a description and an error code.\nThe profile model requires an account. The controller sets the account from the request, so `details` is empty when save or update fails without attribute errors.\n',
  ),
  'error?': type('string').describe('Error code'),
})

export type AiAgentProfileRecordInvalidErrorSchema =
  typeof AiAgentProfileRecordInvalidErrorSchema.infer

export const AiAgentProfileRequestErrorSchema = type({
  'description?': type('string').describe('Human-readable error message'),
  'error?': type('string').describe('Error code'),
})

export type AiAgentProfileRequestErrorSchema = typeof AiAgentProfileRequestErrorSchema.infer

export const AiAgentProfileResponseSchema = type({
  'ai_agent_profile?': AiAgentProfileObjectSchema,
})

export type AiAgentProfileResponseSchema = typeof AiAgentProfileResponseSchema.infer

export const AiAgentProfileUpdateRequestSchema = type({
  ai_agent_profile: type({
    'avatar_upload_id?': type('string | null').describe(
      'Id of an avatar the caller already uploaded. This request does not accept a file.\nOmit it to leave the current upload id. Send null to remove the avatar.\n',
    ),
    'name?': type('string | null').describe(
      'Display name of the AI agent profile. Omit it to leave the current name. Send null to clear it.',
    ),
    'service?': type('string | null').describe(
      'Deprecated and ignored. The owning service is the authenticated system user. The stored service is never changed by an update.',
    ),
  })
    .narrow((data) => Object.keys(data).length >= 1)
    .describe(
      'Omitted `name` and `avatar_upload_id` values stay as they are. `service` is deprecated and ignored.\nSend null to clear a field. Send a new `avatar_upload_id` to replace the stored upload id, or null to remove the avatar.\nAt least one field must be present. An empty object is rejected.\n',
    ),
})

export type AiAgentProfileUpdateRequestSchema = typeof AiAgentProfileUpdateRequestSchema.infer

export const AiAgentProfilesResponseSchema = type({
  ai_agent_profiles: type(AiAgentProfileObjectSchema)
    .array()
    .describe('AI agent profiles for this page'),
  links: type({ next: 'string | null', prev: 'string | null' }),
  meta: type({
    after_cursor: 'string | null',
    before_cursor: 'string | null',
    'has_after?': type('boolean | null').describe(
      'Present when `include_boundary_indicators` is true. True when another page exists after this one.',
    ),
    'has_before?': type('boolean | null').describe(
      'Present when `include_boundary_indicators` is true. True when another page exists before this one.',
    ),
    has_more: 'boolean',
    'item_cursors?': type('string[]').describe(
      'Present when `include_item_cursors` is true. One cursor for each profile on the page.',
    ),
  }),
})

export type AiAgentProfilesResponseSchema = typeof AiAgentProfilesResponseSchema.infer

export const ApiTokenErrorResponseSchema = type({
  'error?': type({ 'message?': 'string', 'title?': 'string' }),
})

export type ApiTokenErrorResponseSchema = typeof ApiTokenErrorResponseSchema.infer

export const ApiTokenObjectSchema = type({
  'active?': type('boolean').describe(
    'If false, the token is inactive and cannot be used to authenticate API requests',
  ),
  'assigned_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the agent or admin the token is assigned to. Only present when the token\nwas created with a `user_id`.\n',
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the token was created'),
  'description?': type('string | null').describe(
    'The description of the token that displays in Admin Center',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'last_used?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The time the token was last used to authenticate a request. Null if the token has never been used',
    ),
  'token?': type('string').describe(
    'The full, unencrypted token value. For security reasons, this is only ever returned once,\nin the response to the request that created the token. Store this value securely — it\ncannot be retrieved again. On all other requests, `visible_token` is returned instead.\n',
  ),
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The time of the last update of the token. Null for legacy tokens that have never been updated',
    ),
  'user_email?': type('string').describe(
    'The email address of the agent who created the token. Only included when\n`include_users=true` is passed as a query parameter.\n',
  ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the agent who created the token. Only included when `include_users=true` is\npassed as a query parameter.\n',
    ),
  'user_name?': type('string').describe(
    'The name of the agent who created the token. Only included when `include_users=true` is\npassed as a query parameter.\n',
  ),
  'visible_token?': type('string').describe(
    'The first 8 characters of the token, truncated for display purposes. Returned instead of\n`token` on every request except the one that created the token.\n',
  ),
})

export type ApiTokenObjectSchema = typeof ApiTokenObjectSchema.infer

export const ApiTokenResponseSchema = type({ 'api_token?': ApiTokenObjectSchema })

export type ApiTokenResponseSchema = typeof ApiTokenResponseSchema.infer

export const ApiTokenValidationErrorResponseSchema = type({
  'description?': 'string',
  'details?': type({ '[string]': type(type({ 'description?': 'string' })).array() }),
  'error?': 'string',
})

export type ApiTokenValidationErrorResponseSchema =
  typeof ApiTokenValidationErrorResponseSchema.infer

export const ApiTokensResponseSchema = type({
  'api_tokens?': type(ApiTokenObjectSchema).array(),
  'count?': type('number.integer').describe('The total record count'),
  'next_page?': type('string | null').describe('The URL of the next page, if any'),
  'previous_page?': type('string | null').describe('The URL of the previous page, if any'),
})

export type ApiTokensResponseSchema = typeof ApiTokensResponseSchema.infer

export const ApprovalClarificationFlowMessagesShowResponseSchema = type({
  'approval_request_id?': type('string').describe(
    'The id of the approval request this thread belongs to',
  ),
  'clarification_flow_messages?': type(
    type({
      'author?': type(
        type({
          'avatar?': type('string | null').describe("URL of the author's avatar"),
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
            .describe('Unique identifier for the author'),
          'name?': type('string | null').describe('Name of the author'),
          'role?': type('string | null').describe(
            'Role of the author (for example, agent or end_user)',
          ),
        }),
      ).or('null'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the message was created'),
      'id?': type('string').describe('Unique identifier for the message'),
      'message?': type('string').describe('The content of the message'),
      'via?': type("'API' | 'EMAIL' | 'MSTEAMS' | 'SLACK' | 'SUPPORT'").describe(
        'The channel the message was sent through',
      ),
    }),
  )
    .array()
    .describe('The messages exchanged in the clarification flow thread, oldest first'),
}).describe('Response for showing the clarification flow thread for an approval request')

export type ApprovalClarificationFlowMessagesShowResponseSchema =
  typeof ApprovalClarificationFlowMessagesShowResponseSchema.infer

export const ApprovalRequestCreateRequestSchema = type({
  'approval_attachment_tokens?': type('string[]').describe(
    'Optional. Staged upload tokens returned when uploading files for the approval request.\nEach token is consumed once to attach its staged file to the approval request at\ncreation time. Maximum five tokens, matching the attachments limit.\n',
  ),
  'approval_requests?': type(
    type(
      type({
        'assignee_group_id?': type(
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
          .describe('The id of the group assigned to review and approve the request'),
        'assignee_user_id?': type(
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
          .describe('The id of the user assigned to review and approve the request'),
      }),
    ).array(),
  )
    .or('null')
    .describe(
      "Parallel approval requests only. One entry per approval request to create, up to five. Each entry must\nspecify exactly one of `assignee_user_id` or `assignee_group_id`.  Can't be used with a top-level `assignee_user_id` or `assignee_group_id`.\n",
    ),
  'assignee_group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "Single approval request only. The id of the group assigned to review and approve the request. Can't be used with an `approval_requests` array.",
    ),
  'assignee_user_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "Single approval request only. The id of the user assigned to review and approve the request. Can't be used with an `approval_requests` array.",
    ),
  message: type('string').describe(
    'Details and context for the approval request. Shared by all approval requests created in the call.',
  ),
  'metadata?': type(
    type({
      'callback_info?': type(type({ 'token?': 'string | null' })).or('null'),
      'workflow_id?': type('string | null').describe(
        'The id of the workflow that triggered the request, if any',
      ),
    }),
  )
    .or('null')
    .describe('Optional metadata used to determine the origination of the approval request'),
  subject: type('string').describe(
    'Subject line for the approval request. Shared by all approval requests created in the call.',
  ),
  ticket_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the ticket the approval request was added to'),
}).describe(
  'Request body for approval requests. Two mutually exclusive shapes are supported:\n\n* **Single**: Specify a top-level `assignee_user_id` or `assignee_group_id` to create one approval request with a specified `subject` and `message`. \n* **Parallel**: Specify an `approval_requests` array instead of a top-level assignee value. This creates multiple approval requests under a single workflow instance. All approval requests in the array share the same `subject` and `message`.\n',
)

export type ApprovalRequestCreateRequestSchema = typeof ApprovalRequestCreateRequestSchema.infer

export const ApprovalRequestObjectSchema = type({
  'approval_workflow_instance_id?': type('string').describe(
    'Unique identifier (ULID) of the parent workflow instance. Approval requests created together as a parallel group share the same value.',
  ),
  'assignee_group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The id of the group assigned to review the request'),
  'assignee_user_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The id of the user assigned to respond to the request. Also referred to as the `approver`',
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO 8601 formatted date-time when the approval request was created'),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the user who created the approval request'),
  'id?': type('string').describe('Unique identifier for the approval request (ULID format)'),
  'message?': type('string').describe('Details and context for the approval request'),
  'origination_type?': type(
    "'API_ORIGINATION' | 'UI_ORIGINATION' | 'TRIGGER_ORIGINATION' | 'DATA_IMPORTER_ORIGINATION' | 'TEMPLATE_ORIGINATION' | 'ACTION_FLOW_ORIGINATION' | 'UNKNOWN_ORIGINATION' | null",
  ).describe('How the approval request was created'),
  'status?': type('string').describe('Current status of the approval request'),
  'subject?': type('string').describe('Subject line for the approval request'),
  'ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the ticket this approval request is attached to'),
})

export type ApprovalRequestObjectSchema = typeof ApprovalRequestObjectSchema.infer

export const ApprovalRequestCreateResponseSchema = type({
  'approval_request?': type(ApprovalRequestObjectSchema)
    .or('null')
    .describe('The created approval request. Present for single requests.'),
  'approval_requests?': type(type(ApprovalRequestObjectSchema).array())
    .or('null')
    .describe('The created approval requests. Present for parallel requests.'),
  '+': 'reject',
}).describe(
  'Response returned when creating approval requests. A single request returns\nthe created approval request under the `approval_request` key. A parallel\nrequest returns an array of the created approval requests under the\n`approval_requests` key. Exactly one of these keys is present. Every approval request in a parallel approvals array shares the same\n`approval_workflow_instance_id`.\n',
)

export type ApprovalRequestCreateResponseSchema = typeof ApprovalRequestCreateResponseSchema.infer

export const ApprovalRequestErrorSchema = type({
  code: type('string').describe('Error code identifying the type of error'),
  title: type('string').describe('Human-readable error message'),
})

export type ApprovalRequestErrorSchema = typeof ApprovalRequestErrorSchema.infer

export const ApprovalRequestErrorsSchema = type({
  'errors?': type(ApprovalRequestErrorSchema).array(),
})

export type ApprovalRequestErrorsSchema = typeof ApprovalRequestErrorsSchema.infer

export const ApprovalRequestShowResponseSchema = type({
  'approval_request?': type({
    'approval_workflow_instance_id?': type('string | null').describe(
      'The ULID of the approval workflow instance this approval request belongs to. Present when the account has parallel approvals enabled',
    ),
    'assignee_group?': type(
      type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier for the assigned group'),
        'name?': type('string').describe('Name of the assigned group'),
      }),
    ).or('null'),
    'assignee_user?': type(
      type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier for the assigned user'),
        'name?': type('string').describe('Name of the assigned user'),
        'photo?': type(
          type({ 'content_url?': type('string').describe("URL of the assigned user's photo") }),
        ).or('null'),
      }),
    ).or('null'),
    'clarification_flow_messages?': type(
      type({
        'author?': type({
          'avatar?': type('string').describe("URL for the author's avatar"),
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
            .describe('Unique identifier for the message author'),
          'name?': type('string | null').describe('Name of the message author'),
          'role?': type('string | null').describe('Role of the message author'),
        }),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the message was created'),
        'id?': type('string').describe('Unique identifier for the message'),
        'message?': type('string').describe('The message content'),
      }),
    )
      .array()
      .describe(
        'List of clarification messages exchanged on this approval request. Present when the account has the clarification flow feature enabled',
      ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time the approval request was created'),
    'created_by_user?': type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier for the user who created the approval request'),
      'name?': type('string').describe('Name of the user who created the approval request'),
      'photo?': type(
        type({ 'content_url?': type('string').describe("URL of the creating user's photo") }),
      ).or('null'),
    }),
    'decided_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The time when the approval request was responded to'),
    'decisions?': type(
      type({
        'decided_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time when the response was made'),
        'decided_by_user?': type(
          type({
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Unique identifier for the user who responded'),
            'name?': type('string').describe('Name of the user who responded'),
            'photo?': type(
              type({
                'content_url?': type('string').describe("URL of the responding user's photo"),
              }),
            ).or('null'),
          }),
        ).or('null'),
        'decision_notes?': type('string | null').describe('Notes provided with the decision'),
        'origination_type?': type(
          "'UI_ORIGINATION' | 'API_ORIGINATION' | 'SLACK_ORIGINATION' | 'ACTION_FLOW_ORIGINATION' | 'UNKNOWN_ORIGINATION' | null",
        ).describe(
          'Source where the decision was made. Present when Slack approval notifications are enabled',
        ),
        'status?': type('string').describe(
          'The decision status. Allowed values: "approved", "rejected", or "clarification_requested"',
        ),
      }),
    )
      .array()
      .describe('List of responses made on this approval request'),
    'id?': type('string').describe('Unique identifier for the approval request (ULID format)'),
    'message?': type('string').describe('Details and context for the approval request'),
    'origination_type?': type(
      "'API_ORIGINATION' | 'UI_ORIGINATION' | 'TRIGGER_ORIGINATION' | 'DATA_IMPORTER_ORIGINATION' | 'TEMPLATE_ORIGINATION' | 'ACTION_FLOW_ORIGINATION' | 'UNKNOWN_ORIGINATION' | null",
    ).describe('Source where the approval request originated from'),
    'status?': type('string').describe(
      'Current status of the approval request (active, approved, rejected, withdrawn)',
    ),
    'subject?': type('string').describe('Subject line for the approval request'),
    'ticket_details?': type({
      'custom_fields?': type(type({})).array(),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'priority?': 'string | null',
      'requester?': type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': 'string',
      }),
      'status?': 'string',
    }).describe(
      'The ticket associated with this approval request, presented the same way as the ticket request API',
    ),
    'withdrawn_reason?': type('string | null').describe(
      'Reason provided when the approval request was withdrawn',
    ),
  }),
}).describe(
  'Response for showing a single approval request nested under its approval workflow instance',
)

export type ApprovalRequestShowResponseSchema = typeof ApprovalRequestShowResponseSchema.infer

export const ApprovalRequestSimpleResponseSchema = type({
  approval_request: ApprovalRequestObjectSchema,
  '+': 'reject',
})

export type ApprovalRequestSimpleResponseSchema = typeof ApprovalRequestSimpleResponseSchema.infer

export const ApprovalRequestsListResponseSchema = type({
  'approval_requests?': type(
    type({
      'approval_workflow_instance_id?': type('string').describe(
        'Unique identifier (ULID) of the parent workflow instance. Parallel approval requests share the same ULID.',
      ),
      'assignee_group?': type(
        type({
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unique identifier for the assigned group'),
          'name?': type('string').describe('Name of the assigned group'),
        }),
      ).or('null'),
      'assignee_user?': type(
        type({
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unique identifier for the assigned user'),
          'name?': type('string').describe('Name of the assigned user'),
        }),
      ).or('null'),
      'clarification_flow_messages?': type(
        type({
          'author?': type({
            'avatar?': type('string').describe("URL for the author's avatar"),
            'email?': type('string').describe('Email of the message author'),
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Unique identifier for the message author'),
            'name?': type('string').describe('Name of the message author'),
            'role?': type('string').describe('Role of the message author'),
          }),
          'created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the message was created'),
          'id?': type('string').describe('Unique identifier for the message'),
          'message?': type('string').describe('The message content'),
        }),
      )
        .array()
        .describe('List of clarification messages exchanged on this approval request'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the approval request was created'),
      'created_by_user?': type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier for the user who created the approval request'),
        'name?': type('string').describe('Name of the user who created the approval request'),
        'photo?': type({ 'content_url?': type('string').describe("URL for the user's photo") }),
      }),
      'decided_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time when the approval request was responded to'),
      'decisions?': type(
        type({
          'decided_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time when the response was made'),
          'decided_by_user?': type(
            type({
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Unique identifier for the user who responded'),
              'name?': type('string').describe('Name of the user who responded'),
              'photo?': type({
                'content_url?': type('string').describe("URL for the user's photo"),
              }),
            }),
          ).or('null'),
          'decision_notes?': type('string | null').describe('Notes provided with the decision'),
          'origination_type?': type(
            "'UI_ORIGINATION' | 'API_ORIGINATION' | 'SLACK_ORIGINATION' | 'ACTION_FLOW_ORIGINATION' | 'UNKNOWN_ORIGINATION' | null",
          ).describe('Source where the response was made'),
          'status?': type('string').describe(
            'The decision status. Allowed values: "approved", "rejected", or "clarification_requested"',
          ),
        }),
      )
        .array()
        .describe('List of responses made on this approval request'),
      'deeplink?': type('string | null').describe(
        "The approval request's agent-facing or Help Center decision page, depending on who\nit's assigned to. Only present when the request included `include=deeplinks` and the\naccount has the `approvals_api_parity` feature enabled.\n",
      ),
      'id?': type('string').describe('Unique identifier for the approval request'),
      'message?': type('string').describe('Details for the approval request'),
      'origination_type?': type(
        "'API_ORIGINATION' | 'UI_ORIGINATION' | 'TRIGGER_ORIGINATION' | 'DATA_IMPORTER_ORIGINATION' | 'TEMPLATE_ORIGINATION' | 'ACTION_FLOW_ORIGINATION' | 'UNKNOWN_ORIGINATION' | null",
      ).describe('Source where the approval request originated from'),
      'status?': type('string').describe(
        'Current status of the approval request (active, approved, rejected, withdrawn)',
      ),
      'subject?': type('string').describe('Subject for the approval request'),
      'ticket_id?': type(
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
        .describe('The id of the ticket associated with this approval request'),
      'withdrawn_reason?': type('string | null').describe(
        'Reason provided when the approval request was withdrawn',
      ),
    }),
  ).array(),
  'links?': type({
    'next?': type('string | null').describe('Link to the next page of results'),
    'prev?': type('string | null').describe('Link to the previous page of results'),
  }).describe('Links for navigation'),
  'meta?': type({
    'after_cursor?': type('string | null').describe('Cursor for fetching the next page of results'),
    'before_cursor?': type('string | null').describe(
      'Cursor for fetching the previous page of results',
    ),
    'has_more?': type('boolean').describe('Indicates if there are more results available'),
  }).describe('Metadata about the response'),
}).describe('Response for listing approval requests with cursor pagination')

export type ApprovalRequestsListResponseSchema = typeof ApprovalRequestsListResponseSchema.infer

export const ApprovalRequestsParallelResponseSchema = type({
  approval_requests: type(ApprovalRequestObjectSchema).array(),
  '+': 'reject',
}).describe(
  'Response returned when creating parallel approval requests. Every\napproval request in the array shares the same `approval_workflow_instance_id`.\n',
)

export type ApprovalRequestsParallelResponseSchema =
  typeof ApprovalRequestsParallelResponseSchema.infer

export const ApprovalWorkflowInstanceWithdrawResponseSchema = type({
  'approval_requests?': type(
    type({
      'approval_workflow_instance_id?': type('string | null').describe(
        'The id of the approval workflow instance this approval request belongs to. Present when the account has parallel approvals enabled',
      ),
      'assignee_group?': type(
        type({
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unique identifier for the assigned group'),
          'name?': type('string').describe('Name of the assigned group'),
        }),
      ).or('null'),
      'assignee_user?': type(
        type({
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unique identifier for the assigned user'),
          'name?': type('string').describe('Name of the assigned user'),
        }),
      ).or('null'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the approval request was created'),
      'created_by_user?': type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier for the user who created the approval request'),
        'name?': type('string').describe('Name of the user who created the approval request'),
        'photo?': type(
          type({ 'content_url?': type('string').describe("URL of the creating user's photo") }),
        ).or('null'),
      }),
      'decided_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time when the approval request was responded to'),
      'decisions?': type(
        type({
          'decided_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time when the response was made'),
          'decided_by_user?': type(
            type({
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Unique identifier for the user who responded'),
              'name?': type('string').describe('Name of the user who responded'),
              'photo?': type(
                type({
                  'content_url?': type('string').describe("URL of the responding user's photo"),
                }),
              ).or('null'),
            }),
          ).or('null'),
          'decision_notes?': type('string | null').describe('Notes provided with the decision'),
          'origination_type?': type(
            "'UI_ORIGINATION' | 'API_ORIGINATION' | 'SLACK_ORIGINATION' | 'ACTION_FLOW_ORIGINATION' | 'UNKNOWN_ORIGINATION' | null",
          ).describe(
            'Source where the decision was made. Present when Slack approval notifications are enabled',
          ),
          'status?': type('string').describe(
            'The decision status. Allowed values: "approved", "rejected", or "clarification_requested"',
          ),
        }),
      )
        .array()
        .describe('List of responses made on this approval request before it was withdrawn'),
      'id?': type('string').describe('Unique identifier for the approval request'),
      'message?': type('string').describe('Details and context for the approval request'),
      'origination_type?': type(
        "'API_ORIGINATION' | 'UI_ORIGINATION' | 'TRIGGER_ORIGINATION' | 'DATA_IMPORTER_ORIGINATION' | 'TEMPLATE_ORIGINATION' | 'ACTION_FLOW_ORIGINATION' | 'UNKNOWN_ORIGINATION' | null",
      ).describe('Source where the approval request originated from'),
      'status?': type('string').describe(
        'Current status of the approval request. Always `withdrawn` in this response',
      ),
      'subject?': type('string').describe('Subject line for the approval request'),
      'ticket_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The id of the ticket this approval request is attached to'),
      'withdrawn_reason?': type('string | null').describe(
        'Reason provided when the approval request was withdrawn',
      ),
    }),
  )
    .array()
    .describe('The approval requests that were withdrawn as part of this workflow instance'),
}).describe('Response for withdrawing an approval workflow instance')

export type ApprovalWorkflowInstanceWithdrawResponseSchema =
  typeof ApprovalWorkflowInstanceWithdrawResponseSchema.infer

export const AssigneeFieldAssignableAgentObjectSchema = type({
  'avatar_url?': type('string | null').describe("URL of Agent's avatar"),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Agent Support ID'),
  'name?': type('string').describe('Name of the agent'),
})

export type AssigneeFieldAssignableAgentObjectSchema =
  typeof AssigneeFieldAssignableAgentObjectSchema.infer

export const AssigneeFieldAssignableGroupAgentsResponseSchema = type({
  'agents?': type(AssigneeFieldAssignableAgentObjectSchema).array(),
  'count?': type('number.integer').describe('Number of agents listed in `agents` property.'),
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
})

export type AssigneeFieldAssignableGroupAgentsResponseSchema =
  typeof AssigneeFieldAssignableGroupAgentsResponseSchema.infer

export const AssigneeFieldAssignableGroupObjectSchema = type({
  'description?': type('string').describe('Description of the group'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Group ID'),
  'name?': type('string').describe('Name of the group'),
})

export type AssigneeFieldAssignableGroupObjectSchema =
  typeof AssigneeFieldAssignableGroupObjectSchema.infer

export const AssigneeFieldAssignableSearchAgentObjectSchema = type({
  'group?': type('string').describe("Name of the agent's group"),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Agent's Group ID"),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Agent ID'),
  'name?': type('string').describe('Name of the agent'),
  'photo_url?': type('string | null').describe('URL of Avatar'),
})

export type AssigneeFieldAssignableSearchAgentObjectSchema =
  typeof AssigneeFieldAssignableSearchAgentObjectSchema.infer

export const AssigneeFieldAssignableSearchGroupObjectSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Group ID'),
  'name?': type('string').describe('Name of the group'),
})

export type AssigneeFieldAssignableSearchGroupObjectSchema =
  typeof AssigneeFieldAssignableSearchGroupObjectSchema.infer

export const AssigneeFieldAssignableGroupsAndAgentsSearchResponseSchema = type({
  'agents?': type(AssigneeFieldAssignableSearchAgentObjectSchema).array(),
  'count?': type('number.integer').describe('Number of agents + groups listed from search result.'),
  'groups?': type(AssigneeFieldAssignableSearchGroupObjectSchema).array(),
})

export type AssigneeFieldAssignableGroupsAndAgentsSearchResponseSchema =
  typeof AssigneeFieldAssignableGroupsAndAgentsSearchResponseSchema.infer

export const AssigneeFieldAssignableGroupsResponseSchema = type({
  'count?': type('number.integer').describe('Number of groups listed in `groups` property.'),
  'groups?': type(AssigneeFieldAssignableGroupObjectSchema).array(),
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
})

export type AssigneeFieldAssignableGroupsResponseSchema =
  typeof AssigneeFieldAssignableGroupsResponseSchema.infer

export const AttachmentBaseObjectSchema = type({
  'content_type?': type('string').describe(
    'The content type of the image. Example value: "image/png"',
  ),
  'content_url?': type('string').describe(
    'A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/)',
  ),
  'deleted?': type('boolean').describe('If true, the attachment has been deleted'),
  'file_name?': type('string').describe('The name of the image file'),
  'height?': type('number.integer | null').describe(
    'The height of the image file in pixels. If height is unknown, returns null',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'inline?': type('boolean').describe(
    "If true, the attachment is excluded from the attachment list and the attachment's URL\ncan be referenced within the comment of a ticket. Default is false\n",
  ),
  'malware_access_override?': type('boolean').describe(
    "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment.",
  ),
  'malware_scan_result?': type('string').describe(
    'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned"',
  ),
  'mapped_content_url?': type('string').describe(
    'The URL the attachment image file has been mapped to',
  ),
  'size?': type('number.integer').describe('The size of the image file in bytes'),
  'url?': type('string').describe('A URL to access the attachment details'),
  'width?': type('number.integer | null').describe(
    'The width of the image file in pixels. If width is unknown, returns null',
  ),
})

export type AttachmentBaseObjectSchema = typeof AttachmentBaseObjectSchema.infer

export const AttachmentThumbnailsSchema = type({
  'thumbnails?': type(AttachmentBaseObjectSchema)
    .array()
    .describe('An array of attachment objects. Note that photo thumbnails do not have thumbnails'),
})

export type AttachmentThumbnailsSchema = typeof AttachmentThumbnailsSchema.infer

export const AttachmentObjectSchema = type(AttachmentBaseObjectSchema)
  .and(AttachmentThumbnailsSchema)
  .describe(
    'A file represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object',
  )

export type AttachmentObjectSchema = typeof AttachmentObjectSchema.infer

export const AttachmentResponseSchema = type({ 'attachment?': AttachmentObjectSchema })

export type AttachmentResponseSchema = typeof AttachmentResponseSchema.infer

export const AttachmentUpdateInputSchema = type({
  'malware_access_override?': type('boolean').describe(
    'If true, allows access to attachments with detected malware.',
  ),
})

export type AttachmentUpdateInputSchema = typeof AttachmentUpdateInputSchema.infer

export const AttachmentUpdateRequestSchema = type({ 'attachment?': AttachmentUpdateInputSchema })

export type AttachmentUpdateRequestSchema = typeof AttachmentUpdateRequestSchema.infer

export const AttachmentUploadResponseSchema = type({
  'upload?': type({
    'attachment?': AttachmentObjectSchema,
    'attachments?': type(AttachmentObjectSchema).array(),
    'token?': type('string').describe('Token for subsequent request'),
  }),
})

export type AttachmentUploadResponseSchema = typeof AttachmentUploadResponseSchema.infer

export const AuditLogObjectSchema = type({
  'action?': type('string').describe(
    'Type of change made. Possible values are "create", "destroy", "exported", "login", and "update"\n',
  ),
  'action_label?': type('string').describe('Localized string of action field'),
  'actor_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('id of the user or system that initiated the change'),
  'actor_name?': type('string').describe('Name of the user or system that initiated the change'),
  'change_description?': type('string').describe('The description of the change that occurred'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the audit got created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id automatically assigned upon creation'),
  'ip_address?': type('string').describe('The IP address of the user doing the audit'),
  'source_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the item being audited'),
  'source_label?': type('string').describe('The name of the item being audited'),
  'source_type?': type('string').describe(
    'Item type being audited. Typically describes the system where the change\nwas initiated. Possible values vary based on your account\'s Zendesk\nproducts and activity. Common values include "apitoken", "rule", "ticket",\n"user", and "zendesk/app_market/app". The "rule" value is used for\n[automations](https://support.zendesk.com/hc/en-us/articles/4408832701850),\n[macros](https://support.zendesk.com/hc/en-us/articles/4408844187034),\n[triggers](https://support.zendesk.com/hc/en-us/articles/4408822236058),\n[views](https://support.zendesk.com/hc/en-us/articles/4408888828570),\nand other automated business rules\n',
  ),
  'url?': type('string').describe('The URL to access the audit log'),
})

export type AuditLogObjectSchema = typeof AuditLogObjectSchema.infer

export const AuditLogResponseSchema = type({ 'audit_log?': AuditLogObjectSchema })

export type AuditLogResponseSchema = typeof AuditLogResponseSchema.infer

export const AuditLogsResponseSchema = type({ 'audit_logs?': type(AuditLogObjectSchema).array() })

export type AuditLogsResponseSchema = typeof AuditLogsResponseSchema.infer

export const ViaObjectSchema = type({
  'channel?': type('string | number.integer').describe(
    'This tells you how the ticket or event was created. Examples: "web", "mobile", "rule", "system".\nMay be a string name or an integer channel ID.\n',
  ),
  'source?': type({
    'from?': type({
      'address?': 'string | null',
      'id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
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
)

export type ViaObjectSchema = typeof ViaObjectSchema.infer

export const AuditObjectSchema = type({
  'author_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'events?': type(
    type({
      'body?': 'string',
      'field_name?': 'string',
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'type?': 'string',
      'value?': 'string | number.integer',
    }),
  ).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'metadata?': type({}),
  'ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'via?': ViaObjectSchema,
})

export type AuditObjectSchema = typeof AuditObjectSchema.infer

export const AuthorObjectSchema = type({
  'email?': type('string').describe('The author email'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The author id'),
  'name?': type('string').describe('The author name'),
})

export type AuthorObjectSchema = typeof AuthorObjectSchema.infer

export const AutomationActionInputSchema = type({
  'field?': type('string').describe('The name of a ticket field to modify'),
  'value?': type(type('string').or('number.integer'))
    .or(type('string | number.integer').array())
    .describe(
      'The new value of the field. Some actions, such as `notification_user`, take an array of values',
    ),
})

export type AutomationActionInputSchema = typeof AutomationActionInputSchema.infer

export const AutomationBulkUpdateItemSchema = type({
  'active?': type('boolean | null').describe(
    'The active status of the automation (true or false). `null` is accepted and leaves the stored value unchanged',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the automation to update'),
  'position?': type('number.integer | null').describe(
    'The new position of the automation. `null` is accepted and leaves the stored position unchanged',
  ),
})

export type AutomationBulkUpdateItemSchema = typeof AutomationBulkUpdateItemSchema.infer

export const ConditionObjectSchema = type({
  'field?': type('string').describe('The name of a ticket field'),
  'operator?': type('string').describe('A comparison operator'),
  'value?': type('string').describe('The value of a ticket field'),
})

export type ConditionObjectSchema = typeof ConditionObjectSchema.infer

export const ConditionsObjectSchema = type({
  'all?': type(ConditionObjectSchema)
    .array()
    .describe('Logical AND. Tickets must fulfill all of the conditions to be considered matching'),
  'any?': type(ConditionObjectSchema)
    .array()
    .describe('Logical OR. Tickets may satisfy any of the conditions to be considered matching'),
}).describe(
  'An object that describes the conditions under which the automation will execute. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)',
)

export type ConditionsObjectSchema = typeof ConditionsObjectSchema.infer

export const AutomationInputSchema = type({
  'actions?': type(type(AutomationActionInputSchema).array())
    .or('null')
    .describe(
      'An object describing what the automation will do. See [Actions reference](/documentation/ticketing/reference-guides/actions-reference).\n`null` is accepted and treated as omitted\n',
    ),
  'active?': type('boolean | null').describe(
    'Whether the automation is active. Defaults to `true`. `null` is accepted and treated as omitted',
  ),
  'all?': type(type(ConditionObjectSchema).array())
    .or('null')
    .describe(
      'Logical AND conditions. Accepted as a top-level alternative to `conditions.all`.\nThe automation must have at least one time-based condition and at least one condition\nthat checks `status`, `type`, `group_id`, `assignee_id`, or `requester_id`.\n`null` is accepted and treated as omitted\n',
    ),
  'any?': type(type(ConditionObjectSchema).array())
    .or('null')
    .describe(
      'Logical OR conditions. Accepted as a top-level alternative to `conditions.any`.\n`null` is accepted and treated as omitted\n',
    ),
  'conditions?': type(ConditionsObjectSchema)
    .or(type(type({})).or('null'))
    .describe(
      '`null` is accepted and treated as omitted. A `null` *inside* the object is not the same thing:\n`conditions.all` and `conditions.any` are folded into the top-level fields as\n`rule_params[:all] ||= conditions[:all] || []`, so a nested `null` becomes an empty condition\nset rather than being discarded\n',
    ),
  'position?': type('number.integer | null').describe(
    'The position of the automation, which specifies the order it will be executed in.\n`null` is accepted and treated as omitted, placing the automation last\n',
  ),
  'restriction?': type(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The numeric ID of the group or user'),
      'type?': type('string').describe('Allowed values are Account, Group, or User'),
      '+': 'delete',
    }),
  )
    .or('null')
    .describe(
      'Who owns this automation. Set to `null` for the whole account. Not returned when reading an automation',
    ),
  title: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title of the automation'),
}).describe('The writable attributes accepted when creating an automation')

export type AutomationInputSchema = typeof AutomationInputSchema.infer

export const AutomationObjectSchema = type({
  'actions?': type(ActionObjectSchema)
    .array()
    .describe(
      'An object describing what the automation will do. See [Actions reference](/documentation/ticketing/reference-guides/actions-reference)',
    ),
  'active?': type('boolean').describe('Whether the automation is active'),
  'conditions?': ConditionsObjectSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the automation was created'),
  'default?': type('boolean').describe('If true, the automation is a default automation'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'position?': type('number.integer').describe(
    'The position of the automation which specifies the order it will be executed',
  ),
  'raw_title?': type('string').describe('The raw title of the automation'),
  'title?': type('string').describe('The title of the automation'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the automation'),
})

export type AutomationObjectSchema = typeof AutomationObjectSchema.infer

export const AutomationRequestSchema = type({ automation: AutomationInputSchema })

export type AutomationRequestSchema = typeof AutomationRequestSchema.infer

export const AutomationResponseSchema = type({ 'automation?': AutomationObjectSchema })

export type AutomationResponseSchema = typeof AutomationResponseSchema.infer

export const AutomationUpdateInputSchema = type({
  'actions?': type(type(AutomationActionInputSchema).array())
    .or('null')
    .describe(
      'An object describing what the automation will do. See [Actions reference](/documentation/ticketing/reference-guides/actions-reference).\n`null` leaves the stored actions unchanged. An empty array `[]` is not the same thing: it\nbuilds an empty definition, which is rejected with a 422\n',
    ),
  'active?': type('boolean | null').describe(
    'Whether the automation is active. `null` is accepted and leaves the stored value unchanged',
  ),
  'all?': type(type(ConditionObjectSchema).array())
    .or('null')
    .describe(
      'Logical AND conditions. Accepted as a top-level alternative to `conditions.all`.\nThe automation must have at least one time-based condition and at least one condition\nthat checks `status`, `type`, `group_id`, `assignee_id`, or `requester_id`.\n`null` leaves the stored conditions unchanged. An empty array `[]` is not the same thing: it\nbuilds an empty definition, which is rejected with a 422\n',
    ),
  'any?': type(type(ConditionObjectSchema).array())
    .or('null')
    .describe(
      'Logical OR conditions. Accepted as a top-level alternative to `conditions.any`.\n`null` leaves the stored conditions unchanged. An empty array `[]` is not the same thing: it\nbuilds an empty definition, which is rejected with a 422\n',
    ),
  'conditions?': type(ConditionsObjectSchema)
    .or(type(type({})).or('null'))
    .describe(
      '`null` leaves the stored conditions unchanged. An empty object `{}` is not the same thing: it\nbuilds an empty definition, which is rejected with a 422. Neither is a `null` *inside* the\nobject: `conditions.all` and `conditions.any` are folded into the top-level fields as\n`rule_params[:all] ||= conditions[:all] || []`, so a nested `null` becomes an empty condition\nset instead of being discarded, and an automation whose conditions are all cleared this way is\nrejected with the same 422\n',
    ),
  'position?': type('number.integer').describe(
    'The position of the automation, which specifies the order it will be executed in',
  ),
  'restriction?': type(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The numeric ID of the group or user'),
      'type?': type('string').describe('Allowed values are Account, Group, or User'),
      '+': 'delete',
    }),
  )
    .or('null')
    .describe(
      'Who owns this automation. Set to `null` for the whole account. Not returned when reading an automation',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title of the automation'),
}).describe(
  'Only the supplied properties are updated. Updating `conditions` or `actions` replaces both arrays in full',
)

export type AutomationUpdateInputSchema = typeof AutomationUpdateInputSchema.infer

export const AutomationUpdateRequestSchema = type({ automation: AutomationUpdateInputSchema })

export type AutomationUpdateRequestSchema = typeof AutomationUpdateRequestSchema.infer

export const AutomationsResponseSchema = type({
  'automations?': type(AutomationObjectSchema).array(),
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
})

export type AutomationsResponseSchema = typeof AutomationsResponseSchema.infer

export const AutomationsUpdateManyRequestSchema = type({
  automations: type(AutomationBulkUpdateItemSchema).array().describe('The automations to update'),
})

export type AutomationsUpdateManyRequestSchema = typeof AutomationsUpdateManyRequestSchema.infer

export const AvailableAgentsResponseSchema = type(
  type({
    'users?': type(
      type({
        'custom_role_id?': type(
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
          .describe("The ID of the user's custom role, if applicable"),
        'email?': type('string.email').describe("The user's email address"),
        'entitlements?': type('string[] | null').describe(
          'List of active product entitlements for the user',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The user ID'),
        'name?': type('string').describe("The user's name"),
        'photo_url?': type('string | null').describe(
          "The user's profile picture represented as a URL",
        ),
        'role?': type('string').describe("The user's role (lowercase)"),
        'role_type?': type('number.integer | null').describe("The user's role type ID"),
        'suspended?': type('boolean').describe('If the agent is suspended'),
      }),
    ).array(),
  }),
).and(CursorPaginationMetaSchema)

export type AvailableAgentsResponseSchema = typeof AvailableAgentsResponseSchema.infer

export const ErrorSchema = type({
  code: 'string',
  'detail?': 'string',
  'id?': 'string',
  'links?': type({}),
  'source?': type({}),
  'status?': 'string',
  title: 'string',
})

export type ErrorSchema = typeof ErrorSchema.infer

export const BatchErrorItemSchema = type(ErrorSchema).and(type({ 'trigger_id?': 'string' }))

export type BatchErrorItemSchema = typeof BatchErrorItemSchema.infer

export const TriggerCategoryBatchRequestSchema = type({
  id: 'string',
  position: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TriggerCategoryBatchRequestSchema = typeof TriggerCategoryBatchRequestSchema.infer

export const TriggerBatchRequestSchema = type({
  'active?': 'boolean',
  'category_id?': 'string',
  id: 'string',
  'position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TriggerBatchRequestSchema = typeof TriggerBatchRequestSchema.infer

export const BatchJobRequestSchema = type({
  'job?': type({
    'action?': "'patch'",
    'items?': type({
      'trigger_categories?': type(TriggerCategoryBatchRequestSchema).array(),
      'triggers?': type(TriggerBatchRequestSchema).array(),
    }),
  }),
})

export type BatchJobRequestSchema = typeof BatchJobRequestSchema.infer

export const TriggerCategorySchema = type({
  'created_at?': 'string',
  'id?': 'string',
  'name?': 'string',
  'position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updated_at?': 'string',
})

export type TriggerCategorySchema = typeof TriggerCategorySchema.infer

export const TriggerActionObjectSchema = type({
  'field?': 'string',
  'value?': type(type('string').or('number.integer')).or(type('string | number.integer').array()),
})

export type TriggerActionObjectSchema = typeof TriggerActionObjectSchema.infer

export const TriggerConditionObjectSchema = type({
  'field?': 'string',
  'operator?': 'string',
  'value?': type(type('string').or('number.integer')).or(type('string | number.integer').array()),
})

export type TriggerConditionObjectSchema = typeof TriggerConditionObjectSchema.infer

export const TriggerConditionsObjectSchema = type({
  'all?': type(type(TriggerConditionObjectSchema).array()).or('null'),
  'any?': type(type(TriggerConditionObjectSchema).array()).or('null'),
}).describe(
  'An object that describes the circumstances under which the trigger performs its actions. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)',
)

export type TriggerConditionsObjectSchema = typeof TriggerConditionsObjectSchema.infer

export const TriggerObjectSchema = type({
  actions: type(TriggerActionObjectSchema)
    .array()
    .describe(
      'An array of actions describing what the ticket trigger will do. See [Actions reference](/documentation/ticketing/reference-guides/actions-reference)',
    ),
  'active?': type('boolean').describe('Whether the ticket trigger is active'),
  'all?': type(TriggerConditionObjectSchema)
    .array()
    .describe('Legacy format for conditions (deprecated). Use conditions.all instead'),
  'any?': type(TriggerConditionObjectSchema)
    .array()
    .describe('Legacy format for conditions (deprecated). Use conditions.any instead'),
  'brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the brand the ticket trigger belongs to'),
  'category?': type({ 'name?': 'string', 'position?': 'number.integer' }).describe(
    'A category to create and assign to the trigger',
  ),
  'category_id?': type('string | null').describe(
    'The ID of the category the ticket trigger belongs to',
  ),
  'conditions?': TriggerConditionsObjectSchema,
  'created_at?': type('string').describe('The time the ticket trigger was created'),
  'default?': type('boolean').describe('If true, the ticket trigger is a standard trigger'),
  'description?': type('string').describe('The description of the ticket trigger'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'position?': type('number.integer').describe(
    'Position of the ticket trigger, determines the order they will execute in',
  ),
  'raw_title?': type('string').describe('The raw format of the title of the ticket trigger'),
  'restriction?': type('unknown | null').describe(
    'Access restriction for this trigger. A null value allows unrestricted access',
  ),
  title: type('string').describe('The title of the ticket trigger'),
  'updated_at?': type('string').describe('The time of the last update of the ticket trigger'),
  'url?': type('string').describe('The url of the ticket trigger'),
})

export type TriggerObjectSchema = typeof TriggerObjectSchema.infer

export const BatchJobResponseSchema = type({
  'errors?': type(BatchErrorItemSchema).array(),
  'results?': type({
    'trigger_categories?': type(TriggerCategorySchema).array(),
    'triggers?': type(TriggerObjectSchema).array(),
  }),
  'status?': "'complete' | 'failed'",
})

export type BatchJobResponseSchema = typeof BatchJobResponseSchema.infer

export const BookmarkInputSchema = type({
  'ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the ticket the bookmark is for.'),
})

export type BookmarkInputSchema = typeof BookmarkInputSchema.infer

export const BookmarkCreateRequestSchema = type({ 'bookmark?': BookmarkInputSchema })

export type BookmarkCreateRequestSchema = typeof BookmarkCreateRequestSchema.infer

export const CollaboratorObjectSchema = type(
  type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('User ID'),
  ).or(type('string').describe('Email address or user ID as a string')),
)
  .or(
    type({ email: 'string.email', 'name?': 'string', '+': 'delete' }).describe(
      'User with name and email',
    ),
  )
  .describe(
    'A collaborator can be specified as a user ID (integer or string), an email address string,\nor an object with name and email properties.\n',
  )

export type CollaboratorObjectSchema = typeof CollaboratorObjectSchema.infer

export const TicketAuditViaObjectSchema = type({
  'channel?': type('string').describe(
    'This tells you how the ticket or event was created. Examples: "web", "mobile", "rule", "system"',
  ),
  'source?': type('unknown').describe(
    'For some channels a source object gives more information about how or why the ticket or event was created',
  ),
}).describe(
  'Describes how the object was created. See the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference)',
)

export type TicketAuditViaObjectSchema = typeof TicketAuditViaObjectSchema.infer

export const TicketCommentObjectSchema = type({
  'add_short_url?': type('boolean').describe('Internal flag for adding short URLs to the comment'),
  'attachments?': type(AttachmentObjectSchema)
    .array()
    .describe(
      'Attachments, if any. See [Attachment](/api-reference/ticketing/tickets/ticket-attachments/)',
    ),
  'audit_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the ticket audit record. See [Show Audit](/api-reference/ticketing/tickets/ticket_audits/#show-audit)',
    ),
  'author_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The id of the comment author. If null or omitted on create, defaults to the authenticated user. See [Author id](#author-id)',
    ),
  'body?': type('string').describe('The comment string. See [Bodies](#bodies)'),
  'channel_back?': type('string').describe('Internal channel back identifier for the comment'),
  'channel_source_id?': type('string | null').describe(
    'Internal channel source identifier for the comment',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the comment was created'),
  'html_body?': type('string').describe('The comment formatted as HTML. See [Bodies](#bodies)'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the comment is created'),
  'metadata?': type('unknown').describe(
    'System information (web client, IP address, etc.) and comment flags, if any. See [Comment flags](#comment-flags)',
  ),
  'plain_body?': type('string').describe(
    'The comment presented as plain text. See [Bodies](#bodies)',
  ),
  'public?': type('boolean').describe(
    'true if a public comment; false if an internal note. The initial value set on ticket creation persists for any additional comment unless you change it',
  ),
  'translate_to?': type('string | null').describe(
    'The locale code to translate the comment body to.',
  ),
  'type?': type('string').describe(
    '`Comment` or `VoiceComment`. The JSON object for adding voice comments to tickets is different. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets)',
  ),
  'uploads?': type('string[]').describe(
    'List of tokens received from [uploading files](/api-reference/ticketing/tickets/ticket-attachments/#upload-files) for comment attachments. The files are attached by creating or updating tickets with the tokens. See [Attaching files](/api-reference/ticketing/tickets/tickets/#attaching-files) in Tickets',
  ),
  'via?': TicketAuditViaObjectSchema,
})

export type TicketCommentObjectSchema = typeof TicketCommentObjectSchema.infer

export const TicketFieldValueInputSchema = type({
  id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('The ID of the custom field'),
  'value?': type('string | number | boolean | string[] | null').describe(
    'The value to assign to the custom field.\nType depends on the field configuration:\n- Text/textarea: string\n- Checkbox: boolean or "true"/"false" string\n- Dropdown/tagger: string or array of strings (multi-select)\n- Number/decimal: number or string representation\n- Date: string (ISO 8601 format)\n- Lookup: the target record\'s id, or an id prefixed with `external_id:` or `name:`\n- Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the\n  entire set of selections. Unresolved ids are silently dropped. See\n  [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values)\n- null when the field has no value set\n',
  ),
}).describe('A ticket custom field value assignment')

export type TicketFieldValueInputSchema = typeof TicketFieldValueInputSchema.infer

export const FollowerObjectSchema = type({
  'action?': "'put' | 'delete'",
  'user_email?': 'string.email',
  'user_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'user_name?': 'string | null',
})

export type FollowerObjectSchema = typeof FollowerObjectSchema.infer

export const EmailCCObjectSchema = type(FollowerObjectSchema).and(
  type({ 'action?': "'put' | 'delete'", 'user_email?': 'string', 'user_name?': 'string' }),
)

export type EmailCCObjectSchema = typeof EmailCCObjectSchema.infer

export const SharingAgreementInputSchema = type({
  'custom_fields?': type(TicketFieldValueInputSchema).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the sharing agreement'),
}).describe('A sharing agreement configuration to apply to a ticket')

export type SharingAgreementInputSchema = typeof SharingAgreementInputSchema.infer

export const TicketObjectSchema = type({
  'additional_collaborators?': type(CollaboratorObjectSchema)
    .array()
    .describe(
      'Write only. An array of numeric IDs, emails, or objects containing name and email properties. See [Setting Collaborators](/api-reference/ticketing/tickets/tickets/#setting-collaborators). An email notification is sent to them when the ticket is updated',
    ),
  'allow_attachments?': type('boolean').describe(
    'Permission for agents to add add attachments to a comment. Defaults to true',
  ),
  'allow_channelback?': type('boolean').describe(
    'Is false if channelback is disabled, true otherwise. Only applicable for channels framework ticket',
  ),
  'assignee_email?': type('string.email').describe(
    'Write only. The email address of the agent to assign the ticket to',
  ),
  'assignee_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The agent currently assigned to the ticket'),
  'attribute_value_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'Write only. An array of the IDs of attribute values to be associated with the ticket',
    ),
  'brand_id?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe(
      'The id of the brand this ticket is associated with. See [Setting up multiple brands](https://support.zendesk.com/hc/en-us/articles/4408829476378)',
    ),
  'collaborator_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe("The ids of users currently CC'ed on the ticket"),
  'collaborators?': type(CollaboratorObjectSchema)
    .array()
    .describe(
      "Write only. Users to add as cc's when creating a ticket. See [Setting Collaborators](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-collaborators)",
    ),
  'comment?': TicketCommentObjectSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was created'),
  'custom_fields?': type(
    type(TicketFieldValueInputSchema).or(
      type('unknown').describe('Alternative format using field ID as key, e.g. {"123": "value"}'),
    ),
  )
    .array()
    .describe(
      'Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\nSee [Setting custom field values](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-custom-field-values)\n',
    ),
  'custom_status_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The custom ticket status id of the ticket. See [custom ticket statuses](#custom-ticket-statuses)',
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
  'email_cc_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      "The ids of agents or end users currently CC'ed on the ticket. See [CCs and followers resources](https://support.zendesk.com/hc/en-us/articles/4408822451482) in the Support Help Center",
    ),
  'email_ccs?': type(type(EmailCCObjectSchema).array())
    .or('null')
    .describe(
      'Write only. An array of objects that represent agent or end users email CCs to add or delete from the ticket. See [Setting email CCs](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-email-ccs). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
    ),
  'encoded_id?': type('string').describe(
    "An encoded string representing the ticket's unique identifier",
  ),
  'external_id?': type('string | null').describe(
    'An id you can use to link Zendesk Support tickets to local records',
  ),
  'fields?': type(
    type(TicketFieldValueInputSchema).or(
      type('unknown').describe('Alternative format using field ID as key, e.g. {"123": "value"}'),
    ),
  )
    .array()
    .describe(
      'Alias for custom_fields. Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\n',
    ),
  'follower_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The ids of agents currently following the ticket. Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
    ),
  'followers?': type(FollowerObjectSchema)
    .array()
    .describe(
      'Write only. An array of objects that represents agent followers to add or delete from the ticket. See [Setting followers](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-followers). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled',
    ),
  'followup_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The ids of the followups created from this ticket. Ids are only visible once the ticket is closed',
    ),
  'forum_topic_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The topic in the Zendesk Web portal this ticket originated from, if any. The Web portal is deprecated',
    ),
  'from_messaging_channel?': type('boolean').describe(
    "If true, the ticket's [via type](/documentation/ticketing/reference-guides/via-object-reference/) is a messaging channel.",
  ),
  'generated_timestamp?': type('number.integer').describe(
    'A Unix timestamp that represents the most accurate reading of when this record was last updated. It is updated for all ticket updates, including system updates',
  ),
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The group this ticket is assigned to'),
  'has_incidents?': type('boolean').describe(
    'Is true if a ticket is a problem type and has one or more incidents linked to it. Otherwise, the value is false.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the ticket is created'),
  'is_public?': type('boolean').describe('Is true if any comments are public, false otherwise'),
  'macro_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Write only. A single macro ID to be recorded in the ticket audit'),
  'macro_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .array()
    .describe('Write only. List of macro IDs to be recorded in the ticket audit'),
  'metadata?': type('unknown').describe(
    'Write only. Metadata for the audit. In the `audit` object, the data is specified in the `custom` property of the `metadata` object. See [Setting Metadata](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-metadata)',
  ),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The organization of the requester. You can only specify the ID of an organization associated with the requester. See [Organization Memberships](/api-reference/ticketing/organizations/organization_memberships/)',
    ),
  'origin_zrn?': type('string').describe(
    'Write only. The Zendesk Resource Name (ZRN) of the origin for this ticket',
  ),
  'priority?': type("'urgent' | 'high' | 'normal' | 'low' | null").describe(
    'The urgency with which the ticket should be addressed',
  ),
  'problem_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('For tickets of type "incident", the ID of the problem the incident is linked to'),
  'raw_subject?': type('string').describe(
    'The dynamic content placeholder, if present, or the "subject" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen set on create or update, overrides the `subject` field.\n',
  ),
  'recipient?': type(type('string').or('string[]'))
    .or(type({ 'email?': 'string.email', 'name?': 'string' }))
    .describe(
      'The original recipient e-mail address of the ticket. Notification emails for the ticket are sent from this address',
    ),
  'requester?': type(
    type(type('string').describe('Email address or username')).or(
      type('number.integer').describe('User ID'),
    ),
  )
    .or(
      type({
        'email?': type('string.email').describe("The user's primary email address"),
        'locale?': type('string').describe('The user\'s locale (e.g., "en-US")'),
        'locale_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe("The user's locale ID"),
        'name?': type('string').describe("The user's name"),
        'organization_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The organization ID to associate with the user'),
        'role?': type('string').describe('The user\'s role (e.g., "end-user", "agent", "admin")'),
        'verified?': type('boolean').describe("Whether the user's email is verified"),
      }).describe('User creation attributes'),
    )
    .describe(
      'Write only. Alternative to requester_id for specifying the ticket requester.\n\nCan be provided as:\n- Email string: "user@example.com"\n- User ID integer: 12345\n- User object: {name: "John Doe", email: "john@example.com"}\n\nIf both requester and requester_id are provided, requester_id takes precedence.\n\nWhen creating a ticket, if the user doesn\'t exist, they may be created\nautomatically depending on account settings.\n',
    ),
  'requester_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The user who requested this ticket'),
  'safe_update?': type('boolean').describe(
    'Write only. Optional boolean. When true and an `updated_stamp` date is included, protects against ticket update collisions and returns a message to let you know if one occurs. See [Protecting against ticket update collisions](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#protecting-against-ticket-update-collisions). A value of false has the same effect as true. Omit the property to force the updates to not be safe',
  ),
  'satisfaction_probability?': type('number').describe(
    'The predicted satisfaction probability score',
  ),
  'satisfaction_rating?': type('unknown').describe(
    'The satisfaction rating of the ticket, if it exists, or the state of satisfaction, "offered" or "unoffered". The value is null for plan types that don\'t support CSAT',
  ),
  'sharing_agreement_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of the numeric IDs of sharing agreements. Note that this replaces any existing agreements',
    ),
  'sharing_agreements?': type(SharingAgreementInputSchema)
    .or(type(SharingAgreementInputSchema).array())
    .describe(
      'Write only. Sharing agreement configuration for the ticket.\nAccepts a single object or an array of objects.\n',
    ),
  'status?': type("'new' | 'open' | 'pending' | 'hold' | 'solved' | 'closed'").describe(
    "The state of the ticket.\n\nIf your account has activated custom ticket statuses, this is the ticket's\nstatus category. See [custom ticket statuses](#custom-ticket-statuses)\n",
  ),
  'subject?': type('string | null').describe(
    'The value of the subject field for this ticket. See [Subject](/api-reference/ticketing/tickets/tickets/#subject)\n',
  ),
  'submitter_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The user who submitted the ticket. The submitter always becomes the\nauthor of the first comment on the ticket.\n\nIf not specified, defaults to the authenticated user.\n',
    ),
  'support_type?': type("'agent' | 'ai_agent' | null").describe(
    'The type of support that handled the ticket',
  ),
  'suspended_ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Write only. The ID of the suspended ticket being recovered'),
  'suspension_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Write only. The suspension type ID when recovering a suspended ticket'),
  'system_metadata?': type({ 'client?': 'string', 'ip_address?': 'string' }).describe(
    'Write only. System metadata for the ticket, typically set by internal clients',
  ),
  'tags?': type(type('string[]').describe('An array of tag strings'))
    .or(type('string').describe('A single tag string'))
    .describe(
      'The tags applied to this ticket. Unless otherwise specified, the [set tag](/api-reference/ticketing/ticket-management/tags/#set-tags) behavior is used, which overwrites and replaces existing tags',
    ),
  'tde_workspace?': type({
    'previous_workspace?': type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'title?': 'string',
    }),
    'type?': "'ADD' | 'CHANGE' | 'DELETE'",
    'workspace?': type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'title?': 'string',
    }),
  }).describe('Write only. TDE workspace information for the ticket'),
  'ticket_form_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Enterprise only. The id of the ticket form to render for the ticket'),
  'tpe_voice_comment?': type({
    'agent_id?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('null'),
    'answering_machine_detection_status?': 'string | null',
    'app_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'app_name?': 'string | null',
    'author_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
    'call_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
    'connection_attempts?': 'number.integer | null',
    'consultation_time?': 'number.integer | null',
    'direction?': 'string',
    'disconnection_reason?': 'string | null',
    'dnis?': 'string | null',
    'duration?': 'number.integer | null',
    'end_user_id?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('null'),
    'end_user_location?': 'string | null',
    'exceeded_queue_time?': 'boolean | null',
    'extension?': 'string | null',
    'external_id?': 'string',
    'from_line?': 'string',
    'from_line_nickname?': 'string | null',
    'hold_time?': 'number.integer | null',
    'intent?': 'string | null',
    'ivr_destination_group_name?': 'string | null',
    'ivr_time_spent?': 'number.integer | null',
    'language?': 'string | null',
    'line_type?': 'string',
    'longest_hold_time?': 'number.integer | null',
    'number_of_holds?': 'number.integer | null',
    'outside_business_hours?': 'boolean | null',
    'overflowed_to?': 'string | null',
    'phone_name?': 'string | null',
    'public?': 'boolean',
    'quality_score?': 'number.integer | null',
    'queue_name?': 'string | null',
    'queue_time?': 'number.integer | null',
    'recorded?': 'boolean',
    'recording_time?': 'number.integer | null',
    'recording_type?': 'string',
    'recording_url?': 'string | null',
    'sentiment_agent?': 'string | null',
    'sentiment_call?': 'string | null',
    'sentiment_customer?': 'string | null',
    'sentiment_trend?': 'string | null',
    'short_summary?': 'string | null',
    'summary?': 'string | null',
    'talk_time?': 'number.integer | null',
    'time_to_answer?': 'number.integer | null',
    'title?': 'string',
    'to_line?': 'string',
    'to_line_nickname?': 'string | null',
    'transcript?': 'string | null',
    'via_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'video_recording_url?': 'string | null',
    'voicemail?': 'boolean | null',
    'voicemail_requested_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'wait_time?': 'number.integer | null',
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
  'via?': ViaObjectSchema,
  'via_followup_source_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Write only. The id of a closed ticket when creating a follow-up ticket. See [Creating a follow-up ticket](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#creating-a-follow-up-ticket)',
    ),
  'via_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Write only. For more information, see the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference/)',
    ),
  'voice_comment?': type({
    'answered_by_id?': type(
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
      .describe('The agent who answered the call'),
    'call_duration?': type('number.integer').describe('Duration of the call in seconds'),
    'from?': type('string').describe('Incoming phone number'),
    'location?': type('string | null').describe('Location of the caller'),
    'recording_url?': type('string | null').describe('URL of the recording'),
    'to?': type('string').describe('Dialed phone number'),
    'transcription_text?': type('string | null').describe('Transcription of the call'),
    '+': 'delete',
  }).describe(
    'Write only. A voice comment for Talk tickets. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets/)',
  ),
})

export type TicketObjectSchema = typeof TicketObjectSchema.infer

export const BookmarkObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the bookmark was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the bookmark is created'),
  'ticket?': TicketObjectSchema,
  'url?': type('string').describe('The API url of this bookmark'),
})

export type BookmarkObjectSchema = typeof BookmarkObjectSchema.infer

export const BookmarkResponseSchema = type({ 'bookmark?': BookmarkObjectSchema })

export type BookmarkResponseSchema = typeof BookmarkResponseSchema.infer

export const OffsetPaginationObjectSchema = type({
  'count?': type('number.integer').describe('the total record count'),
  'next_page?': type('string.url | null').describe('the URL of the next page'),
  'previous_page?': type('string.url | null').describe('the URL of the previous page'),
})

export type OffsetPaginationObjectSchema = typeof OffsetPaginationObjectSchema.infer

export const BookmarksResponseSchema = type(OffsetPaginationObjectSchema).and(
  type({ 'bookmarks?': type(BookmarkObjectSchema).array() }),
)

export type BookmarksResponseSchema = typeof BookmarksResponseSchema.infer

export const BoostsResponseSchema = type({
  'boosts?': type(
    type({
      'days_remaining?': type('number.integer').describe(
        'The number of days before the boost expires. Can be negative for expired boosts.',
      ),
      'name?': type('string').describe('The name of the boost'),
      'type?': type("'addon' | 'plan'").describe('The type of boost'),
    }),
  )
    .array()
    .describe("The account's boosts, including both plan boosts and feature (addon) boosts"),
})

export type BoostsResponseSchema = typeof BoostsResponseSchema.infer

export const BrandAgentCreateRequestSchema = type({
  brand_agent: type({
    brand_id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The id of a brand'),
    user_id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The id of an agent'),
  }),
})

export type BrandAgentCreateRequestSchema = typeof BrandAgentCreateRequestSchema.infer

export const BrandAgentObjectSchema = type({
  brand_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of a brand'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the brand membership was created'),
  'id?': type('string').describe('Automatically assigned upon creation'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the brand membership'),
  'url?': type('string').describe('The API url of this record'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of an agent'),
})

export type BrandAgentObjectSchema = typeof BrandAgentObjectSchema.infer

export const BrandAgentResponseSchema = type({ 'brand_agent?': BrandAgentObjectSchema })

export type BrandAgentResponseSchema = typeof BrandAgentResponseSchema.infer

export const BrandAgentsResponseSchema = type({
  'brand_agents?': type(BrandAgentObjectSchema).array(),
})

export type BrandAgentsResponseSchema = typeof BrandAgentsResponseSchema.infer

export const BrandObjectSchema = type({
  'active?': type('boolean').describe('If the brand is set as active'),
  'brand_url?': type('string').describe('The url of the brand'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the brand was created'),
  'default?': type('boolean').describe('Is the brand the default brand for this account'),
  'has_help_center?': type('boolean').describe('If the brand has a Help Center'),
  'help_center_state?': type("'enabled' | 'disabled' | 'restricted'").describe(
    'The state of the Help Center',
  ),
  'host_mapping?': type('string').describe(
    'The hostmapping to this brand, if any. Only admins view this property.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID automatically assigned when the brand is created'),
  'is_deleted?': type('boolean').describe('If the brand object is deleted or not'),
  'logo?': AttachmentObjectSchema,
  name: type('string').describe('The name of the brand'),
  'signature_template?': type('string').describe('The signature template for a brand'),
  subdomain: type('string').describe('The subdomain of the brand'),
  'ticket_form_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The ids of ticket forms that are available for use by a brand'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the brand'),
  'url?': type('string').describe('The API url of this brand'),
  'user_separation?': type("'account' | 'brand'").describe(
    'The user separation scope for the brand. When set to "brand", users created on this brand are isolated to it. When set to "account", users are shared across all account-scoped brands.',
  ),
})

export type BrandObjectSchema = typeof BrandObjectSchema.infer

export const BrandCreateRequestSchema = type({ 'brand?': BrandObjectSchema })

export type BrandCreateRequestSchema = typeof BrandCreateRequestSchema.infer

export const BrandPermissionsObjectSchema = type({
  brand_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the brand these permissions apply to'),
  can_delete: type('boolean').describe('Whether the current user can delete the brand'),
  can_update: type('boolean').describe('Whether the current user can edit the brand'),
}).describe('What the current user can do with a brand when requested with `include=permissions`.')

export type BrandPermissionsObjectSchema = typeof BrandPermissionsObjectSchema.infer

export const BrandResponseSchema = type({
  'brand?': BrandObjectSchema,
  'permissions?': type(BrandPermissionsObjectSchema)
    .array()
    .describe(
      'Per-brand permissions for the current user, returned only with `include=permissions`.',
    ),
})

export type BrandResponseSchema = typeof BrandResponseSchema.infer

export const BrandUpdateRequestSchema = type({ 'brand?': BrandObjectSchema })

export type BrandUpdateRequestSchema = typeof BrandUpdateRequestSchema.infer

export const BrandUserMigrationDirectionSchema = type({
  from: type({
    scope: type("'account' | 'brand'").describe(
      'The user separation scope the user is migrating from',
    ),
  }),
  to: type({
    scope: type("'account' | 'brand'").describe(
      'The user separation scope the user is migrating to',
    ),
  }),
})

export type BrandUserMigrationDirectionSchema = typeof BrandUserMigrationDirectionSchema.infer

export const BrandUserMigrationSchema = type({
  'account_id?': type('number.integer').describe('ID of the account the migration belongs to'),
  'active?': type('boolean').describe('Whether the migration is currently active'),
  'brand_id?': type('number.integer').describe('ID of the brand the migration is scoped to'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the migration was completed; null until the migration completes'),
  'direction?': BrandUserMigrationDirectionSchema,
  'id?': type('string').describe('ULID of the brand user migration'),
  'jobs?': type(
    type({
      'id?': type('string').describe('String ID of the background job'),
      'type?': type('string').describe('Type of the background job'),
    }),
  )
    .array()
    .describe('The background jobs associated with the migration'),
  'mode?': type("'manual' | 'auto'").describe('Execution mode of the migration'),
  'status?': type("'in_progress' | 'reconciling' | 'aborted' | 'completed'").describe(
    'Current status of the migration',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the migration was last updated'),
  'url?': type('string').describe('The API url of this migration'),
})

export type BrandUserMigrationSchema = typeof BrandUserMigrationSchema.infer

export const BrandUserMigrationBatchRequestSchema = type({
  user_ids: type(
    type(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      ).or(
        type('string')
          .and(/^\s*(?:[0-9]+|-0+)\s*$/)
          .describe('Numeric string; the same integer bounds are enforced after coercion'),
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'One to 100 source user IDs, as integers or numeric strings. After numeric\nconversion, each ID must be between 0 and 9223372036854775807 and unique\nwithin the request. For example, [1, "01"] contains duplicate IDs and returns\n422. Missing, empty, malformed, or oversized lists return 400.\n',
    ),
})

export type BrandUserMigrationBatchRequestSchema = typeof BrandUserMigrationBatchRequestSchema.infer

export const BrandUserMigrationCreateRequestSchema = type({
  user_migration: type({ direction: BrandUserMigrationDirectionSchema, mode: "'manual' | 'auto'" }),
})

export type BrandUserMigrationCreateRequestSchema =
  typeof BrandUserMigrationCreateRequestSchema.infer

export const BrandUserMigrationErrorResponseSchema = type(
  type({ error: type({ 'code?': 'string', message: 'string', title: 'string' }) }),
)
  .or(
    type({
      'current_job_ids?': type('string[]').describe(
        'Included for TooManyJobs; identifies jobs already queued or running',
      ),
      description: 'string',
      'details?': type({
        '[string]': type(type({ description: 'string', 'error?': 'string' })).array(),
      }).describe('Included for RecordInvalid validation errors; keys are attribute names'),
      error: 'string',
    }),
  )
  .describe(
    "Error shape depends on the handler, not just the HTTP status. Missing\ncredentials, regular access denial, StrongerParameters failures, and migration\npreconditions use a nested error with title and message. V2 RecordNotFound\nuses flat error: RecordNotFound and description: Not found. OAuth scope denial\nalso uses a flat error: Forbidden and a description listing required scopes.\nRecord validation, pagination, and job-enqueue failures can use a flat error\nand description. Feature-disabled validation and ad-hoc endpoints can return\nan empty 404. Merge's dedicated 422 can instead contain only an error string.\n",
  )

export type BrandUserMigrationErrorResponseSchema =
  typeof BrandUserMigrationErrorResponseSchema.infer

export const BrandUserMigrationInconsistenciesResponseSchema = type(CursorPaginationMetaSchema).and(
  type({
    inconsistencies: type(
      type(
        type({
          'reference_type?': "'ticket_requester' | 'ticket_collaborator'",
          reference_brand_id: 'unknown',
          reference_brand_user_separation: 'unknown',
          suggested_user_id: 'unknown',
          '+': 'delete',
        }),
      ).or(
        type({
          'reference_type?': "'identity'",
          reference_scope: 'unknown',
          identity_type: 'unknown',
          '+': 'delete',
        }),
      ),
    ).array(),
  }),
)

export type BrandUserMigrationInconsistenciesResponseSchema =
  typeof BrandUserMigrationInconsistenciesResponseSchema.infer

export const BrandUserMigrationPreviewResponseSchema = type({
  user_migration: BrandUserMigrationPreviewSchema,
})

export type BrandUserMigrationPreviewResponseSchema =
  typeof BrandUserMigrationPreviewResponseSchema.infer

export const BrandUserMigrationResponseSchema = type({
  'user_migration?': BrandUserMigrationSchema,
})

export type BrandUserMigrationResponseSchema = typeof BrandUserMigrationResponseSchema.infer

export const BrandUserMigrationResultResponseSchema = type({
  brand_user_migration: type(
    type({
      id: 'string',
      migrated_user: BrandUserMigrationUserSchema,
      migration_action: "'update' | 'clone' | 'merge' | 'move_references' | null",
      migration_id: 'string',
      source_user: BrandUserMigrationUserSchema,
      status: "'completed'",
      '+': 'reject',
    }),
  )
    .or(
      type(
        type(
          type({
            'migration_action?': "'update' | 'clone' | 'merge' | 'move_references' | null",
            'status?': "'in_progress' | 'completed'",
            '+': 'delete',
          }),
        ).or(type({ 'status?': "'failed'", '+': 'delete' })),
      ).or(
        type({
          'migration_action?': 'null | null',
          'status?': "'conflicted' | 'ignored'",
          '+': 'delete',
        }),
      ),
    )
    .describe(
      'A per-user attempt, distinct from the parent user_migration. Completed\nreplay or inline Update returns migrated_user without a job. Asynchronous\nacceptance returns job_status without migrated_user, normally in_progress\nwith an executable action. The row is reloaded after enqueue: a fast\nworker may already have advanced its status or finalized a different\naction, including a null action for an ignored/conflicted outcome or a\nfailed reselected Update. Poll the job for the final outcome.\n',
    ),
})

export type BrandUserMigrationResultResponseSchema =
  typeof BrandUserMigrationResultResponseSchema.infer

export const BrandUserMigrationUsersResponseSchema = type(CursorPaginationMetaSchema).and(
  type({
    remaining_users: type(
      type({
        'matching_users?': type(
          type({
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        )
          .array()
          .describe('Present only for conflicted entries; may be empty'),
        'migration_action?': type("'update' | 'clone' | 'merge' | 'move_references'").describe(
          'Present only when an executable action has been recorded',
        ),
        'migration_id?': type('string').describe(
          'Parent migration ULID; present once a migration attempt exists',
        ),
        status: "'not_started' | 'in_progress' | 'failed' | 'conflicted' | 'completed'",
        'status_info?': type('string | null').describe(
          'Present for failed and conflicted entries. Failed entries contain a\nstable failure code such as `user_tickets_exceeded` or\n`unexpected_error`. Conflicted entries contain the stored reason\nsuch as `multiple_target_matches`, or null if unavailable.\n',
        ),
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ).array(),
  }),
)

export type BrandUserMigrationUsersResponseSchema =
  typeof BrandUserMigrationUsersResponseSchema.infer

export const BrandUserMigrationsResponseSchema = type({
  'user_migrations?': type(BrandUserMigrationSchema).array(),
})

export type BrandUserMigrationsResponseSchema = typeof BrandUserMigrationsResponseSchema.infer

export const BrandsResponseSchema = type(OffsetPaginationObjectSchema).and(
  type({
    'brands?': type(BrandObjectSchema).array().describe('Array of brands'),
    'permissions?': type(BrandPermissionsObjectSchema)
      .array()
      .describe(
        'Per-brand permissions for the current user, returned only with `include=permissions`.',
      ),
  }),
)

export type BrandsResponseSchema = typeof BrandsResponseSchema.infer

export const BulkCreateGroupMembershipsRequestSchema = type({
  group_memberships: type(
    type(
      type({
        'default?': type('boolean').describe(
          "If true, tickets assigned directly to the agent will assume this membership's group",
        ),
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The id of a group'),
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The id of an agent'),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 100'))
    .describe('An array of group membership objects to create. Maximum 100 items'),
})

export type BulkCreateGroupMembershipsRequestSchema =
  typeof BulkCreateGroupMembershipsRequestSchema.infer

export const SkillBasedRoutingAttributeValueObjectSchema = type({
  'agent_skill_priority?': type("'NORMAL' | 'HIGH'").describe(
    'The priority of the agent skill for this attribute value',
  ),
  'attribute_id?': type('string').describe('Id of the associated attribute'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was created'),
  'id?': type('string').describe('Automatically assigned when an attribute value is created'),
  'name?': type('string').describe('The name of the attribute value'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was last updated'),
  'url?': type('string').describe('URL of the attribute value'),
})

export type SkillBasedRoutingAttributeValueObjectSchema =
  typeof SkillBasedRoutingAttributeValueObjectSchema.infer

export const BulkSkillBasedRoutingAttributeValueJobSchema = type({
  action: type('string').describe(
    'The action to perform on the attribute values. One of the following: "upsert", "update", "delete"',
  ),
  attributes: type({
    'attribute_values?': type(SkillBasedRoutingAttributeValueObjectSchema).array(),
  }).describe(
    'The attribute values to update. See [Attribute Values](#attribute-values). `agent_skill_priority` is optional. If not provided, it keeps the current priority or defaults to `NORMAL` when adding new attribute values.',
  ),
  items: type('number.integer[]').describe('The list of agent ids'),
})

export type BulkSkillBasedRoutingAttributeValueJobSchema =
  typeof BulkSkillBasedRoutingAttributeValueJobSchema.infer

export const BulkSkillBasedRoutingAttributeValuesRequestSchema = type({
  'job?': BulkSkillBasedRoutingAttributeValueJobSchema,
})

export type BulkSkillBasedRoutingAttributeValuesRequestSchema =
  typeof BulkSkillBasedRoutingAttributeValuesRequestSchema.infer

export const BulkUpdateDefaultCustomStatusRequestSchema = type({
  'ids?': type('string').describe(
    'The comma-separated list of custom ticket status ids to be set as default for their status categories',
  ),
})

export type BulkUpdateDefaultCustomStatusRequestSchema =
  typeof BulkUpdateDefaultCustomStatusRequestSchema.infer

export const BulkUpdateDefaultCustomStatusResponseSchema = type({})

export type BulkUpdateDefaultCustomStatusResponseSchema =
  typeof BulkUpdateDefaultCustomStatusResponseSchema.infer

export const ChannelFrameworkResultStatusObjectSchema = type({
  'code?': type('string').describe(
    'A code indicating the status of the import of the resource, as described in [status codes](#status-codes)',
  ),
  'description?': type('string').describe(
    'In the case of an exception, a description of the exception. Otherwise, not present.',
  ),
}).describe('The status of the import for the indicated resource')

export type ChannelFrameworkResultStatusObjectSchema =
  typeof ChannelFrameworkResultStatusObjectSchema.infer

export const ChannelFrameworkResultObjectSchema = type({
  'external_resource_id?': type('string').describe('The external ID of the resource, as passed in'),
  'status?': ChannelFrameworkResultStatusObjectSchema,
})

export type ChannelFrameworkResultObjectSchema = typeof ChannelFrameworkResultObjectSchema.infer

export const ChannelFrameworkPushResultsResponseSchema = type({
  'results?': type(ChannelFrameworkResultObjectSchema)
    .array()
    .describe('An array of [result objects](#result-object)'),
})

export type ChannelFrameworkPushResultsResponseSchema =
  typeof ChannelFrameworkPushResultsResponseSchema.infer

export const CheckIdentityUsedResponseSchema = type({
  count: type('number.integer').describe('Number of matching identities found'),
  identities: type(
    type({
      'brand_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The brand ID'),
      'user_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The user ID'),
    }),
  )
    .array()
    .describe(
      'Array of matching identities (may be empty if data is masked due to insufficient permissions)',
    ),
  role: type('string').describe(
    'The role of the user (staff or end-user), empty if the identity does not exist or is reserved as a Support address',
  ),
  status: type("'EXISTS' | 'DOES_NOT_EXIST' | 'RESERVED_SUPPORT_ADDRESS'").describe(
    'Whether the identity exists, or whether it is reserved as a Support address and cannot be used for a new user',
  ),
  type: type('string').describe('The identity type that was checked'),
  value: type('string').describe('The identity value that was checked'),
})

export type CheckIdentityUsedResponseSchema = typeof CheckIdentityUsedResponseSchema.infer

export const CloneTicketFormRequestSchema = type({
  'prepend_clone_title?': type('boolean | null').describe(
    "If true, the copy's name is the source form's name prefixed with a localized \"Copy of\" label. If false, null or\nomitted, the copy keeps the source form's name verbatim\n",
  ),
}).describe(
  "The clone operation copies the source form's fields, conditions and brand restrictions. Only the title of the copy can be influenced.",
)

export type CloneTicketFormRequestSchema = typeof CloneTicketFormRequestSchema.infer

export const ComplianceDeletionStatusObjectSchema = type({
  account_subdomain: 'string',
  action: 'string',
  application: 'string',
  created_at: 'string',
  executer_id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ComplianceDeletionStatusObjectSchema = typeof ComplianceDeletionStatusObjectSchema.infer

export const ComplianceDeletionStatusesResponseSchema = type({
  'compliance_deletion_statuses?': type(ComplianceDeletionStatusObjectSchema).array(),
})

export type ComplianceDeletionStatusesResponseSchema =
  typeof ComplianceDeletionStatusesResponseSchema.infer

export const ConversationLogObjectSchema = type({
  attachments: type(AttachmentObjectSchema)
    .array()
    .describe('A collection of attachments (image or file) associated with the event'),
  author: type({
    'type?': type('string').describe(
      'Either user, agent, bot, or system. Chat and messaging events may surface other upstream actor types',
    ),
    'zen:sunco:user_id?': type('string | null').describe(
      'A Zendesk resource name prefix describing a messaging user. Null when the event has no messaging user',
    ),
    'zen:support:user_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('A Zendesk resource name prefix describing a Support user'),
    '+': 'delete',
  }).describe('Object that describes the user who created the event'),
  content: type('unknown').describe(
    'Object that describes the content of the message. The inner fields depends on the record type',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when this record was created'),
  id: type('string').describe('Unique record identifier'),
  metadata: type('unknown').describe('Various additional data that further describes this record'),
  reference: type('string').describe(
    'A Zendesk resource name value that uniquely identifies this record. Example: `zen:ticket_event:<id>`',
  ),
  type: type('string').describe(
    'The type of record, representing one of the conversational ticket events. Examples: `Comment` or `Messaging::ConversationMessage`',
  ),
  '+': 'delete',
})

export type ConversationLogObjectSchema = typeof ConversationLogObjectSchema.infer

export const ConversationLogResponseSchema = type({
  'events?': type(ConversationLogObjectSchema).array(),
  'links?': type({ 'next?': 'string | null', 'prev?': 'string | null' }),
  'meta?': type({
    'after_cursor?': 'string | null',
    'before_cursor?': 'string | null',
    'has_more?': 'boolean',
  }),
})

export type ConversationLogResponseSchema = typeof ConversationLogResponseSchema.infer

export const CopyOptionsSchema = type({
  'default?': 'boolean',
  'selector?': 'boolean',
  '+': 'reject',
})

export type CopyOptionsSchema = typeof CopyOptionsSchema.infer

export const CountOrganizationObjectSchema = type({
  'refreshed_at?': 'string',
  'value?': 'number.integer',
})

export type CountOrganizationObjectSchema = typeof CountOrganizationObjectSchema.infer

export const CountOrganizationResponseSchema = type({ 'count?': CountOrganizationObjectSchema })

export type CountOrganizationResponseSchema = typeof CountOrganizationResponseSchema.infer

export const CountResponseSchema = type({
  'count?': type({
    'refreshed_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'Timestamp of the last background count refresh. Null while an async count is still being computed (counts over the async threshold start as null).',
      ),
    'value?': 'number.integer',
  }),
})

export type CountResponseSchema = typeof CountResponseSchema.infer

export const CountryObjectSchema = type({
  'calling_code?': type('string').describe('International calling code'),
  code: type('string').describe('ISO country code'),
  id: type('number.integer').describe('Unique identifier for the country'),
  name: type('string').describe('Country name'),
  'region?': type('string').describe('Geographic region'),
})

export type CountryObjectSchema = typeof CountryObjectSchema.infer

export const CreateApiTokenRequestSchema = type({
  'api_token?': type({
    'description?': type('string').describe(
      'The description of the token that displays in Admin Center',
    ),
    'user_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Assigns the token to the specified agent or admin. If omitted, the token is not\nassociated with a specific user.\n',
      ),
  }),
})

export type CreateApiTokenRequestSchema = typeof CreateApiTokenRequestSchema.infer

export const CreateGroupMembershipRequestSchema = type({
  group_membership: type({
    'default?': type('boolean').describe(
      "If true, tickets assigned directly to the agent will assume this membership's group",
    ),
    group_id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The id of a group'),
    user_id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The id of an agent'),
  }),
})

export type CreateGroupMembershipRequestSchema = typeof CreateGroupMembershipRequestSchema.infer

export const CreateGroupRequestSchema = type({
  group: type({
    'description?': type('string').describe('The description of the group'),
    'is_public?': type('boolean').describe(
      "If true, the group is public.\nIf false, the group is private.\nYou can't change a private group to a public group\n",
    ),
    name: type('string').describe('The name of the group'),
  }),
})

export type CreateGroupRequestSchema = typeof CreateGroupRequestSchema.infer

export const OrganizationCreateInputSchema = type({
  'details?': type('string | null').describe(
    'Any details about the organization, such as the address. `null` is accepted and leaves the stored value empty.',
  ),
  'domain_names?': type('string[] | string').describe(
    'Domain names and email addresses to associate with this organization. Accepts either an array of values or a single string of values separated by commas, semicolons or spaces.',
  ),
  'external_id?': type('string | null | number.integer').describe(
    'A unique external id to associate the organization to an external record. The id is case-insensitive — "company1" and "Company1" are considered the same. A value already used by another organization fails with 422.',
  ),
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'New tickets from users in this organization are automatically put in this group. `null` unassigns the group.',
    ),
  name: type('string').describe(
    'A unique name for the organization. Cannot contain the `|` character and must be unique within the account; a duplicate fails with 422. Cannot be cleared — an empty string or `null` fails the presence validation with 422.',
  ),
  'notes?': type('string | null').describe(
    'Any notes you have about the organization. `null` is accepted and leaves the stored value empty.',
  ),
  'organization_fields?': type('unknown | null').describe(
    'Custom organization field values, keyed by field key. See [Custom organization fields](/api-reference/ticketing/organizations/organizations/#custom-organization-fields). Only keys matching an existing organization field take effect; unknown keys are silently ignored. Requires the `user_and_organization_fields` account feature; without it the whole map is silently ignored.',
  ),
  'shared_comments?': type('boolean').describe(
    "End users in this organization are able to comment on each other's tickets. Only takes effect when `shared_tickets` is `true`.",
  ),
  'shared_tickets?': type('boolean').describe(
    "End users in this organization are able to see each other's tickets. Deprecated in favor of `ticket_restriction`, which takes precedence when both are sent in the same request.",
  ),
  'tags?': type('string[] | string').describe(
    'The tags of the organization. Accepts either an array of tags or a single string of space-separated tags. Requires the `user_and_organization_tags` account feature; without it the value is accepted and silently ignored.',
  ),
  'ticket_restriction?': type(
    "'restricted' | 'organization' | 'organization_and_descendants' | null",
  ).describe(
    "Which tickets end users in this organization can see. `restricted` hides each end user's tickets from the other end users in the organization; `organization` lets them see each other's tickets; `organization_and_descendants` extends that to end users in descendant organizations and requires the organization hierarchy to be enabled on the account, otherwise it is rejected with 422. `null` is accepted and leaves the restriction derived from `shared_tickets`. Takes precedence over `shared_tickets`.",
  ),
}).describe(
  'Organization attributes to create. Modeled on the parameters the create endpoints accept; response-only attributes such as `url`, `created_at`, `updated_at`, and `children_count` are not part of the request body. Every property other than `name` is optional.',
)

export type OrganizationCreateInputSchema = typeof OrganizationCreateInputSchema.infer

export const CreateManyOrganizationsRequestSchema = type({
  organizations: type(type(OrganizationCreateInputSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'The organizations to create. Each item is an organization input object with the same writable attributes as creating a single organization. The `name` property is the only required property for each item.',
    ),
}).describe('Accepts an array of up to 100 organization objects.')

export type CreateManyOrganizationsRequestSchema = typeof CreateManyOrganizationsRequestSchema.infer

export const OrganizationCreateOrUpdateInputSchema = type({
  'details?': type('string | null').describe(
    'Any details about the organization, such as the address. `null` clears the stored value.',
  ),
  'domain_names?': type('string[] | null | string').describe(
    'Domain names and email addresses to associate with this organization. Accepts either an array of values or a single string of values separated by commas, semicolons or spaces. **Destructive on a matched organization:** the supplied list replaces the stored list wholesale, so every omitted domain and email is deleted; `null`, an empty array and an empty string all clear them all. Omit the property entirely to leave the stored list untouched.',
  ),
  'external_id?': type('string | null | number.integer').describe(
    'A unique external id to associate the organization to an external record. Used as the second matching criterion: when `id` matches nothing, a case-insensitive match on `external_id` selects the organization to update, so "company1" and "Company1" are considered the same. `null` or an empty string skips the match and clears the stored value; a value already used by another organization returns 422.',
  ),
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'New tickets from users in this organization are automatically put in this group. `null` unassigns the group.',
    ),
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string | null')
    .describe(
      'The id of an existing organization to update. Accepts an integer or its decimal string form. If no organization has this id, matching falls back to `external_id`; only when neither matches is a new organization created. Omit it, or send `null`, to match on `external_id` alone.',
    ),
  'name?': type('string').describe(
    'A unique name for the organization. **Mandatory when creating** — if neither `id` nor `external_id` matches an existing organization, omitting it fails with 422. Optional when an existing organization is matched. Cannot contain the `|` character and must be unique within the account; a duplicate returns 422. Cannot be cleared — an empty string or `null` fails the presence validation with 422.',
  ),
  'notes?': type('string | null').describe(
    'Any notes you have about the organization. `null` clears the stored value. This is the only attribute applied for an agent restricted to `edit_notes` on a matched organization; for such an agent every other attribute here is silently ignored and the request still returns 200. `organization_fields` is the exception — it is applied for a restricted agent too. **Destructive exception:** for a caller without `edit` permission on organizations this is the only attribute applied, and it is assigned unconditionally — omitting `notes` on a matched organization clears the stored value (when `ocp_org_create_or_update_require_edit` is disabled; with it enabled such callers get 403 before matching).',
  ),
  'organization_fields?': type('unknown | null').describe(
    "Custom organization field values, keyed by field key. See [Custom organization fields](/api-reference/ticketing/organizations/organizations/#custom-organization-fields). Only keys matching an existing organization field take effect; unknown keys are silently ignored. Supplied keys are merged into the stored values, so omitted keys keep their value, and a `null` or blank value for a key deletes that field's stored value. `null` for the whole map is accepted and changes nothing. Requires the `user_and_organization_fields` account feature; without it the whole map is silently ignored.",
  ),
  'shared_comments?': type('boolean').describe(
    "End users in this organization are able to comment on each other's tickets. An explicit `null` is rejected with 400. Only takes effect when `shared_tickets` is `true` — the model resets it to `false` whenever the organization is not sharing tickets.",
  ),
  'shared_tickets?': type('boolean').describe(
    "End users in this organization are able to see each other's tickets. An explicit `null` is rejected with 400. Setting this to `false` also forces `shared_comments` to `false`. Deprecated in favor of `ticket_restriction`, which takes precedence when both are sent in the same request: `shared_tickets` is then silently dropped from the request and, when the two contradict, the response carries a top-level `warnings` array saying so (this precedence behavior requires the `enable_sync_ticket_restriction` account feature). Sent on its own, it still applies: when the `enable_sync_ticket_restriction` account feature is enabled, the stored `ticket_restriction` is synchronized to `organization` for `true` or `restricted` for `false`; with the feature disabled a non-null stored `ticket_restriction` is left unchanged (a stored `null` always reads as derived from `shared_tickets`).",
  ),
  'tags?': type('string[] | null | string').describe(
    'The tags of the organization. Accepts either an array of tags or a single string of space-separated tags. Requires the `user_and_organization_tags` account feature; without it the value is accepted and silently ignored. **Destructive on a matched organization:** the supplied list replaces the stored list wholesale, so every omitted tag is deleted; `null`, an empty array and an empty string all remove every tag. Omit the property entirely to leave the stored tags untouched.',
  ),
  'ticket_restriction?': type(
    "'restricted' | 'organization' | 'organization_and_descendants' | null",
  ).describe(
    "Which tickets end users in this organization can see. `restricted` hides each end user's tickets from the other end users in the organization; `organization` lets them see each other's tickets; `organization_and_descendants` extends that to end users in descendant organizations and requires the organization hierarchy to be enabled on the account, otherwise it is rejected with 422. Any other value is rejected with 422. `null` clears the stored restriction, which then derives from `shared_tickets`. Takes precedence over `shared_tickets` — see that property for what happens when both are sent.",
  ),
}).describe(
  'Organization attributes to create with, or to apply to the matched organization. Matching is by `id` first and then by `external_id`; when neither matches, a new organization is created from these attributes and `name` becomes mandatory. When an organization is matched, every property is optional and omitting one leaves the stored value unchanged — but see the per-property notes, as several properties replace the stored value wholesale rather than merging into it.',
)

export type OrganizationCreateOrUpdateInputSchema =
  typeof OrganizationCreateOrUpdateInputSchema.infer

export const CreateOrUpdateOrganizationRequestSchema = type({
  organization: OrganizationCreateOrUpdateInputSchema,
})

export type CreateOrUpdateOrganizationRequestSchema =
  typeof CreateOrUpdateOrganizationRequestSchema.infer

export const CreateOrganizationRequestSchema = type({ organization: OrganizationCreateInputSchema })

export type CreateOrganizationRequestSchema = typeof CreateOrganizationRequestSchema.infer

export const CreateResourceResultSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('the id of the new resource'),
  index: type('number.integer').describe('the index number of the resul'),
})

export type CreateResourceResultSchema = typeof CreateResourceResultSchema.infer

export const CreateUserGroupMembershipRequestSchema = type({
  group_membership: type({
    'default?': type('boolean').describe(
      "If true, tickets assigned directly to the agent will assume this membership's group",
    ),
    group_id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The id of a group'),
  }).describe(
    'Group membership object. Note that user_id is derived from the URL path parameter and should not be included in the request body',
  ),
})

export type CreateUserGroupMembershipRequestSchema =
  typeof CreateUserGroupMembershipRequestSchema.infer

export const CurrentUserResponseSchema = type({
  'user?': type(UserObjectSchema).and(
    type({
      'authenticity_token?': type('string').describe('CSRF token required by some Zendesk APIs.'),
    }),
  ),
})

export type CurrentUserResponseSchema = typeof CurrentUserResponseSchema.infer

export const CursorBasedExportIncrementalTicketsResponseSchema = type({
  'after_cursor?': 'string | null',
  'after_url?': 'string | null',
  'before_cursor?': 'string | null',
  'before_url?': 'string | null',
  'end_of_stream?': 'boolean',
  'tickets?': type(TicketObjectSchema).array(),
}).describe('See [Tickets](/api-reference/ticketing/tickets/tickets/) for a detailed example.\n')

export type CursorBasedExportIncrementalTicketsResponseSchema =
  typeof CursorBasedExportIncrementalTicketsResponseSchema.infer

export const CursorBasedExportIncrementalUsersResponseSchema = type({
  'after_cursor?': 'string | null',
  'after_url?': 'string | null',
  'before_cursor?': 'string | null',
  'before_url?': 'string | null',
  'end_of_stream?': 'boolean',
  'users?': type(UserObjectSchema).array(),
})

export type CursorBasedExportIncrementalUsersResponseSchema =
  typeof CursorBasedExportIncrementalUsersResponseSchema.infer

export const CustomFieldOptionObjectSchema = type({
  'allow_solving?': type('boolean').describe(
    'Whether selecting this option allows solving the ticket when the field is required to solve',
  ),
  'default?': type('boolean').describe('If true, this option is set as the default selection'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  name: type('string').describe('Name of the dropdown option'),
  'position?': type('number.integer').describe('Position of the dropdown option'),
  'raw_name?': type('string').describe('Raw name of the dropdown option'),
  'url?': type('string').describe('URL of the dropdown option'),
  value: type('string').describe('Value of the dropdown option'),
})

export type CustomFieldOptionObjectSchema = typeof CustomFieldOptionObjectSchema.infer

export const CustomFieldObjectSchema = type({
  'active?': type('boolean').describe('If true, this field is available for use'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the field was created'),
  'custom_field_options?': type(CustomFieldOptionObjectSchema)
    .array()
    .describe(
      'Required and presented for a custom field of type "dropdown". Each option is represented by an object with a `name` and `value` property',
    ),
  'description?': type('string').describe("User-defined description of this field's purpose"),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  key: type('string').describe(
    "A unique key that identifies this custom field. This is used for updating the field and referencing in placeholders. The key must consist of only letters, numbers, and underscores. It can't be only numbers",
  ),
  'position?': type('number.integer').describe('Ordering of the field relative to other fields'),
  'raw_description?': type('string').describe(
    'The dynamic content placeholder, if present, or the `description` value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_title?': type('string').describe(
    'The dynamic content placeholder, if present, or the `title` value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'regexp_for_validation?': type('string | null').describe(
    'Regular expression field only. The validation pattern for a field value to be deemed valid',
  ),
  'relationship_filter?': type({}).describe(
    'A filter definition that allows your autocomplete to filter down results',
  ),
  'system?': type('boolean').describe(
    'If true, only active and position values of this field can be changed',
  ),
  'tag?': type('string').describe(
    'Optional for custom field of type "checkbox"; not presented otherwise.',
  ),
  title: type('string').describe('The title of the custom field'),
  type: type('string').describe(
    'The custom field type: "checkbox", "currency", "date", "decimal", "dropdown", "integer", ["lookup"](/api-reference/ticketing/lookup_relationships/lookup_relationships/), "multiselect", ["parent"](/api-reference/custom-data/custom-objects/custom_object_fields/#about-parent-relationship-fields) (custom objects only), "regexp", "text", or "textarea"',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the field'),
  'url?': type('string').describe('The URL for this resource'),
})

export type CustomFieldObjectSchema = typeof CustomFieldObjectSchema.infer

export const CustomFieldOptionResponseSchema = type({
  'custom_field_option?': CustomFieldOptionObjectSchema,
})

export type CustomFieldOptionResponseSchema = typeof CustomFieldOptionResponseSchema.infer

export const CustomFieldOptionsResponseSchema = type({
  'count?': type('number.integer').describe('Total count of records retrieved'),
  'custom_field_options?': type(CustomFieldOptionObjectSchema).array(),
  'next_page?': type('string | null').describe('URL of the next page'),
  'previous_page?': type('string | null').describe('URL of the previous page'),
})

export type CustomFieldOptionsResponseSchema = typeof CustomFieldOptionsResponseSchema.infer

export const CustomObjectSchema = type({
  'allows_attachments?': type('boolean').describe(
    "If true, file attachments can be added to the object's records. If false, new attachments can't be added to the object's records, but existing attachments on records can still be viewed and downloaded",
  ),
  'allows_photos?': type('boolean').describe(
    'If true, photos can be uploaded to the records of the object. If false, new photos cannot be uploaded but existing photos can still be viewed and removed',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the object type was created'),
  'created_by_user_id?': type('string').describe('Id of a user who created the object'),
  'description?': type('string').describe('User-defined description of the object'),
  include_in_list_view: type('boolean').describe(
    "A flag setting the visibility of the object in the agent's list view. If true, all agents and admins have viewing access to the object in the Custom objects record page in the Agent Workspace. If false, only admins have viewing access",
  ),
  key: type('string').describe('A user-defined unique identifier. Writable on create only'),
  'raw_description?': type('string').describe(
    'The dynamic content placeholder, if present, or the "raw_description" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_title?': type('string').describe(
    'The dynamic content placeholder, if present, or the "title" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_title_pluralized?': type('string').describe(
    'The dynamic content placeholder, if present, or the "raw_title_pluralized" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  title: type('string').describe('User-defined display name for the object'),
  title_pluralized: type('string').describe(
    "User-defined pluralized version of the object's title",
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the object'),
  'updated_by_user_id?': type('string').describe('Id of the last user who updated the object'),
  'url?': type('string').describe('Direct link to the specific custom object'),
})

export type CustomObjectSchema = typeof CustomObjectSchema.infer

export const CustomObjectCreateInputSchema = type({
  'allows_attachments?': type('boolean').describe('Whether this object allows file attachments'),
  'allows_photos?': type('boolean').describe('Whether this object allows photo uploads'),
  'description?': type('string').describe('A description of the custom object'),
  'include_in_list_view?': type('boolean').describe('Whether to include this object in list views'),
  'key?': type('string').describe('Unique identifier. Writable on create only'),
  'title?': type('string').describe('Display name for the object'),
  'title_pluralized?': type('string').describe("Pluralized version of the object's title"),
})

export type CustomObjectCreateInputSchema = typeof CustomObjectCreateInputSchema.infer

export const CustomObjectFieldPropertiesObjectSchema = type({
  'allowed_currencies?': type('string[]').describe(
    'An array containing exactly one [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code (for example, ["USD"]). The currency code can\'t be changed after the field is created.',
  ),
  'autoincrement_enabled?': type('boolean').describe('Turns autonumbering on or off'),
  'autoincrement_next_sequence?': type('number.integer').describe(
    "The next number in the autonumbering sequence. It can't be negative or less than the current autonumbering value",
  ),
  'autoincrement_padding?': type('number.integer').describe(
    'Sets the number of digits for autogenerated numbers. Valid values are 0-9',
  ),
  'autoincrement_prefix?': type('string').describe(
    "A prefix to autogenerated numbers that can't exceed 30 characters",
  ),
  'cascade_permissions_enabled?': type('boolean').describe(
    "Parent fields only. If true, permissions for the child object's records cascade from the parent record. When enabled, agents must provide a parent record context to list or search child records. Only one parent field per child object can have this setting enabled. Default: false.",
  ),
  'is_unique?': type('boolean').describe(
    'Turns uniqueness on or off. Supported on the standard::name field and on text, integer, regexp, and lookup fields',
  ),
  'rollup_aggregated_field?': type('string | null').describe(
    'Roll-up fields only. The key of the field on the child object to aggregate. Not required for COUNT',
  ),
  'rollup_aggregated_field_title?': type('string').describe(
    'Roll-up fields only. Read-only. The display title of the aggregated child field',
  ),
  'rollup_aggregation_type?': type("'COUNT' | 'SUM' | 'MIN' | 'MAX'").describe(
    'Roll-up fields only. The aggregation operation to apply to child records. One of: "COUNT", "SUM", "MIN", "MAX"',
  ),
  'rollup_child_object?': type('string').describe(
    'Roll-up fields only. The Zendesk resource name (ZRN) of the child object whose records are aggregated. Example: "zen:custom_object:order_item". The child object must have a parent-child relationship with this field\'s object',
  ),
  'rollup_filter_criteria?': type('unknown | null').describe(
    'Roll-up fields only. Optional filter conditions (using `all`/`any` arrays) to restrict which child records are included in the aggregation. Uses the same DSL as lookup relationship filters',
  ),
}).describe(
  "A set of field-specific properties. For the standard::name field, this includes autonumbering and uniqueness settings (which can't be used together). For text, integer, regexp, and lookup fields, this includes the uniqueness setting. For currency fields, this includes the allowed currency code. For parent fields, includes the `cascade_permissions_enabled` setting. For roll-up summary fields, includes the aggregation configuration.",
)

export type CustomObjectFieldPropertiesObjectSchema =
  typeof CustomObjectFieldPropertiesObjectSchema.infer

export const CustomObjectFieldSchema = type(CustomFieldObjectSchema).and(
  type({
    'properties?': CustomObjectFieldPropertiesObjectSchema,
    'readonly?': type('boolean').describe(
      'If true, the field value cannot be set or updated by API consumers. Currently only applies to roll-up summary fields, where the value is computed automatically.',
    ),
    'relationship_target_type?': type('string').describe(
      'A representation of what type of object the field references. For lookup fields, options are "zen:user", "zen:organization", "zen:ticket", "zen:article", "zen:brand", and "zen:custom_object:{key}" where key is a custom object key. For example "zen:custom_object:apartment". For parent fields, valid options are "zen:user", "zen:organization", "zen:ticket", and "zen:custom_object:{key}". Cannot be changed after creation.',
    ),
    'required?': type('boolean').describe(
      'If true, the field must have a value when creating or updating custom object records.',
    ),
  }),
)

export type CustomObjectFieldSchema = typeof CustomObjectFieldSchema.infer

export const CustomObjectFieldFilterConditionInputSchema = type({
  'field?': type('string').describe('The name of the field on the target record to test'),
  'operator?': type('string').describe('A comparison operator, for example `is` or `is_not`'),
  'value?': type('string | null | string[]').describe('The value to compare the field against'),
}).describe(
  'A single condition in a relationship filter. Use the [Relationship Filter Definitions endpoint](#list-relationship-filter-definitions) for the fields and operators available for a target type',
)

export type CustomObjectFieldFilterConditionInputSchema =
  typeof CustomObjectFieldFilterConditionInputSchema.infer

export const CustomObjectFieldOptionInputSchema = type({
  id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string | null')
    .describe(
      'The id of the option to update, as returned by a read of the field. Pass a blank value to create a new option',
    ),
  'name?': type('string').describe('The title of the option, as shown in the admin interface'),
  'raw_name?': type('string').describe(
    'The dynamic content placeholder for the name, if the name is dynamic content. Takes precedence over `name`',
  ),
  'value?': type('string').describe('The tag for the option. Must not be blank'),
}).describe(
  'An option of a `dropdown` or `multiselect` field. `id` must be present on every member of the array: pass the id of an existing option to\nupdate it, or an empty value to add a new one. An id that matches no existing option is rejected\n',
)

export type CustomObjectFieldOptionInputSchema = typeof CustomObjectFieldOptionInputSchema.infer

export const CustomObjectFieldRelationshipFilterInputSchema = type({
  'all?': type(CustomObjectFieldFilterConditionInputSchema)
    .array()
    .describe('Logical AND. A record must match all of these conditions to be selectable'),
  'any?': type(CustomObjectFieldFilterConditionInputSchema)
    .array()
    .describe('Logical OR. A record may match any of these conditions to be selectable'),
}).describe(
  'A filter that narrows down the records a `lookup` or `parent` field can be set to. Applied only to those two field types and silently\ndropped for any other type\n',
)

export type CustomObjectFieldRelationshipFilterInputSchema =
  typeof CustomObjectFieldRelationshipFilterInputSchema.infer

export const CustomObjectFieldResponseSchema = type({
  'custom_object_field?': CustomObjectFieldSchema,
})

export type CustomObjectFieldResponseSchema = typeof CustomObjectFieldResponseSchema.infer

export const CustomObjectFieldUpdateInputSchema = type({
  'active?': type('boolean').describe('Whether the field is available for use'),
  'custom_field_options?': type(type(CustomObjectFieldOptionInputSchema).array())
    .or('null')
    .describe(
      'For `dropdown` and `multiselect` fields only; sending it for any other field type is rejected. **The array replaces the whole option\nset: every option you omit is removed, and records referencing a removed option no longer resolve a value. An empty array removes every\noption.** So list all the options you want to keep, not just the ones you are changing. `null` and `[]` do opposite things here: `null`\nis ignored and leaves the option set exactly as it is, while `[]` deletes every option — both return a 200\n',
    ),
  'description?': type('string').describe('A description of the field'),
  'position?': type('number.integer').describe(
    'The relative position of the field. Note that the [Reorder Custom Fields of an Object endpoint](#reorder-custom-fields-of-an-object) reassigns positions across every active field',
  ),
  'properties?': type(CustomObjectFieldPropertiesObjectSchema)
    .or('unknown | null')
    .describe(
      "Field-specific properties, merged into the field's current properties: a property you omit keeps its current value, and omitting the\nwhole object changes nothing. Only the properties that apply to this field's type are kept and the rest are **silently discarded** — the\nautonumbering and `is_unique` properties apply to the standard name field, `allowed_currencies` to `currency` fields,\n`cascade_permissions_enabled` to `parent` fields, and the roll-up properties to roll-up fields. Three of these are also account-gated and\nare only accepted when the feature is enabled on the account: the roll-up properties, `allowed_currencies` and\n`cascade_permissions_enabled`. Sending `allowed_currencies` without the currency feature is rejected outright. The autonumbering and\n`is_unique` properties cannot be changed once the object has any records. Use the top-level `required` property rather than `properties`\nto change whether a field is required. `null` in place of the whole object is accepted and changes nothing\n",
    ),
  'raw_description?': type('string').describe(
    'The dynamic content placeholder for the description, if the description is dynamic content. Takes precedence over `description`',
  ),
  'raw_title?': type('string').describe(
    'The dynamic content placeholder for the title, if the title is dynamic content. Takes precedence over `title`',
  ),
  'regexp_for_validation?': type('string').describe(
    'A pattern a field value must match to be valid. Honoured by `regexp` and `integer` fields',
  ),
  'relationship_filter?': type(CustomObjectFieldRelationshipFilterInputSchema)
    .or('unknown | null')
    .describe(
      'Narrows down the records the field can be set to. `null` is accepted and leaves the current filter in place',
    ),
  'required?': type('boolean').describe(
    'Whether the field must have a value when a record is created or updated. Stored as the `is_required` field property. Not editable on\nthe standard name field, which is always required\n',
  ),
  'tag?': type('string').describe(
    'For `checkbox` fields only; sending it for any other field type is rejected. It has no tagging effect on a custom object field — custom\nobject records are not tagged. Downcased before it is saved\n',
  ),
  'title?': type('string').describe('The title of the field'),
}).describe(
  'The writable attributes accepted when updating a custom object field. Every property is optional and an omitted property is left unchanged,\nwith one exception: see the deletion warning on `custom_field_options`. `key` and `type` cannot be changed — `type` is filtered out of the\nrequest and a changed `key` is rejected with a validation error. On a standard field (`standard::name`, `standard::external_id`) only\nthe title, description and properties may change (`raw_title` and `raw_description` are alternate routes to the title and description);\nanything else fails validation\n',
)

export type CustomObjectFieldUpdateInputSchema = typeof CustomObjectFieldUpdateInputSchema.infer

export const CustomObjectFieldsCreateRequestSchema = type({
  'custom_object_field?': CustomObjectFieldSchema,
})

export type CustomObjectFieldsCreateRequestSchema =
  typeof CustomObjectFieldsCreateRequestSchema.infer

export const CustomObjectFieldsReorderRequestSchema = type({
  custom_object_field_ids: type('string[]').describe(
    "The ids of the object's custom fields, in the desired order. Required",
  ),
}).describe(
  "A new ordering for the object's active custom fields. The array is treated as the complete order: any active field whose id is absent from\nit is pushed to the end of the list rather than left in place, so send every field id you want ordered. The standard fields\n(`standard::name`, `standard::external_id`) are ordered alongside the rest and are repositioned like any other field. Positions are written\ndirectly without running field validations\n",
)

export type CustomObjectFieldsReorderRequestSchema =
  typeof CustomObjectFieldsReorderRequestSchema.infer

export const CustomObjectFieldsResponseSchema = type({
  'custom_object_fields?': type(CustomObjectFieldSchema).array(),
})

export type CustomObjectFieldsResponseSchema = typeof CustomObjectFieldsResponseSchema.infer

export const CustomObjectFieldsUpdateRequestSchema = type({
  'custom_object_field?': CustomObjectFieldUpdateInputSchema,
})

export type CustomObjectFieldsUpdateRequestSchema =
  typeof CustomObjectFieldsUpdateRequestSchema.infer

export const CustomObjectLimitsResponseSchema = type({
  'count?': type('number.integer').describe('The current numnber of the requested resource'),
  'limit?': type('number.integer').describe(
    'The maximum allowed number for the requested resource',
  ),
})

export type CustomObjectLimitsResponseSchema = typeof CustomObjectLimitsResponseSchema.infer

export const CustomObjectPermissionAssignmentsResponseSchema = type({
  '[string]': type({
    'create?': type({
      'rule_id?': type(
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
        .describe('The ID of the assigned access rule, or null if no rule is assigned'),
      'rule_title?': type('string | null').describe(
        'The title of the assigned access rule, or null if no rule is assigned',
      ),
    }),
    'delete?': type({
      'rule_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
      'rule_title?': 'string | null',
    }),
    'read?': type({
      'rule_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
      'rule_title?': 'string | null',
    }),
    'update?': type({
      'rule_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
      'rule_title?': 'string | null',
    }),
  }),
}).describe(
  'Map of custom object key to its per-scope access rule assignments. Each object lists the assigned\naccess rule (if any) for the `create`, `read`, `update`, and `delete` permission scopes.\n',
)

export type CustomObjectPermissionAssignmentsResponseSchema =
  typeof CustomObjectPermissionAssignmentsResponseSchema.infer

export const CustomObjectRecordSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the object was created'),
  'created_by_user_id?': type('string').describe('Id of a user who created the object'),
  'custom_object_fields?': 'unknown',
  'custom_object_key?': type('string').describe('A user-defined unique identifier'),
  'external_id?': type('string | null').describe(
    'An id you can use to link custom object records to external data',
  ),
  'id?': type('string').describe('Automatically assigned upon creation'),
  name: type('string').describe(
    "User-defined display name for the object. If autonumbering is selected for the custom object's name field, the name isn't allowed because it's automatically generated. If uniqueness is enabled, the name must be unique.",
  ),
  'photo?': type('unknown | null').describe(
    'The record photo represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/). The `allows_photos` property must be set to true for the object. Record photos are publicly accessible via the photo `content_url`.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the object'),
  'updated_by_user_id?': type('string').describe('Id of the last user who updated the object'),
  'url?': type('string').describe('Direct link to the specific custom object'),
})

export type CustomObjectRecordSchema = typeof CustomObjectRecordSchema.infer

export const CustomObjectRecordAttachmentSchema = type({
  'content_type?': type('string').describe('The content type of the file'),
  'content_url?': type('string').describe(
    'A full URL where the attachment file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the attachment was created'),
  'created_by?': type('string').describe(
    'The name of the user who created the attachment. Omitted from responses to anonymous requests.',
  ),
  'custom_object_record_id?': type('string').describe(
    'The ID of the custom object record this attachment belongs to',
  ),
  'filename?': type('string').describe('The name of the attachment file'),
  'id?': type('string').describe('Automatically assigned when created'),
  'malware_access_override?': type('boolean').describe(
    "If true, you can download an attachment flagged as malware. If false, you can't download such an attachment. Omitted from responses to anonymous requests.",
  ),
  'malware_scan_completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the malware scan was completed. Omitted from responses to anonymous requests.',
    ),
  'malware_scan_status?': type(
    "'malware_found' | 'malware_not_found' | 'failed_to_scan' | 'not_scanned'",
  ).describe(
    'The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Omitted from responses to anonymous requests.',
  ),
  'size?': type('number.integer').describe('The size of the file in bytes'),
}).describe('A file attachment associated with a custom object record')

export type CustomObjectRecordAttachmentSchema = typeof CustomObjectRecordAttachmentSchema.infer

export const CustomObjectRecordAttachmentResponseSchema = type({
  'custom_object_record_attachment?': CustomObjectRecordAttachmentSchema,
})

export type CustomObjectRecordAttachmentResponseSchema =
  typeof CustomObjectRecordAttachmentResponseSchema.infer

export const CustomObjectRecordAttachmentUpdateRequestSchema = type({
  custom_object_record_attachment: type({
    malware_access_override: type('boolean').describe(
      'If true, allows access to an attachment flagged as malware. If false, blocks access to such an attachment.',
    ),
  }),
})

export type CustomObjectRecordAttachmentUpdateRequestSchema =
  typeof CustomObjectRecordAttachmentUpdateRequestSchema.infer

export const CustomObjectRecordAttachmentsResponseSchema = type({
  'custom_object_record_attachments?': type(CustomObjectRecordAttachmentSchema).array(),
})

export type CustomObjectRecordAttachmentsResponseSchema =
  typeof CustomObjectRecordAttachmentsResponseSchema.infer

export const CustomObjectRecordFilteredSearchConditionSchema = type({
  'field_key?': type(
    type({
      'operator?': 'string',
      'value?': type(type('string').or('number.integer')).or(
        type('string | number.integer').array(),
      ),
    }),
  ).or('null'),
  '+': 'delete',
})

export type CustomObjectRecordFilteredSearchConditionSchema =
  typeof CustomObjectRecordFilteredSearchConditionSchema.infer

export const CustomObjectRecordFilterExpressionLevel1Schema = type(
  CustomObjectRecordFilteredSearchConditionSchema,
).and('unknown')

export type CustomObjectRecordFilterExpressionLevel1Schema =
  typeof CustomObjectRecordFilterExpressionLevel1Schema.infer

export const CustomObjectRecordFilterExpressionLevel2Schema = type(
  type(CustomObjectRecordFilterExpressionLevel1Schema).or(
    type({
      $and: type(type(CustomObjectRecordFilterExpressionLevel1Schema).array()).and(
        type('unknown[] >= 1'),
      ),
      '+': 'reject',
    }),
  ),
).or(
  type({
    $or: type(type(CustomObjectRecordFilterExpressionLevel1Schema).array()).and(
      type('unknown[] >= 1'),
    ),
    '+': 'reject',
  }),
)

export type CustomObjectRecordFilterExpressionLevel2Schema =
  typeof CustomObjectRecordFilterExpressionLevel2Schema.infer

export const CustomObjectRecordFilterExpressionLevel3Schema = type(
  type(CustomObjectRecordFilterExpressionLevel1Schema).or(
    type({
      $and: type(type(CustomObjectRecordFilterExpressionLevel2Schema).array()).and(
        type('unknown[] >= 1'),
      ),
      '+': 'reject',
    }),
  ),
).or(
  type({
    $or: type(type(CustomObjectRecordFilterExpressionLevel2Schema).array()).and(
      type('unknown[] >= 1'),
    ),
    '+': 'reject',
  }),
)

export type CustomObjectRecordFilterExpressionLevel3Schema =
  typeof CustomObjectRecordFilterExpressionLevel3Schema.infer

export const CustomObjectRecordFilterExpressionLevel4Schema = type(
  type(CustomObjectRecordFilterExpressionLevel1Schema).or(
    type({
      $and: type(type(CustomObjectRecordFilterExpressionLevel3Schema).array()).and(
        type('unknown[] >= 1'),
      ),
      '+': 'reject',
    }),
  ),
).or(
  type({
    $or: type(type(CustomObjectRecordFilterExpressionLevel3Schema).array()).and(
      type('unknown[] >= 1'),
    ),
    '+': 'reject',
  }),
)

export type CustomObjectRecordFilterExpressionLevel4Schema =
  typeof CustomObjectRecordFilterExpressionLevel4Schema.infer

export const CustomObjectRecordFilterExpressionLevel5Schema = type(
  type(CustomObjectRecordFilterExpressionLevel1Schema).or(
    type({
      $and: type(type(CustomObjectRecordFilterExpressionLevel4Schema).array()).and(
        type('unknown[] >= 1'),
      ),
      '+': 'reject',
    }),
  ),
).or(
  type({
    $or: type(type(CustomObjectRecordFilterExpressionLevel4Schema).array()).and(
      type('unknown[] >= 1'),
    ),
    '+': 'reject',
  }),
)

export type CustomObjectRecordFilterExpressionLevel5Schema =
  typeof CustomObjectRecordFilterExpressionLevel5Schema.infer

export const CustomObjectRecordFilterExpressionSchema = type(
  type(CustomObjectRecordFilterExpressionLevel1Schema).or(
    type({
      $and: type(type(CustomObjectRecordFilterExpressionLevel5Schema).array()).and(
        type('unknown[] >= 1'),
      ),
      '+': 'reject',
    }),
  ),
)
  .or(
    type({
      $or: type(type(CustomObjectRecordFilterExpressionLevel5Schema).array()).and(
        type('unknown[] >= 1'),
      ),
      '+': 'reject',
    }),
  )
  .describe(
    'A recursive filter expression: either a single comparison object\n(`{ "<field>": { "$<operator>": <value> } }`) or a logical group\ncombining child expressions with `$and` / `$or`. Maximum nesting\ndepth is 5 (outermost group counts as level 1).\n',
  )

export type CustomObjectRecordFilterExpressionSchema =
  typeof CustomObjectRecordFilterExpressionSchema.infer

export const CustomObjectRecordResponseSchema = type({
  'custom_object_record?': CustomObjectRecordSchema,
})

export type CustomObjectRecordResponseSchema = typeof CustomObjectRecordResponseSchema.infer

export const CustomObjectRecordUpdateInputSchema = type({
  'custom_object_fields?': type('unknown | null').describe(
    "A map of the object's custom field keys to their new values. Merged into the record: only the keys present in the map are written and\nany field key omitted from the map keeps its current value. A field key the object does not define is ignored, and a key sent with a\nblank value (null or an empty string) clears that field's value. Two exceptions: a read-only field such as a roll-up field is validated\nrather than cleared, and the standard field keys are recognised here, so sending one with a value returns a validation error instead of being\nignored. `null` in place of the whole map is accepted and writes nothing, whereas a field key *inside* the map whose value is `null`\nclears that field\n",
  ),
  'external_id?': type('string | null').describe(
    'An id you can use to link the record to your own record keeping. Omitting it, or sending `null`, leaves the current value in place —\n`null` is accepted but is a no-op, so it cannot be used to clear the external id\n',
  ),
  'name?': type('string | null').describe(
    "The name of the record. Omitting it, or sending `null`, leaves the current name in place — `null` is accepted but is a no-op, so it\ncannot be used to clear the name. Rejected if the object's name field has `autoincrement_enabled`, and must be unique if it has\n`is_unique`\n",
  ),
  'photo?': type(
    type({
      'uploaded_data?': type('string').describe(
        'The image to upload, as a file part in a `multipart/form-data` request',
      ),
    }),
  )
    .or('null')
    .describe(
      'A photo to attach to the record. Requires `allows_photos` on the custom object. Sending an explicit null removes the current photo,\nwhereas omitting the property leaves it in place. Uploading actual image data requires a `multipart/form-data` request — see the\ncURL sample\n',
    ),
}).describe(
  "The writable attributes accepted when updating a custom object record. Every property is optional and an omitted property is left\nunchanged. `name` and `external_id` fall back to the record's current value, so they cannot be cleared by sending null — send a new\nvalue instead\n",
)

export type CustomObjectRecordUpdateInputSchema = typeof CustomObjectRecordUpdateInputSchema.infer

export const CustomObjectRecordsBulkCreateRequestSchema = type({
  'job?': type({
    'action?': 'string',
    'items?': type(type(CustomObjectRecordSchema).or('string'))
      .array()
      .describe(
        'An array of record objects for job actions that create, update, or set. An array of strings for job actions that delete.',
      ),
    'unique_field_key?': type('string').describe(
      'The key of the unique field that identifies the records. Required for the `create_or_update_by_unique_field` and `delete_by_unique_field` actions.',
    ),
  }),
})

export type CustomObjectRecordsBulkCreateRequestSchema =
  typeof CustomObjectRecordsBulkCreateRequestSchema.infer

export const CustomObjectRecordsCreateRequestSchema = type({
  'custom_object_record?': CustomObjectRecordSchema,
})

export type CustomObjectRecordsCreateRequestSchema =
  typeof CustomObjectRecordsCreateRequestSchema.infer

export const CustomObjectRecordsFilteredSearchRequestBasicSchema = type({
  'filter?': CustomObjectRecordFilteredSearchConditionSchema,
})

export type CustomObjectRecordsFilteredSearchRequestBasicSchema =
  typeof CustomObjectRecordsFilteredSearchRequestBasicSchema.infer

export const CustomObjectRecordsFilteredSearchRequestComplexSchema = type({
  'filter?': type({
    '$and?': type(CustomObjectRecordFilterExpressionSchema).array(),
    '$or?': type(CustomObjectRecordFilterExpressionSchema).array(),
  }),
})

export type CustomObjectRecordsFilteredSearchRequestComplexSchema =
  typeof CustomObjectRecordsFilteredSearchRequestComplexSchema.infer

export const CustomObjectRecordsJobsResponseSchema = type({
  'job_status?': type({
    'id?': 'string',
    'message?': 'string | null',
    'progress?': 'number.integer | null',
    'results?': type(type(CustomObjectRecordSchema).array()).or('null'),
    'status?': 'string',
    'total?': 'number.integer',
    'url?': 'string',
  }),
})

export type CustomObjectRecordsJobsResponseSchema =
  typeof CustomObjectRecordsJobsResponseSchema.infer

export const CustomObjectRecordsResponseSchema = type({
  'count?': type('number.integer').describe(
    'The number of results returned for the current request',
  ),
  'custom_object_records?': type(CustomObjectRecordSchema).array(),
  'links?': type({ next: 'string | null', prev: 'string | null' }),
  'meta?': type({
    after_cursor: 'string | null',
    before_cursor: 'string | null',
    has_more: 'boolean',
  }),
})

export type CustomObjectRecordsResponseSchema = typeof CustomObjectRecordsResponseSchema.infer

export const CustomObjectRecordsUpdateRequestSchema = type({
  'custom_object_record?': type(CustomObjectRecordUpdateInputSchema)
    .or('unknown | null')
    .describe(
      'The record attributes to update. `null` is accepted and is a no-op — the record is returned unchanged with a 200',
    ),
})

export type CustomObjectRecordsUpdateRequestSchema =
  typeof CustomObjectRecordsUpdateRequestSchema.infer

export const CustomObjectRecordsUpsertRequestSchema = type({
  'custom_object_record?': CustomObjectRecordSchema,
})

export type CustomObjectRecordsUpsertRequestSchema =
  typeof CustomObjectRecordsUpsertRequestSchema.infer

export const CustomObjectResponseSchema = type({ 'custom_object?': CustomObjectSchema })

export type CustomObjectResponseSchema = typeof CustomObjectResponseSchema.infer

export const CustomObjectUpdateInputSchema = type({
  'allows_attachments?': type('boolean').describe('Whether this object allows file attachments'),
  'allows_photos?': type('boolean').describe('Whether this object allows photo uploads'),
  'description?': type('string').describe('A description of the custom object'),
  'include_in_list_view?': type('boolean').describe('Whether to include this object in list views'),
  'title?': type('string').describe('Display name for the object'),
  'title_pluralized?': type('string').describe("Pluralized version of the object's title"),
}).describe(
  'The writable attributes accepted when updating a custom object. Every property is optional: the request hash is mass-assigned to the\nobject, so an omitted property is left unchanged. `key` is accepted by the parameter filter on create only and cannot be updated\n',
)

export type CustomObjectUpdateInputSchema = typeof CustomObjectUpdateInputSchema.infer

export const CustomObjectsCreateRequestSchema = type({
  'custom_object?': CustomObjectCreateInputSchema,
})

export type CustomObjectsCreateRequestSchema = typeof CustomObjectsCreateRequestSchema.infer

export const CustomObjectsResponseSchema = type({
  'custom_objects?': type(CustomObjectSchema).array(),
})

export type CustomObjectsResponseSchema = typeof CustomObjectsResponseSchema.infer

export const CustomObjectsUpdateRequestSchema = type({
  'custom_object?': CustomObjectUpdateInputSchema,
})

export type CustomObjectsUpdateRequestSchema = typeof CustomObjectsUpdateRequestSchema.infer

export const CustomObjectsWithTriggerCountResponseSchema = type({
  'custom_objects?': type(
    type(CustomObjectSchema).and(
      type({
        'active_trigger_count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of active triggers defined for this custom object'),
        'inactive_trigger_count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of inactive triggers defined for this custom object'),
      }),
    ),
  ).array(),
})

export type CustomObjectsWithTriggerCountResponseSchema =
  typeof CustomObjectsWithTriggerCountResponseSchema.infer

export const CustomRoleConfigurationObjectSchema = type({
  'actions_access?': type('string').describe(
    'What level of actions access the agent has. Allowed values: "none", "workflows_and_zendesk", "all"',
  ),
  'ai_agents?': type({
    'role?': type('string').describe(
      'The AI agents role granted to the agent. Allowed values: "none", "user", "editor", "full"',
    ),
  }).describe("The agent's level of access to AI agents"),
  'analytics?': type({
    'access?': type('string').describe(
      'The level of access to analytics. Allowed values: "none", "readonly", "edit", "full"',
    ),
    'brands_ticket_access?': type('string').describe(
      'Which tickets the agent can analyze, by brand. Allowed values: "all", "none", "within-brands", "selected-brands"',
    ),
    'export_analytics_data?': type('boolean').describe(
      'Whether or not the agent can export analytics data',
    ),
    'groups_ticket_access?': type('string').describe(
      'Which tickets the agent can analyze, by group. Allowed values: "all", "none", "within-groups", "selected-groups"',
    ),
    'manage_custom_alerts?': type('boolean').describe(
      'Whether or not the agent can create report alerts and receive notifications. Requires `access` of "full"',
    ),
    'manage_custom_datasets?': type('boolean').describe(
      'Whether or not the agent can define and manage custom datasets. Requires `access` of "full"',
    ),
    'ticket_access_selected_brands?': type('string[]').describe(
      'The brand ids whose tickets the agent can analyze. Used when `brands_ticket_access` is "selected-brands"',
    ),
    'ticket_access_selected_groups?': type('string[]').describe(
      'The group ids whose tickets the agent can analyze. Used when `groups_ticket_access` is "selected-groups"',
    ),
    'use_ai_dashboard_builder?': type('boolean').describe(
      'Whether or not the agent can generate dashboard datasets with natural language',
    ),
    'use_ai_dataset_builder?': type('boolean').describe(
      'Whether or not the agent can generate report-ready datasets with natural language',
    ),
    'use_analyst_copilot?': type('boolean').describe(
      'Whether or not the agent can use the analyst copilot for AI-assisted analysis',
    ),
    'use_conversational_assistant?': type('boolean').describe(
      'Whether or not the agent can use the AI-powered assistant in analytics',
    ),
    'use_deep_exploration?': type('boolean').describe(
      'Whether or not the agent can use deep exploration. Requires `use_analyst_copilot`',
    ),
    'view_zra_anomaly_detection?': type('boolean').describe(
      'Whether or not the agent can view AI-powered anomaly detection insights',
    ),
    'view_zra_trending_topics?': type('boolean').describe(
      'Whether or not the agent can view AI-powered trending-topic summaries. Requires `use_analyst_copilot`',
    ),
  }).describe(
    "The agent's access to analytics. Only available to accounts with agentic analytics permissions enabled",
  ),
  'assign_agent_statuses?': type('boolean').describe(
    'Whether or not the agent can assign agent statuses',
  ),
  'assign_tickets_to_any_group?': type('boolean').describe(
    'Whether or not the agent can assign tickets to any group',
  ),
  'brands_ticket_access?': type('string').describe(
    'What kind of ticket brands the agent can access. Allowed values: "all", "within-brands", "selected-brands"',
  ),
  'capacity_rules_access?': type('string').describe(
    'What the agent can do with capacity rules. Allowed values: "none", "all", "view-and-assign"',
  ),
  'change_management_access?': type('string').describe(
    'What level of access the agent has to change management. Allowed values: "none", "view", "full"',
  ),
  'chat_access?': type('boolean').describe('Whether or not the agent has access to Chat'),
  'delete_brands?': type('boolean').describe(
    'Whether or not the agent can delete brands. Deletion is limited by the scope of `manage_brands`: "all" allows any brand, "member" only brands the agent belongs to, and "none" disables deletion regardless of this value',
  ),
  'end_user_list_access?': type('string').describe(
    'Whether or not the agent can view lists of user profiles. Allowed values: "full", "none"',
  ),
  'end_user_profile_access?': type('string').describe(
    'What the agent can do with end-user profiles. Allowed values: "edit", "edit-within-org", "full", "readonly"',
  ),
  'execute_it_asset_management_actions?': type('boolean').describe(
    'Whether or not the agent can execute IT asset management actions',
  ),
  'explore_access?': type('string').describe('Allowed values: "edit", "full", "none", "readonly"'),
  'export_views?': type('boolean').describe('Whether or not the agent can export views'),
  'forum_access?': type('string').describe(
    'The kind of access the agent has to the community in the help center. Allowed values: "edit-topics", "full", "readonly"',
  ),
  'forum_access_restricted_content?': type('boolean').describe(
    'Whether or not the agent can access community content restricted by organization or visibility settings',
  ),
  'group_access?': type('boolean').describe('Whether or not the agent can add or modify groups'),
  'groups_ticket_access?': type('string').describe(
    'What kind of ticket groups the agent can access. Allowed values: "all", "within-groups", "selected-groups"',
  ),
  'it_asset_management_access?': type('boolean').describe(
    'Whether or not the agent can access IT asset management',
  ),
  'light_agent?': type('boolean').describe('Whether or not the agent is a light agent'),
  'macro_access?': type('string').describe(
    'What the agent can do with macros. Allowed values: "full", "manage-group", "manage-personal", "readonly"',
  ),
  'manage_api_credentials?': type('boolean').describe(
    'Whether the agent can manage API credentials',
  ),
  'manage_approval_requests?': type('boolean').describe(
    'Whether the agent can create and manage approval requests',
  ),
  'manage_brands?': type('string').describe(
    'Which brands the agent can create and update. "all" covers every brand and brand settings. "member" covers only brands the agent belongs to. Allowed values: "all", "member", "none"',
  ),
  'manage_business_rules?': type('boolean').describe(
    'Whether or not the agent can manage business rules',
  ),
  'manage_change_management_configuration?': type('boolean').describe(
    'Whether or not the agent can manage change management configuration',
  ),
  'manage_contextual_workspaces?': type('boolean').describe(
    'Whether or not the agent can view, add, and edit contextual workspaces',
  ),
  'manage_deletion_schedules?': type('string').describe(
    'What level of access the agent has to deletion schedules. Allowed values: "all", "readonly", "none"',
  ),
  'manage_dynamic_content?': type('boolean').describe(
    'Whether or not the agent can access dynamic content',
  ),
  'manage_end_user_settings?': type('boolean').describe(
    'Whether or not the agent can manage end user settings',
  ),
  'manage_extensions_and_channels?': type('boolean').describe(
    'Whether or not the agent can manage channels and extensions',
  ),
  'manage_facebook?': type('boolean').describe(
    'Whether or not the agent can manage Facebook pages',
  ),
  'manage_ip_bans?': type('boolean').describe('Whether or not the agent can manage IP bans'),
  'manage_it_asset_configuration?': type('boolean').describe(
    'Whether or not the agent can manage IT asset configuration',
  ),
  'manage_macro_content_suggestions?': type('boolean').describe(
    'Whether or not the agent can manage macro content suggestions',
  ),
  'manage_malicious_attachments?': type('boolean').describe(
    'Whether or not the agent can manage malicious attachments',
  ),
  'manage_organization_fields?': type('boolean').describe(
    'Whether or not the agent can create and manage organization fields',
  ),
  'manage_support_apps?': type('boolean').describe(
    'Whether or not the agent can manage Zendesk Support apps. Defaults to false for custom roles.',
  ),
  'manage_ticket_fields?': type('boolean').describe(
    'Whether or not the agent can create and manage ticket fields',
  ),
  'manage_ticket_forms?': type('boolean').describe(
    'Whether or not the agent can create and manage ticket forms',
  ),
  'manage_ticket_settings?': type('boolean').describe(
    'Whether or not the agent can manage ticket settings such as comments, attachments, followers, assignments, and notifications',
  ),
  'manage_user_fields?': type('boolean').describe(
    'Whether or not the agent can create and manage user fields',
  ),
  'manage_user_own_contacts?': type('boolean').describe(
    'Whether or not the agent can manage their own contact information',
  ),
  'manage_user_own_forwarding_numbers?': type('boolean').describe(
    'Whether or not the agent can manage their own forwarding numbers',
  ),
  'manage_user_own_photo?': type('boolean').describe(
    'Whether or not the agent can manage their own profile photo',
  ),
  'mask_end_user_email?': type('boolean').describe(
    'Whether or not the agent can mask end user email addresses',
  ),
  'mask_end_user_name?': type('boolean').describe(
    'Whether or not the agent can mask end user names',
  ),
  'mask_end_user_phone?': type('boolean').describe(
    'Whether or not the agent can mask end user phone numbers',
  ),
  'moderate_forums?': type('boolean').describe('Whether or not the agent can moderate forums'),
  'modify_closed_tickets?': type('boolean').describe(
    'Whether or not the agent can modify closed tickets',
  ),
  'organization_editing?': type('boolean').describe(
    'Whether or not the agent can add or modify organizations',
  ),
  'organization_notes_editing?': type('boolean').describe(
    'Whether or not the agent can add or modify organization notes',
  ),
  'read_macro_content_suggestions?': type('boolean').describe(
    'Whether or not the agent can read macro content suggestions',
  ),
  'report_access?': type('string').describe(
    'What the agent can do with reports. Allowed values: "full", "none", "readonly"',
  ),
  'side_conversation_create?': type('boolean').describe(
    'Whether or not the agent can contribute to side conversations',
  ),
  'ticket_access?': type('string').describe(
    'What kind of tickets the agent can access. Allowed values: "all", "assigned-only", "within-groups", "within-groups-and-public-groups", "within-organization"',
  ),
  'ticket_comment_access?': type('string').describe(
    'What type of comments the agent can make. Allowed values: "public", "none"',
  ),
  'ticket_deletion?': type('boolean').describe('Whether or not the agent can delete tickets'),
  'ticket_editing?': type('boolean').describe(
    'Whether or not the agent can edit ticket properties',
  ),
  'ticket_merge?': type('boolean').describe('Whether or not the agent can merge tickets'),
  'ticket_tag_editing?': type('boolean').describe('Whether or not the agent can edit ticket tags'),
  'twitter_search_access?': type('boolean').describe(
    'Whether or not the agent can access X (formerly Twitter) searches',
  ),
  'update_user_own_alias?': type('boolean').describe(
    'Whether or not the agent can update their own alias',
  ),
  'update_user_own_name?': type('boolean').describe(
    'Whether or not the agent can update their own name',
  ),
  'update_user_own_signature?': type('boolean').describe(
    'Whether or not the agent can update their own signature',
  ),
  'use_conversational_assistance?': type('boolean').describe(
    'Whether or not the agent can use Admin Copilot conversational assistance',
  ),
  'user_view_access?': type('string').describe(
    'What the agent can do with customer lists. Allowed values: "full", "manage-group", "manage-personal", "none", "readonly"',
  ),
  'view_access?': type('string').describe(
    'What the agent can do with views. Allowed values: "full", "manage-group", "manage-personal", "playonly", "readonly"',
  ),
  'view_access_logs?': type('boolean').describe('Whether or not the agent can view access logs'),
  'view_audit_logs?': type('boolean').describe('Whether or not the agent can view audit logs'),
  'view_deleted_tickets?': type('boolean').describe(
    'Whether or not the agent can view deleted tickets',
  ),
  'view_filter_tickets?': type('boolean').describe(
    'Whether or not the agent can view and apply filters to tickets',
  ),
  'view_reduced_count?': type('boolean').describe(
    'Whether or not the agent can view reduced counts',
  ),
  'voice_access?': type('boolean').describe(
    'Whether or not the agent can answer and place calls to end users',
  ),
  'voice_dashboard_access?': type('boolean').describe(
    'Whether or not the agent can view details about calls on the Talk dashboard',
  ),
}).describe('Configuration settings for the role. See [Configuration](#configuration)')

export type CustomRoleConfigurationObjectSchema = typeof CustomRoleConfigurationObjectSchema.infer

export const CustomRoleObjectSchema = type({
  'configuration?': CustomRoleConfigurationObjectSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the record was created'),
  'description?': type('string').describe('A description of the role'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned on creation'),
  name: type('string').describe('Name of the custom role'),
  role_type: type('number.integer').describe(
    "The user's role. 0 stands for a custom agent, 1 for a light agent, 2 for a chat agent, 3 for a contributor, 4 for an admin and 5 for a billing admin. See [Understanding standard agent roles in Zendesk Support](https://support.zendesk.com/hc/en-us/articles/4409155971354-Understanding-standard-agent-roles-in-Zendesk-Support) in Zendesk help",
  ),
  'team_member_count?': type('number.integer').describe(
    'The number of team members assigned to this role',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the record was last updated'),
})

export type CustomRoleObjectSchema = typeof CustomRoleObjectSchema.infer

export const CustomRoleResponseSchema = type({ 'custom_role?': CustomRoleObjectSchema })

export type CustomRoleResponseSchema = typeof CustomRoleResponseSchema.infer

export const CustomRolesResponseSchema = type({
  'custom_roles?': type(CustomRoleObjectSchema).array(),
})

export type CustomRolesResponseSchema = typeof CustomRolesResponseSchema.infer

export const CustomStatusUpdateInputSchema = type({
  'active?': type('boolean').describe(
    'True if the custom status is set as active; inactive if false',
  ),
  'agent_label?': type('string').describe(
    'The dynamic content placeholder, if present, or the "agent_label" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'description?': type('string').describe(
    'The dynamic content placeholder, if present, or the "description" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'end_user_description?': type('string').describe(
    'The dynamic content placeholder, if present, or the "end_user_description" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'end_user_label?': type('string').describe(
    'The dynamic content placeholder, if present, or the "end_user_label" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
})

export type CustomStatusUpdateInputSchema = typeof CustomStatusUpdateInputSchema.infer

export const CustomStatusCreateInputSchema = type(CustomStatusUpdateInputSchema).and(
  type({
    status_category: type("'new' | 'open' | 'pending' | 'hold' | 'solved'").describe(
      'The status category the custom ticket status belongs to',
    ),
    agent_label: 'unknown',
    end_user_label: 'unknown',
  }),
)

export type CustomStatusCreateInputSchema = typeof CustomStatusCreateInputSchema.infer

export const CustomStatusCreateRequestSchema = type({
  custom_status: CustomStatusCreateInputSchema,
})

export type CustomStatusCreateRequestSchema = typeof CustomStatusCreateRequestSchema.infer

export const CustomStatusObjectSchema = type({
  'active?': type('boolean').describe(
    'If true, the custom status is set to active, If false, the custom status is set to inactive',
  ),
  agent_label: type('string').describe(
    'The label displayed to agents. Maximum length is 48 characters',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the custom ticket status was created'),
  'default?': type('boolean').describe(
    'If true, the custom status is set to default. If false, the custom status is set to non-default',
  ),
  'description?': type('string').describe(
    'The description of when the user should select this custom ticket status',
  ),
  'end_user_description?': type('string').describe('The description displayed to end users'),
  'end_user_label?': type('string').describe(
    'The label displayed to end users. Maximum length is 48 characters',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the custom ticket status is created'),
  'raw_agent_label?': type('string').describe(
    'The dynamic content placeholder. If the dynamic content placeholder is not available, this is the "agent_label" value. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_description?': type('string').describe(
    'The dynamic content placeholder. If the dynamic content placeholder is not available, this is the "description" value. [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_end_user_description?': type('string').describe(
    'The dynamic content placeholder. If the dynamic content placeholder is not available, this is the "end_user_description" value. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_end_user_label?': type('string').describe(
    'The dynamic content placeholder. If the dynamic content placeholder is not available, this is the "end_user_label" value. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  status_category: type("'new' | 'open' | 'pending' | 'hold' | 'solved'").describe(
    'The status category the custom ticket status belongs to',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the custom ticket status was last updated'),
  'url?': type('string').describe('The URL for this resource'),
})

export type CustomStatusObjectSchema = typeof CustomStatusObjectSchema.infer

export const CustomStatusResponseSchema = type({ 'custom_status?': CustomStatusObjectSchema })

export type CustomStatusResponseSchema = typeof CustomStatusResponseSchema.infer

export const CustomStatusUpdateRequestSchema = type({
  'custom_status?': CustomStatusUpdateInputSchema,
})

export type CustomStatusUpdateRequestSchema = typeof CustomStatusUpdateRequestSchema.infer

export const CustomStatusesResponseSchema = type({
  'custom_statuses?': type(CustomStatusObjectSchema).array(),
})

export type CustomStatusesResponseSchema = typeof CustomStatusesResponseSchema.infer

export const DefinitionsResponseSchema = type({
  'definitions?': type({
    'conditions_all?': type(
      type({
        'group?': 'string',
        'nullable?': 'boolean',
        'operators?': type(
          type({ 'terminal?': 'boolean', 'title?': 'string', 'value?': 'string' }),
        ).array(),
        'repeatable?': 'boolean',
        'subject?': 'string',
        'title?': 'string',
        'type?': 'string',
        'values?': type(
          type({ 'enabled?': 'boolean', 'title?': 'string', 'value?': 'string' }),
        ).array(),
      }),
    ).array(),
    'conditions_any?': type(
      type({
        'group?': 'string',
        'nullable?': 'boolean',
        'operators?': type(
          type({ 'terminal?': 'boolean', 'title?': 'string', 'value?': 'string' }),
        ).array(),
        'repeatable?': 'boolean',
        'subject?': 'string',
        'title?': 'string',
        'type?': 'string',
        'values?': type(
          type({ 'enabled?': 'boolean', 'title?': 'string', 'value?': 'string' }),
        ).array(),
      }),
    ).array(),
  }),
})

export type DefinitionsResponseSchema = typeof DefinitionsResponseSchema.infer

export const DeletedUserObjectSchema = type({
  active: 'boolean',
  created_at: 'string',
  email: 'string | null',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  locale: 'string',
  locale_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  organization_id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  phone: 'string | null',
  photo: type(type({})).or('null'),
  role: 'string',
  'separation?': type(
    type({
      'brand_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'scope?': "'account' | 'brand'",
    }),
  )
    .or('null')
    .describe('Brand separation information for the deleted user'),
  shared_phone_number: 'string | null',
  time_zone: 'string',
  updated_at: 'string',
  url: 'string',
})

export type DeletedUserObjectSchema = typeof DeletedUserObjectSchema.infer

export const DeletedUserResponseSchema = type({ 'deleted_user?': DeletedUserObjectSchema })

export type DeletedUserResponseSchema = typeof DeletedUserResponseSchema.infer

export const DeletedUsersResponseSchema = type({
  'deleted_users?': type(DeletedUserObjectSchema).array(),
})

export type DeletedUsersResponseSchema = typeof DeletedUsersResponseSchema.infer

export const DeletionScheduleSchema = type({
  'active?': type('boolean').describe('Whether the deletion schedule is active'),
  'conditions?': ConditionsObjectSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the deletion schedule was created'),
  'default?': type('boolean').describe('Whether the deletion schedule is the default'),
  'description?': type('string').describe('The description of the deletion schedule'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the deletion schedule'),
  'object?': type('string').describe(
    "Represents the entity the schedule will delete. Cannot be modified after schedule creation. Can be one of `'zen:ticket'`, `'zen:user'`, `'zen:attachment'`, `'zen:bot_only_conversation'`, or `'zen:custom_object:CUSTOM_OBJECT_KEY'`.",
  ),
  'title?': type('string').describe('The title of the deletion schedule'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the deletion schedule was last updated'),
  'url?': type('string').describe('Url for obtaining the deletion schedule JSON'),
})

export type DeletionScheduleSchema = typeof DeletionScheduleSchema.infer

export const DeviceErrorResponseSchema = type({
  'description?': type('string').describe('Human-readable error description'),
  'error?': type('string').describe('Error message'),
}).describe('Error response for a failed device operation')

export type DeviceErrorResponseSchema = typeof DeviceErrorResponseSchema.infer

export const DeviceInputSchema = type({
  device: type({ name: type('string').describe('Name of the device') }).describe(
    'Device properties to update',
  ),
}).describe('Request body for updating a device')

export type DeviceInputSchema = typeof DeviceInputSchema.infer

export const DeviceObjectSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was created'),
  current: type('boolean').describe('true if this is the current device'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'ip?': type('string | null').describe('Last seen IP address for the device'),
  'last_active_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this device was last active'),
  'location?': type('string | null').describe('Geolocation of last seen IP address'),
  mobile: type('boolean').describe('Whether this is a mobile device'),
  'name?': type('string | null').describe('Name of the device'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was last updated'),
  url: type('string.url').describe("URL of the user's devices collection"),
  'user_agent?': type('string | null').describe('Last seen user agent for the device'),
}).describe('Represents a device from which a user has accessed Zendesk')

export type DeviceObjectSchema = typeof DeviceObjectSchema.infer

export const DeviceResponseSchema = type({ device: DeviceObjectSchema }).describe(
  'Response containing a single device',
)

export type DeviceResponseSchema = typeof DeviceResponseSchema.infer

export const DevicesResponseSchema = type({
  devices: type(DeviceObjectSchema).array().describe('Array of device objects'),
}).describe('Response containing a list of devices')

export type DevicesResponseSchema = typeof DevicesResponseSchema.infer

export const DynamicContentItemVariantInputSchema = type({
  content: type('string').describe(
    "The content of the variant. Evaluated as Liquid in the `dc` namespace, so it must be valid Liquid and must not\nreference the item's own placeholder. Cannot be blank.\n",
  ),
  'default?': type('boolean | null').describe(
    "Whether this variant is the item's default variant. Exactly one variant in the array must set it to `true`, and the\nrequest is rejected if none does. Only the literal `true` counts — `null` and any other value are treated as\n`false`. If more than one variant sets it to `true`, only the last of them is stored as the default and the earlier\nones are silently discarded.\n",
  ),
  locale_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The locale of the variant. Must be an existing locale id, and each locale may appear at most once per item.\n',
    ),
}).describe(
  'A variant supplied in the `variants` array of a Create Item request. Create Item accepts a narrower set of attributes\nthan the Item Variants API does, so this schema is not interchangeable with a standalone variant request body.\n',
)

export type DynamicContentItemVariantInputSchema = typeof DynamicContentItemVariantInputSchema.infer

export const DynamicContentInputSchema = type({
  'content?': type('string').describe(
    "The content of the item's default variant. Use this together with `default_locale_id` as a shorthand for creating\nan item with a single variant. Required when `variants` is omitted — without it the default variant has no content\nand the request is rejected. **Must not be sent together with `variants`** — the two forms are mutually\nexclusive, and sending both returns a 400 `Invalid attribute` error whatever the value is.\n",
  ),
  'default_locale_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The default locale of the item, which becomes the locale of its default variant. Must be one of the locales the\naccount has active. Required unless `variants` is supplied, in which case this value is **ignored** and the default\nlocale is taken from the variant whose `default` is `true`. A `null` is therefore only accepted alongside\n`variants`; without `variants` it is rejected.\n',
    ),
  name: type('string').describe(
    "The unique name of the item. Must be unique within the account, must not contain non-ASCII characters and must not\nend in a hyphen. The item's `placeholder` is derived from it, and a name whose derived placeholder is already in\nuse is also rejected.\n",
  ),
  'variants?': type(
    type(type(DynamicContentItemVariantInputSchema).array()).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe(
      'The variants to create for the item. Exactly one of them must have `default` set to `true`; if none does, the\nrequest is rejected because the item would have no default variant. Supplying this array makes `default_locale_id`\ninert, and `content` must not be sent alongside it. A `null` is treated as if the array were omitted, so the item is\ncreated from `default_locale_id` and `content` instead; an empty array is **not** equivalent and is rejected.\n',
    ),
}).describe(
  'A new dynamic content item. There are two ways to give it a default variant: supply `default_locale_id` and `content` to\ncreate a single variant, or supply the `variants` array. `content` must not be combined with `variants`;\n`default_locale_id` may be sent alongside `variants` but is ignored.\n',
)

export type DynamicContentInputSchema = typeof DynamicContentInputSchema.infer

export const DynamicContentVariantObjectSchema = type({
  'active?': type('boolean').describe('If the variant is active and usable'),
  content: type('string').describe('The content of the variant'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the variant was created'),
  'default?': type('boolean').describe('If the variant is the default for the item it belongs to'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the variant is created'),
  locale_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An active locale'),
  'outdated?': type('boolean').describe('If the variant is outdated'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the variant was last updated'),
  'url?': type('string').describe('The API url of the variant'),
})

export type DynamicContentVariantObjectSchema = typeof DynamicContentVariantObjectSchema.infer

export const DynamicContentObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was created'),
  default_locale_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The default locale for the item. Must be one of the [locales the account has active](/api-reference/ticketing/account-configuration/locales/#list-locales).',
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when creating items'),
  name: type('string').describe('The unique name of the item'),
  'outdated?': type('boolean').describe('Indicates the item has outdated variants within it'),
  'placeholder?': type('string').describe(
    'Automatically generated placeholder for the item, derived from name',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was last updated'),
  'url?': type('string').describe('The API url of this item'),
  variants: type(DynamicContentVariantObjectSchema)
    .array()
    .describe(
      'All variants within this item. See [Dynamic Content Item Variants](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/)',
    ),
})

export type DynamicContentObjectSchema = typeof DynamicContentObjectSchema.infer

export const DynamicContentRequestSchema = type({ item: DynamicContentInputSchema })

export type DynamicContentRequestSchema = typeof DynamicContentRequestSchema.infer

export const DynamicContentResponseSchema = type({ 'item?': DynamicContentObjectSchema })

export type DynamicContentResponseSchema = typeof DynamicContentResponseSchema.infer

export const DynamicContentUpdateInputSchema = type({
  'name?': type('string').describe(
    "The new unique name of the item. Must be unique within the account, must not contain non-ASCII characters and must\nnot end in a hyphen. The item's `placeholder` is **not** regenerated when the name changes — it keeps the value\nderived from the name the item was created with.\n",
  ),
}).describe(
  'The item attributes to change. The name is the only attribute this endpoint can change; use the\n[Item Variants API](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/) to add, update or delete\nvariants. Sending no attributes is accepted and changes nothing.\n',
)

export type DynamicContentUpdateInputSchema = typeof DynamicContentUpdateInputSchema.infer

export const DynamicContentUpdateRequestSchema = type({ item: DynamicContentUpdateInputSchema })

export type DynamicContentUpdateRequestSchema = typeof DynamicContentUpdateRequestSchema.infer

export const DynamicContentVariantBulkUpdateItemSchema = type({
  'active?': type('boolean | null').describe(
    "Whether the variant is used when a user's locale matches it. Forced to `true` while the variant is the item's default, so `false` is\nsilently ignored for that variant. `null` is accepted and stores no value, which reads the same as `false`\n",
  ),
  'content?': type('string').describe(
    "The content of the variant. Cannot be blank, and is parsed as a Liquid template: invalid Liquid is rejected, as is content that\nreferences its own item's `{{dc.<identifier>}}` placeholder\n",
  ),
  'default?': type('boolean | null').describe(
    "Whether the variant is the item's default, used as the fallback when no variant matches the user's locale. Setting it to `true` demotes\nthe item's previous default, and while a variant is the default it is always active and cannot be deleted. `null` is accepted and behaves\nthe same as `false`\n",
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the variant to update. An item without it, or with an id that is not a variant of this item, fails that item alone rather than the request',
    ),
}).describe(
  "A single variant to update. The update is partial — any omitted attribute is left unchanged. `locale_id` is not accepted: a variant's locale\nis fixed at creation, and sending it has no effect\n",
)

export type DynamicContentVariantBulkUpdateItemSchema =
  typeof DynamicContentVariantBulkUpdateItemSchema.infer

export const DynamicContentVariantInputSchema = type({
  'active?': type('boolean | null').describe(
    "Whether the variant is used when a user's locale matches it. Defaults to `true`, and is forced to `true` when the variant is the item's\ndefault. `null` is accepted and stores no value, which reads the same as `false`\n",
  ),
  content: type('string').describe(
    "The content of the variant. Cannot be blank, and is parsed as a Liquid template: invalid Liquid is rejected, as is content that\nreferences its own item's `{{dc.<identifier>}}` placeholder\n",
  ),
  'default?': type('boolean | null').describe(
    "Whether the variant is the item's default, used as the fallback when no variant matches the user's locale. Setting it to `true` demotes\nthe item's previous default, and while a variant is the default it is always active and cannot be deleted. `null` is accepted and behaves\nthe same as `false`\n",
  ),
  locale_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the locale the variant provides content for. Must be an existing locale id, and only one variant per locale is allowed for an\nitem — a second variant for the same locale is rejected. The locale of an existing variant cannot be changed\n',
    ),
}).describe('The writable attributes accepted when creating a dynamic content item variant')

export type DynamicContentVariantInputSchema = typeof DynamicContentVariantInputSchema.infer

export const DynamicContentVariantRequestSchema = type({
  variant: DynamicContentVariantInputSchema,
})

export type DynamicContentVariantRequestSchema = typeof DynamicContentVariantRequestSchema.infer

export const DynamicContentVariantResponseSchema = type({
  'variant?': DynamicContentVariantObjectSchema,
})

export type DynamicContentVariantResponseSchema = typeof DynamicContentVariantResponseSchema.infer

export const DynamicContentVariantUpdateInputSchema = type({
  'active?': type('boolean | null').describe(
    "Whether the variant is used when a user's locale matches it. Forced to `true` while the variant is the item's default, so `false` is\nsilently ignored for that variant. `null` is accepted and stores no value, which reads the same as `false`\n",
  ),
  'content?': type('string').describe(
    "The content of the variant. Cannot be blank, and is parsed as a Liquid template: invalid Liquid is rejected, as is content that\nreferences its own item's `{{dc.<identifier>}}` placeholder\n",
  ),
  'default?': type('boolean | null').describe(
    "Whether the variant is the item's default, used as the fallback when no variant matches the user's locale. Setting it to `true` demotes\nthe item's previous default, and while a variant is the default it is always active and cannot be deleted. `null` is accepted and behaves\nthe same as `false`\n",
  ),
}).describe(
  "The writable attributes accepted when updating a dynamic content item variant. The update is partial — any omitted attribute is left\nunchanged, and sending no attributes at all is accepted and changes nothing. `locale_id` is not accepted: a variant's locale is fixed at\ncreation, and sending it has no effect\n",
)

export type DynamicContentVariantUpdateInputSchema =
  typeof DynamicContentVariantUpdateInputSchema.infer

export const DynamicContentVariantUpdateRequestSchema = type({
  variant: type(DynamicContentVariantUpdateInputSchema)
    .or(type(type({})).or('null'))
    .describe(
      'The attributes to update. `null` is accepted and is a no-op — the variant is returned unchanged with a 200',
    ),
})

export type DynamicContentVariantUpdateRequestSchema =
  typeof DynamicContentVariantUpdateRequestSchema.infer

export const DynamicContentVariantsCreateManyRequestSchema = type({
  variants: type(type(DynamicContentVariantInputSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'The variants to create. The request is rejected with a 400 if the array is missing or empty, or if it holds more than 100 variants —\nthe shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are created by a background job, so each one succeeds or fails\nindependently: a variant with a missing or invalid attribute fails on its own rather than failing the request. Check the returned job\nstatus for the per-variant result\n',
    ),
})

export type DynamicContentVariantsCreateManyRequestSchema =
  typeof DynamicContentVariantsCreateManyRequestSchema.infer

export const DynamicContentVariantsResponseSchema = type({
  'variants?': type(DynamicContentVariantObjectSchema).array(),
})

export type DynamicContentVariantsResponseSchema = typeof DynamicContentVariantsResponseSchema.infer

export const DynamicContentVariantsUpdateManyRequestSchema = type({
  variants: type(type(DynamicContentVariantBulkUpdateItemSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'The variants to update, each identified by its id. The request is rejected with a 400 if the array is missing or empty, or if it holds\nmore than 100 variants — the shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are updated by a background job, so each one\nsucceeds or fails independently — check the returned job status for the per-variant result\n',
    ),
})

export type DynamicContentVariantsUpdateManyRequestSchema =
  typeof DynamicContentVariantsUpdateManyRequestSchema.infer

export const DynamicContentsResponseSchema = type({
  'items?': type(DynamicContentObjectSchema).array(),
})

export type DynamicContentsResponseSchema = typeof DynamicContentsResponseSchema.infer

export const RecipientObjectSchema = type({
  'delivery_status?': type({
    'code?': type('string').describe('The delivery status code (SMTP code and DSN code)'),
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The delivery status id'),
    'message?': type('string').describe('The delivery status description'),
    'name?': type('string').describe('The delivery status type (key)'),
  }).describe('Details about the delivery status'),
  'email_address?': type('string').describe("The recipient's email address"),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The recipient's user id"),
})

export type RecipientObjectSchema = typeof RecipientObjectSchema.infer

export const EmailNotificationObjectSchema = type({
  'comment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The comment ID associated to this email notification'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this email notification was created'),
  'email_id?': type('string').describe('The email ID of this email notification'),
  'message_id?': type('string').describe('The value of the Message-Id header of the email'),
  'notification_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The notification id of this email notification'),
  'recipients?': type(RecipientObjectSchema)
    .array()
    .describe('The list of recipients associated to this email notification'),
  'ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ticket ID associated to this email notification'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this email notification was last updated'),
  'url?': type('string').describe('The API url of this email notification'),
})

export type EmailNotificationObjectSchema = typeof EmailNotificationObjectSchema.infer

export const EmailNotificationResponseSchema = type({
  'email_notification?': EmailNotificationObjectSchema,
})

export type EmailNotificationResponseSchema = typeof EmailNotificationResponseSchema.infer

export const EmailNotificationTemplateCreateRequestSchema = type({
  email_notification_template: type({
    body: type('string')
      .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
      .describe('Email body. Maximum 5000 characters. May include Zendesk placeholders.'),
    'brand_ids?': type('string[] | null').describe(
      'Active brand ids to assign, as strings. Omit this property, send an empty array, or send null to leave the template unassigned.\nBrands that already belong to another template are rejected unless the `reassign_brands` query parameter is true.\n',
    ),
    subject: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Email subject. Maximum 255 characters. May include Zendesk placeholders.'),
    template_name: type('string').describe('Display name of the template'),
  }),
})

export type EmailNotificationTemplateCreateRequestSchema =
  typeof EmailNotificationTemplateCreateRequestSchema.infer

export const EmailNotificationTemplateNotFoundErrorSchema = type({
  'error?': type({
    'message?': type('string').describe('Human-readable error message'),
    'title?': type('string').describe('Error title'),
  }),
})

export type EmailNotificationTemplateNotFoundErrorSchema =
  typeof EmailNotificationTemplateNotFoundErrorSchema.infer

export const EmailNotificationTemplateObjectSchema = type({
  'body?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('Email body. Maximum 5000 characters. May include Zendesk placeholders.'),
  'brand_ids?': type('string[]').describe(
    'Active brand ids assigned to this template, returned as strings.\nA brand can belong to only one template. The default template is not assigned to brands.\n',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this template was created'),
  'default?': type('boolean').describe('Whether this template is the account default'),
  'default_body?': type('string').describe(
    'The built-in default email body, before any customization. Present only on the default template.\nUse it to pre-fill a new template.\n',
  ),
  'default_subject?': type('string').describe(
    'The built-in default email subject, before any customization. Present only on the default template.\nUse it to pre-fill a new template.\n',
  ),
  'id?': type('string').describe(
    "The template id. The unsaved account default uses 0.\nAfter the default is saved, requests to id 0 still address that template, and the response id is the saved template's id.\n",
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Email subject. Maximum 255 characters. May include Zendesk placeholders.'),
  'template_name?': type('string').describe('Display name of the template'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this template was last updated'),
  'url?': type('string.url').describe('The API URL of this email notification template'),
})

export type EmailNotificationTemplateObjectSchema =
  typeof EmailNotificationTemplateObjectSchema.infer

export const EmailNotificationTemplateRecordInvalidErrorSchema = type({
  'description?': type('string').describe('Error summary'),
  'details?': type({ '[string]': 'string[]' }).describe(
    'Validation messages keyed by attribute. Subject and body length failures are returned under base.\nBrand failures are returned under brand_ids.\n',
  ),
  'error?': type('string').describe('Error code'),
})

export type EmailNotificationTemplateRecordInvalidErrorSchema =
  typeof EmailNotificationTemplateRecordInvalidErrorSchema.infer

export const EmailNotificationTemplateRequestErrorSchema = type({
  'description?': type('string').describe('Human-readable error message'),
  'error?': type('string').describe('Error code'),
})

export type EmailNotificationTemplateRequestErrorSchema =
  typeof EmailNotificationTemplateRequestErrorSchema.infer

export const EmailNotificationTemplateResponseSchema = type({
  'email_notification_template?': EmailNotificationTemplateObjectSchema,
})

export type EmailNotificationTemplateResponseSchema =
  typeof EmailNotificationTemplateResponseSchema.infer

export const EmailNotificationTemplateUpdateRequestSchema = type({
  email_notification_template: type({
    'body?': type('string')
      .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
      .describe('Email body. Maximum 5000 characters. May include Zendesk placeholders.'),
    'brand_ids?': type('string[] | null').describe(
      'Active brand ids to assign, as strings. Omit this property to keep the current brands.\nSend an empty array or null to remove every brand. Ignored when the id is 0.\nBrands that already belong to another template are rejected unless the `reassign_brands` query parameter is true.\n',
    ),
    'subject?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Email subject. Maximum 255 characters. May include Zendesk placeholders.'),
    'template_name?': type('string').describe('Display name of the template'),
  }).describe(
    'Fields to change. Omitted template_name, subject, and body values are left unchanged.\nUpdating id 0 ignores brand_ids.\n',
  ),
})

export type EmailNotificationTemplateUpdateRequestSchema =
  typeof EmailNotificationTemplateUpdateRequestSchema.infer

export const EmailNotificationTemplatesResponseSchema = type(
  type({
    'email_notification_templates?': type(EmailNotificationTemplateObjectSchema)
      .array()
      .describe('Email notification templates for this page'),
  }),
).and(CursorPaginationMetaSchema)

export type EmailNotificationTemplatesResponseSchema =
  typeof EmailNotificationTemplatesResponseSchema.infer

export const EmailNotificationsResponseSchema = type({
  'email_notifications?': type(EmailNotificationObjectSchema).array(),
})

export type EmailNotificationsResponseSchema = typeof EmailNotificationsResponseSchema.infer

export const EmailSettingsResponseSchema = type({
  'settings?': type({ 'email?': AccountSettingsEmailObjectSchema }),
})

export type EmailSettingsResponseSchema = typeof EmailSettingsResponseSchema.infer

export const EndUserIdentityCreateInputSchema = type({
  'auto_ownership?': type('boolean | null').describe(
    'When true, creates the email identity as "owned", or as "shared" if another user owns the address. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'ownership?': type("'owned' | 'shared' | null").describe(
    'Sets the email identity to "owned" or "shared". Defaults to "owned". See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'primary?': type('boolean | null').describe(
    'Makes the new identity the primary one. null is accepted and ignored. Only takes effect for `email` identities. For a verified\nemail identity (`verified: true` or `verification_method: low`) the identity becomes primary\nimmediately; for an unverified one the promotion is deferred - the verification email link carries\n`make_primary=true`, so the identity becomes primary (and the former primary is removed) when the\nrecipient verifies. Ignored for non-email identity types, including `google`.\n\nTo promote an identity that already exists, use the\n[Make Identity Primary](#make-identity-primary) endpoint instead.\n',
  ),
  type: type(
    "'email' | 'twitter' | 'facebook' | 'google' | 'agent_forwarding' | 'phone_number' | 'messaging' | 'slack'",
  ).describe(
    'The type of identity to create.\n\nOnly the types listed here can be created through this endpoint. The remaining identity types\n(`any_channel`, `foreign`, `sdk`, `microsoft`) are created by internal systems only, and a request\nfor one of them is rejected with a `400`.\n\n`messaging` and `slack` back internal channel integrations. `slack` additionally requires the\nSlack identity feature to be enabled on the account.\n',
  ),
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The identifier for this identity. An email address for `email` and `google`, the screen name for\n`twitter`, the Facebook user id for `facebook`, and an E.164 phone number for `phone_number` and\n`agent_forwarding`. Phone numbers are validated unless the account has phone number validation\nturned off.\n',
    ),
  'verification_method?': type("'none' | 'low' | null").describe(
    'The verification state to create the identity with. `low` creates a verified identity and\nsuppresses the verification email. Only `none` and `low` are accepted here; the higher methods\n(`sso`, `embed`, `full`) are set by the corresponding authentication flows.\n\nHas no effect for `phone_number` and `agent_forwarding` identities, which are always verified, nor\nfor `slack`. Also ignored when creating an email identity (including `google`) for the account owner: that identity is\nalways created unverified and a verification email is sent.\n\nnull is accepted and treated exactly like `none`. Because this property wins over `verified`,\nsending `verified: true` alongside `verification_method: null` creates an unverified identity.\n',
  ),
  'verified?': type('boolean | null').describe(
    'Creates the identity already verified, equivalent to `verification_method: low`. Deprecated - use\n`verification_method` instead. Ignored when `verification_method` is also sent - that property\nwins. null is accepted and treated exactly like `false`.\n\nHas no effect for `phone_number` and `agent_forwarding` identities, which are always verified, nor\nfor `slack`. Also ignored when creating an email identity (including `google`) for the account owner: that identity is\nalways created unverified and a verification email is sent.\n',
  ),
})

export type EndUserIdentityCreateInputSchema = typeof EndUserIdentityCreateInputSchema.infer

export const EndUserIdentityCreateRequestSchema = type({
  identity: EndUserIdentityCreateInputSchema,
})

export type EndUserIdentityCreateRequestSchema = typeof EndUserIdentityCreateRequestSchema.infer

export const EndUserPermissionPolicyResponseSchema = type({
  'policy?': type('string').describe('The permission policy serialized as a JSON string'),
}).describe('The end user permission policy for the account')

export type EndUserPermissionPolicyResponseSchema =
  typeof EndUserPermissionPolicyResponseSchema.infer

export const ErrorsSchema = type({ 'errors?': type(ErrorSchema).array() })

export type ErrorsSchema = typeof ErrorsSchema.infer

export const EssentialsCardAvailableFieldObjectSchema = type({
  'active?': type('boolean').describe('If true, this field is available for use\n'),
  'id?': type('number.integer').describe(
    "The id of the field. For custom fields, this is the field's record id. For standard fields, which have\nno record id, this is a generated integer derived from a CRC32 hash of the field's `zrn` so that each\nstandard field still has a stable, unique `id`.\n",
  ),
  'key?': type('string').describe(
    "A unique key that identifies the field. For custom fields, this is the field's key. For standard\nfields, which have no key, this is derived from the last segment of the field's `zrn`.\n",
  ),
  'title?': type('string | null').describe('The title of the field. Null for standard fields.\n'),
  'type?': type('string').describe('The type of the field\n'),
  'zrn?': type('string').describe('A unique key that identifies the field\n'),
})

export type EssentialsCardAvailableFieldObjectSchema =
  typeof EssentialsCardAvailableFieldObjectSchema.infer

export const EssentialsCardAvailableCustomFieldsResponseSchema = type({
  'count?': type('number.integer').describe(
    'The number of results returned for the current request',
  ),
  'fields?': type(EssentialsCardAvailableFieldObjectSchema).array(),
  'links?': type({ next: 'string | null', prev: 'string | null' }),
  'meta?': type({
    after_cursor: 'string | null',
    before_cursor: 'string | null',
    has_more: 'boolean',
  }),
})

export type EssentialsCardAvailableCustomFieldsResponseSchema =
  typeof EssentialsCardAvailableCustomFieldsResponseSchema.infer

export const EssentialsCardAvailableStandardFieldsResponseSchema = type({
  'fields?': type(EssentialsCardAvailableFieldObjectSchema).array(),
})

export type EssentialsCardAvailableStandardFieldsResponseSchema =
  typeof EssentialsCardAvailableStandardFieldsResponseSchema.infer

export const EssentialsCardObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time the essentials card were created'),
  'default?': type('boolean').describe(
    'If true, the system has used the first twenty fields for the custom object type as the essentials card.',
  ),
  fields: type('unknown[]').describe(
    'Fields that are displayed in the essentials card details. The order is defined by the order of the fields in the array',
  ),
  'id?': type('string | null').describe('id of the essentials card\n'),
  'key?': type('string').describe('Object type. Example: `zen:user` refers to `User` type\n'),
  'layout?': type('string').describe('layout type\n'),
  'max_count?': type('number.integer').describe(
    'Maximum number of fields allowed in the essentials card',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time the essentials card were last updated'),
})

export type EssentialsCardObjectSchema = typeof EssentialsCardObjectSchema.infer

export const EssentialsCardPanelBadRequestErrorSchema = type({
  'description?': type('string').describe('A human-readable explanation of the error'),
  'error?': type('string').describe('A short machine-readable error code'),
})

export type EssentialsCardPanelBadRequestErrorSchema =
  typeof EssentialsCardPanelBadRequestErrorSchema.infer

export const EssentialsCardPanelUpdateRequestSchema = type({
  object_layout: type({
    fields: type(
      type({
        'id?': type('number.integer').describe('The id of the custom field.'),
        'zrn?': type('string').describe('A unique key that identifies the field.'),
      }),
    )
      .array()
      .describe(
        'The ordered list of fields to display on the panel. Each entry must identify a field either by\n`zrn` (standard fields, and custom fields that support addressing by `zrn`) or by `id` (custom\nfields).\n',
      ),
  }),
})

export type EssentialsCardPanelUpdateRequestSchema =
  typeof EssentialsCardPanelUpdateRequestSchema.infer

export const EssentialsCardResponseSchema = type({ 'object_layout?': EssentialsCardObjectSchema })

export type EssentialsCardResponseSchema = typeof EssentialsCardResponseSchema.infer

export const EssentialsCardsResponseSchema = type({
  'object_layouts?': type(EssentialsCardObjectSchema).array(),
})

export type EssentialsCardsResponseSchema = typeof EssentialsCardsResponseSchema.infer

export const OrganizationObjectSchema = type({
  'children_count?': type('number.integer').describe(
    'Number of direct children when organization hierarchy is enabled, 0 otherwise',
  ),
  'created_at?': type('string').describe('The time the organization was created'),
  'details?': type('string | null').describe(
    'Any details obout the organization, such as the address',
  ),
  'domain_names?': type('string[]').describe(
    'An array of domain names associated with this organization',
  ),
  'external_id?': type('string | null').describe(
    'A unique external id to associate organizations to an external record. The id is case-insensitive. For example, "company1" and "Company1" are considered the same',
  ),
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('New tickets from users in this organization are automatically put in this group'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the organization is created'),
  name: type('string').describe('A unique name for the organization'),
  'notes?': type('string | null').describe('Any notes you have about the organization'),
  'organization_fields?': type(type({ '[string]': 'string | number | boolean | string[] | null' }))
    .or('null')
    .describe(
      'Custom fields for this organization. See [Custom organization fields](/api-reference/ticketing/organizations/organizations/#custom-organization-fields)',
    ),
  'shared_comments?': type('boolean').describe(
    "End users in this organization are able to comment on each other's tickets",
  ),
  'shared_tickets?': type('boolean').describe(
    "End users in this organization are able to see each other's tickets. This property will be deprecated in the future. Use `ticket_restriction` instead.",
  ),
  'tags?': type('string[]').describe('The tags of the organization'),
  'ticket_restriction?': type("'restricted' | 'organization'").describe(
    'Which tickets end users in this organization can see. Possible values are "restricted" or "organization". Takes precedence over the `shared_tickets` property.',
  ),
  'updated_at?': type('string').describe('The time of the last update of the organization'),
  'url?': type('string').describe('The API url of this organization'),
})

export type OrganizationObjectSchema = typeof OrganizationObjectSchema.infer

export const ExportIncrementalOrganizationsResponseSchema = type({
  'count?': 'number.integer',
  'end_of_stream?': 'boolean',
  'end_time?': 'number.integer',
  'next_page?': 'string | null',
  'organizations?': type(OrganizationObjectSchema).array(),
})

export type ExportIncrementalOrganizationsResponseSchema =
  typeof ExportIncrementalOrganizationsResponseSchema.infer

export const TicketMetricEventBaseObjectSchema = type({
  'deleted?': type('boolean').describe('If true, the event has been deleted'),
  'group_sla?': type(
    type({
      'business_hours?': type('boolean').describe(
        'Whether the target is measured in business hours',
      ),
      'policy?': type({
        'description?': 'string | null',
        'id?': type('string').describe('The group SLA policy id (ULID)'),
        'title?': 'string | null',
      }),
      'target?': type('number.integer').describe('The group SLA target in minutes'),
    }),
  )
    .or('null')
    .describe(
      'Available if `type` is `apply_group_sla`. The group SLA policy and target being enforced on the ticket and metric in question, if any',
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the record is created'),
  'instance_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The instance of the metric associated with the event. See [instance_id](#instance_id)',
    ),
  'metric?': type(
    "'agent_work_time' | 'pausable_update_time' | 'periodic_update_time' | 'reply_time' | 'requester_wait_time' | 'resolution_time' | 'group_ownership_time'",
  ).describe('The metric being tracked'),
  'sla?': type(
    type({
      'business_hours?': type('boolean').describe(
        'Whether the target is measured in business hours',
      ),
      'policy?': type({
        'description?': 'string | null',
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'title?': 'string | null',
      }),
      'target?': type('number.integer').describe('The SLA target in minutes'),
      'target_in_seconds?': type('number.integer').describe('The SLA target in seconds'),
    }),
  )
    .or('null')
    .describe(
      'Available if `type` is `apply_sla`. The SLA policy and target being enforced on the ticket and metric in question, if any',
    ),
  'status?': type('unknown').describe(
    'Available if `type` is `update_status`. Time elapsed since the metric was opened, keyed by unit (`calendar` or `business`)',
  ),
  'ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Id of the associated ticket'),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the event occurred'),
  'type?': type(
    "'activate' | 'pause' | 'fulfill' | 'apply_sla' | 'apply_group_sla' | 'breach' | 'update_status' | 'measure'",
  ).describe(
    'The type of the metric event. See [Ticket metric event types reference](/documentation/ticketing/reference-guides/ticket-metric-event-types-reference)',
  ),
})

export type TicketMetricEventBaseObjectSchema = typeof TicketMetricEventBaseObjectSchema.infer

export const ExportIncrementalTicketEventsResponseSchema = type({
  'count?': 'number.integer',
  'end_of_stream?': 'boolean',
  'end_time?': 'number.integer',
  'next_page?': 'string | null',
  'ticket_events?': type(TicketMetricEventBaseObjectSchema).array(),
})

export type ExportIncrementalTicketEventsResponseSchema =
  typeof ExportIncrementalTicketEventsResponseSchema.infer

export const FacebookPageObjectSchema = type({
  brand_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the Zendesk brand for the page'),
  'category?': type('string | null').describe('Category of the Facebook page'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time the page was created'),
  graph_object_id: type('string').describe('ID of the page in Facebook'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  link: type('string').describe('URL of the Facebook page'),
  name: type('string').describe('Name of the Facebook page'),
  'picture?': type('string | null').describe("URL of the Facebook page's picture"),
  settings: type({
    'comments_as_tickets?': type('boolean').describe(
      'Whether comments on page posts are converted into tickets',
    ),
    include_hidden_posts: type('boolean').describe('Whether hidden posts are imported'),
    include_messages: type('boolean').describe('Whether private messages are imported'),
    include_posts_by_page: type('boolean').describe(
      'Whether posts by the page itself are imported',
    ),
    include_promotable_posts: type('boolean').describe('Whether promotable posts are imported'),
    include_wall_posts: type('boolean').describe(
      'Whether wall posts (posts by others on the page) are imported',
    ),
    'threaded_comments_create_tickets?': type('boolean').describe(
      'Whether replies within a comment thread create their own tickets',
    ),
    '+': 'delete',
  }).describe('Settings controlling what content is imported from the page.'),
  state: type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
    'State of the page: 1 (Fresh), 2 (Unlinked), 3 (Active), 4 (Inactive), 5 (Unauthorized), 6 (Migrating), or 7 (Migrated).\n',
  ),
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time of the last update of the page'),
  'wall_posts_count?': type('number.integer | null').describe('Count of wall posts'),
})

export type FacebookPageObjectSchema = typeof FacebookPageObjectSchema.infer

export const FacebookPagesResponseSchema = type({
  'facebook_pages?': type(FacebookPageObjectSchema).array(),
})

export type FacebookPagesResponseSchema = typeof FacebookPagesResponseSchema.infer

export const FailedResultSchema = type({
  action: type('string').describe('The action the job attempted (`"action": "update"`)'),
  details: type('string').describe('The details of the error'),
  error: type('string').describe('The error message'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the resource the job attempted to update'),
  success: type('boolean').describe('Whether the action was successful or not (`"success": true`)'),
})

export type FailedResultSchema = typeof FailedResultSchema.infer

export const FeatureResponseSchema = type({
  'feature?': type({
    'enabled?': type('boolean').describe('Whether the feature is enabled for the account'),
    'name?': type('string').describe('The name of the feature'),
  }).describe('A hash including a single feature and its enabled status'),
})

export type FeatureResponseSchema = typeof FeatureResponseSchema.infer

export const FeatureStatusResponseSchema = type({
  'enabled?': type('boolean').describe('The enabled status of a single feature'),
})

export type FeatureStatusResponseSchema = typeof FeatureStatusResponseSchema.infer

export const FeatureUsageMetricsRuleObjectSchema = type({
  'execution_count_past_week?': type('number.integer').describe(
    'Number of times the rule was executed in the past week. Present for macros, automations, and triggers only.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned id of the rule'),
  'title?': type('string').describe('The title of the rule'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the rule'),
})

export type FeatureUsageMetricsRuleObjectSchema = typeof FeatureUsageMetricsRuleObjectSchema.infer

export const FeatureUsageMetricsWithUsageObjectSchema = type({
  'count?': type('number.integer').describe('Total count of active rules'),
  'executed_past_day_count?': type('number.integer').describe(
    'Total count of active rule executions within the past 24 hours',
  ),
  'most_used_past_week?': type(FeatureUsageMetricsRuleObjectSchema)
    .array()
    .describe('Up to 5 active rules used most in the past week'),
  'updated_past_day_count?': type('number.integer').describe(
    'Total count of active rules updated within the past 24 hours',
  ),
  'updated_recently?': type(FeatureUsageMetricsRuleObjectSchema)
    .array()
    .describe('Up to 5 active rules updated most recently'),
  'used_past_day_count?': type('number.integer').describe(
    'Total count of active rules used within the past 24 hours',
  ),
  'used_past_month_count?': type('number.integer').describe(
    'Total count of active rules used within the past 30 days',
  ),
})

export type FeatureUsageMetricsWithUsageObjectSchema =
  typeof FeatureUsageMetricsWithUsageObjectSchema.infer

export const FeatureUsageMetricsWithoutUsageObjectSchema = type({
  'count?': type('number.integer').describe('Total count of active views'),
  'updated_past_day_count?': type('number.integer').describe(
    'Total count of active views updated within the past 24 hours',
  ),
  'updated_recently?': type(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'title?': 'string',
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
    .array()
    .describe('Up to 5 active views updated most recently'),
})

export type FeatureUsageMetricsWithoutUsageObjectSchema =
  typeof FeatureUsageMetricsWithoutUsageObjectSchema.infer

export const FeatureUsageMetricsResponseSchema = type({
  'feature_usage_metrics?': type({
    'automations?': FeatureUsageMetricsWithUsageObjectSchema,
    'macros?': FeatureUsageMetricsWithUsageObjectSchema,
    'triggers?': FeatureUsageMetricsWithUsageObjectSchema,
    'views?': FeatureUsageMetricsWithoutUsageObjectSchema,
  }),
})

export type FeatureUsageMetricsResponseSchema = typeof FeatureUsageMetricsResponseSchema.infer

export const FeaturesResponseSchema = type({
  'features?': type({
    '[string]': type({
      'enabled?': type('boolean').describe('Whether the feature is enabled for the account'),
    }),
  }).describe('A hash of feature names to their enabled status'),
})

export type FeaturesResponseSchema = typeof FeaturesResponseSchema.infer

export const GlobalClientAccessStateObjectSchema = type({
  'access_state?': type("'allowed' | 'blocked' | 'extended' | 'exempt'").describe(
    "The client's incremental API blocking access state",
  ),
  'extension_eligible?': type('boolean').describe(
    'Whether the client is eligible for the one-time self-service extension',
  ),
  'extension_expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The expiry of the saved extension, if one was granted'),
  'extension_ineligibility_reason?': type(
    "'already_granted' | 'exempt' | 'custom_schedule' | 'cutoff_passed' | null",
  ).describe(
    'Why the client is not eligible for the self-service extension: one of `already_granted`, `exempt`, `custom_schedule`, or `cutoff_passed`. Null when the client is eligible.\n',
  ),
  'global_client_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the global OAuth client'),
})

export type GlobalClientAccessStateObjectSchema = typeof GlobalClientAccessStateObjectSchema.infer

export const GlobalClientAccessStatesResponseSchema = type({
  'global_client_access?': type(GlobalClientAccessStateObjectSchema).array(),
})

export type GlobalClientAccessStatesResponseSchema =
  typeof GlobalClientAccessStatesResponseSchema.infer

export const GlobalClientObjectSchema = type({
  'company?': type('string').describe('The company that users are asked to approve access to'),
  'description?': type('string').describe('A short description of the client'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the client is created'),
  'identifier?': type('string').describe('The unique identifier for the client'),
  'kind?': type('string').describe('The kind of client, public or confidential'),
  'logo_url?': type('string').describe('The API logo url of this record'),
  'name?': type('string').describe('The name of the client'),
})

export type GlobalClientObjectSchema = typeof GlobalClientObjectSchema.infer

export const GlobalClientResponseSchema = type({ 'global_client?': GlobalClientObjectSchema })

export type GlobalClientResponseSchema = typeof GlobalClientResponseSchema.infer

export const GlobalClientTokenSummaryObjectSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the client is created'),
  'last_used_at?': type('string').describe(
    'Date and time in ISO 8601 format of last token usage for a client',
  ),
  'tokens_count?': type('number.integer').describe('Account tokens count for client'),
})

export type GlobalClientTokenSummaryObjectSchema = typeof GlobalClientTokenSummaryObjectSchema.infer

export const GlobalClientsResponseSchema = type({
  'global_clients?': type(GlobalClientObjectSchema).array(),
})

export type GlobalClientsResponseSchema = typeof GlobalClientsResponseSchema.infer

export const GlobalClientsTokenSummaryResponseSchema = type({
  'global_clients?': type(GlobalClientTokenSummaryObjectSchema).array(),
})

export type GlobalClientsTokenSummaryResponseSchema =
  typeof GlobalClientsTokenSummaryResponseSchema.infer

export const GroupMembershipObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the group was created'),
  'default?': type('boolean').describe(
    "If true, tickets assigned directly to the agent will assume this membership's group",
  ),
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of a group'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the group'),
  'url?': type('string').describe('The API url of this record'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of an agent'),
})

export type GroupMembershipObjectSchema = typeof GroupMembershipObjectSchema.infer

export const GroupMembershipResponseSchema = type({
  'group_membership?': GroupMembershipObjectSchema,
})

export type GroupMembershipResponseSchema = typeof GroupMembershipResponseSchema.infer

export const GroupMembershipsResponseSchema = type({
  'group_memberships?': type(GroupMembershipObjectSchema).array(),
})

export type GroupMembershipsResponseSchema = typeof GroupMembershipsResponseSchema.infer

export const GroupObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the group was created'),
  'default?': type('boolean').describe('If the group is the default one for the account'),
  'deleted?': type('boolean').describe('Deleted groups get marked as such'),
  'description?': type('string').describe('The description of the group'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when creating groups'),
  'is_public?': type('boolean').describe(
    "If true, the group is public.\nIf false, the group is private.\nYou can't change a private group to a public group\n",
  ),
  name: type('string').describe('The name of the group'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the group'),
  'url?': type('string').describe('The API url of the group'),
})

export type GroupObjectSchema = typeof GroupObjectSchema.infer

export const GroupResponseSchema = type({ 'group?': GroupObjectSchema })

export type GroupResponseSchema = typeof GroupResponseSchema.infer

export const GroupSLAPolicyFilterConditionObjectSchema = type({
  'field?': type('string').describe('The name of a ticket field'),
  'operator?': type('string').describe('A comparison operator'),
  'value?': type('string | number.integer').array().describe('The value of a ticket field'),
})

export type GroupSLAPolicyFilterConditionObjectSchema =
  typeof GroupSLAPolicyFilterConditionObjectSchema.infer

export const GroupSLAPolicyFilterObjectSchema = type({
  'all?': type(GroupSLAPolicyFilterConditionObjectSchema)
    .array()
    .describe('Conditions that must all be met'),
  'any?': type(GroupSLAPolicyFilterConditionObjectSchema)
    .array()
    .describe('Conditions of which at least one must be met'),
}).describe(
  'An object that describes the conditions a ticket must match for a Group SLA policy to be applied to the ticket. See [Filter](#filter).',
)

export type GroupSLAPolicyFilterObjectSchema = typeof GroupSLAPolicyFilterObjectSchema.infer

export const GroupSLAPolicyMetricObjectSchema = type({
  'business_hours?': type('boolean').describe(
    'Whether the metric targets are being measured in business hours or calendar hours',
  ),
  'metric?': type('string').describe('The definition of the time that is being measured'),
  'priority?': type('string').describe('Priority that a ticket must match'),
  'target?': type('number.integer').describe(
    'The time within which the end-state for a metric should be met, in minutes',
  ),
  'target_in_seconds?': type('number.integer').describe(
    'The time within which the end-state for a metric should be met, in seconds. Returned alongside `target` — the value takes precedence over the `target` that was supplied, and when the policy metric was created with `target` only, it is the `target` converted to seconds',
  ),
})

export type GroupSLAPolicyMetricObjectSchema = typeof GroupSLAPolicyMetricObjectSchema.infer

export const GroupSLAPolicyObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the Group SLA policy was created'),
  'description?': type('string').describe('The description of the Group SLA policy'),
  filter: GroupSLAPolicyFilterObjectSchema,
  'id?': type('string').describe('Automatically assigned when created'),
  'policy_metrics?': type(GroupSLAPolicyMetricObjectSchema)
    .array()
    .describe('Array of [policy metric](#policy-metric) objects'),
  'position?': type('number.integer').describe(
    'Position of the Group SLA policy. This position determines the order in which policies are matched to tickets. If not specified, the Group SLA policy is added at the last position',
  ),
  title: type('string').describe('The title of the Group SLA policy'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the Group SLA policy'),
  'url?': type('string').describe('URL of the Group SLA policy record'),
})

export type GroupSLAPolicyObjectSchema = typeof GroupSLAPolicyObjectSchema.infer

export const GroupSLAPoliciesResponseSchema = type({
  'count?': 'number.integer',
  'group_sla_policies?': type(GroupSLAPolicyObjectSchema).array(),
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
})

export type GroupSLAPoliciesResponseSchema = typeof GroupSLAPoliciesResponseSchema.infer

export const GroupSLAPolicyFilterConditionInputSchema = type({
  'field?': type('string | null').describe(
    'The name of a ticket field. Use the [Retrieve Supported Filter Definition Items](#retrieve-supported-filter-definition-items) endpoint to list the fields available on the account. `group_id` is the field group SLA policies are normally keyed on. A condition with no `field`, or with a null one, is silently discarded rather than rejected, and a policy left with no conditions matches every ticket',
  ),
  'operator?': type('string | null').describe(
    'A comparison operator supported by the field. Defaults to `is` when omitted or null',
  ),
  'value?': type(type('string | null').or('number.integer'))
    .or(type('string | number.integer').array())
    .describe(
      'The value of the ticket field. Fields that accept multiple selections take an array. Operators that take no value, such as `present`, accept `null`',
    ),
}).describe('A condition that a ticket must match. See [Filter](#filter)')

export type GroupSLAPolicyFilterConditionInputSchema =
  typeof GroupSLAPolicyFilterConditionInputSchema.infer

export const GroupSLAPolicyFilterDefinitionResponseSchema = type({
  'definitions?': type({
    'all?': type(
      type({
        'group?': 'string',
        'operators?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
        'output_key?': type('string | null').describe(
          "The key output by the definition's field, for custom ticket and organization field definitions. Null for definitions without a field output",
        ),
        'target?': type('string | null').describe('The target of the definition, when it has one'),
        'title?': 'string',
        'title_for_field?': type('string').describe(
          'The title of the field the definition corresponds to, falling back to `title` when the definition has no field',
        ),
        'value?': 'string',
        'values?': type({
          'list?': type(
            type({
              'title?': 'string',
              'value?': type('string | number.integer').describe(
                'The value a condition can select. An id for field definitions such as `group_id`, or a string for custom field and tag definitions',
              ),
            }),
          ).array(),
          'type?': 'string',
        }),
      }),
    )
      .array()
      .describe("Definitions for the fields usable in a policy's `all` conditions"),
    'any?': type(
      type({
        'group?': 'string',
        'operators?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
        'output_key?': type('string | null').describe(
          "The key output by the definition's field, for custom ticket and organization field definitions. Null for definitions without a field output",
        ),
        'target?': type('string | null').describe('The target of the definition, when it has one'),
        'title?': 'string',
        'title_for_field?': type('string').describe(
          'The title of the field the definition corresponds to, falling back to `title` when the definition has no field',
        ),
        'value?': 'string',
        'values?': type({
          'list?': type(
            type({
              'title?': 'string',
              'value?': type('string | number.integer').describe(
                'The value a condition can select. An id for field definitions such as `group_id`, or a string for custom field and tag definitions',
              ),
            }),
          ).array(),
          'type?': 'string',
        }),
      }),
    )
      .array()
      .describe("Definitions for the fields usable in a policy's `any` conditions"),
  }),
}).describe(
  'The filter fields, operators, and values that group SLA policy conditions support, grouped by condition type',
)

export type GroupSLAPolicyFilterDefinitionResponseSchema =
  typeof GroupSLAPolicyFilterDefinitionResponseSchema.infer

export const GroupSLAPolicyFilterInputSchema = type({
  'all?': type(type(GroupSLAPolicyFilterConditionInputSchema).array())
    .or('null')
    .describe(
      "Conditions that must all be met. On update, a null value and an empty array behave identically to omitting the property — because the supplied `filter` replaces the policy's conditions in full, all three delete whatever the policy had here",
    ),
  'any?': type(type(GroupSLAPolicyFilterConditionInputSchema).array())
    .or('null')
    .describe(
      "Conditions of which at least one must be met. On update, a null value and an empty array behave identically to omitting the property — because the supplied `filter` replaces the policy's conditions in full, all three delete whatever the policy had here",
    ),
  '+': 'delete',
}).describe(
  'The conditions a ticket must match for the group SLA policy to be applied to it. See [Filter](#filter). Keys other than `all` and `any` are accepted but ignored',
)

export type GroupSLAPolicyFilterInputSchema = typeof GroupSLAPolicyFilterInputSchema.infer

export const GroupSLAPolicyMetricInputSchema = type('unknown | unknown').describe(
  'A target for one combination of ticket priority and metric. Each priority and metric pair may only appear once in a policy',
)

export type GroupSLAPolicyMetricInputSchema = typeof GroupSLAPolicyMetricInputSchema.infer

export const GroupSLAPolicyInputSchema = type({
  'description?': type('string').describe('The description of the group SLA policy'),
  filter: GroupSLAPolicyFilterInputSchema,
  'policy_metrics?': type(type(GroupSLAPolicyMetricInputSchema).array())
    .or('null')
    .describe('The targets for the policy. See [Policy Metric](#policy-metric)'),
  'position?': type('number.integer | null').describe(
    'Position of the group SLA policy, which determines the order policies are matched in. If not specified, the policy is added at the last position. A null value behaves the same as omitting the property',
  ),
  title: type('string').describe('The title of the group SLA policy'),
}).describe(
  'The writable attributes accepted when creating a group SLA policy. The whole resource is only available to\naccounts with the operational level agreements feature, which requires both a Service Level Agreements\nsubscription and the group SLAs subscription feature; other accounts get a 403. `filter` must be a\nnon-empty object — an empty one is rejected as a missing parameter\n',
)

export type GroupSLAPolicyInputSchema = typeof GroupSLAPolicyInputSchema.infer

export const GroupSLAPolicyReorderRequestSchema = type({
  group_sla_policy_ids: type(type('string').describe('The ULID of a group SLA policy'))
    .array()
    .describe('The ids of the group SLA policies to reorder, in the order they should be matched'),
}).describe(
  'The ids of the group SLA policies in their new order. Every id must be the ULID of a group SLA policy;\nthe request is rejected with a 400 if any id is not a valid ULID. Ids that are valid ULIDs but no longer\nmatch a policy are ignored\n',
)

export type GroupSLAPolicyReorderRequestSchema = typeof GroupSLAPolicyReorderRequestSchema.infer

export const GroupSLAPolicyRequestSchema = type({ group_sla_policy: GroupSLAPolicyInputSchema })

export type GroupSLAPolicyRequestSchema = typeof GroupSLAPolicyRequestSchema.infer

export const GroupSLAPolicyResponseSchema = type({
  'group_sla_policy?': GroupSLAPolicyObjectSchema,
})

export type GroupSLAPolicyResponseSchema = typeof GroupSLAPolicyResponseSchema.infer

export const GroupSLAPolicyUpdateInputSchema = type({
  'description?': type('string | null').describe(
    'The description of the group SLA policy. A blank or null value is ignored, so the description cannot be cleared through this endpoint',
  ),
  'filter?': type(GroupSLAPolicyFilterInputSchema)
    .or(type(type({})).or('null'))
    .describe(
      "The conditions a ticket must match. Supplying this **replaces the policy's conditions in full** — sending only `any` deletes the existing `all` conditions and vice versa, so a partial value destroys the conditions it omits. Omitting the property, or sending an empty object or a null value, leaves the existing conditions untouched",
    ),
  'policy_metrics?': type(type(GroupSLAPolicyMetricInputSchema).array())
    .or('null')
    .describe(
      "The targets for the policy. See [Policy Metric](#policy-metric). Supplying this **replaces the policy's targets in full** — the existing targets are deleted and only the ones listed here survive, so a partial list destroys the targets it omits. Omitting the property, or sending an empty array or a null value, leaves the existing targets untouched",
    ),
  'position?': type('number.integer | null').describe(
    'Position of the group SLA policy, which determines the order policies are matched in. A null value is ignored',
  ),
  'title?': type('string | null').describe(
    'The title of the group SLA policy. A blank or null value is ignored',
  ),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe(
    'Only the supplied properties are updated. Each property is applied only when its value is present, so a\nblank or null value leaves the current value in place rather than clearing it, and an empty object is\nrejected. `filter` and `policy_metrics` are the exceptions: when either is supplied it **replaces** what\nthe policy already has, so a partial value destroys the conditions or targets it leaves out\n',
  )

export type GroupSLAPolicyUpdateInputSchema = typeof GroupSLAPolicyUpdateInputSchema.infer

export const GroupSLAPolicyUpdateRequestSchema = type({
  group_sla_policy: GroupSLAPolicyUpdateInputSchema,
})

export type GroupSLAPolicyUpdateRequestSchema = typeof GroupSLAPolicyUpdateRequestSchema.infer

export const GroupsCountObjectSchema = type({
  'count?': type({
    'refreshed_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Timestamp that indicates when the count was last updated'),
    'value?': type('number.integer').describe('Approximate count of groups'),
  }),
})

export type GroupsCountObjectSchema = typeof GroupsCountObjectSchema.infer

export const GroupsResponseSchema = type({ 'groups?': type(GroupObjectSchema).array() })

export type GroupsResponseSchema = typeof GroupsResponseSchema.infer

export const HostMappingObjectSchema = type({
  'cname?': type('string').describe('The canonical name record for a host mapping'),
  'expected_cnames?': type('string[]').describe(
    'Array of expected CNAME records for host mapping(s) of a given brand',
  ),
  'is_valid?': type('boolean').describe('Whether a host mapping is valid or not for a given brand'),
  'reason?': type('string').describe('Reason why a host mapping is valid or not'),
})

export type HostMappingObjectSchema = typeof HostMappingObjectSchema.infer

export const IncrementalCustomObjectRecordsResponseSchema = type({
  'after_cursor?': type('string | null').describe(
    'Cursor value for the next page. Use this value for the cursor parameter in the next request.',
  ),
  'after_url?': type('string | null').describe(
    'URL to fetch the next page of results. Null if this is the last page.',
  ),
  'before_cursor?': type('string | null').describe(
    'Cursor value for the previous page. Null if this is the first page.',
  ),
  'before_url?': type('string | null').describe(
    'URL to fetch the previous page of results. Null if this is the first page.',
  ),
  'custom_object_records?': type(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the object was created'),
      'created_by_user_id?': type('string').describe('Id of a user who created the object'),
      'custom_object_fields?': type('unknown').describe(
        'Custom field values. For deleted records, field values will be "[DELETED]" unless exclude_deleted filter is used.',
      ),
      'custom_object_key?': type('string').describe(
        'A user-defined unique identifier for the custom object',
      ),
      'external_id?': type('string | null').describe(
        'An id you can use to link custom object records to external data',
      ),
      'id?': type('string').describe('Automatically assigned upon creation'),
      'name?': type('string').describe(
        'User-defined display name for the object. May be "[DELETED]" for deleted records.',
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time of the last update of the object'),
      'updated_by_user_id?': type('string').describe('Id of the last user who updated the object'),
      'url?': type('string').describe('Direct link to the specific custom object record'),
    }),
  )
    .array()
    .describe('Array of custom object records that have changed since the start time.'),
  'filter?': type(
    type({
      'exclude_deleted?': type('boolean').describe(
        'Whether deleted records were excluded from the export',
      ),
    }),
  )
    .or('null')
    .describe('Applied filters for the export'),
  'meta?': type({
    'has_more?': type('boolean').describe(
      'Indicates whether there are more records to export after this page',
    ),
  }).describe('Metadata about the export operation'),
}).describe(
  'Response for incremental export of custom object records. See [Custom Object Records](/api-reference/custom-data/custom-objects/custom_object_records/) for detailed information about custom object record properties.\n',
)

export type IncrementalCustomObjectRecordsResponseSchema =
  typeof IncrementalCustomObjectRecordsResponseSchema.infer

export const IncrementalSkillBasedRoutingAttributeValueSchema = type({
  'attribute_id?': type('string').describe('Id of the associated attribute'),
  'id?': type('string').describe('Automatically assigned when an attribute value is created'),
  'name?': type('string').describe('The name of the attribute value'),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the attribute value was created, updated, or deleted'),
  'type?': type('string').describe('One of "create", "update", or "delete"'),
})

export type IncrementalSkillBasedRoutingAttributeValueSchema =
  typeof IncrementalSkillBasedRoutingAttributeValueSchema.infer

export const IncrementalSkillBasedRoutingAttributeSchema = type({
  'id?': type('string').describe('Automatically assigned when an attribute is created'),
  'name?': type('string').describe('The name of the attribute'),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the attribute was created, updated, or deleted'),
  'type?': type('string').describe('One of "create", "update", or "delete"'),
})

export type IncrementalSkillBasedRoutingAttributeSchema =
  typeof IncrementalSkillBasedRoutingAttributeSchema.infer

export const IncrementalSkillBasedRoutingInstanceValueSchema = type({
  'attribute_value_id?': type('string').describe('Id of the associated attribute value'),
  'id?': type('string').describe('Automatically assigned when an instance value is created'),
  'instance_id?': type('string').describe('Id of the associated agent or ticket'),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the instance value was created or deleted'),
  'type?': type('string').describe(
    'One of "associate_agent", "unassociate_agent", "associate_ticket", or "unassociate_ticket"',
  ),
})

export type IncrementalSkillBasedRoutingInstanceValueSchema =
  typeof IncrementalSkillBasedRoutingInstanceValueSchema.infer

export const IncrementalSkillBasedRoutingSchema = type({
  'attribute_values?': type(IncrementalSkillBasedRoutingAttributeValueSchema)
    .array()
    .describe('Routing attribute values'),
  'attributes?': type(IncrementalSkillBasedRoutingAttributeSchema)
    .array()
    .describe('Routing attributes'),
  'count?': type('number.integer').describe(
    'The number of results returned for the current request',
  ),
  'end_time?': type('number.integer').describe(
    'The most recent resource creation time present in this result set in Unix epoch time',
  ),
  'instance_values?': type(IncrementalSkillBasedRoutingInstanceValueSchema)
    .array()
    .describe('Routing instance values'),
  'next_page?': type('string').describe(
    'The URL that should be called to get the next set of results',
  ),
})

export type IncrementalSkillBasedRoutingSchema = typeof IncrementalSkillBasedRoutingSchema.infer

export const ItamAssetSchema = type({
  'asset_tag?': type('string | null').describe('The tag for the asset'),
  'asset_type_icon_url?': type('string | null').describe(
    "Direct link to the asset's asset type icon",
  ),
  asset_type_id: type('string').describe('Id of the asset type'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the asset record was added'),
  'created_by_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the user who created the asset'),
  'custom_field_values?': type('unknown').describe('User-defined custom asset fields and values'),
  'external_id?': type('string | null').describe(
    'An id you can use to link an asset to external data',
  ),
  'id?': type('string').describe('Automatically assigned upon creation'),
  'location_id?': type('string | null').describe('Id of the asset location'),
  'manufacturer?': type('string | null').describe("The asset's manufacturer name"),
  'model?': type('string | null').describe("The asset's model name"),
  name: type('string').describe('Display name for the asset'),
  'notes?': type('string | null').describe("The asset's notes"),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Id of the organization the asset is associated with'),
  'purchase_cost?': type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or('string'),
  )
    .or('null')
    .describe(
      "The asset's purchase cost as a decimal number in the major unit of the account's currency. For example, 9.99 represents $9.99 for USD accounts. Legacy records may return the value as a string",
    ),
  'purchase_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The asset's purchase date"),
  'serial_number?': type('string | null').describe("The asset's serial number"),
  status_id: type('string').describe('Id of current status of the asset'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The time of the asset's last update"),
  'updated_by_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the user who last updated the asset'),
  'url?': type('string').describe('Direct link to the specific asset'),
  'user_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Id of the user the asset is assigned to'),
  'vendor?': type('string | null').describe("The asset's vendor name"),
  'warranty_expiration?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The asset's warranty expiration date"),
})

export type ItamAssetSchema = typeof ItamAssetSchema.infer

export const ItamAssetBulkJobRequestSchema = type({
  'job?': type({
    'action?': "'create' | 'update' | 'delete' | 'delete_by_external_id'",
    'items?': type(type(ItamAssetSchema).or('string'))
      .array()
      .describe(
        'An array of asset objects for job actions that create or update. An array of strings for job actions that delete.',
      ),
  }),
})

export type ItamAssetBulkJobRequestSchema = typeof ItamAssetBulkJobRequestSchema.infer

export const ItamAssetBulkJobResponseSchema = type({
  'job_status?': type({
    'id?': 'string',
    'message?': 'string | null',
    'progress?': 'number.integer | null',
    'results?': type(type(ItamAssetSchema).array()).or('null'),
    'status?': 'string',
    'total?': 'number.integer',
    'url?': 'string',
  }),
})

export type ItamAssetBulkJobResponseSchema = typeof ItamAssetBulkJobResponseSchema.infer

export const ItamAssetCreateRequestSchema = type({ 'asset?': ItamAssetSchema })

export type ItamAssetCreateRequestSchema = typeof ItamAssetCreateRequestSchema.infer

export const ItamAssetFieldSchema = CustomObjectFieldSchema

export type ItamAssetFieldSchema = typeof ItamAssetFieldSchema.infer

export const ItamAssetFieldGlobalCreateRequestSchema = type({
  'asset_type_ids?': type("string[] | 'all' | 'none'").describe(
    'Array of asset type ids, "all", or "none". If "none", the field isn\'t attached to any asset type.',
  ),
  'field?': ItamAssetFieldSchema,
})

export type ItamAssetFieldGlobalCreateRequestSchema =
  typeof ItamAssetFieldGlobalCreateRequestSchema.infer

export const ItamAssetFieldGlobalUpdateRequestSchema = type({
  'asset_type_ids?': type("string[] | 'all' | 'none'").describe(
    'Array of asset type ids, "all", or "none". If "none", the field isn\'t attached to any asset type.',
  ),
  'field?': ItamAssetFieldSchema,
})

export type ItamAssetFieldGlobalUpdateRequestSchema =
  typeof ItamAssetFieldGlobalUpdateRequestSchema.infer

export const ItamAssetFieldResponseSchema = type({ 'field?': ItamAssetFieldSchema })

export type ItamAssetFieldResponseSchema = typeof ItamAssetFieldResponseSchema.infer

export const ItamAssetFieldsResponseSchema = type(
  type({ 'fields?': type(ItamAssetFieldSchema).array() }),
).and(CursorPaginationMetaSchema)

export type ItamAssetFieldsResponseSchema = typeof ItamAssetFieldsResponseSchema.infer

export const ItamAssetFilteredSearchConditionSchema = type({
  'field_key?': type(
    type({
      'operator?': 'string',
      'value?': type(type('string').or('number.integer')).or(
        type('string | number.integer').array(),
      ),
    }),
  ).or('null'),
  '+': 'delete',
})

export type ItamAssetFilteredSearchConditionSchema =
  typeof ItamAssetFilteredSearchConditionSchema.infer

export const ItamAssetFilteredSearchRequestBasicSchema = type({
  'filter?': ItamAssetFilteredSearchConditionSchema,
})

export type ItamAssetFilteredSearchRequestBasicSchema =
  typeof ItamAssetFilteredSearchRequestBasicSchema.infer

export const ItamAssetFilteredSearchRequestComplexSchema = type({
  'filter?': type({
    '$and?': type(ItamAssetFilteredSearchConditionSchema).array(),
    '$or?': type(ItamAssetFilteredSearchConditionSchema).array(),
  }),
})

export type ItamAssetFilteredSearchRequestComplexSchema =
  typeof ItamAssetFilteredSearchRequestComplexSchema.infer

export const ItamAssetLocationSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the location record was added'),
  'external_id?': type('string | null').describe(
    'An id you can use to connect a location to external data',
  ),
  'id?': type('string').describe('Automatically assigned upon creation'),
  name: type('string').describe('Display name for the location'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The time of the location's last update"),
  'url?': type('string').describe('Direct link to the specific location'),
})

export type ItamAssetLocationSchema = typeof ItamAssetLocationSchema.infer

export const ItamAssetLocationCreateRequestSchema = type({ 'location?': ItamAssetLocationSchema })

export type ItamAssetLocationCreateRequestSchema = typeof ItamAssetLocationCreateRequestSchema.infer

export const ItamAssetLocationResponseSchema = type({ 'location?': ItamAssetLocationSchema })

export type ItamAssetLocationResponseSchema = typeof ItamAssetLocationResponseSchema.infer

export const ItamAssetLocationUpdateRequestSchema = type({
  'location?': type({
    'external_id?': type('string | null').describe(
      'An id you can use to connect a location to external data',
    ),
    'name?': type('string').describe('Display name for the location'),
  }),
})

export type ItamAssetLocationUpdateRequestSchema = typeof ItamAssetLocationUpdateRequestSchema.infer

export const ItamAssetLocationsResponseSchema = type(
  type({ 'locations?': type(ItamAssetLocationSchema).array() }),
).and(CursorPaginationMetaSchema)

export type ItamAssetLocationsResponseSchema = typeof ItamAssetLocationsResponseSchema.infer

export const ItamAssetResponseSchema = type({ 'asset?': ItamAssetSchema })

export type ItamAssetResponseSchema = typeof ItamAssetResponseSchema.infer

export const ItamAssetStatusSchema = type({
  'category?': type("'available' | 'in_use' | 'unavailable' | 'end_of_life'").describe(
    'The status category. One of available, in_use, unavailable, or end_of_life',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the status record was added'),
  'description?': type('string | null').describe('Description of the status'),
  'external_id?': type('string | null').describe(
    'An id you can use to connect a status to external data',
  ),
  'id?': type('string').describe('Automatically assigned upon creation'),
  'is_standard?': type('boolean').describe(
    "Whether this is a standard, predefined status. Standard statuses can't be modified.",
  ),
  name: type('string').describe('Display name for the status'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The time of the status's last update"),
  'url?': type('string').describe('Direct link to the specific status'),
})

export type ItamAssetStatusSchema = typeof ItamAssetStatusSchema.infer

export const ItamAssetStatusCreateRequestSchema = type({
  'status?': type({
    category: type("'available' | 'in_use' | 'unavailable' | 'end_of_life'").describe(
      'The status category. One of available, in_use, unavailable, or end_of_life',
    ),
    'description?': type('string | null').describe('Description of the status'),
    'external_id?': type('string | null').describe(
      'An id you can use to connect a status to external data',
    ),
    name: type('string').describe('Display name for the status'),
  }),
})

export type ItamAssetStatusCreateRequestSchema = typeof ItamAssetStatusCreateRequestSchema.infer

export const ItamAssetStatusResponseSchema = type({ 'status?': ItamAssetStatusSchema })

export type ItamAssetStatusResponseSchema = typeof ItamAssetStatusResponseSchema.infer

export const ItamAssetStatusUpdateRequestSchema = type({
  'status?': type({
    'description?': type('string | null').describe('Description of the status'),
    'external_id?': type('string | null').describe(
      'An id you can use to connect a status to external data',
    ),
    'name?': type('string').describe('Display name for the status'),
  }),
})

export type ItamAssetStatusUpdateRequestSchema = typeof ItamAssetStatusUpdateRequestSchema.infer

export const ItamAssetStatusesResponseSchema = type({
  'statuses?': type(ItamAssetStatusSchema).array(),
})

export type ItamAssetStatusesResponseSchema = typeof ItamAssetStatusesResponseSchema.infer

export const ItamAssetTypeSchema = type({
  'created_by_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the user who created the asset type'),
  'description?': type('string | null').describe('A description of the asset type'),
  'display_icon_url?': type('string | null').describe(
    'Direct link to the icon used to represent this asset type, inherited from the nearest ancestor asset type that has one set if this asset type has none',
  ),
  'external_id?': type('string | null').describe(
    'An id you can use to link asset types to external data',
  ),
  'field_keys?': type('string[]').describe('Custom field keys associated with the asset type'),
  'hierarchy_depth?': type('number.integer').describe(
    'The depth within the hierarchy tree. Valid values: 1, 2, and 3',
  ),
  'icon_url?': type('string | null').describe(
    "Direct link to the asset type's own icon, if one is set",
  ),
  'id?': type('string').describe('Automatically assigned upon creation'),
  'is_standard?': type('boolean').describe(
    'Whether this asset type is a standard asset type. Standard asset types cannot be modified.',
  ),
  name: type('string').describe('A unique display name for the asset type'),
  'parent_id?': type('string | null').describe(
    'The id of the parent asset type within the hierarchy tree. If omitted on create, defaults to the base asset type. Cannot be changed after the asset type is created.',
  ),
  'photo?': type('unknown | null').describe(
    'Sets or removes the asset type\'s icon. Setting an icon requires a `multipart/form-data` request with a file field named `asset_type[photo][uploaded_data]` — see the "Adding a photo" code sample. Pass `null` to remove the existing icon via a normal JSON request.',
  ),
  'updated_by_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the user who last updated the asset type'),
  'url?': type('string').describe('Direct link to the specific asset type'),
})

export type ItamAssetTypeSchema = typeof ItamAssetTypeSchema.infer

export const ItamAssetTypeCreateRequestSchema = type({ 'asset_type?': ItamAssetTypeSchema })

export type ItamAssetTypeCreateRequestSchema = typeof ItamAssetTypeCreateRequestSchema.infer

export const ItamAssetTypeFieldsResponseSchema = type({
  'fields?': type(ItamAssetFieldSchema).array(),
})

export type ItamAssetTypeFieldsResponseSchema = typeof ItamAssetTypeFieldsResponseSchema.infer

export const ItamAssetTypeResponseSchema = type({ 'asset_type?': ItamAssetTypeSchema })

export type ItamAssetTypeResponseSchema = typeof ItamAssetTypeResponseSchema.infer

export const ItamAssetTypeUpdateRequestSchema = type({
  'asset_type?': type({
    'description?': type('string | null').describe('A description of the asset type'),
    'external_id?': type('string | null').describe(
      'An id you can use to link asset types to external data',
    ),
    'name?': type('string').describe('A unique display name for the asset type'),
    'photo?': type('unknown | null').describe(
      'Sets or removes the asset type\'s icon. Setting an icon requires a `multipart/form-data` request with a file field named `asset_type[photo][uploaded_data]` — see the "Adding a photo" code sample. Pass `null` to remove the existing icon via a normal JSON request.',
    ),
  }),
})

export type ItamAssetTypeUpdateRequestSchema = typeof ItamAssetTypeUpdateRequestSchema.infer

export const ItamAssetTypesResponseSchema = type({
  'asset_types?': type(ItamAssetTypeSchema).array(),
})

export type ItamAssetTypesResponseSchema = typeof ItamAssetTypesResponseSchema.infer

export const ItamAssetUpdateRequestSchema = type({
  asset: type({
    'asset_tag?': type('string | null').describe('The tag for the asset'),
    'asset_type_id?': type('string').describe('Id of the asset type'),
    'custom_field_values?': type('unknown | null').describe(
      "Custom asset field keys and values. Only the supplied keys are updated. The keys must be custom fields applicable to the asset's asset type. A `null` for the object itself is accepted and leaves every custom field value untouched, as is `{}`. A `null` against an individual key is the opposite - it clears that field's value, unless the field is required, in which case the update is rejected",
    ),
    'external_id?': type('string | null').describe(
      'An id you can use to link an asset to external data',
    ),
    'location_id?': type('string | null').describe('Id of the asset location'),
    'manufacturer?': type('string | null').describe("The asset's manufacturer name"),
    'model?': type('string | null').describe("The asset's model name"),
    'name?': type('string').describe('Display name for the asset. Cannot be set to an empty value'),
    'notes?': type('string | null').describe("The asset's notes"),
    'organization_id?': type(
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
      .describe('Id of the organization the asset is associated with'),
    'purchase_cost?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    )
      .or('null')
      .describe("The asset's purchase cost"),
    'purchase_date?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe("The asset's purchase date"),
    'serial_number?': type('string | null').describe("The asset's serial number"),
    'status_id?': type('string').describe('Id of current status of the asset'),
    'user_id?': type(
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
      .describe('Id of the user the asset is assigned to'),
    'vendor?': type('string | null').describe("The asset's vendor name"),
    'warranty_expiration?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe("The asset's warranty expiration date"),
  }).describe(
    'Only the supplied properties are updated. Properties omitted from the request keep their current values',
  ),
})

export type ItamAssetUpdateRequestSchema = typeof ItamAssetUpdateRequestSchema.infer

export const ItamAssetsResponseSchema = type({
  'assets?': type(ItamAssetSchema).array(),
  'links?': type({ next: 'string | null', prev: 'string | null' }),
  'meta?': type({
    after_cursor: 'string | null',
    before_cursor: 'string | null',
    has_more: 'boolean',
  }),
})

export type ItamAssetsResponseSchema = typeof ItamAssetsResponseSchema.infer

export const ItamRecordInvalidErrorSchema = type({
  description: type('string').describe('A short summary of the error.'),
  details: type({
    '[string]': type(
      type({
        'description?': type('string').describe('The human-readable validation message.'),
        'error?': type('string').describe('A machine-readable error code, when one is available.'),
      }),
    ).array(),
  }).describe(
    'Validation errors keyed by the attribute that caused them. Each value is an array of error objects describing what went wrong.',
  ),
  error: type('string').describe('The error type.'),
})

export type ItamRecordInvalidErrorSchema = typeof ItamRecordInvalidErrorSchema.infer

export const UpdateResourceResultSchema = type({
  action: type('string').describe('the action the job attempted (`"action": "update"`)\n'),
  'errors?': type('string').describe('errors encountered while updating the resource, if any'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('the id of the resource the job attempted to update'),
  status: type('string').describe('the status (`"status": "Updated"`)\n'),
  success: type('boolean').describe(
    'whether the action was successful or not (`"success": true`)\n',
  ),
  'title?': type('string').describe('the title of the updated resource, when the job provides one'),
})

export type UpdateResourceResultSchema = typeof UpdateResourceResultSchema.infer

export const JobStatusResultObjectSchema = type(
  type(CreateResourceResultSchema).or(UpdateResourceResultSchema),
).or(FailedResultSchema)

export type JobStatusResultObjectSchema = typeof JobStatusResultObjectSchema.infer

export const JobStatusObjectSchema = type({
  'id?': type('string').describe('Automatically assigned when the job is queued'),
  'job_type?': type('string').describe('The type of the job'),
  'message?': type('string | null').describe('Message from the job worker, if any'),
  'progress?': type('number.integer | null').describe(
    'Number of tasks that have already been completed',
  ),
  'results?': type(type(type(JobStatusResultObjectSchema).array()).or('null'))
    .or(type({ success: type('boolean').describe('Whether the action was successful or not') }))
    .describe('Result data from processed tasks. See [Results](#results) below'),
  'status?': type('string').describe(
    'The current status. One of the following: "queued", "working", "failed", "completed"',
  ),
  'total?': type('number.integer | null').describe(
    'The total number of tasks this job is batching through',
  ),
  'url?': type('string').describe('The URL to poll for status updates'),
})

export type JobStatusObjectSchema = typeof JobStatusObjectSchema.infer

export const JobStatusResponseSchema = type({ 'job_status?': JobStatusObjectSchema })

export type JobStatusResponseSchema = typeof JobStatusResponseSchema.infer

export const JobStatusesResponseSchema = type(CursorPaginationMetaSchema).and(
  type({
    'count?': type('number.integer').describe(
      'The total record count. Present when the response is paginated',
    ),
    job_statuses: type(JobStatusObjectSchema).array(),
    'next_page?': type('string | null').describe('The URL of the next page, if any'),
    'previous_page?': type('string | null').describe('The URL of the previous page, if any'),
  }),
)

export type JobStatusesResponseSchema = typeof JobStatusesResponseSchema.infer

export const LegacyAttachmentCreateErrorResponseSchema = type({ '[string]': 'string[]' }).describe(
  'A map of attribute names to arrays of validation error messages',
)

export type LegacyAttachmentCreateErrorResponseSchema =
  typeof LegacyAttachmentCreateErrorResponseSchema.infer

export const LegacyAttachmentCreateJsonRequestSchema = type({
  'content_type?': type('string').describe(
    "The content type to store for the uploaded file. Defaults to the request's `Content-Type` header",
  ),
  'filename?': type('string').describe(
    'The name to assign to the uploaded file. Can also be supplied via the `filename` query parameter',
  ),
  uploaded_data: type('string').describe('The raw file content to store as the attachment'),
})

export type LegacyAttachmentCreateJsonRequestSchema =
  typeof LegacyAttachmentCreateJsonRequestSchema.infer

export const LegacyAttachmentCreateResponseSchema = type({
  'content_type?': type('string').describe(
    'The content type of the uploaded file. Example value: "image/png"',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the attachment was created'),
  'filename?': type('string').describe('The name of the uploaded file'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'is_public?': type('boolean').describe(
    'If true, the attachment is publicly accessible without authentication',
  ),
  'size?': type('number.integer').describe('The size of the file in bytes'),
  'token?': type('string').describe(
    'A token that can be used to reference this attachment before it is associated with a ticket comment',
  ),
  'url?': type('string.url').describe('A URL where the attachment can be downloaded'),
})

export type LegacyAttachmentCreateResponseSchema = typeof LegacyAttachmentCreateResponseSchema.infer

export const ListDeletedTicketsResponseSchema = type(
  type(
    type({
      'deleted_tickets?': type(
        type({
          'actor?': type({
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'name?': 'string',
          }),
          'deleted_at?': 'string',
          'description?': 'string',
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'previous_state?': 'string',
          'subject?': 'string | null',
        }),
      ).array(),
    }),
  ).and(OffsetPaginationObjectSchema),
).and(
  type({
    'links?': type({ 'next?': 'string | null', 'prev?': 'string | null' }).describe(
      'Cursor pagination links. Present instead of offset pagination fields when cursor pagination is used',
    ),
    'meta?': type({
      'after_cursor?': 'string | null',
      'before_cursor?': 'string | null',
      'has_more?': 'boolean',
    }).describe(
      'Cursor pagination metadata. Present instead of offset pagination fields when cursor pagination is used',
    ),
  }),
)

export type ListDeletedTicketsResponseSchema = typeof ListDeletedTicketsResponseSchema.infer

export const ListTicketCollaboratorsResponseSchema = type('unknown')

export type ListTicketCollaboratorsResponseSchema =
  typeof ListTicketCollaboratorsResponseSchema.infer

export const ListTicketEmailCCsResponseSchema = type('unknown')

export type ListTicketEmailCCsResponseSchema = typeof ListTicketEmailCCsResponseSchema.infer

export const ListTicketFollowersResponseSchema = type('unknown')

export type ListTicketFollowersResponseSchema = typeof ListTicketFollowersResponseSchema.infer

export const ListTicketIncidentsResponseSchema = type('unknown')

export type ListTicketIncidentsResponseSchema = typeof ListTicketIncidentsResponseSchema.infer

export const ListTicketProblemsResponseSchema = type('unknown')

export type ListTicketProblemsResponseSchema = typeof ListTicketProblemsResponseSchema.infer

export const LocaleObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO 8601 formatted date-time the locale was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique ID of the locale'),
  'locale?': type('string').describe('The name of the locale'),
  'name?': type('string').describe('The name of the language'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO 8601 formatted date-time when the locale was last updated'),
  'url?': type('string').describe('The URL of the locale record'),
})

export type LocaleObjectSchema = typeof LocaleObjectSchema.infer

export const LocaleResponseSchema = type({ 'locale?': LocaleObjectSchema })

export type LocaleResponseSchema = typeof LocaleResponseSchema.infer

export const LocalesResponseSchema = type({ 'locales?': type(LocaleObjectSchema).array() })

export type LocalesResponseSchema = typeof LocalesResponseSchema.infer

export const LookupFieldSchema = type({
  'description?': type('string').describe('The description of the lookup relationship field'),
  'field_type?': type('string').describe(
    'The owner of the field, for example "ticket_field", "user_field", "organization_field", or "custom_object_field"',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the lookup relationship field'),
  'key?': type('string | null').describe(
    'The key of the lookup relationship field. Null for ticket lookup fields that predate keys.',
  ),
  'source_title_pluralized?': type('string').describe(
    'The pluralized title of the object the field belongs to',
  ),
  'source_type?': type('string').describe('The ZRN type the field belongs to'),
  'target_type?': type('string').describe('The ZRN type the field targets'),
  'title?': type('string').describe('The title of the lookup relationship field'),
})

export type LookupFieldSchema = typeof LookupFieldSchema.infer

export const LookupFieldsResponseSchema = type({
  'count?': type('number.integer').describe('Total count of records retrieved'),
  'lookup_fields?': type(LookupFieldSchema).array(),
  'next_page?': type('string | null').describe('URL of the next page'),
  'previous_page?': type('string | null').describe('URL of the previous page'),
})

export type LookupFieldsResponseSchema = typeof LookupFieldsResponseSchema.infer

export const LotusAccessErrorSchema = type(
  type({ error: type({ 'message?': 'string', 'title?': 'string' }) }),
)
  .or(type({ 'description?': 'string', error: 'string' }))
  .describe(
    'Authentication and access failures use a nested error object; authentication middleware and several V2 exception handlers use a string error with an optional description.',
  )

export type LotusAccessErrorSchema = typeof LotusAccessErrorSchema.infer

export const LotusChatSettingsResponseSchema = type({
  account: type(
    type({ 'phase?': 'number.integer | null', 'suite?': 'boolean | null', 'url?': 'string.url' }),
  ).or('null'),
})

export type LotusChatSettingsResponseSchema = typeof LotusChatSettingsResponseSchema.infer

export const LotusConversationResponseSchema = type({
  conversation_item: type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'metadata?': 'unknown',
    type: 'string',
    'via?': type({
      'channel?': type('string | number.integer').describe('Channel name or numeric channel ID.'),
      'source?': type({
        'from?': type({
          'address?': 'string | null',
          'id?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
          'name?': 'string | null',
          'title?': 'string | null',
          '+': 'delete',
        }),
        'rel?': 'string | null',
        'to?': type({ 'address?': 'string', 'name?': 'string', '+': 'delete' }),
        '+': 'delete',
      }).describe('Channel-specific event origin details.'),
      '+': 'delete',
    }).describe(
      'Channel-specific event origin. Email events can include original recipients and email CCs.',
    ),
    '+': 'delete',
  }).describe(
    'Mixed audit events serialized by the event-specific presenters. Additional fields depend on the event type; comment bodies and attachments are not shared by every event.',
  ),
  'users?': type(
    type({
      'email?': 'string | null',
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'is_billing_admin?': 'boolean',
      'name?': 'string',
      'role?': 'string',
      '+': 'delete',
    }).describe(
      "Accessible event authors and recipients serialized by the user presenter. Fields vary with the viewing user's permissions and account capabilities, including agent-only billing administrator information.",
    ),
  ).array(),
}).describe(
  'A single mixed audit event serialized by the same event-specific presenters as the conversations collection. Comment bodies and attachments depend on the event type. Users are optionally sideloaded with include=users.',
)

export type LotusConversationResponseSchema = typeof LotusConversationResponseSchema.infer

export const LotusConversationStateResponseSchema = type({
  conversationState: "'NONE' | 'CONCLUDED' | 'ENDED' | 'ONGOING'",
})

export type LotusConversationStateResponseSchema = typeof LotusConversationStateResponseSchema.infer

export const LotusConversationsResponseSchema = type({
  'after_cursor?': 'string | null',
  'after_url?': 'string | null',
  'before_cursor?': 'string | null',
  'before_url?': 'string | null',
  conversations: type(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'metadata?': 'unknown',
      type: 'string',
      'via?': ViaObjectSchema,
      '+': 'delete',
    }).describe(
      'Mixed audit events serialized by the event-specific presenters. Additional fields depend on the event type; comment bodies and attachments are not shared by every event.',
    ),
  ).array(),
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'links?': type({ 'next?': 'string | null', 'prev?': 'string | null' }),
  'meta?': type({
    'after_cursor?': 'string | null',
    'before_cursor?': 'string | null',
    'has_after?': 'boolean | null',
    'has_before?': 'boolean | null',
    'has_more?': 'boolean',
    'item_cursors?': 'string[]',
  }),
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'users?': type(UserObjectSchema).array(),
}).describe(
  'Offset pagination uses count/next_page/previous_page; legacy cursor pagination uses after_url/before_url/after_cursor/before_cursor; CBPv2 uses meta and links. Archived collections can return legacy cursor fields with null values. Users may be sideloaded with include=users.',
)

export type LotusConversationsResponseSchema = typeof LotusConversationsResponseSchema.infer

export const LotusKnowledgeEventResponseSchema = type({
  knowledge_event: type({
    'audit_id?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('null'),
    'author_id?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('null'),
    body: type({
      ticket_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      title: "'Knowledge article requested'",
    }),
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    public: 'false',
    type: "'KnowledgeRequested'",
    'via?': ViaObjectSchema,
  }),
})

export type LotusKnowledgeEventResponseSchema = typeof LotusKnowledgeEventResponseSchema.infer

export const MacroApplyTicketResponseSchema = type({
  'result?': type({
    'ticket?': type({
      'assignee_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'comment?': type({ 'body?': 'string', 'public?': 'boolean', 'scoped_body?': 'string[][]' }),
      'fields?': type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The ID of the custom field'),
          'value?': type('string | null | number | boolean | string[]').describe(
            'The value assigned to the custom field',
          ),
        }),
      )
        .array()
        .describe(
          'The ticket custom field values applied by the macro.\nEach entry specifies a field ID and its value.\nThe value type depends on the field configuration, and is null\nif the macro clears the field.\n',
        ),
      'group_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'url?': 'string',
    }),
  }),
})

export type MacroApplyTicketResponseSchema = typeof MacroApplyTicketResponseSchema.infer

export const MacroAttachmentObjectSchema = type({
  'content_type?': type('string').describe(
    'The content type of the image. Example value: "image/png"',
  ),
  'content_url?': type('string').describe(
    'A full URL where the attachment image file can be downloaded',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when this attachment was created'),
  'filename?': type('string').describe('The name of the image file'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'size?': type('number.integer').describe('The size of the image file in bytes'),
})

export type MacroAttachmentObjectSchema = typeof MacroAttachmentObjectSchema.infer

export const MacroAttachmentResponseSchema = type({
  'macro_attachment?': MacroAttachmentObjectSchema,
})

export type MacroAttachmentResponseSchema = typeof MacroAttachmentResponseSchema.infer

export const MacroAttachmentsResponseSchema = type({
  'macro_attachments?': type(MacroAttachmentObjectSchema).array(),
})

export type MacroAttachmentsResponseSchema = typeof MacroAttachmentsResponseSchema.infer

export const MacroCategoriesResponseSchema = type({ 'categories?': 'string[]' })

export type MacroCategoriesResponseSchema = typeof MacroCategoriesResponseSchema.infer

export const MacroCommonObjectSchema = type({
  actions: type(ActionObjectSchema)
    .array()
    .describe(
      'Each action describes what the macro will do. See [Actions reference](/documentation/ticketing/reference-guides/actions-reference)',
    ),
  'active?': type('boolean').describe('Useful for determining if the macro should be displayed'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the macro was created'),
  'default?': type('boolean').describe('If true, the macro is a default macro'),
  'description?': type('string | null').describe('The description of the macro'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id automatically assigned when a macro is created'),
  'position?': type('number.integer').describe('The position of the macro'),
  'raw_title?': type('string').describe('The raw format of the title of the macro'),
  'restriction?': type('unknown | null').describe(
    'Access to this macro. A null value allows unrestricted access for all users in the account',
  ),
  title: type('string').describe('The title of the macro'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the macro'),
  'url?': type('string').describe("A URL to access the macro's details"),
})

export type MacroCommonObjectSchema = typeof MacroCommonObjectSchema.infer

export const MacroInputSchema = type({
  actions: type(ActionObjectSchema)
    .array()
    .describe('Each action describes what the macro will do'),
  'active?': type('boolean').describe('Useful for determining if the macro should be displayed'),
  'attachments?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      "The ids of attachments to add to the macro's comment action. You must upload the attachments first. See [Creating Attachments](/api-reference/ticketing/tickets/attachments/)",
    ),
  'description?': type('string | null').describe('The description of the macro'),
  'position?': type('number.integer').describe(
    'The position of the macro. If not specified, the macro is appended to the end of the list',
  ),
  'restriction?': type(
    type({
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
        .or('string')
        .describe('The numeric ID of the group or user'),
      'ids?': type(
        type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
      )
        .array()
        .describe('The numeric IDs of the groups'),
      'type?': type('string').describe('Allowed values are Group or User'),
      '+': 'delete',
    }),
  )
    .or('null')
    .describe('Who may access this macro. Will be null when everyone in the account can access it'),
  title: type('string').describe('The title of the macro'),
})

export type MacroInputSchema = typeof MacroInputSchema.infer

export const MacroObjectSchema = type(MacroCommonObjectSchema).and(
  type({
    'app_installation?': type('string | null').describe(
      'The app installation that requires each macro, if present',
    ),
    'attachments?': type(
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
      .describe("The ids of the macro's attachments. Present when the macro has attachments"),
    'categories?': type('string | null').describe('The macro categories'),
    'permissions?': type(
      type({
        'can_edit?': type('boolean').describe('Whether the current user can edit the macro'),
      }),
    )
      .or('null')
      .describe('Permissions for each macro'),
    'usage_1h?': type('number.integer').describe(
      'The number of times each macro has been used in the past hour',
    ),
    'usage_7d?': type('number.integer').describe(
      'The number of times each macro has been used in the past week',
    ),
    'usage_24h?': type('number.integer').describe(
      'The number of times each macro has been used in the past day',
    ),
    'usage_30d?': type('number.integer').describe(
      'The number of times each macro has been used in the past thirty days',
    ),
    'valid?': type('boolean').describe(
      "Whether the macro's definition is currently valid. Present when the `valid` sideload is included",
    ),
  }),
)

export type MacroObjectSchema = typeof MacroObjectSchema.infer

export const MacroResponseSchema = type({ 'macro?': MacroObjectSchema })

export type MacroResponseSchema = typeof MacroResponseSchema.infer

export const MacroUpdateManyInputSchema = type({
  'macros?': type(
    type({
      'active?': type('boolean').describe('The active status of the macro (true or false)'),
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ID of the macro to update'),
      'position?': type('number.integer').describe('The new position of the macro'),
    }),
  ).array(),
})

export type MacroUpdateManyInputSchema = typeof MacroUpdateManyInputSchema.infer

export const MacrosResponseSchema = type(
  type(type({ 'macros?': type(MacroObjectSchema).array() })).and(OffsetPaginationObjectSchema),
).and(
  type({
    'links?': type({ 'next?': 'string | null', 'prev?': 'string | null' }).describe(
      'Cursor pagination links. Present instead of offset pagination fields when cursor pagination is used',
    ),
    'meta?': type({
      'after_cursor?': 'string | null',
      'before_cursor?': 'string | null',
      'has_more?': 'boolean',
    }).describe(
      'Cursor pagination metadata. Present instead of offset pagination fields when cursor pagination is used',
    ),
  }),
)

export type MacrosResponseSchema = typeof MacrosResponseSchema.infer

export const MailRelaySmtpInboundAuthObjectSchema = type({
  'account_id?': type('number.integer').describe('The ID of the account'),
  'auth_type?': type("'login' | 'plain'").describe('The SMTP authentication type'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the inbound auth was created'),
  'domain?': type('string').describe('The domain that inbound email is received from'),
  'id?': type('string').describe('Automatically assigned when created'),
  'name?': type('string').describe('A name to identify the source of inbound email'),
  'password?': type('string').describe(
    'Automatically assigned when created. Only returned upon create',
  ),
  'password_digest?': type('string').describe('The first 6 characters of the password'),
  'recipient_addresses?': type(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the support address was created'),
      'email?': type('string').describe('The email address'),
      'id?': type('number.integer').describe('The ID of the support address'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the support address was last updated'),
    }),
  )
    .array()
    .describe(
      'The support addresses associated with the inbound auth. Only included when the `include=recipient_addresses` sideload is requested',
    ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the inbound auth was last updated'),
})

export type MailRelaySmtpInboundAuthObjectSchema = typeof MailRelaySmtpInboundAuthObjectSchema.infer

export const MailRelaySmtpInboundAuthResponseSchema = type({
  'mail_relay_smtp_inbound_auths?': MailRelaySmtpInboundAuthObjectSchema,
})

export type MailRelaySmtpInboundAuthResponseSchema =
  typeof MailRelaySmtpInboundAuthResponseSchema.infer

export const MailRelaySmtpInboundAuthsResponseSchema = type({
  'mail_relay_smtp_inbound_auths?': type(MailRelaySmtpInboundAuthObjectSchema).array(),
})

export type MailRelaySmtpInboundAuthsResponseSchema =
  typeof MailRelaySmtpInboundAuthsResponseSchema.infer

export const MailRelaySmtpOutboundAuthObjectSchema = type({
  'account_id?': type('number.integer').describe('The ID of the account'),
  'auth_type?': type("'login' | 'plain'").describe('The SMTP authentication type'),
  'id?': type('string').describe('Automatically assigned when created'),
  'password_digest?': type('string').describe('The first 6 characters of the password'),
  'port?': type('number.integer').describe('The port of the outbound SMTP server'),
  'recipient_address_ids?': type('number.integer[]').describe(
    'The IDs of the support addresses associated with the outbound auth. Returned upon create',
  ),
  'server?': type('string').describe('The hostname of the outbound SMTP server'),
  'username?': type('string').describe('The username for the outbound SMTP server'),
})

export type MailRelaySmtpOutboundAuthObjectSchema =
  typeof MailRelaySmtpOutboundAuthObjectSchema.infer

export const MailRelaySmtpOutboundAuthResponseSchema = type({
  'mail_relay_smtp_outbound_auths?': MailRelaySmtpOutboundAuthObjectSchema,
})

export type MailRelaySmtpOutboundAuthResponseSchema =
  typeof MailRelaySmtpOutboundAuthResponseSchema.infer

export const MailRelaySmtpOutboundAuthsResponseSchema = type({
  'mail_relay_smtp_outbound_auths?': type(MailRelaySmtpOutboundAuthObjectSchema).array(),
})

export type MailRelaySmtpOutboundAuthsResponseSchema =
  typeof MailRelaySmtpOutboundAuthsResponseSchema.infer

export const ManySkillBasedRoutingAttributeValuesSchema = type({
  'agent_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Id of the associated agent'),
  'agent_skill_priority?': type("'NORMAL' | 'HIGH'").describe(
    'The priority of the agent skill for this attribute value',
  ),
  'attribute_id?': type('string').describe('Id of the associated attribute'),
  'attribute_value_id?': type('string').describe('Id of the associated attribute value'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of creation of the instance value'),
  'id?': type('string').describe('Automatically assigned when an instance value is created'),
  'name?': type('string').describe('Name of the associated attribute value'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the instance value'),
  'url?': type('string').describe('The URL of the associated attribute value'),
})

export type ManySkillBasedRoutingAttributeValuesSchema =
  typeof ManySkillBasedRoutingAttributeValuesSchema.infer

export const ManySkillBasedRoutingAttributeValuesResponseSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of instance values returned',
  ),
  'instance_values?': type(ManySkillBasedRoutingAttributeValuesSchema).array(),
  'next_page?': type('string | null').describe('The URL for the next page of results'),
  'previous_page?': type('string | null').describe('The URL for the previous page of results'),
})

export type ManySkillBasedRoutingAttributeValuesResponseSchema =
  typeof ManySkillBasedRoutingAttributeValuesResponseSchema.infer

export const MobileAccountLookupObjectSchema = type({
  'active_products?': type('string[]').describe('Names of the products active on the account'),
  'agent_logins?': type(
    type({
      service: type("'zendesk' | 'google' | 'office_365' | 'remote'").describe(
        'The name of the login service',
      ),
      'url?': type('string').describe(
        'URL of the login page. Not present for the `office_365` service',
      ),
      'zendesk_url?': type('string').describe(
        'URL of the Zendesk mobile login endpoint for the service. Only present for the `google`, `office_365`, and `remote` services',
      ),
    }),
  )
    .array()
    .describe('The login options available to agents on the account'),
  'name?': type('string').describe("The account's name"),
  'subdomain?': type('string').describe("The account's subdomain"),
  'url?': type('string').describe("The account's URL"),
}).describe(
  'Basic details about the account and the login options available to agents, as returned by the private mobile API',
)

export type MobileAccountLookupObjectSchema = typeof MobileAccountLookupObjectSchema.infer

export const MobileAccountLookupResponseSchema = type({ lookup: MobileAccountLookupObjectSchema })

export type MobileAccountLookupResponseSchema = typeof MobileAccountLookupResponseSchema.infer

export const MobileCommentObjectSchema = type({
  'attachments?': type(AttachmentObjectSchema)
    .array()
    .describe('Read-only list of attachments to the comment'),
  'author_attribution?': type({ 'avatar_url?': 'string', 'name?': 'string' }).describe(
    'Name and avatar of the AI agent that authored the comment. Only present on accounts with the AI agent request comment persona enabled',
  ),
  'author_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the author'),
  'body?': type('string').describe('The actual comment made by the author'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this comment was created'),
  'html_body?': type('string').describe('The comment formatted as HTML'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the comment is created'),
  'plain_body?': type('string').describe('The comment formatted as plain text'),
  'public?': type('boolean').describe('If true, the comment is public'),
  'request_id?': type('string').describe(
    'The request token if available, the nice id of the request otherwise',
  ),
  'type?': type('string').describe('The type of the comment, "Comment" or "VoiceComment"'),
  'uploads?': type('string[]').describe(
    'On create only. List of tokens received after uploading files to attach',
  ),
  'url?': type('string').describe('The API url of this comment'),
}).describe(
  'A comment on a request as returned by the private mobile API.\nUnlike the public v2 Request Comments API, `request_id` is the request token (or nice id) as a string.\n',
)

export type MobileCommentObjectSchema = typeof MobileCommentObjectSchema.infer

export const MobileCommentingAgentObjectSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the agent'),
  'name?': type('string').describe('The name of the agent'),
  'photo?': AttachmentObjectSchema,
}).describe('An agent who authored one of the most recent public comments on a request')

export type MobileCommentingAgentObjectSchema = typeof MobileCommentingAgentObjectSchema.infer

export const MobileCommentsResponseSchema = type({
  'comments?': type(MobileCommentObjectSchema).array(),
  'count?': type('number.integer').describe('Total number of comments across all pages'),
  'next_page?': type('string | null').describe(
    'URL of the next page of results, null when on the last page',
  ),
  'organizations?': type(OrganizationObjectSchema)
    .array()
    .describe('Organizations of the comment authors, sideloaded'),
  'previous_page?': type('string | null').describe(
    'URL of the previous page of results, null when on the first page',
  ),
  'users?': type(UserObjectSchema).array().describe('Authors of the comments, sideloaded'),
})

export type MobileCommentsResponseSchema = typeof MobileCommentsResponseSchema.infer

export const MobileGroupAgentObjectSchema = type({
  'default_membership?': type('boolean').describe(
    "If true, the group is the agent's default group",
  ),
  'email?': type('string').describe('The email address of the agent'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the agent'),
  'name?': type('string').describe('The name of the agent'),
  'photo?': type('string | null').describe(
    "URL of the agent's photo, null when the agent has no photo",
  ),
  'role?': type('string').describe(
    'The role of the agent in lowercase, such as "admin" or "agent"',
  ),
}).describe('An assignable member of a group, as returned by the private mobile API')

export type MobileGroupAgentObjectSchema = typeof MobileGroupAgentObjectSchema.infer

export const MobileGroupObjectSchema = type({
  'agents?': type(MobileGroupAgentObjectSchema)
    .array()
    .describe('Assignable members of the group. Light agents are excluded'),
  'deleted?': type('boolean').describe('If true, the group has been deleted'),
  'description?': type('string').describe('The description of the group'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the group is created'),
  'name?': type('string').describe('The name of the group'),
}).describe('A group with its assignable members, as returned by the private mobile API')

export type MobileGroupObjectSchema = typeof MobileGroupObjectSchema.infer

export const MobileGroupsResponseSchema = type({
  'count?': type('number.integer').describe('Total number of assignable groups'),
  'groups?': type(MobileGroupObjectSchema).array(),
  'next_page?': type('string | null').describe(
    'URL of the next page of results. Always null; the assignable groups collection is not paginated',
  ),
  'previous_page?': type('string | null').describe(
    'URL of the previous page of results. Always null; the assignable groups collection is not paginated',
  ),
})

export type MobileGroupsResponseSchema = typeof MobileGroupsResponseSchema.infer

export const MobileRequestCreateRequestSchema = type({
  request: type({
    comment: type({
      body: type('string').describe('The actual comment made by the author'),
      'html_body?': type('string').describe(
        'The comment formatted as HTML. When given, takes precedence over `body`',
      ),
      'public?': type('boolean').describe('If true, the comment is public. Defaults to true'),
      'uploads?': type('string[]').describe(
        'List of tokens received after uploading files to attach. See Upload File',
      ),
    }).describe('Describes the problem, incident, question, or task'),
    'custom_fields?': type(
      type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'value?': 'string | null',
      }),
    )
      .array()
      .describe('Custom fields for the request'),
    'requester?': type({ 'email?': 'string.email', 'name?': 'string' }).describe(
      'Required for anonymous requests. Specifies the requester of the anonymous request',
    ),
    'subject?': type('string').describe('The value of the subject field for this request'),
    'tags?': type('string[]').describe('Tags to apply to the request'),
    'ticket_form_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The numeric id of the ticket form to use for this request - only applicable for enterprise accounts',
      ),
    'via_followup_source_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The id of a closed ticket to create this request as a follow-up to. Has no effect with non-closed tickets',
      ),
  }),
})

export type MobileRequestCreateRequestSchema = typeof MobileRequestCreateRequestSchema.infer

export const MobileRequestObjectSchema = type({
  'assignee_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The id of the assignee if the field is visible to end users'),
  'can_be_solved_by_me?': type('boolean').describe(
    'If true, the end user can mark the request as solved',
  ),
  'can_comment?': type('boolean').describe(
    'Whether the requester can comment on the request. Only present on accounts with the AI agent request comment persona enabled',
  ),
  'can_update_ccs?': type('boolean').describe(
    'Whether the requester can update collaborators. Only present on accounts with the AI agent request comment persona enabled',
  ),
  'collaborator_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe("Who is currently CC'ed on the ticket"),
  'comment_count?': type('number.integer').describe(
    'The count of public comments associated to the request',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was created'),
  'csat?': type(
    type({
      'comment?': 'string',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'score?': 'string',
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
    .or('null')
    .describe(
      'The satisfaction rating for the request. Null when no rating exists or CSAT is not enabled for the SDK app',
    ),
  'custom_fields?': type(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'value?': 'string | null',
    }),
  )
    .array()
    .describe('The fields and entries for this request'),
  'custom_status_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The custom ticket status id of the ticket. Only present on accounts with custom statuses enabled',
    ),
  'description?': type('string').describe('The first comment on the request'),
  'due_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the task is due (only applies if the request is of type "task")'),
  'email_cc_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The ids of users who are currently email CCs on the ticket'),
  'fields?': type(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'value?': 'string | null',
    }),
  )
    .array()
    .describe('Deprecated alias of `custom_fields`'),
  'first_comment?': MobileCommentObjectSchema,
  'followup_source_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The id of the original ticket if this request is a follow-up ticket'),
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The id of the assigned group if the field is visible to end users'),
  'id?': type('string').describe('The request token if available, the nice id otherwise'),
  'is_public?': type('boolean').describe('Is true if any comments are public, false otherwise'),
  'last_comment?': MobileCommentObjectSchema,
  'last_commenting_agents_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The ids of the agents who made the most recent public comments on the request, most recent first',
    ),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The organization of the requester'),
  'priority?': type("'low' | 'normal' | 'high' | 'urgent' | null").describe(
    'The priority of the request',
  ),
  'public_updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When a public event last occurred on the request. Only present when sideloaded with `include=public_updated_at`',
    ),
  'recipient?': type('string | null').describe(
    'The original recipient e-mail address of the request',
  ),
  'requester_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the requester'),
  'solved?': type('boolean').describe(
    'Whether or not the request is solved (an end user can set this if `can_be_solved_by_me` is true for that user)',
  ),
  'status?': type("'new' | 'open' | 'pending' | 'hold' | 'solved' | 'closed'").describe(
    'The state of the request',
  ),
  subject: type('string').describe(
    'The value of the subject field for this request if the subject field is visible to end users; a truncated version of the description otherwise',
  ),
  'ticket_form_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The numeric id of the ticket form associated with this request if the form is visible to end users - only applicable for enterprise accounts',
    ),
  'type?': type("'question' | 'incident' | 'problem' | 'task' | null").describe(
    'The type of the request',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record last got updated'),
  'url?': type('string').describe('The API url of this request'),
  'via?': TicketAuditViaObjectSchema,
}).describe(
  'A request (end-user ticket) as returned by the private mobile API.\nUnlike the public v2 Requests API, `id` is the request token if one exists, otherwise the ticket nice id - always serialized as a string.\n',
)

export type MobileRequestObjectSchema = typeof MobileRequestObjectSchema.infer

export const MobileRequestResponseSchema = type({
  'last_commenting_agents?': type(MobileCommentingAgentObjectSchema)
    .array()
    .describe(
      'Agents who made the most recent public comments on the request. Only present when sideloaded with `include=last_commenting_agents`',
    ),
  'request?': MobileRequestObjectSchema,
})

export type MobileRequestResponseSchema = typeof MobileRequestResponseSchema.infer

export const MobileRequestsResponseSchema = type({
  'count?': type('number.integer').describe('Total number of requests across all pages'),
  'last_commenting_agents?': type(MobileCommentingAgentObjectSchema)
    .array()
    .describe(
      'Agents who made the most recent public comments on the listed requests. Only present when sideloaded with `include=last_commenting_agents`',
    ),
  'next_page?': type('string | null').describe(
    'URL of the next page of results, null when on the last page',
  ),
  'previous_page?': type('string | null').describe(
    'URL of the previous page of results, null when on the first page',
  ),
  'requests?': type(MobileRequestObjectSchema).array(),
})

export type MobileRequestsResponseSchema = typeof MobileRequestsResponseSchema.infer

export const MobileSdkSettingsObjectSchema = type({
  'authentication?': type("'anonymous' | 'jwt'").describe(
    'The authentication type configured for the app',
  ),
  'blips?': type({
    'collect_only_required_data?': type('boolean').describe(
      'If only required blips may be collected. Only present on accounts with the mobile SDK blip collection control capability',
    ),
    'permissions?': type({
      'behavioural?': type('boolean').describe('If collection of behavioural blips is enabled'),
      'pathfinder?': type('boolean').describe('If collection of pathfinder blips is enabled'),
      'required?': type('boolean').describe('If collection of required blips is enabled'),
    }),
  }).describe('App settings for blips (analytics) collection'),
  'brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the brand assigned to the app'),
  'contact_us?': type({
    'tags?': type('string[]').describe('Tags to be attached to the ticket created'),
  }).describe('App settings for the Contact Us feature'),
  'conversations?': type({
    'enabled?': type('boolean').describe('If Conversations is enabled'),
  }).describe('App settings for the Conversations feature'),
  'help_center?': type({
    'enabled?': type('boolean').describe('If Help Center is enabled for the app'),
    'help_center_article_voting_enabled?': type('boolean').describe(
      "If article voting is enabled for the app's Help Center",
    ),
    'locale?': type('string').describe(
      "The Help Center locale negotiated from the request's Accept-Language header. Only present when Help Center is enabled",
    ),
  }).describe('App settings for the Help Center feature'),
  'identifier?': type('string').describe("The app's unique identifier"),
  'rma?': type({
    'android_store_url?': type('string | null').describe('Android Store URL of the app'),
    'delay?': type('number.integer').describe(
      'The delay (in seconds) after which the Rate My App dialog is shown once the conditions to show it are met',
    ),
    'duration?': type('number.integer').describe(
      'The time (in days) it will take before showing the Rate My App dialog',
    ),
    'enabled?': type('boolean').describe('If Rate My App is enabled'),
    'ios_store_url?': type('string | null').describe('iOS App Store URL of the app'),
    'tags?': type('string[]').describe('Tags to be attached to the ticket'),
    'visits?': type('number.integer').describe(
      'Number of visits before showing the Rate My App dialog',
    ),
  }).describe('App settings for the Rate My App feature'),
  'ticket_forms?': type({
    'available?': type('boolean').describe('If the account has ticket forms available'),
  }).describe('App settings for the Ticket Forms feature'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The most recent updated_at stamp of the app and all of its settings'),
}).describe('Settings for a mobile SDK app as returned by the private mobile API')

export type MobileSdkSettingsObjectSchema = typeof MobileSdkSettingsObjectSchema.infer

export const MobileSdkSettingsResponseSchema = type({ sdk: MobileSdkSettingsObjectSchema })

export type MobileSdkSettingsResponseSchema = typeof MobileSdkSettingsResponseSchema.infer

export const MobileUserObjectSchema = type({
  'tags?': type('string[]').describe("The user's tags"),
  'user_fields?': type('unknown').describe(
    "The user's custom fields hash, keyed by custom field key",
  ),
})

export type MobileUserObjectSchema = typeof MobileUserObjectSchema.infer

export const MobileUserResponseSchema = type({ 'user?': MobileUserObjectSchema })

export type MobileUserResponseSchema = typeof MobileUserResponseSchema.infer

export const MobileUserTagsRequestSchema = type({
  tags: type('string | string[]').describe(
    'The tags to add to the user. Accepts a comma-separated string or an array of strings',
  ),
})

export type MobileUserTagsRequestSchema = typeof MobileUserTagsRequestSchema.infer

export const MostUsedMacroObjectSchema = type({
  'active?': type('boolean').describe('Whether the macro is active'),
  'availability_type?': type('string').describe('The scope of availability of this macro'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the macro was created'),
  'description?': type('string | null').describe('The description of the macro'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when creating macros'),
  'position?': type('number.integer').describe('The position of the macro'),
  'raw_title?': type('string').describe('The raw title of the macro with unparsed dynamic content'),
  'title?': type('string').describe('The title of the macro'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the macro'),
})

export type MostUsedMacroObjectSchema = typeof MostUsedMacroObjectSchema.infer

export const MostUsedMacrosResponseSchema = type({
  'most_used_macros?': type(MostUsedMacroObjectSchema).array(),
})

export type MostUsedMacrosResponseSchema = typeof MostUsedMacrosResponseSchema.infer

export const OAuthClientCimdLookupResponseSchema = type({
  'cimd?': type({
    client_id: type('string').describe(
      "The client's own URL. Always equal to the requested `url`.",
    ),
    'client_name?': 'string',
    'logo_data_uri?': type('string').describe(
      'The logo fetched server-side, as a data URI. Present when `logo_uri` is present and its fetch succeeded; absent otherwise (the logo can still be uploaded manually). Returned as a data URI because third-party hosts do not send CORS headers for browser fetches.\n',
    ),
    'logo_uri?': type('string').describe('The logo URL from the document, when present.'),
    'redirect_uris?': 'string[]',
    'scope?': type('string').describe('Space-separated scope tokens.'),
    'token_endpoint_auth_method?': type('string').describe(
      'Not validated by the API. Unsupported values are rejected by the importing UI, not here.\n',
    ),
  }).describe(
    'An allowlisted subset of the fetched Client ID Metadata Document. Only these fields are ever returned; everything else in the upstream document is excluded.\n',
  ),
})

export type OAuthClientCimdLookupResponseSchema = typeof OAuthClientCimdLookupResponseSchema.infer

export const OAuthClientObjectSchema = type({
  'company?': type('string').describe(
    'The company name displayed when users are asked to grant access to your application.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the client was created'),
  'description?': type('string').describe(
    'A short description of your client that is displayed to users when they are considering approving access to your application',
  ),
  'global?': type('boolean').describe(
    'Whether this client is globally accessible. See [Set up a global OAuth client](/documentation/apps/publish-your-app-or-theme/global_oauth_intro/)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  identifier: type('string').describe('The unique identifier for this client'),
  'kind?': type('string').describe(
    'Either "public" or "confidential". Specifies whether the OAuth client operates in a public environment where credentials cannot be securely stored, or on secure servers that can safely store credentials. See [Client types](/documentation/ticketing/working-with-oauth/oauth-pkce/#client-types)',
  ),
  'logo_url?': type('string').describe('The API logo url of this record'),
  name: type('string').describe('The name of this client'),
  'redirect_uri?': type('string[]').describe('An array of the valid redirect URIs for this client'),
  'scope?': type('string').describe(
    'A space-separated list of allowed scopes for this client. Defines the maximum set of scopes the client is permitted to request during the OAuth authorization flow. When set, the client can only request scopes included in this list. If a client requests a scope not included in its allowed scopes, the request fails with a `400 Bad Request` response and an `invalid_scope` error. If not set, no scope restrictions are applied. For the full list of valid scope values, see [Scopes](/api-reference/ticketing/oauth/grant_type_tokens/#scope).\n',
  ),
  'secret?': type('string').describe(
    'The client secret. Generated automatically on creation and returned in full only at that time',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the client'),
  'url?': type('string').describe('The API url of this record'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the admin who created the client'),
})

export type OAuthClientObjectSchema = typeof OAuthClientObjectSchema.infer

export const OAuthClientsResponseSchema = type({
  'clients?': type(OAuthClientObjectSchema).array(),
})

export type OAuthClientsResponseSchema = typeof OAuthClientsResponseSchema.infer

export const OAuthDeviceAuthorizationResponseSchema = type({
  device_code: type('string').describe(
    'The device verification code. The device sends it to the token endpoint as the `device_code` parameter when polling for the access token. The device must treat it like a password.',
  ),
  expires_in: type('number.integer').describe(
    'Number of seconds the device_code and user_code remain valid (300 = 5 minutes). Both codes share a single lifetime.',
  ),
  'interval?': type('number.integer').describe(
    'Minimum number of seconds the device must wait between polling requests to the token endpoint. Polling faster returns the `slow_down` error, which requires adding 5 seconds to the interval.',
  ),
  user_code: type('string').describe(
    'The end-user verification code to display on the device. The user enters it at the verification_uri, where Dashes are for display only and can be omitted on entry.',
  ),
  verification_uri: type('string').describe(
    'The URL the end user visits on a browser-equipped device to enter the user_code and approve or deny the request.',
  ),
  'verification_uri_complete?': type('string').describe(
    'The verification_uri with the user_code pre-filled. Devices that can display it should direct the end user to this URL instead.',
  ),
})

export type OAuthDeviceAuthorizationResponseSchema =
  typeof OAuthDeviceAuthorizationResponseSchema.infer

export const OAuthTokenForGrantTypesObjectSchema = type({
  'access_token?': type('string').describe('The access token'),
  'expires_in?': type('number.integer').describe(
    'Number of seconds the access token is valid. Must be greater than or equal to 300 seconds (5 minutes) and less than or equal to 172,800 seconds (2 days), or less than refresh_token_expires_in, whichever is smallest. Defaults to null for clients created before April 30, 2026. Clients created on or after that date have a default value of 1,800 seconds (30 minutes).',
  ),
  'refresh_token?': type('string').describe('The refresh token'),
  'refresh_token_expires_in?': type('number.integer').describe(
    'Number of seconds the refresh token is valid. Must be greater than or equal to 604,800 seconds (7 days) or `expires_in` (if given), and less than or equal to 7,776,000 seconds (90 days). Defaults to 2,592,000 seconds (30 days)',
  ),
  'scope?': type('string').describe('The valid scopes for this token. See [Scope](#scope) below'),
  'token_type?': type('string').describe('Type of the access token, for example "bearer"'),
})

export type OAuthTokenForGrantTypesObjectSchema = typeof OAuthTokenForGrantTypesObjectSchema.infer

export const OauthTokenObjectSchema = type({
  'client_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the client this token belongs to'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the token was created'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the token will expire'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'refresh_token?': type('string').describe('The refresh token, if generated'),
  'refresh_token_expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the refresh token will expire'),
  'scopes?': type('string[]').describe(
    'An array of the valid scopes for this token. See [Scopes](#scopes) below',
  ),
  'token?': type('string').describe('The access token'),
  'url?': type('string').describe('The API url of this record'),
  'used_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The latest time this token was used for authentication'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the user this token authenticates as'),
})

export type OauthTokenObjectSchema = typeof OauthTokenObjectSchema.infer

export const OAuthTokenResponseSchema = type({ 'token?': OauthTokenObjectSchema })

export type OAuthTokenResponseSchema = typeof OAuthTokenResponseSchema.infer

export const OAuthTokensDeleteManyRequestSchema = type({
  token_ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('An array of the IDs of the OAuth tokens to revoke'),
})

export type OAuthTokensDeleteManyRequestSchema = typeof OAuthTokensDeleteManyRequestSchema.infer

export const OAuthTokensResponseSchema = type({ 'tokens?': type(OauthTokenObjectSchema).array() })

export type OAuthTokensResponseSchema = typeof OAuthTokensResponseSchema.infer

export const OauthClientResponseSchema = type({ 'client?': OAuthClientObjectSchema })

export type OauthClientResponseSchema = typeof OauthClientResponseSchema.infer

export const ObjectTriggerActionDefinitionObjectSchema = type({
  'group?': 'string',
  'nullable?': 'boolean',
  'repeatable?': 'boolean',
  'subject?': 'string',
  'title?': 'string',
  'type?': 'string',
  'values?': type(
    type({ 'enabled?': 'boolean', 'format?': 'string', 'title?': 'string', 'value?': 'string' }),
  ).array(),
})

export type ObjectTriggerActionDefinitionObjectSchema =
  typeof ObjectTriggerActionDefinitionObjectSchema.infer

export const ObjectTriggerBulkUpdateItemSchema = type({
  'active?': type('boolean').describe('Whether an object trigger is active'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the object trigger to update'),
  'position?': type('number.integer').describe('The new position of the object trigger'),
})

export type ObjectTriggerBulkUpdateItemSchema = typeof ObjectTriggerBulkUpdateItemSchema.infer

export const ObjectTriggerBulkUpdateRequestSchema = type({
  'triggers?': type(ObjectTriggerBulkUpdateItemSchema).array(),
})

export type ObjectTriggerBulkUpdateRequestSchema = typeof ObjectTriggerBulkUpdateRequestSchema.infer

export const ObjectTriggerConditionDefinitionObjectAllSchema = type({
  'group?': 'string',
  'nullable?': 'boolean',
  'operators?': type(
    type({ 'format?': 'string', 'terminal?': 'boolean', 'title?': 'string', 'value?': 'string' }),
  ).array(),
  'repeatable?': 'boolean',
  'subject?': 'string',
  'title?': 'string',
  'type?': 'string',
  'values?': type(type({ 'enabled?': 'boolean', 'title?': 'string', 'value?': 'string' })).array(),
})

export type ObjectTriggerConditionDefinitionObjectAllSchema =
  typeof ObjectTriggerConditionDefinitionObjectAllSchema.infer

export const ObjectTriggerConditionDefinitionObjectAnySchema = type({
  'group?': 'string',
  'nullable?': 'boolean',
  'operators?': type(
    type({ 'format?': 'string', 'terminal?': 'boolean', 'title?': 'string', 'value?': 'string' }),
  ).array(),
  'repeatable?': 'boolean',
  'subject?': 'string',
  'title?': 'string',
  'type?': 'string',
  'values?': type(type({ 'enabled?': 'boolean', 'title?': 'string', 'value?': 'string' })).array(),
})

export type ObjectTriggerConditionDefinitionObjectAnySchema =
  typeof ObjectTriggerConditionDefinitionObjectAnySchema.infer

export const ObjectTriggerDefinitionObjectSchema = type({
  'actions?': type(ObjectTriggerActionDefinitionObjectSchema).array(),
  'conditions_all?': type(ObjectTriggerConditionDefinitionObjectAllSchema).array(),
  'conditions_any?': type(ObjectTriggerConditionDefinitionObjectAnySchema).array(),
})

export type ObjectTriggerDefinitionObjectSchema = typeof ObjectTriggerDefinitionObjectSchema.infer

export const ObjectTriggerDefinitionResponseSchema = type({
  'definitions?': ObjectTriggerDefinitionObjectSchema,
})

export type ObjectTriggerDefinitionResponseSchema =
  typeof ObjectTriggerDefinitionResponseSchema.infer

export const ObjectTriggerObjectSchema = type({
  actions: type(TriggerActionObjectSchema)
    .array()
    .describe(
      'An array of actions the trigger does when its conditions are met. See [Actions reference](/documentation/ticketing/reference-guides/actions-reference)',
    ),
  'active?': type('boolean').describe('Whether the trigger is active'),
  conditions: TriggerConditionsObjectSchema,
  'created_at?': type('string').describe('The time the trigger was created'),
  'default?': type('boolean').describe('Always false for object triggers'),
  'description?': type('string').describe('The description of the trigger'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'position?': type('number.integer').describe(
    'Position of the trigger, determines the order they will execute in',
  ),
  'raw_title?': type('string').describe('The raw format of the title of the trigger'),
  title: type('string').describe('The title of the trigger'),
  'updated_at?': type('string').describe('The time of the last update of the trigger'),
  'url?': type('string').describe('The url of the trigger'),
})

export type ObjectTriggerObjectSchema = typeof ObjectTriggerObjectSchema.infer

export const ObjectTriggerRequestSchema = type({ 'trigger?': ObjectTriggerObjectSchema })

export type ObjectTriggerRequestSchema = typeof ObjectTriggerRequestSchema.infer

export const ObjectTriggerResponseSchema = type({ 'trigger?': ObjectTriggerObjectSchema })

export type ObjectTriggerResponseSchema = typeof ObjectTriggerResponseSchema.infer

export const ObjectTriggerUpdateObjectSchema = type({
  'actions?': type(TriggerActionObjectSchema)
    .array()
    .describe(
      'An array of actions the trigger does when its conditions are met. See [Actions reference](/documentation/ticketing/reference-guides/actions-reference)',
    ),
  'active?': type('boolean').describe('Whether the trigger is active'),
  'conditions?': TriggerConditionsObjectSchema,
  'created_at?': type('string').describe('The time the trigger was created'),
  'default?': type('boolean').describe('Always false for object triggers'),
  'description?': type('string').describe('The description of the trigger'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'position?': type('number.integer').describe(
    'Position of the trigger, determines the order they will execute in',
  ),
  'raw_title?': type('string').describe('The raw format of the title of the trigger'),
  'title?': type('string').describe('The title of the trigger'),
  'updated_at?': type('string').describe('The time of the last update of the trigger'),
  'url?': type('string').describe('The url of the trigger'),
})

export type ObjectTriggerUpdateObjectSchema = typeof ObjectTriggerUpdateObjectSchema.infer

export const ObjectTriggerUpdateRequestSchema = type({
  'trigger?': ObjectTriggerUpdateObjectSchema,
})

export type ObjectTriggerUpdateRequestSchema = typeof ObjectTriggerUpdateRequestSchema.infer

export const ObjectTriggersResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'triggers?': type(ObjectTriggerObjectSchema).array(),
})

export type ObjectTriggersResponseSchema = typeof ObjectTriggersResponseSchema.infer

export const OrganizationBatchUpdateItemInputSchema = type({
  'details?': type('string | null').describe(
    'Any details about the organization, such as the address. `null` clears the stored value.',
  ),
  'domain_names?': type('string[] | null | string').describe(
    'Domain names and email addresses to associate with this organization. Accepts either an array of values or a single string of values separated by commas, semicolons or spaces. **Destructive:** the supplied list replaces the stored list wholesale, so every omitted domain and email is deleted; `null`, an empty array and an empty string all clear them all. Omit the property entirely to leave the stored list untouched.',
  ),
  'external_id?': type('string | null | number.integer').describe(
    'A unique external id to associate the organization to an external record. Plays two roles in this mode: when `id` is omitted or `null`, the `external_id` string selects the organization to update, and an item that names neither, or names an organization outside the account, is recorded as an `OrganizationNotFound` failure, not an HTTP error; and on a matched organization the value is written back as its external id — a no-op when the value is what matched, a change when `id` did the matching. `null` or an empty string clears the stored value when `id` selected the organization; a value already used by another organization is recorded as an update failure for this item.',
  ),
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'New tickets from users in this organization are automatically put in this group. `null` unassigns the group.',
    ),
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string | null')
    .describe(
      'The id of the organization to update. Accepts an integer or its decimal string form. An unknown id is recorded as an `OrganizationNotFound` failure for this item, not an HTTP error. Omit it, or send `null`, to match on `external_id` alone.',
    ),
  'name?': type('string').describe(
    'A unique name for the organization. Cannot contain the `|` character and must be unique within the account; a duplicate is recorded as an update failure for this item. Cannot be cleared — an empty string or `null` fails the presence validation the same way.',
  ),
  'notes?': type('string | null').describe(
    'Any notes you have about the organization. `null` clears the stored value for an agent with edit permission; for an agent restricted to `edit_notes`, `null` is ignored and the item still reports success with the old notes — send an empty string to clear. This is the only attribute an agent restricted to `edit_notes` can change; for such an agent every other attribute here is silently ignored and the item still counts as updated. `organization_fields` is the exception — it is applied for a restricted agent too, with no permission gate on this route.',
  ),
  'organization_fields?': type('unknown').describe(
    "Custom organization field values, keyed by field key, applied to the matched organization. See [Custom organization fields](/api-reference/ticketing/organizations/organizations/#custom-organization-fields). Only keys matching an existing organization field take effect; unknown keys are silently ignored. Supplied keys are merged into the stored values, so omitted keys keep their value, and a `null` or blank value for a key deletes that field's stored value. Do not send `null` for the whole map — the batch job cannot handle it and the item fails; omit the property or send an empty object instead. Applied with no permission gate on this route — even for an agent restricted to `edit_notes`, and with no `up_restrict_organization_field_updates` check, unlike the single-organization update. Requires the `user_and_organization_fields` account feature; without it the whole map is silently ignored.",
  ),
  'shared_comments?': type('boolean').describe(
    "End users in this organization are able to comment on each other's tickets. An explicit `null` is rejected with 400. Only takes effect when `shared_tickets` is `true` — the model resets it to `false` whenever the organization is not sharing tickets.",
  ),
  'shared_tickets?': type('boolean').describe(
    "End users in this organization are able to see each other's tickets. An explicit `null` is rejected with 400. Setting this to `false` also forces `shared_comments` to `false`. If both this and `ticket_restriction` are supplied and they disagree, either may win — this route does not run the single-update precedence resolver — so do not send conflicting values; the stored restriction and sharing state depend on which value actually changed.",
  ),
  'tags?': type('string[] | null | string').describe(
    'The tags of the organization. Accepts either an array of tags or a single string of space-separated tags. Requires the `user_and_organization_tags` account feature; without it the value is accepted and silently ignored. **Destructive:** the supplied list replaces the stored list wholesale, so every omitted tag is deleted; `null`, an empty array and an empty string all remove every tag. Omit the property entirely to leave the stored tags untouched.',
  ),
  'ticket_restriction?': type(
    "'restricted' | 'organization' | 'organization_and_descendants' | null",
  ).describe(
    'Who can see the tickets of end users in this organization: `restricted` hides them from each other, `organization` shares them within the organization, and `organization_and_descendants` shares them within the organization and its descendants — the last requires the organization hierarchy feature, and is recorded as an update failure for this item without it. An unknown value is likewise recorded as an update failure rather than rejected at the door.\nInteracts with `shared_tickets`: if both this and `shared_tickets` are supplied and they disagree, either may win — this route does not run the single-update precedence resolver — so do not send conflicting values; the stored restriction and sharing state depend on which value actually changed.\nAn explicit `null` is accepted and clears the stored restriction value; when ticket-restriction sync is enabled the shared-tickets flag is then re-derived from it, so the organization is treated as sharing (the restriction reads back as `organization`).',
  ),
}).describe(
  'One organization to update, with the attributes to apply to it. The organization is matched by `id` first, then by `external_id`; `id` wins when both are supplied. An item that names neither, or that names an organization outside the account, is not rejected at the door — it is recorded as an `OrganizationNotFound` failure against that item in the job results. Every attribute is optional on a matched organization, and omitting one leaves the stored value unchanged — but see the per-property notes, as several properties replace the stored value wholesale rather than merging into it.\nAn agent without edit permission on organizations can only change `notes`; for such an agent every other attribute here is silently ignored and the item still counts as updated. `organization_fields` is the exception — it is applied for a restricted agent too, with no permission gate on this route.',
)

export type OrganizationBatchUpdateItemInputSchema =
  typeof OrganizationBatchUpdateItemInputSchema.infer

export const OrganizationBatchUpdateRequestSchema = type({
  organizations: type(type(OrganizationBatchUpdateItemInputSchema).array()).and(
    type('1 <= unknown[] <= 100'),
  ),
}).describe(
  'Batch-update mode: each item in `organizations` names one organization by `id` or `external_id` and carries the attributes to apply to it, so a single request can make different changes to up to 100 organizations. An empty array, an explicit null and a missing wrapper are all rejected with 400.',
)

export type OrganizationBatchUpdateRequestSchema = typeof OrganizationBatchUpdateRequestSchema.infer

export const OrganizationBulkUpdateInputSchema = type({
  'details?': type('string | null').describe(
    'Any details about the organizations, such as the address. `null` clears the stored value.',
  ),
  'domain_names?': type('string[] | null | string').describe(
    'Domain names and email addresses to associate with the organizations. Accepts either an array of values or a single string of values separated by commas, semicolons or spaces. **Destructive:** the supplied list replaces the stored list wholesale on every matched organization, so every omitted domain and email is deleted; `null`, an empty array and an empty string all clear them all. Omit the property entirely to leave the stored lists untouched.',
  ),
  'external_id?': type('string | null | number.integer').describe(
    'A unique external id to associate the organizations to an external record. **In bulk mode this rewrites the external id of every matched organization**, which is rarely what a bulk update means to do. The id is case-insensitive, so "company1" and "Company1" are considered the same. `null` or an empty string clears it; a value already used by another organization is recorded as an update failure for every organization it was applied to.',
  ),
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'New tickets from users in these organizations are automatically put in this group. `null` unassigns the group.',
    ),
  'name?': type('string').describe(
    'A unique name for the organization. Cannot contain the `|` character and must be unique within the account; a duplicate is recorded as an update failure for every organization it was applied to. Cannot be cleared — an empty string or `null` fails the presence validation the same way.',
  ),
  'notes?': type('string | null').describe(
    'Any notes about the organizations. `null` clears the stored value. This is the only attribute an agent restricted to `edit_notes` can change; for such an agent every other attribute here is silently ignored and the matched organizations still count as updated. `organization_fields` is the exception — it is applied for a restricted agent too, with no permission gate on this route.',
  ),
  'organization_fields?': type('unknown | null').describe(
    "Custom organization field values, keyed by field key, applied to every matched organization. See [Custom organization fields](/api-reference/ticketing/organizations/organizations/#custom-organization-fields). Only keys matching an existing organization field take effect; unknown keys are silently ignored. Supplied keys are merged into the stored values, so omitted keys keep their value, and a `null` or blank value for a key deletes that field's stored value. `null` for the whole map is accepted and changes nothing. Applied with no permission gate on this route — even for an agent restricted to `edit_notes`, and with no `up_restrict_organization_field_updates` check, unlike the single-organization update. Requires the `user_and_organization_fields` account feature; without it the whole map is silently ignored.",
  ),
  'shared_comments?': type('boolean').describe(
    "End users in these organizations are able to comment on each other's tickets. An explicit `null` is rejected with 400. Only takes effect when `shared_tickets` is `true` — the model resets it to `false` whenever an organization is not sharing tickets.",
  ),
  'shared_tickets?': type('boolean').describe(
    "End users in these organizations are able to see each other's tickets. An explicit `null` is rejected with 400. Setting this to `false` also forces `shared_comments` to `false`. If both this and `ticket_restriction` are supplied and they disagree, either may win — this route does not run the single-update precedence resolver — so do not send conflicting values; the stored restriction and sharing state depend on which value actually changed.",
  ),
  'tags?': type('string[] | null | string').describe(
    'The tags of the organizations. Accepts either an array of tags or a single string of space-separated tags. Requires the `user_and_organization_tags` account feature; without it the value is accepted and silently ignored. **Destructive:** the supplied list replaces the stored list wholesale on every matched organization, so every omitted tag is deleted; `null`, an empty array and an empty string all remove every tag. Omit the property entirely to leave the stored tags untouched.',
  ),
  'ticket_restriction?': type(
    "'restricted' | 'organization' | 'organization_and_descendants' | null",
  ).describe(
    'Who can see the tickets of end users in these organizations: `restricted` hides them from each other, `organization` shares them within the organization, and `organization_and_descendants` shares them within the organization and its descendants — the last requires the organization hierarchy feature, and is recorded as an update failure without it. An unknown value is likewise recorded as an update failure rather than rejected at the door.\nInteracts with `shared_tickets`: if both this and `shared_tickets` are supplied and they disagree, either may win — this route does not run the single-update precedence resolver — so do not send conflicting values; the stored restriction and sharing state depend on which value actually changed.\nAn explicit `null` is accepted and clears the stored restriction value; when ticket-restriction sync is enabled the shared-tickets flag is then re-derived from it, so the organization is treated as sharing (the restriction reads back as `organization`).',
  ),
}).describe(
  'The organization attributes to apply to every organization matched by the `ids` or `external_ids` query parameter. Every property is optional and omitting one leaves the stored values unchanged on every matched organization, but see the per-property notes: several properties replace the stored value wholesale rather than merging into it. An empty object is accepted and changes nothing.\nAn organization named by the query parameter that does not exist in the account is not rejected at the door — it is recorded as an `OrganizationNotFound` failure for that organization in the job results.\nAn agent without edit permission on organizations can only change `notes`; for such an agent every other attribute here is silently ignored and the organization still counts as updated. `organization_fields` is the exception — it is applied for a restricted agent too, with no permission gate on this route.',
)

export type OrganizationBulkUpdateInputSchema = typeof OrganizationBulkUpdateInputSchema.infer

export const OrganizationBulkUpdateRequestSchema = type({
  organization: OrganizationBulkUpdateInputSchema,
}).describe(
  'Bulk-update mode: the attributes in `organization` are applied to **every** organization named by the `ids` or `external_ids` query parameter. One of those two query parameters is required in this mode — the request returns 400 without one. Both are query parameters, not body properties: a body schema cannot see the query string, so the requirement is stated here rather than encoded. At most 100 organizations can be updated in one request.',
)

export type OrganizationBulkUpdateRequestSchema = typeof OrganizationBulkUpdateRequestSchema.infer

export const OrganizationFieldOptionInputSchema = type({
  'name?': type('string').describe(
    'The presentation name of the option. An omitted, blank or `null` name is rejected unless `raw_name` supplies a\nvalue\n',
  ),
  'raw_name?': type('string | null').describe(
    'The dynamic content placeholder for `name`. When a non-null value is sent it takes precedence over `name`. A `null`\nvalue is ignored and `name` is used instead. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)\n',
  ),
  value: type('string').describe(
    'The tag value stored on the organization when the option is selected. Must be a valid tag, must be unique within the\nfield, and cannot be blank or `null`\n',
  ),
}).describe('An option for a `dropdown`, `tagger` or `multiselect` organization field.')

export type OrganizationFieldOptionInputSchema = typeof OrganizationFieldOptionInputSchema.infer

export const OrganizationFieldRelationshipFilterConditionSchema = type({
  'field?': type('string | null').describe(
    'The field the condition applies to. A condition whose `field` is blank or `null` is silently discarded from the\nfilter rather than rejected\n',
  ),
  'operator?': type('string | null').describe(
    'The comparison operator for the condition. Defaults to `is` when omitted or `null`',
  ),
  'value?': type('string | null | string[]').describe('The value or values to compare against'),
}).describe(
  'A single condition used to filter the autocomplete results of a lookup organization field.',
)

export type OrganizationFieldRelationshipFilterConditionSchema =
  typeof OrganizationFieldRelationshipFilterConditionSchema.infer

export const OrganizationFieldInputSchema = type({
  'active?': type('boolean | null').describe(
    'Whether this field is available. Defaults to `true` when omitted or `null`',
  ),
  'custom_field_options?': type(type(OrganizationFieldOptionInputSchema).array())
    .or('null')
    .describe(
      'Required for `dropdown`, `tagger` and `multiselect` fields, which reject an empty list. Silently ignored for every\nother field type. A `null` value is treated as an empty list\n',
    ),
  'description?': type('string | null').describe(
    "User-defined description of this field's purpose. Defaults to the value of `title` when omitted or `null`",
  ),
  key: type('string').describe(
    'A unique key that identifies this custom field. Used for updating the field and referencing in placeholders.\nMust consist of only letters, numbers and underscores, must contain at least one letter or underscore, and cannot be\none of the reserved values `count`, `reorder`, `check_permissions` or `show_many`. Cannot be changed after creation\n',
  ),
  'position?': type('number.integer | null').describe(
    "The relative position of the organization field on a ticket. Sending a position reorders the account's other\norganization fields to make room for this one. When omitted or `null` the field is appended after all existing fields\n",
  ),
  'raw_description?': type('string | null').describe(
    'The dynamic content placeholder for `description`. When a non-null value is sent it takes precedence over\n`description`. A `null` value is ignored and `description` is used instead. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)\n',
  ),
  'raw_title?': type('string | null').describe(
    'The dynamic content placeholder for `title`. When a non-null value is sent it takes precedence over `title`. A `null`\nvalue is ignored and `title` is used instead. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)\n',
  ),
  'regexp_for_validation?': type('string | null').describe(
    'For `regexp` fields only. The validation pattern for a field value to be deemed valid. Required for `regexp` fields:\na blank or `null` value is rejected for that type. Accepted and ignored for every other type, including as `null`\n',
  ),
  'relationship_filter?': type(
    type({
      'all?': type(type(OrganizationFieldRelationshipFilterConditionSchema).array())
        .or('null')
        .describe('Conditions that must all be met. A `null` value is ignored'),
      'any?': type(type(OrganizationFieldRelationshipFilterConditionSchema).array())
        .or('null')
        .describe('Conditions of which at least one must be met. A `null` value is ignored'),
    }),
  )
    .or('null')
    .describe(
      "For `lookup` fields only. A filter definition that limits the results offered by the field's autocomplete. Ignored\nfor every other field type. A `null` value is ignored\n",
    ),
  'relationship_target_type?': type('string | null').describe(
    'Required for `lookup` fields, where a `null` value is rejected the same way an omitted one is. A representation of\nwhat type of object the field references. Options are "zen:user", "zen:organization", "zen:ticket",\n"zen:attachment", or "zen:custom_object:{key}" where key is a custom object key. Cannot be changed after creation\n',
  ),
  'tag?': type('string | null').describe(
    'For `checkbox` fields only. A tag added to the organization when the checkbox field is selected. The value is\ndowncased before it is saved. Any other field type rejects a non-null `tag`\n',
  ),
  'title?': type('string').describe(
    'The title of the organization field. Required, unless `raw_title` supplies the value instead',
  ),
  'type?': type(
    "'checkbox' | 'date' | 'decimal' | 'integer' | 'regexp' | 'text' | 'textarea' | 'tagger' | 'dropdown' | 'multiselect' | 'lookup' | null",
  ).describe(
    'The type of the organization field. Determines which other attributes are relevant (for example `custom_field_options`\nis required for `dropdown`, `tagger` and `multiselect`, and `relationship_target_type` is required for `lookup`).\nDefaults to `text` when omitted or `null`. Cannot be changed after creation. The `currency`, `url` and `parent` types\nare accepted by the API but rejected on validation, because they are only valid for custom object fields\n',
  ),
}).describe('The writable attributes accepted when creating an organization field.')

export type OrganizationFieldInputSchema = typeof OrganizationFieldInputSchema.infer

export const OrganizationFieldObjectSchema = type(CustomFieldObjectSchema).and(
  type({
    'relationship_target_type?': type('string').describe(
      'A representation of what type of object the field references. Options are "zen:user", "zen:organization", "zen:ticket", and "zen:custom_object:{key}" where key is a custom object key. For example "zen:custom_object:apartment".',
    ),
  }),
)

export type OrganizationFieldObjectSchema = typeof OrganizationFieldObjectSchema.infer

export const OrganizationFieldOptionUpdateInputSchema = type({
  id: type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('null'),
  )
    .or('string')
    .describe(
      'The id of the existing option to update, or `null` (or an empty string) to add a new option. The property itself\ncannot be omitted: an option sent without an `id` key is rejected. An `id` that does not belong to this field is\nalso rejected. When the id is null and the `value` matches a previously deleted option of this field, that option is\nrestored instead of a new one being created\n',
    ),
  'name?': type('string').describe(
    "The presentation name of the option. Omit to leave an existing option's name unchanged. On a new option (one sent\nwith a null `id`) an omitted name is rejected, as is a blank or `null` name on any option, unless `raw_name`\nsupplies a value\n",
  ),
  'raw_name?': type('string | null').describe(
    'The dynamic content placeholder for `name`. When a non-null value is sent it takes precedence over `name`. A `null`\nvalue is ignored and `name` is used instead. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)\n',
  ),
  'value?': type('string').describe(
    "The tag value stored on the organization when the option is selected. Omit to leave an existing option's value\nunchanged. Must be a valid tag, must be unique within the field, and cannot be blank or `null`. Required when `id`\nis null\n",
  ),
}).describe(
  'An option for a `dropdown`, `tagger` or `multiselect` organization field, as sent on update. The `id` property must be\npresent on every option: send the id of an existing option to keep and update it, or an explicit null id to add a new\noption.\n',
)

export type OrganizationFieldOptionUpdateInputSchema =
  typeof OrganizationFieldOptionUpdateInputSchema.infer

export const OrganizationFieldRequestSchema = type({
  organization_field: OrganizationFieldInputSchema,
})

export type OrganizationFieldRequestSchema = typeof OrganizationFieldRequestSchema.infer

export const OrganizationFieldResponseSchema = type({
  'organization_field?': OrganizationFieldObjectSchema,
})

export type OrganizationFieldResponseSchema = typeof OrganizationFieldResponseSchema.infer

export const OrganizationFieldUpdateInputSchema = type({
  'active?': type('boolean | null').describe(
    'Whether this field is available. A `null` value does not leave the field as it is: it reverts the field to the\ndefault and reactivates a deactivated field\n',
  ),
  'custom_field_options?': type(type(OrganizationFieldOptionUpdateInputSchema).array())
    .or('null')
    .describe(
      'For `dropdown`, `tagger` and `multiselect` fields only; any other field type rejects the request. The list\nreplaces the stored options in full, so every option that is to be kept must be sent with its `id`. Options\nomitted from the list are deleted, and sending an empty list deletes every option, removing those values from\nany organization that had them. A `null` value leaves the stored options unchanged\n',
    ),
  'description?': type('string | null').describe(
    "User-defined description of this field's purpose. A `null` value does not clear the description: the value of\n`title` is written into it instead\n",
  ),
  'position?': type('number.integer').describe(
    'The relative position of the organization field on a ticket. Unlike on create, the position is written directly to\nthis field and the other organization fields are not reordered\n',
  ),
  'raw_description?': type('string | null').describe(
    'The dynamic content placeholder for `description`. When a non-null value is sent it takes precedence over\n`description`. A `null` value is ignored and `description` is used instead. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)\n',
  ),
  'raw_title?': type('string | null').describe(
    'The dynamic content placeholder for `title`. When a non-null value is sent it takes precedence over `title`. A `null`\nvalue is ignored and `title` is used instead. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)\n',
  ),
  'regexp_for_validation?': type('string | null').describe(
    'For `regexp` fields only. The validation pattern for a field value to be deemed valid. A blank or `null` value is\nrejected for a `regexp` field. Accepted and ignored for every other type, including as `null`\n',
  ),
  'relationship_filter?': type(
    type({
      'all?': type(type(OrganizationFieldRelationshipFilterConditionSchema).array())
        .or('null')
        .describe(
          'Conditions that must all be met. A `null` value removes the stored conditions of this kind',
        ),
      'any?': type(type(OrganizationFieldRelationshipFilterConditionSchema).array())
        .or('null')
        .describe(
          'Conditions of which at least one must be met. A `null` value removes the stored conditions of this kind',
        ),
    }),
  )
    .or('null')
    .describe(
      "For `lookup` fields only. A filter definition that limits the results offered by the field's autocomplete. The\nsupplied filter replaces the stored one in full, so sending only `any` removes the stored `all` conditions, and\nsending an empty object removes the filter altogether. Ignored for every other field type. A `null` value leaves\nthe stored filter unchanged\n",
    ),
  'tag?': type('string | null').describe(
    'For `checkbox` fields only. A tag added to the organization when the checkbox field is selected. The value is\ndowncased before it is saved. A `null` value clears the stored tag. Any other field type rejects a non-null `tag`\n',
  ),
  'title?': type('string').describe('The title of the organization field'),
}).describe(
  'The writable attributes accepted when updating an organization field. Every attribute is optional and only the\nattributes sent are changed, with the exception of `custom_field_options`, which replaces the whole option list.\nThe `type`, `key` and `relationship_target_type` attributes cannot be changed after creation. On a field flagged as\na system field (`is_system` is true in the response) only `active` and `position` are applied and every other\nattribute is silently discarded.\n',
)

export type OrganizationFieldUpdateInputSchema = typeof OrganizationFieldUpdateInputSchema.infer

export const OrganizationFieldUpdateRequestSchema = type({
  'organization_field?': OrganizationFieldUpdateInputSchema,
}).describe(
  'The update body. The `organization_field` object is optional: the endpoint does not require it, and a request that\nomits it, or that sends no body at all, is an accepted no-op that returns the unchanged field.\n',
)

export type OrganizationFieldUpdateRequestSchema = typeof OrganizationFieldUpdateRequestSchema.infer

export const OrganizationFieldsReorderRequestSchema = type({
  organization_field_ids: type(
    type(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or(type('string').and(/^\d+$/)),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      "The ids of the account's active organization fields, in the order they should appear. Required: an omitted, empty\nor `null` list is rejected. Any active organization field left out of the list is moved after the listed ones\n",
    ),
})

export type OrganizationFieldsReorderRequestSchema =
  typeof OrganizationFieldsReorderRequestSchema.infer

export const OrganizationFieldsResponseSchema = type({
  'count?': type('number.integer').describe('Total count of records retrieved'),
  'next_page?': type('string | null').describe('URL of the next page'),
  'organization_fields?': type(OrganizationFieldObjectSchema).array(),
  'previous_page?': type('string | null').describe('URL of the previous page'),
})

export type OrganizationFieldsResponseSchema = typeof OrganizationFieldsResponseSchema.infer

export const OrganizationMembershipCreateManyItemInputSchema = type({
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "The ID of the organization to assign the user to. An explicit `null` behaves exactly like an unknown ID: the item is recorded as an `OrganizationNotFound` failure in the job results.\nCreating a membership has effects beyond the new row:\n* If this is the user's first organization membership, it is created as the default, which\n  also sets the user's `organization_id`, and every unclosed ticket requested by the user is\n  reassigned to this organization.\n* On accounts **without** the multiple organizations setting, all of the user's other\n  organization memberships are **deleted**, and the user's unclosed requested tickets that\n  belonged to those removed organizations move to the user's new default organization — or\n  have their organization cleared, if the account has the\n  `unset_ticket_org_when_removing_default_user_org` feature. Tickets the user has in other\n  organizations are left alone.\n* An item is recorded as a failure if the user is already at the account's\n  `max_organization_memberships_per_user` limit (300 by default).",
    ),
  'user_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The ID of the user to assign to the organization. The user must belong to the same account as the organization. An explicit `null` behaves exactly like an unknown ID: the item is recorded as a `UserNotFound` failure in the job results.',
    ),
}).describe(
  "One membership to create: a user and an organization to assign them to. Neither property is required, and neither is checked at the door — an item that omits or nulls either one, or that names a user or an organization outside the account, is accepted with a 200 and recorded as a `UserNotFound` or `OrganizationNotFound` failure against that item in the job results. An item whose user already belongs to the named organization is not a failure: the existing membership is returned unchanged, so the item is idempotent.\nCreating a membership has effects beyond the new row. On accounts **without** the multiple organizations setting, the same user may appear in at most one item in the whole request — the same user in two items, even two identical items, is rejected with 400 before the job starts — and creating a membership **deletes** the user's other organization memberships. On accounts with the `ocp_tighten_agent_org_access` feature, an item whose user the caller cannot manage organization memberships for is recorded as a `PermissionDenied` failure.",
)

export type OrganizationMembershipCreateManyItemInputSchema =
  typeof OrganizationMembershipCreateManyItemInputSchema.infer

export const OrganizationMembershipCreateManyRequestSchema = type({
  organization_memberships: type(type(OrganizationMembershipCreateManyItemInputSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'The memberships to create. An empty array, an explicit `null` and a missing wrapper are all rejected with 400, and more than 100 items is rejected with 400.',
    ),
})

export type OrganizationMembershipCreateManyRequestSchema =
  typeof OrganizationMembershipCreateManyRequestSchema.infer

export const OrganizationMembershipInputSchema = type({
  'organization_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the organization to assign the user to. Required **unless** an `organization_id` is\nsupplied at the root of the request or as a query parameter *and* no `user_id` is supplied in either\nof those places, in which case that value selects the organization and this one is ignored.\n\nCreating a membership has effects beyond the new row:\n\n* If this is the user's first organization membership, it is created as the default, which also sets\n  the user's `organization_id`, and every unclosed ticket requested by the user is reassigned to this\n  organization.\n* On accounts **without** the multiple organizations feature, all of the user's other organization\n  memberships are **deleted**, and the user's unclosed requested tickets that belonged to those\n  removed organizations move to the user's new default organization — or have their organization\n  cleared, if the account has the `unset_ticket_org_when_removing_default_user_org` feature. Tickets\n  the user has in other organizations are left alone.\n* Returns a 422 if the user is already at the account's `max_organization_memberships_per_user` limit\n  (300 by default).\n",
    ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the user to assign to the organization. The user must belong to the same account as the\norganization.\n\nRequired **unless** a `user_id` is supplied at the root of the request or as a query parameter, in\nwhich case that value selects the user and this one is ignored.\n',
    ),
})

export type OrganizationMembershipInputSchema = typeof OrganizationMembershipInputSchema.infer

export const OrganizationMembershipObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was created'),
  default: type('boolean | null').describe(
    'Denotes whether this is the default organization membership for the user. If false, returns `null`',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the membership is created'),
  organization_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the organization associated with this user, in this membership'),
  'organization_name?': type('string').describe(
    'The name of the organization associated with this user, in this membership',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record last got updated'),
  'url?': type('string').describe('The API url of this membership'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user for whom this membership belongs'),
  'view_tickets?': type('boolean').describe(
    "Denotes whether the user can or cannot have access to all organization's tickets.",
  ),
})

export type OrganizationMembershipObjectSchema = typeof OrganizationMembershipObjectSchema.infer

export const OrganizationMembershipRequestSchema = type({
  'organization_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the organization to assign the user to, supplied at the root of the request instead of\ninside `organization_membership`. It is only consulted when no `user_id` is given at the root or in\nthe query string; when it is consulted, `organization_membership.organization_id` is ignored.\n\nThis may equivalently be sent as an `organization_id` **query parameter**, which takes precedence\nover the root of the body.\n\nAn organization must likewise be identified in **at least one of** three places — this property, the\n`organization_id` query parameter, or `organization_membership.organization_id` — and a request that\nnames none of them is a 422. As with `user_id`, that rule is stated rather than encoded, because the\nquery location is not visible to a request-body schema.\n',
    ),
  organization_membership: OrganizationMembershipInputSchema,
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the user to assign to the organization, supplied at the root of the request instead of\ninside `organization_membership`. When present it selects the user the membership is created for,\nand `organization_membership.user_id` is ignored.\n\nThis may equivalently be sent as a `user_id` **query parameter**, which takes precedence over the\nroot of the body.\n\nA user must be identified in **at least one of** three places — this property, the `user_id` query\nparameter, or `organization_membership.user_id` — and a request that names none of them is a 422.\n\nThat rule is stated here rather than encoded as a schema constraint, deliberately: one of the three\nlegal locations is the **query string**, which lies outside the request body a body schema can see.\nAny structural encoding of "at least one of" would therefore have to reject a body that names the\nuser nowhere — even though such a body is a legal `201` whenever the `user_id` query parameter\nsupplies it. Being unenforced is the lesser fault: over-strictness here would forbid calls the API\naccepts.\n',
    ),
})

export type OrganizationMembershipRequestSchema = typeof OrganizationMembershipRequestSchema.infer

export const OrganizationMembershipResponseSchema = type({
  'organization_membership?': OrganizationMembershipObjectSchema,
})

export type OrganizationMembershipResponseSchema = typeof OrganizationMembershipResponseSchema.infer

export const OrganizationMembershipsResponseSchema = type({
  'organization_memberships?': type(OrganizationMembershipObjectSchema).array(),
})

export type OrganizationMembershipsResponseSchema =
  typeof OrganizationMembershipsResponseSchema.infer

export const OrganizationMergeListResponseSchema = type({
  'organization_merges?': type(
    type({
      'id?': 'string',
      'loser_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'status?': "'new' | 'in_progress' | 'error' | 'complete'",
      'url?': 'string',
      'winner_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ).array(),
})

export type OrganizationMergeListResponseSchema = typeof OrganizationMergeListResponseSchema.infer

export const OrganizationMergeRequestSchema = type({
  'organization_merge?': type({
    'winner_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The id of the winning organization.'),
  }),
})

export type OrganizationMergeRequestSchema = typeof OrganizationMergeRequestSchema.infer

export const OrganizationMergeResponseSchema = type({
  'organization_merge?': type({
    id: 'string',
    loser_id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    status: "'new' | 'in_progress' | 'error' | 'complete'",
    url: 'string',
    winner_id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
})

export type OrganizationMergeResponseSchema = typeof OrganizationMergeResponseSchema.infer

export const OrganizationMetadataObjectSchema = type({
  'tickets_count?': type('number.integer').describe('The number of tickets for the organization'),
  'users_count?': type('number.integer').describe('The number of users for the organization'),
})

export type OrganizationMetadataObjectSchema = typeof OrganizationMetadataObjectSchema.infer

export const OrganizationResponseSchema = type({ 'organization?': OrganizationObjectSchema })

export type OrganizationResponseSchema = typeof OrganizationResponseSchema.infer

export const OrganizationSubscriptionInputSchema = type({
  'organization_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the organization'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user'),
})

export type OrganizationSubscriptionInputSchema = typeof OrganizationSubscriptionInputSchema.infer

export const OrganizationSubscriptionCreateRequestSchema = type({
  'organization_subscription?': OrganizationSubscriptionInputSchema,
})

export type OrganizationSubscriptionCreateRequestSchema =
  typeof OrganizationSubscriptionCreateRequestSchema.infer

export const OrganizationSubscriptionObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the organization subscription was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the organization subscription'),
  'organization_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the organization'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user'),
})

export type OrganizationSubscriptionObjectSchema = typeof OrganizationSubscriptionObjectSchema.infer

export const OrganizationSubscriptionResponseSchema = type({
  'organization_subscription?': OrganizationSubscriptionObjectSchema,
})

export type OrganizationSubscriptionResponseSchema =
  typeof OrganizationSubscriptionResponseSchema.infer

export const OrganizationSubscriptionsResponseSchema = type(OffsetPaginationObjectSchema).and(
  type({
    'organization_subscriptions?': type(OrganizationSubscriptionObjectSchema)
      .array()
      .describe('An array of organization subscriptions'),
  }),
)

export type OrganizationSubscriptionsResponseSchema =
  typeof OrganizationSubscriptionsResponseSchema.infer

export const OrganizationUpdateInputSchema = type(
  type({
    'details?': type('string | null').describe(
      'Any details about the organization, such as the address. `null` clears the stored value.',
    ),
    'domain_names?': type('string[] | null | string').describe(
      'Domain names and email addresses to associate with this organization. Accepts either an array of values or a single string of values separated by commas, semicolons or spaces. **Destructive:** the supplied list replaces the stored list wholesale, so every omitted domain and email is deleted; `null`, an empty array and an empty string all clear them all. Omit the property entirely to leave the stored list untouched.',
    ),
    'external_id?': type('string | null | number.integer').describe(
      'A unique external id to associate the organization to an external record. The id is case-insensitive, so "company1" and "Company1" are considered the same. `null` or an empty string clears it; a value already used by another organization returns 422.',
    ),
    'group_id?': type(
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
        'New tickets from users in this organization are automatically put in this group. `null` unassigns the group.',
      ),
    'name?': type('string').describe(
      'A unique name for the organization. Cannot contain the `|` character and must be unique within the account; a duplicate returns 422. Cannot be cleared — an empty string or `null` fails the presence validation with 422.',
    ),
    'notes?': type('string | null').describe(
      'Any notes you have about the organization. `null` clears the stored value for a caller with `edit` permission; for an agent restricted to `edit_notes`, `null` is ignored and the stored notes are left untouched — only a non-empty value (including an empty string) is assigned. This is the only attribute an agent restricted to `edit_notes` can change; for such an agent every other attribute here is silently ignored and the request still returns 200. `organization_fields` is the exception — it is applied for a restricted agent too, unless the account has `up_restrict_organization_field_updates` enabled.',
    ),
    'organization_fields?': type('unknown | null').describe(
      "Custom organization field values, keyed by field key. See [Custom organization fields](/api-reference/ticketing/organizations/organizations/#custom-organization-fields). Only keys matching an existing organization field take effect; unknown keys are silently ignored. Supplied keys are merged into the stored values, so omitted keys keep their value, and a `null` or blank value for a key deletes that field's stored value. `null` for the whole map is accepted and changes nothing. Requires the `user_and_organization_fields` account feature; without it the whole map is silently ignored, as it also is for agents without `edit` permission on organizations when the account has `up_restrict_organization_field_updates` enabled.",
    ),
    'shared_comments?': type('boolean').describe(
      "End users in this organization are able to comment on each other's tickets. An explicit `null` is rejected with 400. Only takes effect when `shared_tickets` is `true` — the model resets it to `false` whenever the organization is not sharing tickets.",
    ),
    'shared_tickets?': type('boolean').describe(
      "End users in this organization are able to see each other's tickets. An explicit `null` is rejected with 400. Setting this to `false` also forces `shared_comments` to `false`. Deprecated in favor of `ticket_restriction`, which takes precedence when both are sent in the same request: `shared_tickets` is then silently dropped from the request and, when the two contradict, the response carries a top-level `warnings` array saying so (this precedence behavior requires the `enable_sync_ticket_restriction` account feature). Sent on its own, it still applies: when the `enable_sync_ticket_restriction` account feature is enabled, the stored `ticket_restriction` is synchronized to `organization` for `true` or `restricted` for `false`; with the feature disabled a non-null stored `ticket_restriction` is left unchanged (a stored `null` always reads as derived from `shared_tickets`).",
    ),
    'tags?': type('string[] | null | string').describe(
      'The tags of the organization. Accepts either an array of tags or a single string of space-separated tags. Requires the `user_and_organization_tags` account feature; without it the value is accepted and silently ignored. **Destructive:** the supplied list replaces the stored list wholesale, so every omitted tag is deleted; `null`, an empty array and an empty string all remove every tag. Omit the property entirely to leave the stored tags untouched.',
    ),
    'ticket_restriction?': type(
      "'restricted' | 'organization' | 'organization_and_descendants' | null",
    ).describe(
      "Which tickets end users in this organization can see. `restricted` hides each end user's tickets from the other end users in the organization; `organization` lets them see each other's tickets; `organization_and_descendants` extends that to end users in descendant organizations and requires the organization hierarchy to be enabled on the account, otherwise it is rejected with 422. Any other value is rejected with 422. `null` clears the stored restriction, which then derives from `shared_tickets`. Takes precedence over `shared_tickets` — see that property for what happens when both are sent.",
    ),
  }),
)
  .or('null')
  .describe(
    'Organization attributes to update. Every property is optional and omitting one leaves the stored value unchanged, but see the per-property notes: several properties replace the stored value wholesale rather than merging into it. An empty object is accepted and changes nothing.',
  )

export type OrganizationUpdateInputSchema = typeof OrganizationUpdateInputSchema.infer

export const OrganizationsRelatedResponseSchema = type({
  'organization_related?': OrganizationMetadataObjectSchema,
})

export type OrganizationsRelatedResponseSchema = typeof OrganizationsRelatedResponseSchema.infer

export const OrganizationsResponseSchema = type({
  'count?': 'number.integer',
  'links?': type({ 'next?': 'string | null', 'prev?': 'string | null' }).describe(
    'Cursor pagination links. Present instead of offset pagination fields when cursor pagination is used',
  ),
  'meta?': type({
    'after_cursor?': 'string | null',
    'before_cursor?': 'string | null',
    'has_more?': 'boolean',
  }).describe(
    'Cursor pagination metadata. Present instead of offset pagination fields when cursor pagination is used',
  ),
  'next_page?': 'string | null',
  'organizations?': type(OrganizationObjectSchema).array(),
  'previous_page?': 'string | null',
})

export type OrganizationsResponseSchema = typeof OrganizationsResponseSchema.infer

export const OtpSettingResponseSchema = type({
  'one_time_password?': type({
    'configured?': 'boolean',
    'enforced?': 'boolean',
    'phone?': 'string',
    'tfa_configured?': 'boolean',
    'time_based?': 'boolean',
    'url?': 'string',
  }),
})

export type OtpSettingResponseSchema = typeof OtpSettingResponseSchema.infer

export const OtpSettingV2ErrorResponseSchema = type({
  'description?': type('string').describe('Human-readable error description'),
  'details?': type({
    '[string]': type(
      type({
        'description?': type('string').describe('Field-specific error message'),
        'error?': type('string').describe('Field-specific error code'),
      }),
    ).array(),
  }).describe('Detailed validation errors by field'),
  'error?': type('string').describe('Error type identifier'),
})

export type OtpSettingV2ErrorResponseSchema = typeof OtpSettingV2ErrorResponseSchema.infer

export const OtpSettingV2ResponseSchema = type({
  'one_time_password?': type({
    'allowed_frequency?': type('string').describe(
      'How often 2FA prompts are shown (when feature flag is enabled)',
    ),
    'allowed_methods?': type('string[]').describe(
      'Allowed 2FA methods for end users (when feature flag is enabled)',
    ),
    'backup_codes?': type('string[]').describe(
      'One-time backup codes for account recovery (only present after confirmation)',
    ),
    'configured?': type('boolean').describe('Whether OTP has been set up (2FA or 2SV)'),
    'email?': type('string | null').describe('Email address for email-based 2FA'),
    'enforced?': type('boolean').describe('Whether OTP is enforced for the user role'),
    'method_disallowed?': type('boolean').describe(
      'Whether the current OTP method is disallowed by account settings',
    ),
    'phone?': type('string | null').describe('Phone number for SMS-based OTP'),
    'primary_email?': type('boolean').describe(
      "Whether the user's primary email is used for 2FA (when email is null)",
    ),
    'provisioning_url?': type('string').describe(
      'QR code provisioning URL for authenticator apps (only present during initial setup)',
    ),
    'restrict_to_primary_email?': type('boolean').describe(
      'Whether end users must use their primary email for 2FA (when feature flag is enabled)',
    ),
    'secret_key?': type('string').describe(
      'Secret key for TOTP setup (only present during initial setup)',
    ),
    'tfa_configured?': type('boolean').describe(
      'Whether two-factor authentication (2FA) is configured (excludes 2SV)',
    ),
    'time_based?': type('boolean').describe('Whether time-based OTP (TOTP) is configured'),
    'url?': type('string').describe('URL to the OTP setting resource'),
  }),
})

export type OtpSettingV2ResponseSchema = typeof OtpSettingV2ResponseSchema.infer

export const OtpSettingV2UpdateRequestSchema = type({
  one_time_password: type({
    'code?': type('string').describe('Verification code to confirm OTP setup'),
    'email?': type('string').describe('Email address for email-based 2FA'),
    'force?': type('boolean').describe(
      'Force setup even if already configured (requires reconfiguration)',
    ),
    'phone?': type('string').describe('Phone number for SMS-based OTP'),
    'primary_email?': type('boolean').describe(
      "Use the user's primary email for 2FA (email will be null in response)",
    ),
    'time_based?': type('boolean').describe(
      'Set to true to configure time-based OTP (authenticator app)',
    ),
  }).narrow((data) => Object.keys(data).length >= 1),
})

export type OtpSettingV2UpdateRequestSchema = typeof OtpSettingV2UpdateRequestSchema.infer

export const PaginationSchema = type({
  'links?': type({ 'next?': 'string', 'prev?': 'string' }),
  'meta?': type({ 'after_cursor?': 'string', 'before_cursor?': 'string', 'has_more?': 'boolean' }),
})

export type PaginationSchema = typeof PaginationSchema.infer

export const ParentTicketTaskItemObjectSchema = type({
  'description?': type('string | null').describe('The task item description'),
  'name?': type('string').describe('The task item name'),
  'task_item_id?': type('string').describe('The id of the task item'),
})

export type ParentTicketTaskItemObjectSchema = typeof ParentTicketTaskItemObjectSchema.infer

export const ParentTicketTaskReferenceObjectSchema = type({
  'parent_ticket_id?': type('number.integer | null').describe(
    'The id of the parent ticket. The value is null when the parent ticket is private.',
  ),
  'private?': type('boolean').describe('Whether the parent ticket is private to the requester'),
  'status?': type('string | null').describe(
    'The parent ticket status. The value is null when the parent ticket is private.',
  ),
  'task_items?': type(ParentTicketTaskItemObjectSchema)
    .array()
    .describe(
      'The task items that link to the specified subticket. The array is empty when the parent ticket is private or deleted.',
    ),
})

export type ParentTicketTaskReferenceObjectSchema =
  typeof ParentTicketTaskReferenceObjectSchema.infer

export const ParentTicketTasksResponseSchema = type({
  'parent_ticket_tasks?': type(ParentTicketTaskReferenceObjectSchema).array(),
})

export type ParentTicketTasksResponseSchema = typeof ParentTicketTasksResponseSchema.infer

export const PermissionActionSchema = type({
  'allowed?': type('boolean').describe('Whether this action is allowed for the role'),
  'rule_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Optional access rule ID that further restricts this permission. Use null when no rule applies.',
    ),
})

export type PermissionActionSchema = typeof PermissionActionSchema.infer

export const PermissionPolicySchema = type({
  'id?': type('string').describe(
    "The policy ID (e.g., 'custom-role-123', 'end-user', or 'anonymous')",
  ),
  'records?': type({
    'create?': PermissionActionSchema,
    'delete?': PermissionActionSchema,
    'read?': PermissionActionSchema,
    'update?': PermissionActionSchema,
  }).describe('Permission settings for different record operations'),
  'role_name?': type('string').describe('The name of the role this policy applies to'),
})

export type PermissionPolicySchema = typeof PermissionPolicySchema.infer

export const PermissionPoliciesResponseSchema = type({
  'policies?': type(PermissionPolicySchema).array(),
})

export type PermissionPoliciesResponseSchema = typeof PermissionPoliciesResponseSchema.infer

export const PermissionPolicyResponseSchema = type({ 'policy?': PermissionPolicySchema })

export type PermissionPolicyResponseSchema = typeof PermissionPolicyResponseSchema.infer

export const PermissionPolicyUpdateRequestSchema = type({
  'policy?': type({
    'records?': type({
      'create?': PermissionActionSchema,
      'delete?': PermissionActionSchema,
      'read?': PermissionActionSchema,
      'update?': PermissionActionSchema,
    }).describe('Permission settings for different record operations'),
  }),
})

export type PermissionPolicyUpdateRequestSchema = typeof PermissionPolicyUpdateRequestSchema.infer

export const PushNotificationDevicesInputSchema = type(
  type('string').describe('Mobile device token'),
).array()

export type PushNotificationDevicesInputSchema = typeof PushNotificationDevicesInputSchema.infer

export const PushNotificationDevicesRequestSchema = type({
  'push_notification_devices?': PushNotificationDevicesInputSchema,
})

export type PushNotificationDevicesRequestSchema = typeof PushNotificationDevicesRequestSchema.infer

export const QueueConditionInputSchema = type({
  field: type('string').describe(
    'The name of a ticket field to test. Use the List Queue Definitions endpoint for the available fields',
  ),
  'operator?': type('string | null').describe(
    'A comparison operator. Use the List Queue Definitions endpoint for the operators each field supports. Defaults to `is` when omitted\nor `null`\n',
  ),
  'value?': type(type('string').or('number.integer'))
    .or(type('string | number.integer').array())
    .describe(
      'The value to compare the field against. Tag fields take a single space-separated string rather than an array',
    ),
}).describe('A single condition in a queue definition')

export type QueueConditionInputSchema = typeof QueueConditionInputSchema.infer

export const QueueDefinitionInputSchema = type({
  'all?': type(type(QueueConditionInputSchema).array())
    .or('null')
    .describe(
      'Logical AND. A ticket must match all of these conditions to enter the queue. `null` is accepted and treated as empty',
    ),
  'any?': type(type(QueueConditionInputSchema).array())
    .or('null')
    .describe(
      'Logical OR. A ticket may match any of these conditions to enter the queue. `null` is accepted and treated as empty',
    ),
}).describe(
  'The conditions under which the queue applies. `all` and `any` must contain at least one and at most 100 conditions combined',
)

export type QueueDefinitionInputSchema = typeof QueueDefinitionInputSchema.infer

export const QueueSubqueueInputSchema = type(
  type({
    name: 'unknown',
    priority: 'unknown',
    percentage: 'unknown',
    primary_groups_id: 'unknown',
  }),
)
  .or(type({ id: 'unknown', primary_groups_id: 'unknown' }))
  .describe(
    'A subqueue of the parent queue. Requires the account to have a minimum Enterprise level plan for whichever of Support, Chat, Talk\nproducts it has — without that the whole `subqueues` array is dropped before it reaches the model. Omit `id` to create a subqueue, or\npass the id of an existing one to update it. An unknown id is rejected. `name`, `priority` and `percentage` are required for a new\nsubqueue (one without `id`); when updating an existing subqueue (one with `id`) they may be omitted and the stored values are preserved.\n`primary_groups_id` is always required\n',
  )

export type QueueSubqueueInputSchema = typeof QueueSubqueueInputSchema.infer

export const QueueInputSchema = type({
  definition: QueueDefinitionInputSchema,
  'description?': type('string | null').describe('The description of the queue'),
  name: type('string').describe(
    'The name of the queue. Must be unique within the account, including against subqueue names',
  ),
  'predictive_routing?': type('boolean').describe(
    'Whether predictive routing is applied to the queue. Forced to `false` when the queue has subqueues',
  ),
  'primary_groups_id?': type(
    type(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    ).and(type('unknown[] <= 20')),
  )
    .or('null')
    .describe(
      'The ids of the groups the queue routes to first. At least one is required for a group queue, and the field must be omitted when\n`subqueues` is set. `null` is accepted and behaves as omitted: the group assignment is skipped entirely rather than applied as empty\n',
    ),
  'priority?': type('number.integer >= 1 & number.integer <= 100 | null').describe(
    'The priority applied to tickets that enter the queue. Required for a group queue, and must be omitted when `subqueues` is set.\n`null` is accepted and behaves as omitted\n',
  ),
  'secondary_groups_id?': type(
    type(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    ).and(type('unknown[] <= 20')),
  )
    .or('null')
    .describe(
      'The ids of the groups the queue falls back to. Ignored unless `primary_groups_id` is also set, and ignored when `subqueues` is set.\nIds also present in `primary_groups_id` are ignored. `null` is accepted and behaves as omitted\n',
    ),
  'subqueues?': type(type(type(QueueSubqueueInputSchema).array()).and(type('unknown[] <= 5')))
    .or('null')
    .describe(
      'The subqueues that tickets are distributed across, instead of routing to groups directly. Requires the account to have a minimum\nEnterprise level plan for whichever of Support, Chat, Talk products it has — without that the whole `subqueues` array is dropped\nbefore it reaches the model. The array is the complete set: any existing subqueue whose id is absent from it is deleted, and\npassing an empty array deletes them all. `null` is accepted and behaves as omitted, creating a queue with no subqueues\n',
    ),
}).describe(
  'The writable attributes accepted when creating a queue. A queue routes either to groups or to subqueues, never both: pass `priority` and\n`primary_groups_id` for a group queue, or `subqueues` for a subqueue queue, in which case `priority` and the group ids must be omitted\n',
)

export type QueueInputSchema = typeof QueueInputSchema.infer

export const QueueObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the queue was created'),
  'definition?': type({
    'all?': type(type({ 'field?': 'string', 'operator?': 'string', 'value?': 'string' })).array(),
    'any?': type(type({ 'field?': 'string', 'operator?': 'string', 'value?': 'string' })).array(),
  }).describe('Conditions when queue could be applied'),
  'description?': type('string').describe('The description of the queue'),
  'id?': type('string').describe('Automatically assigned when creating queue'),
  'name?': type('string').describe('The name of the queue'),
  'order?': type('number.integer').describe('The queue-applied order'),
  'primary_groups?': type({
    'count?': 'number.integer',
    'groups?': type(
      type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': 'string',
      }),
    ).array(),
  }).describe('Primary group ids linked to the queue'),
  'priority?': type('number.integer').describe('The queue-applied priority'),
  'secondary_groups?': type({
    'count?': 'number.integer',
    'groups?': type(
      type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': 'string',
      }),
    ).array(),
  }).describe('Secondary group ids linked to the queue'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The time of the queue's last update"),
  'url?': type('string').describe('The API URL of the queue'),
})

export type QueueObjectSchema = typeof QueueObjectSchema.infer

export const QueueRequestSchema = type({ queue: QueueInputSchema })

export type QueueRequestSchema = typeof QueueRequestSchema.infer

export const QueueResponseSchema = type({ 'queue?': QueueObjectSchema })

export type QueueResponseSchema = typeof QueueResponseSchema.infer

export const QueueUpdateInputSchema = type({
  'definition?': type(QueueDefinitionInputSchema)
    .or(type(type({})).or('null'))
    .describe('`null` is accepted and leaves the stored definition unchanged'),
  'description?': type('string | null').describe(
    'The description of the queue. `null` clears the stored description; on create it creates a queue with no description\n',
  ),
  'name?': type('string').describe(
    'The name of the queue. Must be unique within the account, including against subqueue names',
  ),
  'predictive_routing?': type('boolean').describe(
    'Whether predictive routing is applied to the queue. Forced to `false` when the queue has subqueues',
  ),
  'primary_groups_id?': type(
    type(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    ).and(type('unknown[] <= 20')),
  )
    .or('null')
    .describe(
      'The ids of the groups the queue routes to first. Replaces the current primary groups, so a group queue must send the full list and it\ncannot be empty. Must be omitted when the queue has subqueues. `null`, an empty array and omitting the property are all the same\nrequest: each clears the primary groups, which a group queue then rejects with a 422 that rolls the whole update back, and which is the\nrequired state for a subqueue queue\n',
    ),
  'priority?': type('number.integer >= 1 & number.integer <= 100 | null').describe(
    'The priority applied to tickets that enter the queue. Rewritten on every update, so omitting it on a group queue clears the priority\nand fails validation. Must be omitted when the queue has subqueues. `null` is indistinguishable from omitting the property — the\ncontroller rewrites `priority` from the request either way — so it fails validation on a group queue and is the required value on a\nsubqueue queue\n',
  ),
  'secondary_groups_id?': type(
    type(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    ).and(type('unknown[] <= 20')),
  )
    .or('null')
    .describe(
      'The ids of the groups the queue falls back to. Replaces the current secondary groups, and clears them when omitted. Must be omitted\nwhen the queue has subqueues. Ids also present in `primary_groups_id` are ignored. **`null` is destructive and silent**: like an empty\narray and like omitting the property, it removes every secondary group, and because nothing validates secondary groups the request still\nreturns a 200\n',
    ),
  'subqueues?': type(type(type(QueueSubqueueInputSchema).array()).and(type('unknown[] <= 5')))
    .or('null')
    .describe(
      "The subqueues that tickets are distributed across, instead of routing to groups directly. Applied only when the account has a\nminimum Enterprise level plan for whichever of Support, Chat, Talk products it has, and ignored without it. On such an account\nthis field is rewritten on every update rather than left\nalone: the array is the complete set, so any existing subqueue whose id is absent from it is deleted, an empty array deletes them all,\nand **omitting the field entirely also deletes them all** — which converts the queue to a group queue and so requires `priority` and\n`primary_groups_id` in the same request. **`null` is destructive in exactly the same way**: the writer tests\n`sub_queues.nil? || sub_queues.empty?` and takes the delete-everything branch for both, so `null`, `[]` and omission are one request,\nnot three. Pass each subqueue's `id` to keep it, or omit `id` to add a new one\n",
    ),
}).describe(
  'The writable attributes accepted when updating a queue. `name`, `description` and `definition` are left unchanged when omitted, but\n`priority` and the group assignments are always rewritten from the request, so a group queue must send `priority` and `primary_groups_id`\non every update. A subqueue queue omits both instead, and sends `subqueues`\n',
)

export type QueueUpdateInputSchema = typeof QueueUpdateInputSchema.infer

export const QueueUpdateRequestSchema = type({ queue: QueueUpdateInputSchema })

export type QueueUpdateRequestSchema = typeof QueueUpdateRequestSchema.infer

export const QueuesReorderRequestSchema = type({
  queue_ids: type('string[]').describe(
    'Every queue id in the account, in the evaluation order you want. Duplicates are collapsed and the request succeeds. Only missing or\ninvalid ids cause a 400 response.\n',
  ),
})

export type QueuesReorderRequestSchema = typeof QueuesReorderRequestSchema.infer

export const QueuesResponseSchema = type({ 'queues?': type(QueueObjectSchema).array() })

export type QueuesResponseSchema = typeof QueuesResponseSchema.infer

export const RecoverSuspendedTicketResponseSchema = type({ 'ticket?': TicketObjectSchema })

export type RecoverSuspendedTicketResponseSchema = typeof RecoverSuspendedTicketResponseSchema.infer

export const RecoverSuspendedTicketsResponseSchema = type({
  'tickets?': type(TicketObjectSchema).array(),
})

export type RecoverSuspendedTicketsResponseSchema =
  typeof RecoverSuspendedTicketsResponseSchema.infer

export const TriggerConditionDefinitionObjectAllSchema = type({
  'group?': 'string',
  'nullable?': 'boolean',
  'operators?': type(
    type({ 'terminal?': 'boolean', 'title?': 'string', 'value?': 'string' }),
  ).array(),
  'repeatable?': 'boolean',
  'subject?': 'string',
  'title?': 'string',
  'type?': 'string',
  'values?': type(type({ 'enabled?': 'boolean', 'title?': 'string', 'value?': 'string' })).array(),
})

export type TriggerConditionDefinitionObjectAllSchema =
  typeof TriggerConditionDefinitionObjectAllSchema.infer

export const TriggerConditionDefinitionObjectAnySchema = type({
  'group?': 'string',
  'nullable?': 'boolean',
  'operators?': type(
    type({ 'terminal?': 'boolean', 'title?': 'string', 'value?': 'string' }),
  ).array(),
  'repeatable?': 'boolean',
  'subject?': 'string',
  'title?': 'string',
  'type?': 'string',
})

export type TriggerConditionDefinitionObjectAnySchema =
  typeof TriggerConditionDefinitionObjectAnySchema.infer

export const RelationshipFilterDefinitionSchema = type({
  'conditions_all?': type(TriggerConditionDefinitionObjectAllSchema).array(),
  'conditions_any?': type(TriggerConditionDefinitionObjectAnySchema).array(),
})

export type RelationshipFilterDefinitionSchema = typeof RelationshipFilterDefinitionSchema.infer

export const RelationshipFilterDefinitionResponseSchema = type({
  'definitions?': RelationshipFilterDefinitionSchema,
})

export type RelationshipFilterDefinitionResponseSchema =
  typeof RelationshipFilterDefinitionResponseSchema.infer

export const RemoteAuthenticationObjectSchema = type({
  agent: type('boolean').describe(
    'If true, the method is used for the team member remote authentication',
  ),
  agent_primary: type('boolean').describe(
    'If team members for sign-in are redirected to a remote authentication, this is the default method shown to a team member',
  ),
  'auth_flow?': type("'PKCE' | 'authorization_code'").describe('Authentication mode'),
  auth_mode: type('2 | 3 | 4').describe('The numeric representation of remote authentication type'),
  'auth_mode_name?': type("'saml' | 'jwt' | 'oidc'").describe(
    'The string representation of remote authentication type',
  ),
  'auth_url?': type('string').describe(
    'For the "oidc" auth mode only.\nThe authorization endpoint to use for the request\n',
  ),
  'auto_discovery?': type('boolean').describe(
    'For the "oidc" auth mode only.\nWhen turned on, Zendesk will automatically extract the configuration details from the OIDC Configuration Document.\nOnly the Issuer URL and Authentication Mode need to be provided\n',
  ),
  'brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the brand associated with this remote authentication configuration.'),
  can_display_button_to_end_users: type('boolean').describe(
    "If users can choose how they sign in, this remote authentication method appears as an option when it's active",
  ),
  can_display_button_to_team_members: type('boolean').describe(
    "If team members can choose how they sign in, this remote authentication method appears as an option when it's active",
  ),
  'client_id?': type('string').describe('For the "oidc" auth mode only.\n'),
  end_user: type('boolean').describe(
    'If true, the method is used for the end-user remote authentication',
  ),
  end_user_primary: type('boolean').describe(
    'If end users for sign-in are redirected to a remote authentication, this is the default method shown to an end user',
  ),
  'fingerprint?': type('string').describe(
    'For the "saml" auth mode only.\nThe SHA-256 certificate fingerprint.\n',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Uniquely identifies a remote authentication. Automatically assigned on creation'),
  'ip_ranges?': type('string | null').describe(
    'Requests from these IP ranges will always be routed via remote authentication. Requests from IP addresses outside these ranges will be routed to the normal sign-in form.\nWhen this is blank, all requests are routed through remote authentication.\nAn IP range is in the format n.n.n.n, where n is a number or an asterisk (*) wild card.\nMultiple IP ranges are separated with spaces\n',
  ),
  'is_active?': type('boolean').describe(
    'If true, the method is enabled for end users or team members',
  ),
  'issuer_url?': type('string').describe(
    'For the "oidc" auth mode only.\nThis is the URL that is used as the logical identifier for your provider\'s connection\n',
  ),
  'jwks_url?': type('string').describe(
    'For the "oidc" auth mode only.\nThis is the URL that returns the provider\'s JSON Web Key Set\n',
  ),
  'label?': type('string').describe('The sign-in button label'),
  'masked_client_secret?': type('string').describe('For the "oidc" auth mode only.\n'),
  'masked_secret?': type('string').describe(
    'For the "jwt" auth mode only.\nThe token is a shared secret between you and Zendesk. It must never be publicized\n',
  ),
  name: type('string').describe(
    "The name of the remote configuration. It's good to use something recognizable like the identity provider's name",
  ),
  'priority?': 'number.integer',
  remote_login_url: type('string').describe(
    'The URL that Zendesk invokes to redirect users to the identity provider\n',
  ),
  remote_logout_url: type('string').describe(
    'The URL that Zendesk uses to redirect users after they sign out. Supported authentication types: SAML, JWT. Not supported for OIDC\n',
  ),
  'scope?': type('string').describe(
    'For the "oidc" auth mode only.\nThese are the user details your account can access, like name and email address.\nSupported scopes within the OIDC standard include `openid`, `profile`, `email`, `address`, and `phone`.\nIt must contain at least `openid` and `email`.\nScopes are separated with spaces\n',
  ),
  'token_url?': type('string').describe(
    'For the "oidc" auth mode only.\nYour account uses this URL to request access tokens for users\n',
  ),
  'update_external_ids?': type('boolean').describe(
    'For the "jwt" auth mode only.\nWhen enabled, the external id of the user being signed in can be updated.\nThis only happens when a user with the external id is not found, but the user\'s email address is found.\nThe external id is unique for an account.\nUsers without an external id will have one added if it is present in the authentication request\n',
  ),
  'user_info_url?': type('string').describe(
    'For the "oidc" auth mode only.\nThis the URL that returns Claims about the authenticated user\n',
  ),
})

export type RemoteAuthenticationObjectSchema = typeof RemoteAuthenticationObjectSchema.infer

export const RemoteAuthenticationsResponseSchema = type({
  'remote_authentications?': type(RemoteAuthenticationObjectSchema).array(),
})

export type RemoteAuthenticationsResponseSchema = typeof RemoteAuthenticationsResponseSchema.infer

export const RenewSessionResponseSchema = type({
  'authenticity_token?': type('string').describe('A token of authenticity for the request'),
})

export type RenewSessionResponseSchema = typeof RenewSessionResponseSchema.infer

export const ReorderTicketFormsRequestSchema = type({
  ticket_form_ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The IDs of the ticket forms in their new order, where the first ID becomes position 0. The list must name every\nform of a single form type on the account — a partial list, or a mix of standard and service catalog form IDs,\nis rejected\n',
    ),
})

export type ReorderTicketFormsRequestSchema = typeof ReorderTicketFormsRequestSchema.infer

export const RequestCommentInputSchema = type({
  'body?': type('string | null').describe(
    "The comment text, as Zendesk markdown. Takes precedence over `value`, but is overridden by `html_body` when both are sent. On create this becomes the request's `description`",
  ),
  'html_body?': type('string | null').describe(
    'The comment text as HTML. Takes precedence over both `body` and `value` whenever it is sent, and stores the comment in rich-text format',
  ),
  'uploads?': type('string[] | null | string').describe(
    "One or more attachment upload tokens to attach to the comment. Blank tokens are discarded, and both a null and an\nempty array are discarded entirely, leaving the comment with no new attachments. On an anonymous create the number\nof attachments is capped by the account's anonymous attachment limit\n",
  ),
  'value?': type('string | null').describe(
    'A legacy alias for `body`, applied only when `body` is absent, and likewise overridden by `html_body`',
  ),
}).describe(
  "The comment to add to the request. On Create Request the comment is mandatory and supplies the request's read-only\n`description`. A comment carrying `uploads` but no text is rejected on both operations. Comments added through this\nendpoint always take the publicity the account computes for the caller; an end user cannot choose it here.\n",
)

export type RequestCommentInputSchema = typeof RequestCommentInputSchema.infer

export const RequestEmailCCInputSchema = type({
  'action?': type('string | null | number.integer').describe(
    '"put" to add the email CC, "delete" to remove it. Defaults to "put", and any unrecognised value is also treated as "put"',
  ),
  'user_email?': type('string | null').describe(
    'The email address of the user to add or remove as an email CC. Used to look the user up when `user_id` is absent',
  ),
  'user_id?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('null'),
  )
    .or('string')
    .describe(
      'The id of the user to add or remove as an email CC. Takes precedence over `user_email`',
    ),
  'user_name?': type('string | null').describe(
    'The name to use if a user has to be created for `user_email`',
  ),
}).describe('An email CC to add to, or remove from, a request.')

export type RequestEmailCCInputSchema = typeof RequestEmailCCInputSchema.infer

export const RequestViaInputSchema = type({
  'channel?': type('string | null | number.integer').describe(
    'The channel to record, either as a `via_id` or as a channel name. An unrecognised name is ignored and the request keeps its default channel',
  ),
  'source?': type(
    type(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
    ).or('string'),
  )
    .or(type({ 'rel?': type('string').describe('A relation name classifying the source') }))
    .describe(
      'The via reference recorded against the request, for example the id of the ticket a follow-up came from. Send the help center via id here to identify a help center submission',
    ),
}).describe(
  'Describes the channel the request came through. The channel is only recorded on the request when the account has the\nagent-as-end-user anonymous via feature enabled, or when an internal Zendesk service records an LLM via; `source` is\nalways inspected to detect a help center submission, which changes whether collaborators may be set.\n',
)

export type RequestViaInputSchema = typeof RequestViaInputSchema.infer

export const RequestInputSchema = type({
  'collaborators?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).or('string'),
            ).or(
              type({
                'email?': type('string').describe('The email address of the collaborator'),
                'name?': type('string').describe(
                  'The name to use if a user has to be created for `email`',
                ),
              }),
            ),
          ).or('string[]'),
        ).array(),
      ).or('string'),
    ).or(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ),
  )
    .or('unknown | null')
    .describe(
      'The collaborators (CCs) to set on the request, as user ids, email addresses, or objects carrying a name and an\nemail. Only applied when the account allows collaborators, and rejected when the request is submitted from the\nhelp center by an account that does not allow help center collaborators. At most 48 collaborators may be sent in\none call on accounts with CCs and followers enabled, and null is ignored\n',
    ),
  comment: 'unknown | unknown | unknown',
  'custom_fields?': type(
    type(
      type(
        type(type(type('unknown | string | number.integer | boolean').array()).or('null')).or(
          'unknown',
        ),
      ).or('string'),
    ).or('number.integer'),
  )
    .or('boolean')
    .describe(
      'Custom field values, either as an array of objects carrying an `id` and a `value`, or as an object mapping ticket\nfield id to value. Values for fields the end user cannot see are discarded. Takes precedence over `fields` when\nboth are sent. A bare string, integer or boolean is tolerated and ignored, as is null\n',
    ),
  'due_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When a request of type "task" is due. Only applied when the Type field is editable by end users. Send null or an empty string to leave the request without a due date',
    ),
  'email_ccs?': type(type(RequestEmailCCInputSchema).array())
    .or('null')
    .describe(
      'The email CCs to add to the request, up to 48 entries with `action: "put"` per call. On an account without CCs and\nfollowers enabled the `put` entries are still applied, as plain collaborators; only `delete` entries need the\nfeature. Rejected when the request is submitted from the help center by an account that does not allow help center\ncollaborators. Null and an empty array both add no CCs\n',
    ),
  'fields?': type(
    type(
      type(
        type(type(type('unknown | string | number.integer | boolean').array()).or('null')).or(
          'unknown',
        ),
      ).or('string'),
    ).or('number.integer'),
  )
    .or('boolean')
    .describe(
      'An alias for `custom_fields`, accepting the same shapes with the same tolerances. Ignored when `custom_fields` is also sent, and null is ignored',
    ),
  'metadata?': type('unknown | null').describe(
    "An arbitrary object stored as custom metadata on the request's first audit. A value that is not an object, including null, is ignored",
  ),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "The id of the organization to associate the request with. Must be one of the requester's organizations — any other value, and null, is silently replaced by the requester's default organization",
    ),
  'priority?': type("'low' | 'normal' | 'high' | 'urgent' | null").describe(
    'The priority of the request. Only applied when the Priority field is editable by end users. An unrecognised value, and null, leave the request without a priority',
  ),
  'recipient?': type('string').describe(
    'The original recipient email address to record on the request',
  ),
  'requester?': type(
    type({
      'email?': type('string').describe(
        'The email address of the anonymous requester. An existing user is matched on this address',
      ),
      'locale?': type('string').describe(
        'The locale to give a newly created requester. Takes precedence over `locale_id`',
      ),
      'locale_id?': type('number.integer').describe(
        'The locale id to give a newly created requester. Ignored when `locale` is also sent',
      ),
      'name?': type('string').describe('The name of the anonymous requester'),
    }),
  )
    .or('null')
    .describe(
      'The requester of an anonymous request. Only applied when the request is created by an unauthenticated caller — for any authenticated caller the requester is the caller. Null is ignored',
    ),
  'safe_update?': type('boolean | null').describe(
    'Has no effect on its own on create, but see `updated_stamp`: sending both fails the create with a 422',
  ),
  'solved?': type('boolean | null').describe(
    'Accepted for symmetry with Update Request but has no effect on create — a request has no assignee at creation, so it cannot be solved',
  ),
  'subject?': type('string').describe(
    'The subject of the request. Required when the account requires a subject on end-user requests',
  ),
  'system_metadata?': type(
    type({
      'client?': type('string | null').describe('The user agent to record against the request'),
      'ip_address?': type('string | null').describe('The IP address to record against the request'),
    }),
  )
    .or('null')
    .describe(
      "Client and IP information to store as system metadata on the request's first audit. Accepted from any caller but only applied for internal Zendesk services, and a null is ignored",
    ),
  'tags?': type('string[] | null | string').describe(
    'The tags to set on the request. Null is ignored and leaves the request with no tags of its own',
  ),
  'ticket_form_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "The id of the ticket form to apply. Only applied when the account has ticket forms. Sending null behaves exactly like omitting the property — the brand's default form is used",
    ),
  'type?': type("'question' | 'incident' | 'problem' | 'task' | null").describe(
    'The type of the request. Only applied when the Type field is editable by end users. An unrecognised value, and null, leave the request without a type',
  ),
  'updated_stamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Has no effect on its own — there is no earlier `updated_at` to compare against — but sending it together with\n`safe_update: true` **fails the create** with a 422, because the safe-update check runs on a record that has no\nstored timestamp yet. Send neither on create\n',
    ),
  'via?': type(RequestViaInputSchema)
    .or('unknown | null')
    .describe('The channel the request came through'),
  'via_followup_source_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The id of a closed ticket that this request follows up on. Only closed tickets are accepted; any other value, and null, is ignored',
    ),
  'via_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The channel to record the request against. Only a small set of channels may be chosen by an API caller — any other\nvalue, and null, records the request as created through the API. Ignored when `via_followup_source_id` is sent,\nwhich records the request as a follow-up instead\n',
    ),
}).describe(
  "The properties an end user may set when creating a request. A request is the end-user view of a ticket, and the set of\nproperties accepted here is much narrower than the one accepted by the Tickets API. Properties an end user is not\nallowed to set for the account's configuration are discarded rather than rejected.\n",
)

export type RequestInputSchema = typeof RequestInputSchema.infer

export const RequestCreateRequestSchema = type({ request: RequestInputSchema })

export type RequestCreateRequestSchema = typeof RequestCreateRequestSchema.infer

export const RequestObjectSchema = type({
  'assignee_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The id of the assignee if the field is visible to end users'),
  'can_be_solved_by_me?': type('boolean').describe(
    'If true, an end user can mark the request as solved. See [Update Request](/api-reference/ticketing/tickets/ticket-requests/#update-request)',
  ),
  'can_comment?': type('boolean').describe(
    'If true, the current user can comment on the request. Present for agent requests',
  ),
  'can_update_ccs?': type('boolean').describe(
    "If true, the current user can update the request's CCs. Present for agent requests",
  ),
  'collaborator_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe("The ids of users currently CC'ed on the ticket"),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was created'),
  'custom_fields?': type(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'value?': type('string | number | boolean | string[] | null').describe(
        'The custom field value. Type depends on the field configuration; null when unset',
      ),
    }),
  )
    .array()
    .describe(
      'Custom fields for the request. See [Setting custom field values](/api-reference/ticketing/tickets/tickets/#setting-custom-field-values) in the Tickets doc',
    ),
  'custom_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The custom ticket status id of the ticket'),
  'description?': type('string').describe(
    'Read-only first comment on the request. When [creating a request](#create-request), use `comment` to set the description',
  ),
  'due_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the task is due (only applies if the request is of type "task")'),
  'email_cc_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The ids of users who are currently email CCs on the ticket. See [CCs and followers resources](https://support.zendesk.com/hc/en-us/articles/4408822451482) in the Support Help Center',
    ),
  'fields?': type(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'value?': 'string | number | boolean | string[] | null',
    }),
  )
    .array()
    .describe('Alias for custom_fields. Accepted on create, and present on list endpoints'),
  'followup_source_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The id of the original ticket if this request is a follow-up ticket. See [Create Request](#create-request)',
    ),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the assigned group if the field is visible to end users'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when creating requests'),
  'is_public?': type('boolean').describe('Is true if any comments are public, false otherwise'),
  'organization_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The organization of the requester'),
  'priority?': type('string').describe(
    'The priority of the request, "low", "normal", "high", "urgent"',
  ),
  'recipient?': type('string | null').describe(
    'The original recipient e-mail address of the request',
  ),
  'requester_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the requester'),
  'solved?': type('boolean').describe(
    'Whether or not request is solved (an end user can set this if "can_be_solved_by_me", above, is true for that user)',
  ),
  'status?': type('string').describe(
    'The state of the request, "new", "open", "pending", "hold", "solved", "closed"',
  ),
  subject: type('string').describe(
    'The value of the subject field for this request if the subject field is visible to end users; a truncated version of the description otherwise',
  ),
  'ticket_form_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric id of the ticket form associated with this request if the form is visible to end users - only applicable for enterprise accounts',
    ),
  'type?': type('string').describe(
    'The type of the request, "question", "incident", "problem", "task"',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record last got updated'),
  'url?': type('string').describe('The API url of this request'),
  'via?': TicketAuditViaObjectSchema,
})

export type RequestObjectSchema = typeof RequestObjectSchema.infer

export const RequestResponseSchema = type({ 'request?': RequestObjectSchema })

export type RequestResponseSchema = typeof RequestResponseSchema.infer

export const RequestUpdateInputSchema = type({
  'additional_collaborators?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).or('string'),
            ).or(
              type({
                'email?': type('string').describe('The email address of the collaborator'),
                'name?': type('string').describe(
                  'The name to use if a user has to be created for `email`',
                ),
              }),
            ),
          ).or('string[]'),
        ).array(),
      ).or('string'),
    ).or(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ),
  )
    .or('unknown | null')
    .describe(
      'Collaborators (CCs) to add to the request, as user ids, email addresses, or objects carrying a name and an email.\nExisting collaborators are kept. Only applied when the account allows collaborators. At most 48 collaborators may\nbe sent in one call on accounts with CCs and followers enabled, and null is ignored\n',
    ),
  'comment?': type(RequestCommentInputSchema)
    .or('unknown | null')
    .describe('The comment to add. Null and an empty object are both accepted and add no comment'),
  'email_ccs?': type(type(RequestEmailCCInputSchema).array())
    .or('null')
    .describe(
      'Email CCs to add to or remove from the request, up to 48 entries with `action: "put"` per call. Each entry is\napplied on its own and CCs that are not listed are left untouched, so null and an empty array both leave the CC\nlist unchanged. On an account without CCs and followers enabled the `put` entries are still applied, as plain\ncollaborators; only `delete` entries need the feature\n',
    ),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "The id of the organization to associate the request with. Applied for the requester, who may always edit their own\nrequest's properties. Unlike on create there is no silent substitution here: an organization the requester does not\nbelong to **fails the update** with a 422 and `organization_id is not a valid organization for the requester`.\nNull is replaced by the requester's default organization, if they have one\n",
    ),
  'safe_update?': type('boolean | null').describe(
    "Set to true to make the update conditional on `updated_stamp` still matching the request's `updated_at`. Null is ignored",
  ),
  'solved?': type('boolean | null').describe(
    "Set to true to solve the request. Only applied when the request is assigned to an agent, which the request's\nread-only `can_be_solved_by_me` property reports. Null is ignored\n",
  ),
  'system_metadata?': type(
    type({
      'client?': type('string | null').describe('The user agent to record against the update'),
      'ip_address?': type('string | null').describe('The IP address to record against the update'),
    }),
  )
    .or('null')
    .describe(
      "Client and IP information to store as system metadata on the update's audit. Accepted from any caller but only applied for internal Zendesk services, and a null is ignored",
    ),
  'updated_stamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The request's last known `updated_at`, used with `safe_update` to reject the update if the request has changed since. Null is ignored",
    ),
  'via?': type(RequestViaInputSchema)
    .or('unknown | null')
    .describe('The channel the update came through'),
}).describe(
  'The properties an end user may change on an existing request: a comment, the solved flag, collaborators and the\norganization. Every other request attribute is read-only once the request exists, and the properties accepted only on\ncreate are not accepted here.\n',
)

export type RequestUpdateInputSchema = typeof RequestUpdateInputSchema.infer

export const RequestUpdateRequestSchema = type({ 'request?': RequestUpdateInputSchema })

export type RequestUpdateRequestSchema = typeof RequestUpdateRequestSchema.infer

export const RequestsResponseSchema = type({
  'count?': type('number.integer').describe(
    'The total record count. Present for offset pagination',
  ),
  'next_page?': type('string | null').describe('The URL of the next page, if any'),
  'previous_page?': type('string | null').describe('The URL of the previous page, if any'),
  'requests?': type(RequestObjectSchema).array(),
})

export type RequestsResponseSchema = typeof RequestsResponseSchema.infer

export const ResourceCollectionObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource collection was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('id for the resource collection. Automatically assigned upon creation'),
  'resources?': type(
    type({
      'deleted?': 'boolean',
      'identifier?': 'string',
      'resource_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'type?': 'string',
    }),
  )
    .array()
    .describe('Array of resource metadata objects. See [Resource objects](#resource-objects)'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time the resource collection was updated'),
})

export type ResourceCollectionObjectSchema = typeof ResourceCollectionObjectSchema.infer

export const ResourceCollectionResponseSchema = type({
  'resource_collection?': ResourceCollectionObjectSchema,
})

export type ResourceCollectionResponseSchema = typeof ResourceCollectionResponseSchema.infer

export const ResourceCollectionsResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'resource_collections?': type(ResourceCollectionObjectSchema).array(),
})

export type ResourceCollectionsResponseSchema = typeof ResourceCollectionsResponseSchema.infer

export const UsersResponseSchema = type({ 'users?': type(UserObjectSchema).array() })

export type UsersResponseSchema = typeof UsersResponseSchema.infer

export const ReverseLookupResponseSchema = UsersResponseSchema

export type ReverseLookupResponseSchema = typeof ReverseLookupResponseSchema.infer

export const RoleAuthenticationObjectSchema = type({
  'enforce_sso?': 'boolean',
  'google_login?': 'boolean',
  'office_365_login?': 'boolean',
  'primary_external_auth?': 'string | null',
  'remote_login?': 'boolean',
  'security_policy_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'security_policy_name?': "'low' | 'medium' | 'high' | 'recommended' | 'custom'",
  'sso_auto_redirect?': 'boolean',
  'two_factor_enforce?': 'boolean',
  'zendesk_login?': 'boolean',
})

export type RoleAuthenticationObjectSchema = typeof RoleAuthenticationObjectSchema.infer

export const SLAPoliciesReorderRequestSchema = type({
  'sla_policy_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .or('null')
    .describe(
      'The IDs of the SLA policies, in the order the policies should be matched in. Policies that are not listed are placed after the listed ones, keeping their previous relative order. Omitting it, `null` and `[]` are all accepted and reorder nothing',
    ),
})

export type SLAPoliciesReorderRequestSchema = typeof SLAPoliciesReorderRequestSchema.infer

export const SLAPolicyFilterConditionObjectSchema = type({
  'field?': type('string').describe('The name of a ticket field'),
  'operator?': type('string').describe('A comparison operator'),
  'value?': type('string')
    .or(type('string | number.integer').array())
    .describe('The value of a ticket field'),
})

export type SLAPolicyFilterConditionObjectSchema = typeof SLAPolicyFilterConditionObjectSchema.infer

export const SLAPolicyFilterObjectSchema = type({
  'all?': type(SLAPolicyFilterConditionObjectSchema).array(),
  'any?': type(SLAPolicyFilterConditionObjectSchema).array(),
}).describe(
  'An object that describes the conditions that a ticket must match in order for an SLA policy to be applied to that ticket. See [Filter](#filter).',
)

export type SLAPolicyFilterObjectSchema = typeof SLAPolicyFilterObjectSchema.infer

export const SLAPolicyMetricObjectSchema = type({
  'business_hours?': type('boolean').describe(
    'Whether the metric targets are being measured in business hours or calendar hours',
  ),
  'metric?': type('string').describe('The definition of the time that is being measured'),
  'priority?': type('string').describe('Priority that a ticket must match'),
  'target?': type('number.integer').describe(
    'The time within which the end-state for a metric should be met',
  ),
})

export type SLAPolicyMetricObjectSchema = typeof SLAPolicyMetricObjectSchema.infer

export const SLAPolicyObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the SLA policy was created'),
  'description?': type('string').describe('The description of the SLA policy'),
  filter: SLAPolicyFilterObjectSchema,
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'policy_metrics?': type(SLAPolicyMetricObjectSchema)
    .array()
    .describe('Array of [Policy Metric](#policy-metric) objects'),
  'position?': type('number.integer').describe(
    'Position of the SLA policy that determines the order they will be matched. If not specified, the SLA policy is added as the last position',
  ),
  title: type('string').describe('The title of the SLA policy'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the SLA policy'),
  'url?': type('string').describe('URL of the SLA policy record'),
})

export type SLAPolicyObjectSchema = typeof SLAPolicyObjectSchema.infer

export const SLAPoliciesResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'sla_policies?': type(SLAPolicyObjectSchema).array(),
})

export type SLAPoliciesResponseSchema = typeof SLAPoliciesResponseSchema.infer

export const SLAPolicyFilterConditionInputSchema = type({
  'field?': type('string').describe(
    'The name of a ticket field. Use the [Retrieve Supported Filter Definition Items](#retrieve-supported-filter-definition-items) endpoint to list the fields available on the account',
  ),
  'operator?': type('string').describe('A comparison operator supported by the field'),
  'value?': type(type('string | null').or('number.integer'))
    .or(type('string | number.integer').array())
    .describe(
      'The value of the ticket field. Fields that accept multiple selections, such as `custom_status_id`, take an array. Operators that take no value, such as `present`, accept `null`',
    ),
}).describe('A condition that a ticket must match. See [Filter](#filter)')

export type SLAPolicyFilterConditionInputSchema = typeof SLAPolicyFilterConditionInputSchema.infer

export const SLAPolicyFilterDefinitionResponseSchema = type({
  'definitions?': type({
    'all?': type(
      type({
        'group?': 'string',
        'operators?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
        'output_key?': type('string | null').describe(
          "The key output by the definition's field, for custom ticket and organization field definitions. Null for definitions without a field output",
        ),
        'target?': 'string | null',
        'title?': 'string',
        'title_for_field?': type('string').describe(
          'The title of the field the definition corresponds to, falling back to `title` when the definition has no field',
        ),
        'value?': 'string',
        'values?': type({
          'list?': type(type({ 'title?': 'string', 'value?': 'string | null' })).array(),
          'type?': 'string',
        }),
      }),
    ).array(),
    'any?': type(
      type({
        'group?': 'string',
        'operators?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
        'output_key?': type('string | null').describe(
          "The key output by the definition's field, for custom ticket and organization field definitions. Null for definitions without a field output",
        ),
        'target?': 'string | null',
        'title?': 'string',
        'title_for_field?': type('string').describe(
          'The title of the field the definition corresponds to, falling back to `title` when the definition has no field',
        ),
        'value?': 'string',
        'values?': type({
          'list?': type(type({ 'title?': 'string', 'value?': 'string | null' })).array(),
          'type?': 'string',
        }),
      }),
    ).array(),
  }),
})

export type SLAPolicyFilterDefinitionResponseSchema =
  typeof SLAPolicyFilterDefinitionResponseSchema.infer

export const SLAPolicyFilterInputSchema = type({
  'all?': type(type(SLAPolicyFilterConditionInputSchema).array())
    .or('null')
    .describe(
      'Conditions that must all be met. `null` and `[]` behave alike and neither is a no-op - the filter is rebuilt from the supplied keys only, so either one leaves the policy with no `all` conditions',
    ),
  'any?': type(type(SLAPolicyFilterConditionInputSchema).array())
    .or('null')
    .describe(
      'Conditions of which at least one must be met. `null` and `[]` behave alike and neither is a no-op - the filter is rebuilt from the supplied keys only, so either one leaves the policy with no `any` conditions',
    ),
}).describe(
  'The conditions a ticket must match for the SLA policy to be applied to it. See [Filter](#filter)',
)

export type SLAPolicyFilterInputSchema = typeof SLAPolicyFilterInputSchema.infer

export const SLAPolicyMetricSettingsInputSchema = type({
  'first_reply_time?': type({
    'activate_on_agent_created_ticket_for_self?': 'boolean',
    'activate_on_agent_ticket_created_for_end_user_with_internal_note?': 'boolean',
    'activate_on_light_agent_on_email_forward_ticket_from_end_user?': 'boolean',
    'activate_on_ticket_created_for_end_user?': 'boolean',
    'fulfill_on_agent_internal_note?': 'boolean',
  }),
  'next_reply_time?': type({
    'activate_on_agent_requested_ticket_with_public_comment_or_internal_note?': 'boolean',
    'activate_on_end_user_added_internal_note?': 'boolean',
    'activate_on_light_agent_internal_note?': 'boolean',
    'fulfill_on_non_requesting_agent_internal_note_after_activation?': 'boolean',
  }),
  'periodic_update_time?': type({ 'activate_on_agent_internal_note?': 'boolean' }),
}).describe('Per-metric activation and fulfillment settings')

export type SLAPolicyMetricSettingsInputSchema = typeof SLAPolicyMetricSettingsInputSchema.infer

export const SLAPolicyMetricInputSchema = type({
  'business_hours?': type('boolean').describe(
    'Whether the target is measured in business hours rather than calendar hours',
  ),
  'metric?': type('string').describe(
    'The time being measured. Allowed values are `agent_work_time`, `first_reply_time`, `next_reply_time`, `pausable_update_time`, `periodic_update_time`, `requester_wait_time`, or `total_resolution_time`',
  ),
  'priority?': type('string').describe(
    'The ticket priority the target applies to. Allowed values are `low`, `normal`, `high`, or `urgent`',
  ),
  'target?': type('number.integer').describe(
    'The target for the metric, in minutes. Ignored when `target_in_seconds` is supplied',
  ),
  'target_in_seconds?': type('number.integer').describe(
    'The target for the metric, in seconds. Takes precedence over `target`',
  ),
}).describe(
  'A target for one combination of ticket priority and metric. Each priority and metric pair may only appear once in a policy',
)

export type SLAPolicyMetricInputSchema = typeof SLAPolicyMetricInputSchema.infer

export const SLAPolicyTriggerInputSchema = type({
  'actions?': type('unknown[]').describe(
    'The actions the notification performs. The API enforces no element shape, so the item schema here is unconstrained rather than authoritative',
  ),
  'active?': type('boolean').describe(
    'Whether the notification is active. Must be `true` or `false` — `Sla::PolicyTrigger` validates inclusion, so `null` is rejected',
  ),
  conditions: type('string').describe(
    'Signed time offsets relative to the metric target, in `{hours}.{minutes}` form, comma-separated. Unlike the rest of the rules family this is a plain string, not a condition object',
  ),
  'description?': type('string').describe('The description of the notification'),
})

export type SLAPolicyTriggerInputSchema = typeof SLAPolicyTriggerInputSchema.infer

export const SLAPolicyInputSchema = type({
  'description?': type('string | null').describe('The description of the SLA policy'),
  filter: SLAPolicyFilterInputSchema,
  'metric_settings?': type(SLAPolicyMetricSettingsInputSchema)
    .or(type(type({})).or('null'))
    .describe(
      'Per-metric activation and fulfillment settings. `null` and `{}` both leave the policy with no settings',
    ),
  'policy_metrics?': type(type(SLAPolicyMetricInputSchema).array())
    .or('null')
    .describe('The targets for the policy. See [Policy Metric](#policy-metric)'),
  'policy_triggers?': type(type(SLAPolicyTriggerInputSchema).array())
    .or('null')
    .describe(
      'Notifications attached to the policy. Only acted on when the account has the SLA policy triggers feature; without it the field is accepted and then silently dropped',
    ),
  'position?': type('number.integer | null').describe(
    'Position of the SLA policy, which determines the order policies are matched in. Omitted or `null` places the new policy last',
  ),
  title: type('string').describe('The title of the SLA policy'),
}).describe('The writable attributes accepted when creating an SLA policy')

export type SLAPolicyInputSchema = typeof SLAPolicyInputSchema.infer

export const SLAPolicyRequestSchema = type({ sla_policy: SLAPolicyInputSchema })

export type SLAPolicyRequestSchema = typeof SLAPolicyRequestSchema.infer

export const SLAPolicyResponseSchema = type({ 'sla_policy?': SLAPolicyObjectSchema })

export type SLAPolicyResponseSchema = typeof SLAPolicyResponseSchema.infer

export const SLAPolicyUpdateInputSchema = type({
  'description?': type('string | null').describe(
    'The description of the SLA policy. A blank or `null` value is ignored, so the description cannot be cleared through this endpoint',
  ),
  'filter?': type(SLAPolicyFilterInputSchema)
    .or(type(type({})).or('null'))
    .describe(
      "The conditions a ticket must match for the SLA policy to be applied to it. A supplied filter **replaces the policy's conditions in full**, so omitting `all` or sending it as `null` or `[]` removes the policy's existing `all` conditions - and likewise for `any`. Sending `null` or `{}` for `filter` itself is a no-op that leaves the current filter in place",
    ),
  'metric_settings?': type(SLAPolicyMetricSettingsInputSchema)
    .or(type(type({})).or('null'))
    .describe(
      'Per-metric activation and fulfillment settings. `null` is ignored and leaves the current settings in place, whereas `{}` **clears every setting** on the policy',
    ),
  'policy_metrics?': type(type(SLAPolicyMetricInputSchema).array())
    .or('null')
    .describe(
      "The targets for the policy. See [Policy Metric](#policy-metric). Supplying this replaces the policy's targets in full, so a partial list deletes the targets it omits. `null` and `[]` are both ignored and leave the current targets in place",
    ),
  'policy_triggers?': type(type(SLAPolicyTriggerInputSchema).array())
    .or('null')
    .describe(
      "Notifications attached to the policy. Only acted on when the account has the SLA policy triggers feature; without it the field is accepted and then silently dropped. When it is acted on, the supplied list replaces the policy's notifications in full. `null` and `[]` are both ignored and leave the current notifications in place",
    ),
  'position?': type('number.integer | null').describe(
    'Position of the SLA policy, which determines the order policies are matched in. A `null` value is ignored and the current position is kept',
  ),
  'title?': type('string | null').describe(
    'The title of the SLA policy. A blank or `null` value is ignored and the current title is kept',
  ),
}).describe(
  "Only the supplied properties are updated. Supplying `policy_metrics` replaces the policy's targets in full. Every property here is also a no-op when sent as null, so no property can be cleared that way",
)

export type SLAPolicyUpdateInputSchema = typeof SLAPolicyUpdateInputSchema.infer

export const SLAPolicyUpdateRequestSchema = type({ sla_policy: SLAPolicyUpdateInputSchema })

export type SLAPolicyUpdateRequestSchema = typeof SLAPolicyUpdateRequestSchema.infer

export const SandboxObjectSchema = type({
  'active?': type('boolean').describe('Whether the sandbox account is active and serviceable'),
  'country_code?': type('string | null').describe('The country code inferred from IP at signup'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the sandbox account was created'),
  'help_desk_size?': type('string | null').describe('The help desk size given at signup'),
  'id?': type('number.integer').describe('The ID of the sandbox account'),
  'is_trial?': type('boolean').describe(
    "Whether the sandbox was created during the account's trial. True only when `sandbox_creation_flow` is `trial_express`",
  ),
  'multiproduct?': type('boolean').describe('Whether the sandbox account is multiproduct'),
  'name?': type('string').describe('The name of the sandbox account'),
  'owner_id?': type('number.integer').describe("The ID of the sandbox account's owner"),
  'region?': type('string | null').describe('The region inferred at signup'),
  'sandbox?': type('boolean').describe('Always true for a sandbox'),
  'sandbox_creation_flow?': type(
    "'regular' | 'express' | 'trial_express' | 'trial_sandbox' | null",
  ).describe(
    "How the sandbox was created. Set once at creation and never changes. `trial_sandbox` is a\n90-day trial sandbox, and stays `trial_sandbox` after the trial is converted. Null for\nsandboxes created before creation flows were recorded. Values may be added; ignore values\nyou don't recognise.\n",
  ),
  'subdomain?': type('string').describe('The subdomain of the sandbox account'),
  'time_format?': type('number.integer').describe(
    'The clock format the sandbox uses. Returns 12 or 24',
  ),
  'time_zone?': type('string').describe('The default time zone of the sandbox account'),
  'url?': type('string | null').describe(
    'The URL of the sandbox. Null if the sandbox has no route',
  ),
}).describe('A sandbox of the current account')

export type SandboxObjectSchema = typeof SandboxObjectSchema.infer

export const SandboxResponseSchema = type({ 'account?': SandboxObjectSchema })

export type SandboxResponseSchema = typeof SandboxResponseSchema.infer

export const SandboxesResponseSchema = type({
  'accounts?': type(SandboxObjectSchema).array().describe('The sandboxes of the current account'),
  'count?': type('number.integer').describe('The number of sandboxes'),
  'next_page?': type('string | null').describe("Always null. The list isn't paginated"),
  'previous_page?': type('string | null').describe("Always null. The list isn't paginated"),
})

export type SandboxesResponseSchema = typeof SandboxesResponseSchema.infer

export const SatisfactionRatingInputSchema = type({
  'comment?': type('string | null').describe(
    'The comment left by the requester with this rating. Omitting the property, sending an empty string and sending `null` are equivalent — the rating is created with no comment. A non-empty comment upgrades the score stored on the ticket from "good" to "good_with_comment" or from "bad" to "bad_with_comment", although the `score` in the response still reads "good" or "bad"',
  ),
  'reason_code?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The reason code for a negative rating. See [Reason codes](/api-reference/ticketing/ticket-management/satisfaction_reasons/#reason-codes) in the Satisfaction Reasons API. **This property is only accepted on accounts that have satisfaction reasons enabled**; on any other account the property is silently dropped and the rating is created without it, with a success response and no error. It also only takes effect on a "bad" score — a "good" score resets the reason to the default 0 ("no reason"). An explicit `null` is accepted and ignored, preserving any reason code already recorded on the ticket',
    ),
  score: type("'good' | 'bad'").describe(
    'The rating. Only "good" and "bad" create a rating: the parameter filter accepts the full satisfaction-score vocabulary used by the List Satisfaction Ratings `score` filter ("offered", "unoffered", "received", "good_with_comment" and so on), but any value other than "good" or "bad" is mapped to no score and the request then fails validation with a 422 rather than a 400',
  ),
})

export type SatisfactionRatingInputSchema = typeof SatisfactionRatingInputSchema.infer

export const SatisfactionRatingObjectSchema = type({
  assignee_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of agent assigned to at the time of rating'),
  'comment?': type('string').describe('The comment received with this rating, if available'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the satisfaction rating got created'),
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of group assigned to at the time of rating'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'reason?': type('string').describe(
    'The reason for a bad rating given by the requester in a follow-up question. Satisfaction reasons must be [enabled](https://support.zendesk.com/hc/en-us/articles/4408886173338)',
  ),
  'reason_code?': type('number.integer').describe(
    'The default reasons the user can select from a list menu for giving a negative rating. See [Reason codes](/api-reference/ticketing/ticket-management/satisfaction_reasons/#reason-codes) in the Satisfaction Reasons API. Can only be set on ratings with a `score` of "bad". Responses don\'t include this property',
  ),
  'reason_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'id for the reason the user gave a negative rating. Can only be set on ratings with a `score` of "bad". To get a descriptive value for the id, use the [Show Reason for Satisfaction Rating](/api-reference/ticketing/ticket-management/satisfaction_reasons/#show-reason-for-satisfaction-rating) endpoint',
    ),
  requester_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of ticket requester submitting the rating'),
  score: type('string').describe(
    'The rating "offered", "unoffered", "good" or "bad". For POST requests, only "good" or "bad" are valid',
  ),
  ticket_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of ticket being rated'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the satisfaction rating got updated'),
  'url?': type('string').describe('The API url of this rating'),
})

export type SatisfactionRatingObjectSchema = typeof SatisfactionRatingObjectSchema.infer

export const SatisfactionRatingRequestSchema = type({
  satisfaction_rating: SatisfactionRatingInputSchema,
})

export type SatisfactionRatingRequestSchema = typeof SatisfactionRatingRequestSchema.infer

export const SatisfactionRatingResponseSchema = type({
  'satisfaction_rating?': SatisfactionRatingObjectSchema,
})

export type SatisfactionRatingResponseSchema = typeof SatisfactionRatingResponseSchema.infer

export const SatisfactionRatingsCountResponseSchema = type({
  'count?': type({
    'refreshed_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'value?': 'number.integer',
  }),
})

export type SatisfactionRatingsCountResponseSchema =
  typeof SatisfactionRatingsCountResponseSchema.infer

export const SatisfactionRatingsResponseSchema = type({
  'satisfaction_ratings?': type(SatisfactionRatingObjectSchema).array(),
})

export type SatisfactionRatingsResponseSchema = typeof SatisfactionRatingsResponseSchema.infer

export const SatisfactionReasonObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the reason was created'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the reason was deleted'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'raw_value?': type('string').describe(
    'The dynamic content placeholder, if present, or the current "value", if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'reason_code?': type('number.integer').describe(
    'An account-level code for referencing the reason. Custom reasons are assigned an auto-incrementing integer (non-system reason codes begin at 1000). See [Reason codes](#reason-codes)',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the reason was updated'),
  'url?': type('string').describe('API URL for the resource'),
  value: type('string').describe('Translated value of the reason in the account locale'),
})

export type SatisfactionReasonObjectSchema = typeof SatisfactionReasonObjectSchema.infer

export const SatisfactionReasonResponseSchema = type({
  'satisfaction_reason?': SatisfactionReasonObjectSchema,
})

export type SatisfactionReasonResponseSchema = typeof SatisfactionReasonResponseSchema.infer

export const SatisfactionReasonsResponseSchema = type({
  'satisfaction_reasons?': type(SatisfactionReasonObjectSchema).array(),
})

export type SatisfactionReasonsResponseSchema = typeof SatisfactionReasonsResponseSchema.infer

export const SavedSearchErrorSchema = type({
  'description?': type('string').describe('A human-readable explanation of the error'),
  'error?': type('string').describe('A short machine-readable error code'),
})

export type SavedSearchErrorSchema = typeof SavedSearchErrorSchema.infer

export const SavedSearchInputSchema = type({
  'filters?': type('string').describe(
    'A JSON-stringified array of filter field IDs to persist alongside the search. Optional.',
  ),
  name: type('string').describe(
    'The name given by the agent to the saved search. Must be 255 characters or less.',
  ),
  query: type('string').describe('The search query string. Must be 2000 characters or less.'),
  type: type("'ticket' | 'user' | 'organization' | 'side_conversation' | 'article'").describe(
    'The type of object the search applies to',
  ),
})

export type SavedSearchInputSchema = typeof SavedSearchInputSchema.infer

export const SavedSearchObjectSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the saved search was created'),
  'filters?': type('string').describe(
    'A JSON-stringified array of filter field IDs to persist alongside the search. Optional.',
  ),
  id: type('string').describe('Automatically assigned UUID when the saved search is created'),
  name: type('string').describe('The name given by the agent to the saved search'),
  query: type('string').describe('The search query string'),
  type: type("'ticket' | 'user' | 'organization' | 'side_conversation' | 'article'").describe(
    'The type of object the search applies to',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the saved search was last updated. Only present after an update.'),
})

export type SavedSearchObjectSchema = typeof SavedSearchObjectSchema.infer

export const SavedSearchResponseSchema = type({ 'saved_search?': SavedSearchObjectSchema })

export type SavedSearchResponseSchema = typeof SavedSearchResponseSchema.infer

export const SavedSearchValidationErrorSchema = type({
  'description?': type('string').describe('A human-readable explanation of the error'),
  'details?': type({
    '[string]': type(type({ 'description?': 'string', 'error?': 'string' })).array(),
  }).describe('Per-field validation errors, keyed by attribute name'),
  'error?': type('string').describe('A short machine-readable error code'),
})

export type SavedSearchValidationErrorSchema = typeof SavedSearchValidationErrorSchema.infer

export const SavedSearchesResponseSchema = type({
  'saved_searches?': type(SavedSearchObjectSchema).array(),
})

export type SavedSearchesResponseSchema = typeof SavedSearchesResponseSchema.infer

export const SdkAnonymousLoginRequestSchema = type({
  'client_id?': type('string').describe(
    'Identifies the OAuth/mobile client making the request. Can\nalternatively be supplied via the `Client-Identifier` request header,\nin which case this body parameter may be omitted.\n',
  ),
  'user?': type({
    'email?': type('string').describe('Email address used to look up or create the user.'),
    'external_id?': type('string').describe(
      'External ID used to look up or create the user. Takes priority over email and sdk_guid.',
    ),
    'name?': type('string').describe(
      'Display name for a newly created user. Defaults to "Mobile App User" when omitted.',
    ),
    'password?': type('string').describe(
      "Accepted by the controller's parameter allowlist but not used by this authentication strategy. Kept for backwards compatibility.",
    ),
    sdk_guid: type('string').describe(
      'Opaque identifier for the mobile SDK install. Required - requests\nwithout it are rejected before authentication is attempted. Used\nas a last-resort user lookup key if no match is found by external\nID or email, and recorded against the user going forward.\n',
    ),
  }).describe('Attributes used to find or create the end user.'),
}).describe(
  "Documented request payload for `POST /access/sdk/anonymous`, used to\nidentify or create the end user to authenticate as. The controller's\nparameter allowlist also accepts other general `/access` login parameters\n(e.g. `return_to`, `locale`); those are ignored by this authentication\nstrategy and omitted here.\n",
)

export type SdkAnonymousLoginRequestSchema = typeof SdkAnonymousLoginRequestSchema.infer

export const SdkAnonymousLoginResponseSchema = type({
  authentication: type({
    access_token: type('string').describe('OAuth access token issued for this mobile session.'),
    user_id: type('string').describe(
      'ID of the authenticated (or newly created) user, as a string.',
    ),
  }),
}).describe(
  'Successful anonymous mobile SDK authentication response. Unlike\n`/access/sdk/jwt`, this endpoint does not flatten the session details to\nthe top level - they are nested under `authentication`.\n',
)

export type SdkAnonymousLoginResponseSchema = typeof SdkAnonymousLoginResponseSchema.infer

export const SdkJwtLoginRequestSchema = type({
  'auth_origin?': 'string',
  'brand_id?': 'string',
  'challenge?': 'string',
  'client_id?': type('string').describe(
    'Identifies the OAuth/mobile client whose SDK JWT auth settings should be used\nto verify the token. Can alternatively be supplied via the `Client-Identifier`\nrequest header, in which case this body parameter may be omitted.\n',
  ),
  'error?': 'string',
  'error_description?': 'string',
  'flash_digest?': 'string',
  'force_unaltered_return_to?': 'string',
  'form_origin?': 'string',
  'locale?': 'string',
  'notice?': 'string',
  'profile?': 'string',
  'return_to?': type('string').describe(
    "Post-login redirect target. Not used by this strategy's response, kept for parity with other /access endpoints.",
  ),
  'return_to_on_failure?': 'string',
  'role?': 'string',
  'theme?': 'string',
  'use_ui_redirect?': 'boolean',
  'user?': type({
    'email?': type('string').describe(
      "Accepted by the controller's parameter allowlist but ignored by the SDK JWT authentication strategy. Kept for backwards compatibility.",
    ),
    'password?': type('string').describe(
      "Accepted by the controller's parameter allowlist but ignored by the SDK JWT authentication strategy. Kept for backwards compatibility.",
    ),
    'token?': type('string').describe('The mobile SDK user token. Required.'),
  }).describe(
    "Container for the SDK user token. `user.token` is the value forwarded as\n`user_token` to the account's mobile SDK JWT endpoint.\n",
  ),
  'utf8?': 'string',
}).describe(
  "Request parameters accepted by `POST /access/sdk/jwt`. This endpoint verifies a\nmobile SDK user via a server-side JWT exchange (`Zendesk::Auth::Warden::SdkJWTStrategy`) —\nit is not a client-supplied bearer JWT. The strategy calls out to the account's\nconfigured mobile SDK JWT endpoint (`sdk_auth_settings`) using a `user_token`\nto obtain and verify a signed JWT before authenticating the user.\n",
)

export type SdkJwtLoginRequestSchema = typeof SdkJwtLoginRequestSchema.infer

export const SdkJwtLoginResponseSchema = type({
  access_token: type('string').describe('OAuth access token issued for this mobile session.'),
  account_id: type('string').describe('ID of the account the user belongs to, as a string.'),
  'refresh_token?': type('string').describe(
    'Refresh token. Omitted entirely from the response when the mobile OAuth client does not support expiring tokens.',
  ),
  user_id: type('string').describe('ID of the authenticated user, as a string.'),
  user_role: type('string').describe('Downcased role of the authenticated user (e.g. end-user).'),
  username: type('string').describe('Email address of the authenticated end user.'),
}).describe('Successful mobile SDK JWT authentication response.\n')

export type SdkJwtLoginResponseSchema = typeof SdkJwtLoginResponseSchema.infer

export const SearchCountResponseSchema = type({ 'count?': 'number.integer' })

export type SearchCountResponseSchema = typeof SearchCountResponseSchema.infer

export const SearchResultObjectSchema = type({
  'created_at?': type('string').describe('When the resource was created'),
  'default?': type('boolean').describe('Flag to indicate whether this is the default resource'),
  'deleted?': type('boolean').describe('Flag to indicate whether or not resource has been deleted'),
  'description?': type('string').describe('The description of the resource'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the resource'),
  'name?': type('string').describe('The name of the resource'),
  'result_type?': type('string').describe('The type of the resource'),
  'updated_at?': type('string').describe('When the resource was last updated'),
  'url?': type('string').describe('The url of the resource'),
})

export type SearchResultObjectSchema = typeof SearchResultObjectSchema.infer

export const SearchExportResponseSchema = type({
  'facets?': type('string | null').describe('The facets corresponding to the search query'),
  'links?': type({
    'next?': type('string | null').describe('The url to the next entry via the cursor.'),
    'prev?': type('string | null').describe('The url to the previous entry via the cursor.'),
  }).describe('The links to the previous and next entries via the cursor ids in the metadata.'),
  'meta?': type({
    'after_cursor?': type('string | null').describe('The cursor id for the next object.'),
    'before_cursor?': type('string | null').describe('The cursor id for the previous object.'),
    'has_more?': type('boolean').describe(
      'Whether there are more items yet to be returned by the cursor.',
    ),
  }).describe('Metadata for the export query response.'),
  'results?': type(SearchResultObjectSchema)
    .array()
    .describe(
      'May consist of tickets, users, groups, or organizations, as specified by the `result_type` property in each result object',
    ),
})

export type SearchExportResponseSchema = typeof SearchExportResponseSchema.infer

export const SearchResponseSchema = type({
  'count?': type('number.integer').describe(
    'The number of resources returned by the query corresponding to this page of results in the paginated response',
  ),
  'facets?': type('string | null').describe('The facets corresponding to the search query'),
  'next_page?': type('string | null').describe('URL to the next page of results'),
  'previous_page?': type('string | null').describe('URL to the previous page of results'),
  'results?': type(SearchResultObjectSchema)
    .array()
    .describe(
      'May consist of tickets, users, groups, or organizations, as specified by the `result_type` property in each result object',
    ),
})

export type SearchResponseSchema = typeof SearchResponseSchema.infer

export const SecuritySettingsObjectSchema = type({
  'admins_can_set_user_passwords?': type('boolean').describe(
    'If administrators are allowed to set passwords for users. When disabled, administrators can only reset passwords',
  ),
  'agent_session_timeout?': type('number.integer').describe(
    'The period of inactivity in minutes, before a team member is automatically signed out',
  ),
  'assumable?': type('boolean').describe('If account assumption is enabled'),
  'assumable_account_type?': type('boolean').describe(
    'Indicates if an account is always assumable, based on account type (e.g. always true for a trial account)',
  ),
  'assumption_duration?': type("'off' | 'day' | 'week' | 'month' | 'year' | 'always'").describe(
    'Describes how long the account can be assumed',
  ),
  'assumption_expiration?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time when assumption option expires'),
  'authentication?': type({
    'agent?': type(RoleAuthenticationObjectSchema).and(
      type({
        'office_365_allowed_tids?': 'string',
        'office_365_enforce_tid?': 'boolean',
        'password?': type({
          'disallow_local_part_from_email?': 'boolean',
          'failed_attempts_allowed?': 'number.integer',
          'is_available?': 'boolean',
          'max_sequence?': 'number.integer | null',
          'password_complexity?': 'number.integer',
          'password_duration?': 'number.integer | null',
          'password_history_length?': type('number.integer | null').describe(
            'Number of most recently recorded passwords to reject, including the current password. Supports 3–8, or 3–20 with auth_extended_password_history enabled. A saved higher value remains supported when the flag is disabled. Null means history checking is disabled.',
          ),
          'password_in_mixed_case?': type('boolean').describe(
            'If must include letters in mixed case',
          ),
          'password_length?': 'number.integer',
        }),
        'remote_bypass?': 'number.integer',
      }),
    ),
    'end_user?': type(RoleAuthenticationObjectSchema).and(type({ 'facebook_login?': 'boolean' })),
  }).describe('Describes how users authenticate. See [Authentication](#authentication)'),
  'csp_blocking_enabled?': type('boolean').describe(
    'If Content Security Policy blocking is enabled',
  ),
  'email_agent_when_sensitive_fields_changed?': type('boolean').describe(
    'If a notification is sent on password change for admins, agents and end users',
  ),
  'end_user_session_timeout?': type('number.integer').describe(
    'The period of inactivity in minutes, before an end user is automatically signed out',
  ),
  'ip?': type({
    'enable_agent_ip_restrictions?': 'boolean',
    'ip_ranges?': 'string',
    'ip_restriction_enabled?': 'boolean',
  }).describe('Describes IP addresses restrictions. See [IP Restrictions](#ip-restrictions)'),
  'maximum_session_duration?': type('number.integer').describe(
    'The maximum session duration, which is the maximum amount of time in minutes a team member can stay signed in. The session will expire after this duration or the inactivity timeout',
  ),
  'maximum_session_duration_enabled?': type('boolean').describe(
    'If maximum session duration for team members is enabled',
  ),
  'mobile_app_access?': type('boolean').describe(
    'If admins and agents can use the Zendesk Support mobile app',
  ),
  'mobile_app_session_timeout?': type('number.integer').describe(
    'The period of inactivity in minutes, before a mobile app user gets signed out',
  ),
  'two_factor_last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the two-factor authentication setting was last updated'),
})

export type SecuritySettingsObjectSchema = typeof SecuritySettingsObjectSchema.infer

export const SecuritySettingsResponseSchema = type({
  'security_settings?': SecuritySettingsObjectSchema,
})

export type SecuritySettingsResponseSchema = typeof SecuritySettingsResponseSchema.infer

export const ServiceConnectionResponseSchema = type({
  service_connection: type({
    payload: type({
      account_url: type('string.url').describe('URL for the account billing subscription page.'),
      currency_id: type('number.integer').describe(
        'Currency identifier for the account subscription.',
      ),
      master_account_id: type('number.integer').describe('Account ID for the billing context.'),
      user_id: type('number.integer').describe('User ID for the admin creating the connection.'),
      '+': 'reject',
    }),
    token: type('string').describe('Signed JWT passed to billing service.'),
    url: type('string.url').describe('Signed billing service URL.'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ServiceConnectionResponseSchema = typeof ServiceConnectionResponseSchema.infer

export const SessionObjectSchema = type({
  'authenticated_at?': type('string | null').describe('When the session was created'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the session is created'),
  'last_seen_at?': type('string | null').describe(
    'The last approximate time this session was seen. This does not update on every request.',
  ),
  'url?': type('string | null').describe('The API URL of this session'),
  'user_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The id of the user'),
})

export type SessionObjectSchema = typeof SessionObjectSchema.infer

export const SessionResponseSchema = type({ 'session?': type(SessionObjectSchema).array() })

export type SessionResponseSchema = typeof SessionResponseSchema.infer

export const SessionsResponseSchema = type({ 'sessions?': type(SessionObjectSchema).array() })

export type SessionsResponseSchema = typeof SessionsResponseSchema.infer

export const SettingsObjectSchema = type({
  'channels?': type({
    'email_channel?': 'boolean',
    'msteams_channel?': 'boolean',
    'slack_channel?': 'boolean',
    'tickets_channel?': 'boolean',
    '+': 'reject',
  }),
  'child_tickets?': type({
    'copy_followers_options?': CopyOptionsSchema,
    'copy_recipient?': 'boolean',
    'copy_requester_options?': CopyOptionsSchema,
    'copy_tags_options?': CopyOptionsSchema,
    'copy_ticket_form_options?': CopyOptionsSchema,
    'include_internal_replies?': 'boolean',
    'reply_type?': "'public' | 'internal' | 'ticket'",
    'sync_status?': 'boolean',
    '+': 'reject',
  }),
  'composer?': type({ 'show_in_context_panel?': 'boolean', '+': 'reject' }),
  'context_panel?': type({ 'show_thread_count?': 'boolean', '+': 'reject' }),
  'email?': type({ 'exclude_end_user_recipients?': 'boolean', '+': 'reject' }),
  'ms_teams?': type({ 'dynamic_tenant_subdomain?': 'boolean', '+': 'reject' }),
  'signature?': type({
    'show_signature?': 'boolean',
    'use_brand_signature?': 'boolean',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type SettingsObjectSchema = typeof SettingsObjectSchema.infer

export const SettingsRequestSchema = type({ settings: SettingsObjectSchema, '+': 'reject' })

export type SettingsRequestSchema = typeof SettingsRequestSchema.infer

export const SettingsResponseSchema = type({ settings: SettingsObjectSchema, '+': 'reject' })

export type SettingsResponseSchema = typeof SettingsResponseSchema.infer

export const SharingAgreementCreateInputSchema = type({
  'allows_public_comments?': type('boolean').describe(
    'Whether the remote account may add public comments to the shared ticket and keep its status in\nsync. When `false`, public comments arriving from the remote account are **discarded** rather\nthan imported — they are not stored as private comments — and ticket status is neither sent to\nnor accepted from the remote account. Even when `true`, an account setting can separately\nsuppress a remote request to close the ticket. Defaults to `false` when omitted. Like\n`sync_tags`, this value is only communicated to the remote account with the initial invitation\nand cannot be changed later through the API.\n',
  ),
  remote_subdomain: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The subdomain of the Zendesk account you want to share tickets with. The account must already\nexist — an unrecognized or blank subdomain is rejected, as is your own subdomain. This is the\nonly way to identify the remote party through this endpoint, so agreements created here are\nalways Zendesk-to-Zendesk and always outbound; agreements with Jira or another third party can\nonly be created in the admin interface. The new agreement is created with `status` `pending`\nand an invitation is sent to the remote account, which must accept it before tickets can be\nshared.\n',
    ),
  'sync_custom_fields?': type('boolean').describe(
    'Whether custom field values are copied between the local ticket and its shared copy on the\nremote account. Fields are matched by title, so a value is only applied on either side if a\nticket field with the same title exists there. Defaults to `false` when omitted. Like\n`sync_tags`, this value is only communicated to the remote account with the initial invitation\nand cannot be changed later through the API.\n',
  ),
  'sync_tags?': type('boolean').describe(
    'Whether tags are copied between the local ticket and its shared copy on the remote account.\nDefaults to `false` when omitted. This value is only communicated to the remote account with\nthe initial invitation, so it cannot be changed later through the API — only `status` is\nupdatable.\n',
  ),
}).describe('The writable attributes accepted when creating a sharing agreement.')

export type SharingAgreementCreateInputSchema = typeof SharingAgreementCreateInputSchema.infer

export const SharingAgreementCreateRequestSchema = type({
  sharing_agreement: SharingAgreementCreateInputSchema,
})

export type SharingAgreementCreateRequestSchema = typeof SharingAgreementCreateRequestSchema.infer

export const SharingAgreementObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the record was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'name?': type('string').describe('Name of this sharing agreement'),
  'partner_name?': type('string | null').describe('Can be one of the following: "jira", null'),
  'remote_subdomain?': type('string').describe(
    'Subdomain of the remote account or null if not associated with an account',
  ),
  'status?': type('string').describe(
    'Can be one of the following: "accepted", "declined", "pending", "inactive", "failed", "ssl_error", "configuration_error"',
  ),
  'type?': type('string').describe('Can be one of the following: "inbound", "outbound"'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the record was updated'),
  'url?': type('string').describe('URL of the sharing agreement record'),
})

export type SharingAgreementObjectSchema = typeof SharingAgreementObjectSchema.infer

export const SharingAgreementResponseSchema = type({
  'sharing_agreement?': SharingAgreementObjectSchema,
})

export type SharingAgreementResponseSchema = typeof SharingAgreementResponseSchema.infer

export const SharingAgreementUpdateInputSchema = type({
  'status?': type(
    "'pending' | 'accepted' | 'declined' | 'inactive' | 'failed' | 'ssl_error' | 'configuration_error' | '' | null",
  ).describe(
    'The state of the agreement. Use `accepted` to accept an invitation you have received, `declined`\nto reject or cancel one, `inactive` to suspend an accepted agreement without deleting it, and\n`accepted` again to resume a suspended one. A request that actually changes the status sends the\nnew state to the account on the other side of the agreement, unless the new status is\n`ssl_error`; a request that leaves the status as it was sends nothing. Moving to `inactive`,\n`failed`, `ssl_error` or `configuration_error` also emails every administrator on your account;\nthe other statuses do not.\n\nThree transitions are rejected. Moving back to `accepted` is rejected unless Zendesk recorded\nyour own account as the one that suspended the agreement, which it does only for an `accepted`\nto `inactive` change made on your side — so an agreement the *other* account suspended cannot be\nresumed from here. Moving to `pending` or `accepted` is rejected while you hold another accepted\nagreement with the same remote URL in the same direction. Moving to anything other than\n`inactive` or `declined` is rejected when the agreement\'s remote URL has come to point back at\nyour own account, which can happen after a subdomain change.\n\n`failed`, `ssl_error` and `configuration_error` describe communication problems and are normally\nset by Zendesk rather than by a client, but they are accepted here.\n\nNote that `declined` set through this endpoint marks the agreement declined without deleting it\nor its shared tickets — use the delete endpoint for that.\n\nA blank value is accepted and leaves the status unchanged. `null` and an empty string are both\nlisted in the enum for that reason; a whitespace-only string such as `" "` behaves the same way\nbut cannot be enumerated. Omitting the property has the same effect. An unrecognized status name\nis rejected.\n',
  ),
}).describe(
  'The writable attributes accepted when updating a sharing agreement. Only `status` can be changed;\nthe sharing options chosen when the agreement was created are fixed for its lifetime. Sending an\nempty object is accepted and changes nothing, though the agreement is re-validated on every request,\nso the rejections described under `status` can apply even to a request that changes nothing.\n',
)

export type SharingAgreementUpdateInputSchema = typeof SharingAgreementUpdateInputSchema.infer

export const SharingAgreementUpdateRequestSchema = type({
  sharing_agreement: SharingAgreementUpdateInputSchema,
})

export type SharingAgreementUpdateRequestSchema = typeof SharingAgreementUpdateRequestSchema.infer

export const SharingAgreementsResponseSchema = type({
  'sharing_agreements?': type(SharingAgreementObjectSchema).array(),
})

export type SharingAgreementsResponseSchema = typeof SharingAgreementsResponseSchema.infer

export const SkillBasedRoutingAgentSearchObjectSchema = type({
  'agent_skill_priority?': type("'NORMAL' | 'HIGH'").describe(
    'The priority level of the agent for this skill (only present if set and has_attribute_value is true)',
  ),
  'has_attribute_value?': type('boolean').describe(
    'Whether the agent has the specified attribute value (skill)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The agent's user ID"),
  'name?': type('string').describe("The agent's name"),
  'photo?': type('unknown | null').describe("The agent's profile picture"),
})

export type SkillBasedRoutingAgentSearchObjectSchema =
  typeof SkillBasedRoutingAgentSearchObjectSchema.infer

export const SkillBasedRoutingAgentSearchResponseSchema = type({
  'users?': type(SkillBasedRoutingAgentSearchObjectSchema).array(),
})

export type SkillBasedRoutingAgentSearchResponseSchema =
  typeof SkillBasedRoutingAgentSearchResponseSchema.infer

export const SkillBasedRoutingAgentSkillPriorityRequestSchema = type({
  agents_priority: type(
    type(
      type({
        agent_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe("The agent's user ID"),
        agent_skill_priority: type("'NORMAL' | 'HIGH'").describe(
          'The priority level to assign to the agent for this skill',
        ),
      }),
    ).array(),
  ).and(type('1 <= unknown[] <= 1000')),
})

export type SkillBasedRoutingAgentSkillPriorityRequestSchema =
  typeof SkillBasedRoutingAgentSkillPriorityRequestSchema.infer

export const SkillBasedRoutingAttributeDefinitionsSchema = type({
  'definitions?': type({
    'conditions_all?': type(type({ 'subject?': 'string', 'title?': 'string' })).array(),
    'conditions_any?': type(type({ 'subject?': 'string', 'title?': 'string' })).array(),
  }),
})

export type SkillBasedRoutingAttributeDefinitionsSchema =
  typeof SkillBasedRoutingAttributeDefinitionsSchema.infer

export const SkillBasedRoutingAttributeObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was created'),
  'id?': type('string').describe('Automatically assigned when an attribute is created'),
  name: type('string').describe('The name of the attribute'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was last updated'),
  'url?': type('string').describe('URL of the attribute'),
})

export type SkillBasedRoutingAttributeObjectSchema =
  typeof SkillBasedRoutingAttributeObjectSchema.infer

export const SkillBasedRoutingAttributeResponseSchema = type({
  'attribute?': SkillBasedRoutingAttributeObjectSchema,
})

export type SkillBasedRoutingAttributeResponseSchema =
  typeof SkillBasedRoutingAttributeResponseSchema.infer

export const SkillBasedRoutingAttributeValueIdsRequestSchema = type({
  'attribute_value_ids?': type('string[] | null').describe(
    'The ids of the attribute values to assign. Each id must be a valid UUID. Sending `null`,\n`[]`, or omitting this field entirely clears every attribute value\ncurrently assigned. There is no way to leave the existing set unchanged while calling this endpoint\n',
  ),
}).describe(
  'Replaces the full set of attribute values (skills) assigned to the ticket. Ids that are valid UUIDs but\nunknown or deleted are ignored. Every id that resolves is added if missing and kept if already present,\nand every existing attribute value not named here is removed. A malformed id causes a 422 response\n',
)

export type SkillBasedRoutingAttributeValueIdsRequestSchema =
  typeof SkillBasedRoutingAttributeValueIdsRequestSchema.infer

export const SkillBasedRoutingAttributeValueResponseSchema = type({
  'attribute_value?': SkillBasedRoutingAttributeValueObjectSchema,
})

export type SkillBasedRoutingAttributeValueResponseSchema =
  typeof SkillBasedRoutingAttributeValueResponseSchema.infer

export const SkillBasedRoutingAttributeValueWithoutPriorityObjectSchema = type({
  'attribute_id?': type('string').describe('Id of the associated attribute'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was created'),
  'id?': type('string').describe('Automatically assigned when an attribute value is created'),
  'name?': type('string').describe('The name of the attribute value'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this record was last updated'),
  'url?': type('string').describe('URL of the attribute value'),
})

export type SkillBasedRoutingAttributeValueWithoutPriorityObjectSchema =
  typeof SkillBasedRoutingAttributeValueWithoutPriorityObjectSchema.infer

export const SkillBasedRoutingAttributeValuesErrorSchema = type({
  'error?': type({ 'message?': 'string', 'title?': 'string' }),
})

export type SkillBasedRoutingAttributeValuesErrorSchema =
  typeof SkillBasedRoutingAttributeValuesErrorSchema.infer

export const SkillBasedRoutingAttributeValuesResponseSchema = type({
  'attribute_values?': type(SkillBasedRoutingAttributeValueObjectSchema).array(),
})

export type SkillBasedRoutingAttributeValuesResponseSchema =
  typeof SkillBasedRoutingAttributeValuesResponseSchema.infer

export const SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema = type({
  'attribute_values?': type(SkillBasedRoutingAttributeValueWithoutPriorityObjectSchema).array(),
})

export type SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema =
  typeof SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema.infer

export const SkillBasedRoutingAttributesResponseSchema = type({
  'attributes?': type(SkillBasedRoutingAttributeObjectSchema).array(),
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
})

export type SkillBasedRoutingAttributesResponseSchema =
  typeof SkillBasedRoutingAttributesResponseSchema.infer

export const SkillBasedRoutingSmallAgentObjectSchema = type({
  'agent_skill_priority?': type("'NORMAL' | 'HIGH'").describe(
    'The priority level of the agent for this skill (only present if set)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The agent's user ID"),
  'name?': type('string').describe("The agent's name"),
  'photo?': type('unknown | null').describe("The agent's profile picture"),
})

export type SkillBasedRoutingSmallAgentObjectSchema =
  typeof SkillBasedRoutingSmallAgentObjectSchema.infer

export const SkillBasedRoutingSmallAgentsResponseSchema = type({
  'users?': type(SkillBasedRoutingSmallAgentObjectSchema).array(),
})

export type SkillBasedRoutingSmallAgentsResponseSchema =
  typeof SkillBasedRoutingSmallAgentsResponseSchema.infer

export const SkillBasedRoutingTicketFulfilledResponseSchema = type({
  'fulfilled_ticket_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type SkillBasedRoutingTicketFulfilledResponseSchema =
  typeof SkillBasedRoutingTicketFulfilledResponseSchema.infer

export const SubticketCreateRequestSchema = type({
  subticket: type({
    'assignee_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The id of the assignee'),
    comment: type({
      body: type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The first comment body'),
      'public?': type('boolean').describe(
        'Whether the first comment is public. Defaults to false.',
      ),
    }),
    'requester_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The id of the requester. Defaults to the current user when omitted.'),
    'status?': type("'new' | 'open' | 'pending' | 'hold'").describe(
      'The initial status of the subticket. Supported values are new, open, pending, and hold.',
    ),
    subject: type('string').describe('The subject of the subticket'),
  }),
})

export type SubticketCreateRequestSchema = typeof SubticketCreateRequestSchema.infer

export const TaskObjectLinkUserObjectSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the user'),
  'name?': type('string').describe('The name of the user'),
})

export type TaskObjectLinkUserObjectSchema = typeof TaskObjectLinkUserObjectSchema.infer

export const TaskObjectLinkObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the link was created'),
  'created_by?': TaskObjectLinkUserObjectSchema,
  'id?': type('string').describe('The id of the task object link'),
  'linked_object_status?': type('string | null').describe(
    'The linked ticket status. The value is null when the linked ticket is private.',
  ),
  'nice_id?': type('number.integer | null').describe(
    'The linked ticket id. The value is null when the linked ticket is private.',
  ),
  'object_type?': type("'Ticket'").describe('The linked object type'),
  'private?': type('boolean').describe('Whether the linked ticket is private to the requester'),
  'task_item_instance_id?': type('string').describe('The id of the linked task item'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the link was last updated'),
  'updated_by?': TaskObjectLinkUserObjectSchema,
})

export type TaskObjectLinkObjectSchema = typeof TaskObjectLinkObjectSchema.infer

export const SubticketCreateResponseSchema = type({
  'subticket?': type({ 'id?': type('number.integer').describe('The id of the created subticket') }),
  'task_object_link?': TaskObjectLinkObjectSchema,
})

export type SubticketCreateResponseSchema = typeof SubticketCreateResponseSchema.infer

export const SupportAddressObjectSchema = type({
  'brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the [brand](/api-reference/ticketing/account-configuration/brands/)'),
  'cname_status?': type("'unknown' | 'verified' | 'failed'").describe(
    '**Deprecated.** This field is no longer in use. Existing support addresses will return their previously stored value. New support addresses will return `"unknown"`.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the address was created'),
  'default?': type('boolean').describe(
    "Whether the address is the account's default support address",
  ),
  'dns_results?': type("'verified' | 'failed'").describe(
    'Verification statuses for the domain and CNAME records. Possible types: "verified", "failed"',
  ),
  'domain_verification_code?': type('string').describe(
    'Verification string to be added as a TXT record to the domain. Possible types: string or null.',
  ),
  'domain_verification_status?': type("'unknown' | 'verified' | 'failed'").describe(
    'Whether the domain verification record is valid. Possible values: "unknown", "verified", "failed"',
  ),
  email: type('string').describe(
    "The email address. You can't change the email address of an existing support address.",
  ),
  'forwarding_status?': type("'unknown' | 'waiting' | 'verified' | 'failed'").describe(
    'Status of email forwarding. Possible values: "unknown", "waiting", "verified", or "failed"',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'name?': type('string').describe('The name for the address'),
  'spf_status?': type("'unknown' | 'verified' | 'failed'").describe(
    'Whether the SPF record is set up correctly. Possible values: "unknown", "verified", "failed"',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the address was updated'),
})

export type SupportAddressObjectSchema = typeof SupportAddressObjectSchema.infer

export const SupportAddressResponseSchema = type({
  'recipient_address?': SupportAddressObjectSchema,
})

export type SupportAddressResponseSchema = typeof SupportAddressResponseSchema.infer

export const SupportAddressesResponseSchema = type({
  'recipient_addresses?': type(SupportAddressObjectSchema).array(),
})

export type SupportAddressesResponseSchema = typeof SupportAddressesResponseSchema.infer

export const SupportGroupPropertiesResponseSchema = type({
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account ID'),
  'account_name?': type('string').describe('The account name'),
  'company_size?': type('string').describe('The company size'),
  'has_active_suite?': type('boolean').describe(
    'Whether the account has an active suite subscription',
  ),
  'language?': type('string').describe('The account language'),
  'locale_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The locale ID'),
  'signup_source?': type('string').describe('The signup source'),
  'subdomain?': type('string').describe('The account subdomain'),
})

export type SupportGroupPropertiesResponseSchema = typeof SupportGroupPropertiesResponseSchema.infer

export const SuspendedByActorObjectSchema = type({
  'id?': type('string').describe(
    "The actor's unique identifier. A numeric user id (as a string) for agents, or a ZRN unique ID for system actors.",
  ),
  'zrn_type?': type("'agent' | 'messaging_trigger'").describe(
    'The type of actor that created or updated the suspension.',
  ),
}).describe(
  'The actor that created or last updated the suspension. Present for both human agents and system actors (for example, the messaging trigger subsystem). Empty (`{}`) when the suspension has no recorded actor.',
)

export type SuspendedByActorObjectSchema = typeof SuspendedByActorObjectSchema.infer

export const SuspendedByAgentSummaryObjectSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type SuspendedByAgentSummaryObjectSchema = typeof SuspendedByAgentSummaryObjectSchema.infer

export const SuspendedTicketObjectSchema = type({
  'attachments?': type(type(AttachmentObjectSchema).array())
    .or('null')
    .describe(
      'The attachments, if any associated to this suspended ticket. See [Attachments](/api-reference/ticketing/tickets/ticket-attachments/)',
    ),
  'author?': AuthorObjectSchema.describe('The author id (if available), name and email'),
  'brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the brand this ticket is associated with. Only applicable for Enterprise accounts',
    ),
  'cause?': type('string').describe('Why the ticket was suspended'),
  'cause_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the cause'),
  'content?': type('string').describe('The content that was flagged'),
  'content_html?': type('string').describe(
    'Sanitized HTML content when the suspended ticket was created from rich content. Omitted for plain-text suspended tickets.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ticket ID this suspended email is associated with, if available'),
  'error_messages?': type(type(type({})).array())
    .or('null')
    .describe('The error messages if any associated to this suspended ticket'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned'),
  'message_id?': type('string').describe('The ID of the email, if available'),
  'recipient?': type('string').describe('The original recipient e-mail address of the ticket'),
  'subject?': type('string').describe('The value of the subject field for this ticket'),
  'ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ticket ID this suspended email is associated with, if available'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the ticket was assigned'),
  'url?': type('string').describe('The API url of this ticket'),
  'via?': ViaObjectSchema,
})

export type SuspendedTicketObjectSchema = typeof SuspendedTicketObjectSchema.infer

export const SuspendedTicketResponseSchema = type({
  'suspended_ticket?': SuspendedTicketObjectSchema,
})

export type SuspendedTicketResponseSchema = typeof SuspendedTicketResponseSchema.infer

export const SuspendedTicketsAttachmentsResponseSchema = type({
  'upload?': type({
    'attachments?': type(AttachmentObjectSchema).array(),
    'token?': type('string').describe('Token for subsequent request'),
  }),
})

export type SuspendedTicketsAttachmentsResponseSchema =
  typeof SuspendedTicketsAttachmentsResponseSchema.infer

export const SuspendedTicketsExportResponseSchema = type({
  'export?': type({ 'status?': 'string', 'view_id?': 'string' }),
})

export type SuspendedTicketsExportResponseSchema = typeof SuspendedTicketsExportResponseSchema.infer

export const SuspendedTicketsResponseSchema = type({
  'suspended_tickets?': type(SuspendedTicketObjectSchema).array(),
})

export type SuspendedTicketsResponseSchema = typeof SuspendedTicketsResponseSchema.infer

export const SuspendedUserSummaryObjectSchema = type({
  'email?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type SuspendedUserSummaryObjectSchema = typeof SuspendedUserSummaryObjectSchema.infer

export const SuspensionCreateRequestSchema = type({
  suspension: type({
    'additional_comments?': 'string',
    'reason?':
      "'abusive_language' | 'uncooperative' | 'impersonating_others' | 'extended_leave' | 'parental_time_off' | 'sabbatical' | 'other_reason'",
    'suspended_by_actor_zrn?': type('string').describe(
      "The Zendesk resource name (ZRN) of the system actor creating the suspension, such as the messaging trigger subsystem. Only usable by system users; agents don't set this.",
    ),
    'suspended_channels?': type(type("'all' | 'messaging'").array())
      .and(type('unknown[] == 1'))
      .describe(
        'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
      ),
  }),
})

export type SuspensionCreateRequestSchema = typeof SuspensionCreateRequestSchema.infer

export const SuspensionObjectSchema = type({
  'additional_comments?': 'string | null',
  'id?': type('string').describe('Automatically assigned when the suspension is created'),
  'reason?': type(
    "'abusive_language' | 'uncooperative' | 'impersonating_others' | 'extended_leave' | 'parental_time_off' | 'sabbatical' | 'other_reason' | null",
  ).describe('Not required on create/update; `null` when omitted.'),
  'suspended_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'suspended_by?': SuspendedByAgentSummaryObjectSchema.describe(
    'The agent who created the suspension. Empty (`{}`) when the suspension was created internally by Zendesk, not by an agent.',
  ),
  'suspended_by_actor?': SuspendedByActorObjectSchema,
  'suspended_channels?': type(type("'all' | 'messaging'").array())
    .and(type('unknown[] == 1'))
    .describe(
      'Only present when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
    ),
  'suspended_user?': SuspendedUserSummaryObjectSchema,
})

export type SuspensionObjectSchema = typeof SuspensionObjectSchema.infer

export const SuspensionResponseSchema = type({ suspension: SuspensionObjectSchema })

export type SuspensionResponseSchema = typeof SuspensionResponseSchema.infer

export const SuspensionUpdateRequestSchema = type({
  suspension: type({
    'additional_comments?': 'string',
    'reason?':
      "'abusive_language' | 'uncooperative' | 'impersonating_others' | 'extended_leave' | 'parental_time_off' | 'sabbatical' | 'other_reason'",
    'suspended_channels?': type(type("'all' | 'messaging'").array())
      .and(type('unknown[] == 1'))
      .describe(
        'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
      ),
  }),
})

export type SuspensionUpdateRequestSchema = typeof SuspensionUpdateRequestSchema.infer

export const SystemFieldOptionObjectSchema = type({
  'name?': type('string').describe('Name of the system field option'),
  'value?': type('string').describe('Value of the system field option'),
})

export type SystemFieldOptionObjectSchema = typeof SystemFieldOptionObjectSchema.infer

export const TagCountObjectSchema = type({
  'refreshed_at?': type('string').describe('The time that the count value was last refreshed'),
  'value?': type('number.integer').describe('The count of tags created in the last 24 hours'),
})

export type TagCountObjectSchema = typeof TagCountObjectSchema.infer

export const TagCountResponseSchema = type({ 'count?': TagCountObjectSchema })

export type TagCountResponseSchema = typeof TagCountResponseSchema.infer

export const TagListTagObjectSchema = type({
  'count?': type('number.integer').describe('The number of tags'),
  'name?': type('string').describe('A name for the tag'),
})

export type TagListTagObjectSchema = typeof TagListTagObjectSchema.infer

export const TagUrlObjectSchema = type({
  'url?': type('string').describe('The url associated to the api request'),
})

export type TagUrlObjectSchema = typeof TagUrlObjectSchema.infer

export const TagsAddRequestSchema = type({
  'safe_update?': type('boolean | null').describe(
    'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
  ),
  'tags?': type('string[] | null | string').describe(
    'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
  ),
  'updated_stamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
    ),
  'via?': type(
    type({
      'author_zrn?': type('string | null').describe(
        'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
      ),
      'channel?': type('string | null').describe(
        'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
      ),
    }),
  )
    .or('null')
    .describe(
      'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
    ),
})

export type TagsAddRequestSchema = typeof TagsAddRequestSchema.infer

export const TagsByObjectIdResponseSchema = type({
  tags: type('string[]').describe('An array of strings'),
})

export type TagsByObjectIdResponseSchema = typeof TagsByObjectIdResponseSchema.infer

export const TagsRequestSchema = type({
  'tags?': type('string[] | null | string').describe(
    'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
  ),
})

export type TagsRequestSchema = typeof TagsRequestSchema.infer

export const TagsResponseSchema = type({
  'count?': type('number.integer').describe('The number of pages'),
  'next_page?': type('string | null').describe('The url of the previous page'),
  'previous_page?': type('string | null').describe('The url of the next page'),
  'tags?': type(TagListTagObjectSchema).array(),
})

export type TagsResponseSchema = typeof TagsResponseSchema.infer

export const TargetBasecampSchema = type({
  'message_id?': type('string').describe('Can be filled if it is a "message" resource'),
  'password?': type('string').describe(
    'The 37Signals password for the Basecamp account (only writable)',
  ),
  project_id: type('string').describe(
    'The ID of the project in Basecamp where updates should be pushed',
  ),
  resource: type('string').describe('"todo" or "message"'),
  target_url: type('string').describe(
    'The URL of your Basecamp account, including protocol and path',
  ),
  'todo_list_id?': type('string').describe('Can be filled if it is a "todo" resource'),
  token: type('string').describe(
    'Get the API token from My info > Show your tokens > Token for feed readers or the Basecamp API in your Basecamp account',
  ),
  'username?': type('string').describe(
    'The 37Signals username of the account you use to log in to Basecamp',
  ),
})

export type TargetBasecampSchema = typeof TargetBasecampSchema.infer

export const TargetCampfireSchema = type({
  'preserve_format?': 'boolean',
  room: 'string',
  'ssl?': 'boolean',
  subdomain: 'string',
  token: 'string',
})

export type TargetCampfireSchema = typeof TargetCampfireSchema.infer

export const TargetClickatellSchema = type({
  api_id: 'string',
  'attribute?': type('string').describe('Read-only'),
  'from?': 'string',
  'method?': type('string').describe('Read-only'),
  password: type('string').describe('only writable'),
  'target_url?': type('string').describe('Read-only'),
  to: 'string',
  'us_small_business_account?': 'string',
  username: 'string',
})

export type TargetClickatellSchema = typeof TargetClickatellSchema.infer

export const TargetCommonFieldsSchema = type({
  'active?': type('boolean').describe('Whether or not the target is activated'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the target was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  title: type('string').describe('A name for the target'),
  type: type('string').describe(
    'A pre-defined target, such as "basecamp_target". See the additional attributes for the type that follow',
  ),
})

export type TargetCommonFieldsSchema = typeof TargetCommonFieldsSchema.infer

export const TargetEmailSchema = type({ email: 'string', subject: 'string' })

export type TargetEmailSchema = typeof TargetEmailSchema.infer

export const TargetFailureObjectSchema = type({
  'consecutive_failure_count?': type('number.integer').describe(
    'Number of times the target failed consecutively',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time of the failure'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the target failure'),
  'raw_request?': type('string').describe('The raw message of the target request'),
  'raw_response?': type('string').describe('The raw response of the failure'),
  'status_code?': type('number.integer').describe('HTTP status code of the target failure'),
  'target_name?': type('string').describe('Name of the target failure'),
  'url?': type('string').describe('The API url of the failure record'),
})

export type TargetFailureObjectSchema = typeof TargetFailureObjectSchema.infer

export const TargetFailureResponseSchema = type({ 'target_failure?': TargetFailureObjectSchema })

export type TargetFailureResponseSchema = typeof TargetFailureResponseSchema.infer

export const TargetFailuresResponseSchema = type({
  'target_failures?': type(TargetFailureObjectSchema).array(),
})

export type TargetFailuresResponseSchema = typeof TargetFailuresResponseSchema.infer

export const TargetFlowdockSchema = type({ api_token: 'string' })

export type TargetFlowdockSchema = typeof TargetFlowdockSchema.infer

export const TargetGetSatisfactionSchema = type({
  account_name: 'string',
  email: 'string',
  password: type('string').describe('only writable'),
  'target_url?': 'string',
})

export type TargetGetSatisfactionSchema = typeof TargetGetSatisfactionSchema.infer

export const TargetHTTPSchema = type({
  content_type: type('string').describe(
    '"application/json", "application/xml", or "application/x-www-form-urlencoded"',
  ),
  method: type('string').describe('"get", "patch", "put", "post", or "delete"'),
  'password?': type('string').describe('only writable'),
  target_url: 'string',
  'username?': 'string',
})

export type TargetHTTPSchema = typeof TargetHTTPSchema.infer

export const TargetJiraSchema = type({
  password: type('string').describe('only writable'),
  target_url: 'string',
  username: 'string',
})

export type TargetJiraSchema = typeof TargetJiraSchema.infer

export const TargetPivotalSchema = type({
  'owner_by?': 'string',
  project_id: 'string',
  'requested_by?': 'string',
  'story_labels?': 'string',
  story_title: 'string',
  story_type: 'string',
  token: 'string',
})

export type TargetPivotalSchema = typeof TargetPivotalSchema.infer

export const TargetTwitterSchema = type({
  'secret?': type('string').describe('only writable'),
  'token?': 'string',
})

export type TargetTwitterSchema = typeof TargetTwitterSchema.infer

export const TargetURLSchema = type({
  attribute: 'string',
  'method?': type('string').describe('"get"'),
  'password?': type('string').describe('only writable'),
  target_url: 'string',
  'username?': 'string',
})

export type TargetURLSchema = typeof TargetURLSchema.infer

export const TargetYammerSchema = type({ 'group_id?': 'string', 'token?': 'string' })

export type TargetYammerSchema = typeof TargetYammerSchema.infer

export const TargetObjectSchema = type(TargetCommonFieldsSchema).and(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(TargetBasecampSchema).or(TargetCampfireSchema)).or(
                      TargetClickatellSchema,
                    ),
                  ).or(TargetEmailSchema),
                ).or(TargetFlowdockSchema),
              ).or(TargetGetSatisfactionSchema),
            ).or(TargetJiraSchema),
          ).or(TargetPivotalSchema),
        ).or(TargetTwitterSchema),
      ).or(TargetURLSchema),
    ).or(TargetHTTPSchema),
  ).or(TargetYammerSchema),
)

export type TargetObjectSchema = typeof TargetObjectSchema.infer

export const TargetResponseSchema = type({ 'target?': TargetObjectSchema })

export type TargetResponseSchema = typeof TargetResponseSchema.infer

export const TargetsResponseSchema = type({ 'targets?': type(TargetObjectSchema).array() })

export type TargetsResponseSchema = typeof TargetsResponseSchema.infer

export const TaskItemCreateRequestSchema = type({
  'task_item?': type({
    'description?': type('string').describe('The description of the task item'),
    name: type('string').describe('The name of the task item'),
  }),
})

export type TaskItemCreateRequestSchema = typeof TaskItemCreateRequestSchema.infer

export const TaskItemInstanceObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task item was created'),
  'description?': type('string').describe('The description of the task item'),
  'id?': type('string').describe('Automatically assigned when the task item is created'),
  'is_completed?': type('boolean').describe('Whether the task item has been completed'),
  'is_custom?': type('boolean').describe(
    'Whether the task item was created directly on the task list without a template. Auto-set by the server; not writable.',
  ),
  name: type('string').describe('The name of the task item'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task item was last updated'),
  'url?': type('string').describe('The API URL of this task item'),
})

export type TaskItemInstanceObjectSchema = typeof TaskItemInstanceObjectSchema.infer

export const TaskItemInstanceResponseSchema = type({ 'task_item?': TaskItemInstanceObjectSchema })

export type TaskItemInstanceResponseSchema = typeof TaskItemInstanceResponseSchema.infer

export const TaskItemInstancesResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'task_items?': type(TaskItemInstanceObjectSchema).array(),
})

export type TaskItemInstancesResponseSchema = typeof TaskItemInstancesResponseSchema.infer

export const TaskItemUpdateRequestSchema = type({
  'task_item?': type({
    'completed?': type('boolean').describe(
      'If true, marks the task item as complete. The response returns the completion status in `is_completed`',
    ),
    'description?': type('string').describe('The description of the task item'),
    'name?': type('string').describe('The name of the task item'),
  }),
})

export type TaskItemUpdateRequestSchema = typeof TaskItemUpdateRequestSchema.infer

export const TaskListObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task list was created'),
  'description?': type('string').describe('The description of the task list'),
  'id?': type('string').describe('Automatically assigned when a task list is created'),
  'is_required?': type('boolean').describe(
    "Whether the task list is required. If true, the ticket can't be solved until all tasks are completed.",
  ),
  'name?': type('string').describe(
    'The name of the task list. Required when creating a custom task list (without a template).',
  ),
  'task_count?': type('number.integer').describe('The number of tasks in the task list'),
  'task_list_template_id?': type('string | null').describe(
    'The id of the task list template used to create the task list. The value is `null` for custom task lists. You can specify this property only when creating a task list',
  ),
  'ticket_id?': type('string').describe('The ID of the ticket that the task list is attached to'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task list was last updated'),
})

export type TaskListObjectSchema = typeof TaskListObjectSchema.infer

export const TaskListByTicketIdResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'task_lists?': type(TaskListObjectSchema).array(),
})

export type TaskListByTicketIdResponseSchema = typeof TaskListByTicketIdResponseSchema.infer

export const TaskListCreateRequestSchema = type({
  'task_list?': type({
    'description?': type('string').describe('The description of the custom task list.'),
    'name?': type('string').describe(
      'The name of the custom task list. Required if `task_list_template_id` is not provided.',
    ),
    'task_list_template_id?': type('string').describe(
      'The id of the task list template to attach to the ticket. Required if not creating a custom task list.',
    ),
  }).describe(
    'To create a task list from a template, provide `task_list_template_id`.\nTo create a custom task list without a template, provide `name` (and optionally `description`).\n',
  ),
})

export type TaskListCreateRequestSchema = typeof TaskListCreateRequestSchema.infer

export const TaskListCreateResponseSchema = type({ 'task_list?': TaskListObjectSchema })

export type TaskListCreateResponseSchema = typeof TaskListCreateResponseSchema.infer

export const TaskListInstanceObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task list was created'),
  'description?': type('string').describe('The description of the task list'),
  'id?': type('string').describe(
    'The id automatically assigned to the task list when it is created',
  ),
  'is_completed?': type('boolean').describe(
    'If true, all tasks in the task list have been completed',
  ),
  'is_required?': type('boolean').describe(
    "Whether the task list is required. If true, the ticket can't be solved until all tasks are complete.",
  ),
  'name?': type('string').describe('The name of the task list'),
  'task_count?': type('number.integer').describe('The number of tasks in the task list'),
  'ticket_id?': type('string').describe('The id of the ticket associated with the task list'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task list was last updated'),
})

export type TaskListInstanceObjectSchema = typeof TaskListInstanceObjectSchema.infer

export const TaskListInstanceResponseSchema = type({ 'task_list?': TaskListInstanceObjectSchema })

export type TaskListInstanceResponseSchema = typeof TaskListInstanceResponseSchema.infer

export const TaskListInstanceUpdateRequestSchema = type({
  'task_list?': type({
    'description?': type('string').describe('The description of the task list'),
    'name?': type('string').describe('The name of the task list'),
  }),
})

export type TaskListInstanceUpdateRequestSchema = typeof TaskListInstanceUpdateRequestSchema.infer

export const TaskObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task was created'),
  'description?': type('string').describe('The description of the task'),
  'id?': type('string').describe('Automatically assigned when the task is created'),
  name: type('string').describe('The name of the task'),
  'position?': type('number.integer').describe(
    'The position of the task in the task list template',
  ),
  'required?': type('boolean').describe('Whether the task is required to complete the task list'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task was last updated'),
}).describe('A task is an item in a task list template.')

export type TaskObjectSchema = typeof TaskObjectSchema.infer

export const TaskListTemplateObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task list template was created'),
  'description?': type('string').describe('The description of the task list template'),
  'id?': type('string').describe('Automatically assigned when the task list template is created'),
  'is_active?': type('boolean').describe(
    'Whether the task list template is active and available for use by agents, or inactive and unavailable for use',
  ),
  'is_required?': type('boolean').describe(
    'Whether the task list template is required. When a task list is created from a required template, tickets cannot be solved until all tasks in the task list are completed.',
  ),
  name: type('string').describe('The name of the task list template'),
  'task_count?': type('number.integer').describe('The number of tasks in the task list template'),
  'tasks?': type(TaskObjectSchema)
    .array()
    .describe('The tasks for the task list template. Only present for some endpoints.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the task list template was last updated'),
  'url?': type('string').describe('URL of the task list template'),
})

export type TaskListTemplateObjectSchema = typeof TaskListTemplateObjectSchema.infer

export const TaskListTemplateCreateRequestSchema = type({
  'task_list_template?': TaskListTemplateObjectSchema,
})

export type TaskListTemplateCreateRequestSchema = typeof TaskListTemplateCreateRequestSchema.infer

export const TaskListTemplateResponseSchema = type({
  'task_list_template?': TaskListTemplateObjectSchema,
})

export type TaskListTemplateResponseSchema = typeof TaskListTemplateResponseSchema.infer

export const TaskListTemplateUpdateRequestSchema = type({
  task_list_template: type({
    'description?': type('string').describe('The new description of the task list template'),
    'is_active?': type('boolean').describe('The new active status of the task list template'),
    'is_required?': type('boolean').describe('Whether the task list template is required'),
    'name?': type('string').describe('The new name of the task list template'),
    'tasks?': type(
      type(
        type(
          type({
            _destroy: type('true').describe('If true, deletes the task'),
            id: type('string').describe('The id of the task to delete from a task list template'),
          }).describe('Delete an existing task'),
        ).or(
          type({
            'description?': type('string').describe('The new description of the task'),
            id: type('string').describe('The id of the task to update'),
            'name?': type('string').describe('The new name of the task'),
            'position?': type('number.integer').describe(
              'The new position of the task within the task list template',
            ),
            'required?': type('boolean').describe(
              'Whether the task is required when an agent adds the task list to a ticket',
            ),
          }).describe('Update an existing task'),
        ),
      ).or(
        type({
          'description?': type('string').describe('The description of the task'),
          name: type('string').describe('The name of the task'),
          'position?': type('number.integer').describe(
            'The position of the task within the task list template',
          ),
          'required?': type('boolean').describe(
            'Whether the task is required when an agent adds the task list to a ticket',
          ),
        }).describe('Create a new task'),
      ),
    )
      .array()
      .describe('Tasks to create, update, or delete for the template'),
  }),
})

export type TaskListTemplateUpdateRequestSchema = typeof TaskListTemplateUpdateRequestSchema.infer

export const TaskListTemplatesResponseSchema = type({
  'links?': type({ next: 'string | null', prev: 'string | null' }),
  'meta?': type({
    after_cursor: 'string | null',
    before_cursor: 'string | null',
    has_more: 'boolean',
  }),
  'task_list_templates?': type(TaskListTemplateObjectSchema).array(),
})

export type TaskListTemplatesResponseSchema = typeof TaskListTemplatesResponseSchema.infer

export const TaskListValidationErrorResponseSchema = type({
  'description?': type('string').describe('A short summary of the error'),
  'details?': type({
    '[string]': type(
      type({ 'description?': type('string').describe('The message shown to the API consumer') }),
    ).array(),
  }).describe(
    'The validation messages, keyed by the attribute that failed. Ticket-level failures such as the task list limit are returned under `base`',
  ),
  'error?': type('string').describe(
    'The error class. `RecordInvalid` for task list validation failures',
  ),
})

export type TaskListValidationErrorResponseSchema =
  typeof TaskListValidationErrorResponseSchema.infer

export const TaskObjectLinkCreateRequestSchema = type({
  link: type({
    linked_object_id: type('string').describe('The id of the existing ticket to link'),
    object_type: type("'Ticket'").describe(
      'The object type to link. The only supported value is Ticket.',
    ),
  }),
})

export type TaskObjectLinkCreateRequestSchema = typeof TaskObjectLinkCreateRequestSchema.infer

export const TaskObjectLinkResponseSchema = type({
  'task_object_link?': TaskObjectLinkObjectSchema,
})

export type TaskObjectLinkResponseSchema = typeof TaskObjectLinkResponseSchema.infer

export const TaskObjectLinksResponseSchema = type({
  'task_object_links?': type(TaskObjectLinkObjectSchema).array(),
})

export type TaskObjectLinksResponseSchema = typeof TaskObjectLinksResponseSchema.infer

export const TasksByTaskListTemplateIdResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'tasks?': type(TaskObjectSchema).array(),
})

export type TasksByTaskListTemplateIdResponseSchema =
  typeof TasksByTaskListTemplateIdResponseSchema.infer

export const TicketAttachmentErrorResponseSchema = type({
  'description?': type('string').describe('A human-readable explanation of the error'),
  'details?': type({ '[string]': type(type({ 'description?': 'string' })).array() }).describe(
    'Present for some validation errors returned by the Attachments Service\n(for example, a disallowed file extension or a file extension/content\nmismatch). Maps attribute names to arrays of detail objects.\n',
  ),
  'error?': type('string').describe('The error identifier'),
})

export type TicketAttachmentErrorResponseSchema = typeof TicketAttachmentErrorResponseSchema.infer

export const TicketAttachmentObjectSchema = type({
  'content_type?': type('string').describe(
    'The content type of the file. Example value: "image/png"',
  ),
  'content_url?': type('string.url').describe(
    'A full URL where the attachment content can be downloaded',
  ),
  'file_name?': type('string').describe('The name of the uploaded file'),
  'id?': type('string').describe('Automatically assigned ULID when the attachment is created'),
  'inline?': type('boolean').describe(
    'If true, the attachment is an inline image referenced within a comment rather than listed as a separate attachment',
  ),
  'malware_access_override?': type('boolean').describe(
    'If true, the attachment can be downloaded even though malware was detected. Only present when malware scanning is enabled for the account',
  ),
  'malware_scan_result?': type('string').describe(
    'The result of the malware scan. Possible values: "not_scanned", "malware_found", "malware_not_found", "failed_to_scan". Only present when malware scanning is enabled for the account',
  ),
  'mapped_content_url?': type('string.url').describe(
    'The host-mapped URL where the attachment content can be downloaded',
  ),
  'size?': type('number.integer').describe('The size of the file in bytes'),
  'url?': type('string.url').describe('The API url of this ticket attachment'),
})

export type TicketAttachmentObjectSchema = typeof TicketAttachmentObjectSchema.infer

export const TicketAttachmentResponseSchema = type({
  ticket_attachment: TicketAttachmentObjectSchema,
})

export type TicketAttachmentResponseSchema = typeof TicketAttachmentResponseSchema.infer

export const TicketAuditObjectSchema = type({
  'author_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The user who created the audit'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the audit was created'),
  'events?': type('unknown[]').describe(
    'An array of the events that happened in this audit. See the [Ticket Audit events reference](/documentation/ticketing/reference-guides/ticket-audit-events-reference)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when creating audits'),
  'metadata?': type('unknown').describe('Metadata for the audit, custom and system data'),
  'ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the associated ticket'),
  'via?': TicketAuditViaObjectSchema,
})

export type TicketAuditObjectSchema = typeof TicketAuditObjectSchema.infer

export const TicketAuditResponseSchema = type({ 'audit?': TicketAuditObjectSchema })

export type TicketAuditResponseSchema = typeof TicketAuditResponseSchema.infer

export const TicketAuditsCountResponseSchema = type({
  'count?': type({
    'refreshed_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'value?': 'number.integer',
  }),
})

export type TicketAuditsCountResponseSchema = typeof TicketAuditsCountResponseSchema.infer

export const TicketAuditsResponseSchema = type({
  'after_cursor?': 'string',
  'after_url?': 'string',
  'audits?': type(TicketAuditObjectSchema).array(),
  'before_cursor?': 'string',
  'before_url?': 'string',
})

export type TicketAuditsResponseSchema = typeof TicketAuditsResponseSchema.infer

export const TicketAuditsResponseNoneCursorSchema = type({
  'audits?': type(TicketAuditObjectSchema).array(),
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
})

export type TicketAuditsResponseNoneCursorSchema = typeof TicketAuditsResponseNoneCursorSchema.infer

export const TicketPriorityEnumSchema = type("'urgent' | 'high' | 'normal' | 'low'").describe(
  'The urgency with which the ticket should be addressed.',
)

export type TicketPriorityEnumSchema = typeof TicketPriorityEnumSchema.infer

export const TicketImportInputSchema = type({
  'assignee_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The agent currently assigned to the ticket'),
  'brand_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The id of the brand this ticket is associated with. If not specified, the ticket is assigned to the default brand',
    ),
  'collaborators?': type(CollaboratorObjectSchema)
    .array()
    .describe(
      "Users to add as cc's when creating a ticket. See [Setting Collaborators](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-collaborators)",
    ),
  'comment?': type(
    type({ 'value?': type('string').describe('The comment string value'), '+': 'delete' }),
  ).and(TicketCommentObjectSchema),
  'comments?': type(
    type({
      'author_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
      'body?': type('string').describe('The comment body in plain text'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'html_body?': type('string').describe('The comment body in HTML'),
      'metadata?': 'unknown',
      'public?': 'boolean',
      'value?': type('string').describe('The comment string value (legacy alias for body)'),
      '+': 'delete',
    }),
  )
    .array()
    .describe('The conversation between requesters, collaborators, and agents'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the ticket was created (for historical imports)'),
  'custom_fields?': type(TicketFieldValueInputSchema)
    .array()
    .describe(
      'Custom field values to set on the ticket.\nEach entry specifies a field ID and its value.\n',
    ),
  'custom_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The custom ticket status id of the ticket'),
  'description?': type('string').describe(
    'Read-only first comment on the ticket. When [creating a ticket](#create-ticket), use `comment` to set the description. See [Description and first comment](#description-and-first-comment)',
  ),
  'email_ccs?': type(type(EmailCCObjectSchema).array())
    .or('null')
    .describe(
      'An array of objects that represent agent or end users email CCs to add or delete from the ticket. See [Setting email CCs](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-email-ccs)',
    ),
  'external_id?': type('string').describe(
    'An id you can use to link Zendesk Support tickets to local records',
  ),
  'followers?': type(FollowerObjectSchema)
    .array()
    .describe(
      'An array of objects that represent agent followers to add or delete from the ticket. See [Setting followers](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-followers)',
    ),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The group this ticket is assigned to'),
  'priority?': TicketPriorityEnumSchema,
  'recipient?': type('string').describe('The original recipient e-mail address of the ticket'),
  'requester_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The user who requested this ticket'),
  'solved_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the ticket was solved (for historical imports)'),
  'status?': type("'new' | 'open' | 'pending' | 'hold' | 'solved' | 'closed'").describe(
    'The state of the ticket',
  ),
  'subject?': type('string').describe('The value of the subject field for this ticket'),
  'submitter_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The user who submitted the ticket. The current API caller is used if not specified'),
  'tags?': type('string[]').describe('The array of tags applied to this ticket'),
  'type?': type("'question' | 'incident' | 'problem' | 'task' | null").describe(
    "The type of the ticket. `null` maps to the account's default ticket type",
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the ticket was last updated (for historical imports)'),
  'via?': type({
    'channel?': type('string').describe('This tells you how the ticket or event was created'),
    'source?': type('unknown').describe(
      'For some channels a source object gives more information about how or why the ticket or event was created',
    ),
  }).describe(
    'An object explaining how the ticket was created. See the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference)\n',
  ),
})

export type TicketImportInputSchema = typeof TicketImportInputSchema.infer

export const TicketBulkImportRequestSchema = type({
  'tickets?': type(TicketImportInputSchema).array(),
})

export type TicketBulkImportRequestSchema = typeof TicketBulkImportRequestSchema.infer

export const TicketChatCommentRedactionResponseSchema = type({
  'chat_event?': type({
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Id assigned to the chat event object'),
    'type?': type('string').describe('Type of chat event'),
    'value?': type({
      'chat_id?': type('string').describe('Id of the chat session'),
      'history?': type('unknown[]').describe('Chat events within the chat session'),
      'visitor_id?': type('string').describe('Id assigned to the visitor'),
    }).describe('The value of the chat event object'),
  }).describe('Chat event object'),
})

export type TicketChatCommentRedactionResponseSchema =
  typeof TicketChatCommentRedactionResponseSchema.infer

export const TicketCommentResponseSchema = type({ 'comment?': TicketCommentObjectSchema })

export type TicketCommentResponseSchema = typeof TicketCommentResponseSchema.infer

export const TicketCommentsCountResponseSchema = type({
  'count?': type({
    'refreshed_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'value?': 'number.integer',
  }),
})

export type TicketCommentsCountResponseSchema = typeof TicketCommentsCountResponseSchema.infer

export const TicketCommentsResponseSchema = type({
  'comments?': type(TicketCommentObjectSchema).array(),
})

export type TicketCommentsResponseSchema = typeof TicketCommentsResponseSchema.infer

export const TicketContentPinSchema = type({
  'account_id?': type('number.integer').describe(
    'The ID of the account that owns the content pin.',
  ),
  'content_id?': type('string').describe('The ID of the content that is pinned.'),
  'content_type?': type('string').describe(
    'The type of content that is pinned. Example: external_content',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the content pin was created.'),
  'id?': type('string').describe('The unique identifier for the content pin.'),
  'locale?': type('string | null').describe('The locale of the content pin.'),
  'ticket_id?': type('number.integer').describe(
    'The ID of the ticket associated with the content pin.',
  ),
  'url?': type('string').describe('The URL to access the pinned content.'),
})

export type TicketContentPinSchema = typeof TicketContentPinSchema.infer

export const TicketCreateRequestSchema = type({
  'system_metadata?': type('unknown').describe(
    'System metadata for the request, typically set by internal clients',
  ),
  ticket: TicketObjectSchema,
})

export type TicketCreateRequestSchema = typeof TicketCreateRequestSchema.infer

export const TicketCreateVoicemailTicketVoiceCommentInputSchema = type({
  'answered_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The agent who answered the call'),
  'call_duration?': type('number.integer').describe('Duration in seconds of the call'),
  'from?': type('string').describe('Incoming phone number'),
  'location?': type('string').describe('Location of the caller (optional)'),
  'public?': type('boolean').describe('Whether the voice comment is public'),
  'recording_type?': type("'call' | 'voicemail' | 'ai'").describe('Type of recording'),
  'recording_url?': type('string').describe('Incoming phone number'),
  'started_at?': type('string').describe('Timestamp of the call starting time'),
  'to?': type('string').describe('Dialed phone number'),
  'transcription_text?': type('string').describe('Transcription of the call (optional)'),
})

export type TicketCreateVoicemailTicketVoiceCommentInputSchema =
  typeof TicketCreateVoicemailTicketVoiceCommentInputSchema.infer

export const TicketCreateVoicemailTicketInputSchema = type(TicketObjectSchema).and(
  type({
    'additional_tags?': type('string[]').describe('An array of tags to add to the ticket'),
    'remove_tags?': type('string[]').describe('An array of tags to remove from the ticket'),
    'via_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .to('44n | 45n | 46n')
      .describe('Required for Create Ticket operation'),
    'voice_comment?': TicketCreateVoicemailTicketVoiceCommentInputSchema,
  }),
)

export type TicketCreateVoicemailTicketInputSchema =
  typeof TicketCreateVoicemailTicketInputSchema.infer

export const TicketCreateVoicemailTicketRequestSchema = type({
  'display_to_agent?': type('number.integer').describe(
    'Optional value such as the ID of the agent that will see the newly created ticket.',
  ),
  'ticket?': TicketCreateVoicemailTicketInputSchema.describe(
    'Ticket object that lists the values to set when the ticket is created',
  ),
})

export type TicketCreateVoicemailTicketRequestSchema =
  typeof TicketCreateVoicemailTicketRequestSchema.infer

export const TicketFieldCountResponseSchema = type({
  'count?': type({
    'refreshed_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'value?': 'number.integer',
  }),
})

export type TicketFieldCountResponseSchema = typeof TicketFieldCountResponseSchema.infer

export const TicketFieldCustomStatusObjectSchema = type({
  'active?': type('boolean').describe(
    'If true, if the custom status is set to active. If false, the custom status is set to inactive',
  ),
  'agent_label?': type('string').describe('The label displayed to agents'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which the custom ticket status was created'),
  'default?': type('boolean').describe(
    'If true, the custom status is set to default. If false, the custom status is set to non-default',
  ),
  'description?': type('string').describe(
    'The description of when the user should select this custom ticket status',
  ),
  'end_user_description?': type('string').describe('The description displayed to end users'),
  'end_user_label?': type('string').describe('The label displayed to end users'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the custom ticket status is created'),
  'status_category?': type("'new' | 'open' | 'pending' | 'hold' | 'solved'").describe(
    'The status category the custom ticket status belongs to',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which the custom ticket status was last updated'),
  'url?': type('string').describe('The URL for this resource'),
})

export type TicketFieldCustomStatusObjectSchema = typeof TicketFieldCustomStatusObjectSchema.infer

export const TicketFieldOptionInputSchema = type({
  'default?': type('boolean').describe('Whether the option is selected by default'),
  'name?': type('string').describe('The presentation name of the option'),
  'raw_name?': type('string').describe(
    'The dynamic content placeholder, if present, or the `name` value if not',
  ),
  'value?': type('string').describe(
    'The tag value applied to the ticket when the option is selected',
  ),
}).describe('An option for a "tagger" or "multiselect" custom ticket field.')

export type TicketFieldOptionInputSchema = typeof TicketFieldOptionInputSchema.infer

export const TicketFieldRelationshipFilterConditionSchema = type({
  'field?': type('string').describe('The field the condition applies to'),
  'operator?': type('string').describe('The comparison operator for the condition'),
  'value?': type('unknown').describe(
    'The value or values to compare against. Accepts a string, an array of strings, or `null`.\nIntentionally left untyped: OpenAPI 3.0.3 cannot express a `string | array | null` union\n(there is no `type: "null"`, and `nullable` requires a sibling `type`), so any narrower schema\nwould wrongly reject one of the three valid forms. The permitted set is documented here rather\nthan enforced by the schema.\n',
  ),
}).describe('A single condition used to filter lookup relationship autocomplete results.')

export type TicketFieldRelationshipFilterConditionSchema =
  typeof TicketFieldRelationshipFilterConditionSchema.infer

export const TicketFieldInputSchema = type({
  'active?': type('boolean').describe('Whether this field is available'),
  'agent_description?': type('string').describe(
    'A description of the ticket field that only agents can see',
  ),
  'collapsed_for_agents?': type('boolean').describe(
    'If true, the field is shown to agents by default. If false, the field is hidden alongside infrequently used fields. Classic interface only',
  ),
  'custom_field_options?': type(TicketFieldOptionInputSchema)
    .array()
    .describe('Required for a custom ticket field of type "multiselect" or "tagger"'),
  'description?': type('string').describe('Describes the purpose of the ticket field to users'),
  'editable_in_portal?': type('boolean').describe(
    'Whether this field is editable by end users in the help center',
  ),
  'position?': type('number.integer').describe(
    'The relative position of the ticket field on a ticket. Note that for accounts with ticket forms, positions are controlled by the different forms',
  ),
  'raw_description?': type('string').describe(
    'The dynamic content placeholder, if present, or the `description` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_title?': type('string').describe(
    'The dynamic content placeholder, if present, or the `title` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_title_in_portal?': type('string').describe(
    'The dynamic content placeholder, if present, or the `title_in_portal` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'regexp_for_validation?': type('string').describe(
    'For "regexp" fields only. The validation pattern for a field value to be deemed valid',
  ),
  'relationship_filter?': type({
    'all?': type(TicketFieldRelationshipFilterConditionSchema).array(),
    'any?': type(TicketFieldRelationshipFilterConditionSchema).array(),
  }).describe('A filter definition that allows your autocomplete to filter results'),
  'relationship_target_type?': type('string').describe(
    'Required for `lookup` and `multi_lookup` fields. A representation of what type of object the field references.\nOptions are "zen:user", "zen:organization", "zen:ticket", or "zen:custom_object:{key}" where key is a custom\nobject key. Can\'t be changed after the field is created.\n',
  ),
  'required?': type('boolean').describe(
    'If true, agents must enter a value in the field to change the ticket status to solved',
  ),
  'required_in_portal?': type('boolean').describe(
    'If true, end users must enter a value in the field to create the request',
  ),
  'sub_type_id?': type('number.integer').describe(
    'For system ticket fields of type "priority" and "status". Defaults to 0. A "priority" sub type of 1 removes the "Low" and "Urgent" options. A "status" sub type of 1 adds the "On-Hold" option',
  ),
  'tag?': type('string').describe(
    'For "checkbox" fields only. A tag added to tickets when the checkbox field is selected',
  ),
  title: type('string').describe('The title of the ticket field'),
  'title_in_portal?': type('string').describe(
    'The title of the ticket field for end users in the help center',
  ),
  'type?': type(
    "'checkbox' | 'partialcreditcard' | 'partial_credit_card' | 'date' | 'decimal' | 'integer' | 'regexp' | 'text' | 'textarea' | 'tagger' | 'multiselect' | 'lookup' | 'multi_lookup'",
  ).describe(
    'The type of the ticket field. Determines which additional attributes are relevant (for example `custom_field_options`\nis required for `tagger` and `multiselect`). Defaults to `text` when not specified. Editable only on creation.\n',
  ),
  'visible_in_portal?': type('boolean').describe(
    'Whether this field is visible to end users in the help center',
  ),
}).describe('The writable attributes accepted when creating a ticket field.')

export type TicketFieldInputSchema = typeof TicketFieldInputSchema.infer

export const TicketFieldObjectSchema = type({
  'active?': type('boolean').describe('Whether this field is available'),
  'active_forms_count?': type('number.integer').describe(
    'The number of active ticket forms using this field. Only present when the `active_forms_count` query parameter is passed',
  ),
  'agent_can_edit?': type('boolean').describe('Whether this field is editable by agents'),
  'agent_description?': type('string').describe(
    'A description of the ticket field that only agents can see',
  ),
  'collapsed_for_agents?': type('boolean').describe(
    'If true, the field is shown to agents by default. If false, the field is hidden alongside infrequently used fields. Classic interface only',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the custom ticket field was created'),
  'creator_app_name?': type('string').describe(
    'Name of the app that created the ticket field, or a null value if no app created the ticket field',
  ),
  'creator_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the user that created the ticket field, or a value of "-1" if an app created the ticket field',
    ),
  'custom_field_options?': type(CustomFieldOptionObjectSchema)
    .array()
    .describe('Required and presented for a custom ticket field of type "multiselect" or "tagger"'),
  'custom_statuses?': type(TicketFieldCustomStatusObjectSchema)
    .array()
    .describe(
      'List of customized ticket statuses. Only present for a system ticket field of type "custom_status"',
    ),
  'description?': type('string').describe('Describes the purpose of the ticket field to users'),
  'editable_in_portal?': type('boolean').describe(
    'Whether this field is editable by end users in Help Center',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'key?': type('string | null').describe(
    'A unique key that identifies the ticket field. System-managed fields use a `standard::` prefix.',
  ),
  'max_selections?': type('number.integer').describe(
    'Present for [multi_lookup](/api-reference/ticketing/lookup_relationships/lookup_relationships/#about-multi-lookup-relationship-fields) fields only. The maximum number of target records the field accepts. Defaults to 20',
  ),
  'position?': type('number.integer').describe(
    'The relative position of the ticket field on a ticket. Note that for accounts with ticket forms, positions are controlled by the different forms',
  ),
  'raw_description?': type('string').describe(
    'The dynamic content placeholder if present, or the `description` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_title?': type('string').describe(
    'The dynamic content placeholder if present, or the `title` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_title_in_portal?': type('string').describe(
    'The dynamic content placeholder if present, or the "title_in_portal" value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'regexp_for_validation?': type('string | null').describe(
    'For "regexp" fields only. The validation pattern for a field value to be deemed valid',
  ),
  'relationship_filter?': type({}).describe(
    'A filter definition that allows your autocomplete to filter down results',
  ),
  'relationship_target_publicly_listable?': type('boolean').describe(
    'Present for "lookup" and "multi_lookup" fields that target a custom object, and only when the `include_anonymous_availability` query parameter is true. True if anonymous users can read the target custom object\'s records. See [Anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access).',
  ),
  'relationship_target_type?': type('string').describe(
    'Present for "lookup" and "multi_lookup" fields. A representation of what type of object the field references. Options are "zen:user", "zen:organization", "zen:ticket", or "zen:custom_object:{key}", where key is a custom object key. For example, "zen:custom_object:apartment".',
  ),
  'removable?': type('boolean').describe(
    'If false, this field is a system field that must be present on all tickets',
  ),
  'required?': type('boolean').describe(
    'If true, agents must enter a value in the field to change the ticket status to solved',
  ),
  'required_in_portal?': type('boolean').describe(
    'If true, end users must enter a value in the field to create the request',
  ),
  'sub_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'For system ticket fields of type "priority" and "status". Defaults to 0. A "priority" sub type of 1 removes the "Low" and "Urgent" options. A "status" sub type of 1 adds the "On-Hold" option',
    ),
  'system_field_options?': type(SystemFieldOptionObjectSchema)
    .array()
    .describe('Presented for a system ticket field of type "tickettype", "priority" or "status"'),
  'tag?': type('string | null').describe(
    'For "checkbox" fields only. A tag added to tickets when the checkbox field is selected',
  ),
  title: type('string').describe('The title of the ticket field'),
  'title_in_portal?': type('string').describe(
    'The title of the ticket field for end users in Help Center',
  ),
  type: type('string').describe(
    'System or custom field type. Editable for custom field types and only on creation. See [Create Ticket Field](#create-ticket-field)',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the custom ticket field was last updated'),
  'url?': type('string').describe('The URL for this resource'),
  'visible_in_portal?': type('boolean').describe(
    'Whether this field is visible to end users in Help Center',
  ),
})

export type TicketFieldObjectSchema = typeof TicketFieldObjectSchema.infer

export const TicketFieldOptionUpdateInputSchema = type({
  'default?': type('boolean').describe('Whether the option is selected by default'),
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('The id of an existing option to update. Omit to create a new option'),
  'name?': type('string').describe('The presentation name of the option'),
  'raw_name?': type('string').describe(
    'The dynamic content placeholder, if present, or the `name` value if not',
  ),
  'value?': type('string').describe(
    'The tag value applied to the ticket when the option is selected',
  ),
}).describe(
  'An option for a "tagger" or "multiselect" custom ticket field. Include `id` to update an existing option in place.',
)

export type TicketFieldOptionUpdateInputSchema = typeof TicketFieldOptionUpdateInputSchema.infer

export const TicketFieldRequestSchema = type({ ticket_field: TicketFieldInputSchema })

export type TicketFieldRequestSchema = typeof TicketFieldRequestSchema.infer

export const TicketFieldResponseSchema = type({ 'ticket_field?': TicketFieldObjectSchema })

export type TicketFieldResponseSchema = typeof TicketFieldResponseSchema.infer

export const TicketFieldUpdateInputSchema = type({
  'active?': type('boolean').describe('Whether this field is available'),
  'agent_description?': type('string').describe(
    'A description of the ticket field that only agents can see',
  ),
  'collapsed_for_agents?': type('boolean').describe(
    'If true, the field is shown to agents by default. If false, the field is hidden alongside infrequently used fields. Classic interface only',
  ),
  'custom_field_options?': type(TicketFieldOptionUpdateInputSchema)
    .array()
    .describe(
      'For "tagger" and "multiselect" fields. Unless you want to remove some options, you must specify all existing\noptions in any update request. Omitting an option removes it from the field. Include an option\'s `id` to update it\nin place; omit `id` to add a new option.\n',
    ),
  'description?': type('string').describe('Describes the purpose of the ticket field to users'),
  'editable_in_portal?': type('boolean').describe(
    'Whether this field is editable by end users in the help center',
  ),
  'position?': type('number.integer').describe(
    'The relative position of the ticket field on a ticket. Note that for accounts with ticket forms, positions are controlled by the different forms',
  ),
  'raw_description?': type('string').describe(
    'The dynamic content placeholder, if present, or the `description` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_title?': type('string').describe(
    'The dynamic content placeholder, if present, or the `title` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_title_in_portal?': type('string').describe(
    'The dynamic content placeholder, if present, or the `title_in_portal` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'regexp_for_validation?': type('string').describe(
    'For "regexp" fields only. The validation pattern for a field value to be deemed valid',
  ),
  'relationship_filter?': type({
    'all?': type(TicketFieldRelationshipFilterConditionSchema).array(),
    'any?': type(TicketFieldRelationshipFilterConditionSchema).array(),
  }).describe('A filter definition that allows your autocomplete to filter results'),
  'required?': type('boolean').describe(
    'If true, agents must enter a value in the field to change the ticket status to solved',
  ),
  'required_in_portal?': type('boolean').describe(
    'If true, end users must enter a value in the field to create the request',
  ),
  'sub_type_id?': type('number.integer').describe(
    'For system ticket fields of type "priority" and "status". Defaults to 0. A "priority" sub type of 1 removes the "Low" and "Urgent" options. A "status" sub type of 1 adds the "On-Hold" option',
  ),
  'tag?': type('string').describe(
    'For "checkbox" fields only. A tag added to tickets when the checkbox field is selected',
  ),
  'title?': type('string').describe('The title of the ticket field'),
  'title_in_portal?': type('string').describe(
    'The title of the ticket field for end users in the help center',
  ),
  'visible_in_portal?': type('boolean').describe(
    'Whether this field is visible to end users in the help center',
  ),
}).describe(
  'The writable attributes accepted when updating a ticket field. The field `type` cannot be changed after creation.',
)

export type TicketFieldUpdateInputSchema = typeof TicketFieldUpdateInputSchema.infer

export const TicketFieldUpdateRequestSchema = type({ ticket_field: TicketFieldUpdateInputSchema })

export type TicketFieldUpdateRequestSchema = typeof TicketFieldUpdateRequestSchema.infer

export const TicketFieldsResponseSchema = type({
  'ticket_fields?': type(TicketFieldObjectSchema).array(),
})

export type TicketFieldsResponseSchema = typeof TicketFieldsResponseSchema.infer

export const TicketFieldsShowManyResponseSchema = type({
  'count?': type('number.integer').describe('Total count when not using cursor pagination'),
  'next_page?': type('string | null').describe(
    'URL or cursor to the next page when paginated; null otherwise',
  ),
  'previous_page?': type('string | null').describe(
    'URL or cursor to the previous page when paginated; null otherwise',
  ),
  ticket_fields: type(TicketFieldObjectSchema).array(),
  '+': 'reject',
})

export type TicketFieldsShowManyResponseSchema = typeof TicketFieldsShowManyResponseSchema.infer

export const TicketFormAgentConditionObjectSchema = type({
  child_fields: type(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The ID of the ticket field to show. Must be a field on this form, active, and cannot be the `parent_field_id`',
        ),
      'is_required?': type('boolean | null').describe(
        'Accepted but ignored on agent conditions. Whatever is sent is overwritten by a value derived from\n`required_on_statuses` — true when the type is `ALL_STATUSES` or when `solved` is among the statuses, false\nwhen `required_on_statuses` is omitted. Set `required_on_statuses` to control it. A null is accepted and\nignored like any other value\n',
      ),
      'required_on_statuses?': type(
        type({
          'custom_statuses?': type(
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
              'For `SOME_STATUSES` only, and only on accounts with custom ticket statuses enabled — otherwise ignored.\nThe IDs of the custom statuses the field is required on. Cannot be combined with `statuses`\n',
            ),
          'statuses?': type(type("'new' | 'open' | 'pending' | 'hold' | 'solved'").array())
            .or('null')
            .describe(
              'For `SOME_STATUSES` only. The system statuses the field is required on. Cannot be combined with\n`custom_statuses` — on accounts with custom ticket statuses enabled sending both is rejected, and on\nother accounts `custom_statuses` is ignored. A null counts as sending the attribute for that rejection,\nand otherwise behaves like an empty array: the condition is stored as `NO_STATUSES`\n',
            ),
          'type?': type("'ALL_STATUSES' | 'SOME_STATUSES' | 'NO_STATUSES' | null").describe(
            '`ALL_STATUSES` requires the field on every status, `NO_STATUSES` on none, and `SOME_STATUSES`\nrequires the field only on the statuses listed in `statuses` or `custom_statuses`. A `SOME_STATUSES`\nobject carrying neither list is stored as `NO_STATUSES`. Omitting the type, or sending null, is also\nstored as `NO_STATUSES`\n',
          ),
        }),
      )
        .or('null')
        .describe(
          'The ticket statuses on which the child field must have a value. Omitting it, or sending null, makes the field\nnever required\n',
        ),
    }),
  )
    .array()
    .describe(
      'The fields shown while the condition is active. Duplicate `id` entries are collapsed. An empty array is accepted rather than rejected — it creates no condition, and on an update it deletes every existing condition of this kind, because none are restated',
    ),
  parent_field_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the ticket field whose value activates the condition. Must be a field on this form, active, and of type `tagger`, `priority`, `tickettype`, `checkbox`, `textarea` or `text`',
    ),
  value: type('string | null | boolean').describe(
    "The parent field value that activates the condition. For a `checkbox` parent field, send a boolean — any\nunrecognized value is coerced to false rather than rejected. For `priority` send a priority name, which is limited\nto `normal` and `high` on an account using the basic priority set. For `tickettype` send one of `question`,\n`incident`, `problem` or `task`. For `tagger` send the tag value of one of the parent field's options.\n\nNull is only accepted for a `checkbox` parent field, where it is coerced to false like any other unrecognized\nvalue. For every other parent field type a null is rejected\n",
  ),
}).describe(
  "A condition set that shows and optionally requires child fields in the agent interface when a parent field\nholds a given value. Requires the account's native conditional fields feature; without it the `agent_conditions`\narray is silently ignored.\n",
)

export type TicketFormAgentConditionObjectSchema = typeof TicketFormAgentConditionObjectSchema.infer

export const TicketFormEndUserConditionObjectSchema = type({
  child_fields: type(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The ID of the ticket field to show. Must be a field on this form, active, editable in the help center, and cannot be the `parent_field_id`',
        ),
      'is_required?': type('boolean | null').describe(
        'If true, end users must enter a value in the field to submit the request. Omitting it stores false, so\nrestate it on every update to keep an existing child field required. Null behaves exactly like omitting it\n',
      ),
    }),
  )
    .array()
    .describe(
      'The fields shown while the condition is active. Duplicate `id` entries are collapsed. An empty array is accepted rather than rejected — it creates no condition, and on an update it deletes every existing condition of this kind, because none are restated',
    ),
  parent_field_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the ticket field whose value activates the condition. Must be a field on this form, active, editable in the help center, and of type `tagger`, `priority`, `tickettype`, `checkbox`, `textarea` or `text`',
    ),
  value: type('string | null | boolean').describe(
    "The parent field value that activates the condition. For a `checkbox` parent field, send a boolean — any\nunrecognized value is coerced to false rather than rejected. For `priority` send a priority name, which is limited\nto `normal` and `high` on an account using the basic priority set. For `tickettype` send one of `question`,\n`incident`, `problem` or `task`. For `tagger` send the tag value of one of the parent field's options.\n\nNull is only accepted for a `checkbox` parent field, where it is coerced to false like any other unrecognized\nvalue. For every other parent field type a null is rejected\n",
  ),
}).describe(
  "A condition set that shows and optionally requires child fields in end-user products when a parent field holds\na given value. Requires the account's native conditional fields feature; without it the `end_user_conditions`\narray is silently ignored.\n",
)

export type TicketFormEndUserConditionObjectSchema =
  typeof TicketFormEndUserConditionObjectSchema.infer

export const TicketFormInputSchema = type({
  'active?': type('boolean').describe(
    'Whether the form is available for use. A form cannot be both inactive and the default form',
  ),
  'agent_conditions?': type(type(TicketFormAgentConditionObjectSchema).array())
    .or('null')
    .describe(
      'Condition sets applied in the agent interface. Null and an empty array both create no conditions',
    ),
  'default?': type('boolean').describe(
    "Whether this is the account's default form. Setting it forces `end_user_visible` to true, demotes the previous\ndefault form, and is rejected for a `service_catalog` form or an inactive form\n",
  ),
  'display_name?': type('string | null').describe(
    'The name of the form shown to end users. Defaults to `name`, but only when `end_user_visible` is also being set to\ntrue. Sending null is equivalent to omitting it and follows the same defaulting\n',
  ),
  'end_user_conditions?': type(type(TicketFormEndUserConditionObjectSchema).array())
    .or('null')
    .describe(
      'Condition sets applied in end-user products. Null and an empty array both create no conditions',
    ),
  'end_user_visible?': type('boolean').describe(
    'Whether the form is visible to end users. Always true for the default form',
  ),
  'form_type?': type("'standard' | 'service_catalog' | null").describe(
    'The type of form to create. Only honored on accounts with the Service Catalog feature, where `service_catalog`\ncreates a service catalog form; other accounts always get a `standard` form. Defaults to `standard`, as does a\nnull value\n',
  ),
  'in_all_brands?': type('boolean | null').describe(
    'Whether the form is available in every brand on this account. A null value is ignored rather than applied',
  ),
  'name?': type('string').describe('The name of the form'),
  'position?': type('number.integer | null').describe(
    "The position of this form among the account's other forms. Defaults to the end of the list when omitted or null\n",
  ),
  'raw_display_name?': type('string | null').describe(
    'A dynamic content placeholder for the display name. Takes the place of `display_name` when both are given,\nincluding when it is an empty string. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/).\nSending null is accepted and discarded: `display_name` is left as sent\n',
  ),
  'raw_name?': type('string | null').describe(
    'A dynamic content placeholder for the name. Takes the place of `name` when both are given, including when it is an\nempty string. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/). Sending null is\naccepted and discarded: `name` is left as sent\n',
  ),
  'restricted_brand_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .or('null')
    .describe(
      'The IDs of the brands this form is restricted to, used when `in_all_brands` is false. IDs that do not name an\nactive brand on the account are silently dropped. Unlike an update, a create applies these on any account, even\none with a single active brand — but such an account then cannot change them again. Null and an empty array both\nleave the form unrestricted, the same as omitting the attribute\n',
    ),
  'ticket_field_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .or('null')
    .describe(
      "The IDs of the ticket fields on this form, in the order they are shown. The account's system-required fields are\nprepended automatically whether or not they are listed. An empty array or null is treated as if the attribute were\nomitted, leaving the form with only those system-required fields\n",
    ),
}).describe(
  'The writable attributes accepted when creating a ticket form. The form must be given a name, through either `name`\nor `raw_name`.\n',
)

export type TicketFormInputSchema = typeof TicketFormInputSchema.infer

export const TicketFormObjectSchema = type({
  'active?': type('boolean').describe('If the form is set as active'),
  'agent_conditions?': type('unknown[]').describe('Array of condition sets for agent workspaces'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the ticket form was created'),
  'default?': type('boolean').describe('Is the form the default form for this account'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the ticket form was deleted'),
  'display_name?': type('string').describe('The name of the form that is displayed to an end user'),
  'end_user_conditions?': type('unknown[]').describe(
    'Array of condition sets for end user products',
  ),
  'end_user_visible?': type('boolean').describe('Is the form visible to the end user'),
  'form_type?': type("'standard' | 'service_catalog'").describe(
    'The type of this ticket form. `service_catalog` forms are only available on accounts with the Service Catalog\nfeature. Set when the form is created and cannot be changed\n',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when creating ticket form'),
  'in_all_brands?': type('boolean').describe(
    'Is the form available for use in all brands on this account',
  ),
  name: type('string').describe('The name of the form'),
  'position?': type('number.integer').describe(
    'The position of this form among other forms in the account, i.e. dropdown',
  ),
  'raw_display_name?': type('string').describe(
    'The dynamic content placeholder, if present, or the "display_name" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'raw_name?': type('string').describe(
    'The dynamic content placeholder, if present, or the "name" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/)',
  ),
  'restricted_brand_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('IDs of all brands that this ticket form is restricted to'),
  'ticket_field_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'IDs of all ticket fields which are in this ticket form. The products use the order of the IDs to show the field values in the tickets',
    ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the ticket form'),
  'url?': type('string').describe('URL of the ticket form'),
})

export type TicketFormObjectSchema = typeof TicketFormObjectSchema.infer

export const TicketFormRequestSchema = type({ ticket_form: TicketFormInputSchema })

export type TicketFormRequestSchema = typeof TicketFormRequestSchema.infer

export const TicketFormResponseSchema = type({ 'ticket_form?': TicketFormObjectSchema })

export type TicketFormResponseSchema = typeof TicketFormResponseSchema.infer

export const TicketFormStatusObjectSchema = type({
  'custom_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the associated custom status'),
  'id?': type('string').describe('Automatically assigned when creating a ticket form'),
  'ticket_form_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the associated ticket form'),
})

export type TicketFormStatusObjectSchema = typeof TicketFormStatusObjectSchema.infer

export const TicketFormStatusesCreateParamsSchema = type({
  custom_status_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TicketFormStatusesCreateParamsSchema = typeof TicketFormStatusesCreateParamsSchema.infer

export const TicketFormStatusesParamsSchema = type({
  ticket_form_status: type(TicketFormStatusesCreateParamsSchema).array(),
})

export type TicketFormStatusesParamsSchema = typeof TicketFormStatusesParamsSchema.infer

export const TicketFormStatusesResponseSchema = type({
  'ticket_form_statuses?': type(type(TicketFormStatusObjectSchema).array()).and(
    type('unknown[] <= 1'),
  ),
})

export type TicketFormStatusesResponseSchema = typeof TicketFormStatusesResponseSchema.infer

export const TicketFormStatusesUpdateParamsSchema = type({
  '_destroy?': type('string').describe(
    'If set to a value of \\"1\\" and an id value is passed, the server will delete the record',
  ),
  'custom_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': 'string',
})

export type TicketFormStatusesUpdateParamsSchema = typeof TicketFormStatusesUpdateParamsSchema.infer

export const TicketFormUpdateInputSchema = type({
  'active?': type('boolean').describe(
    'Whether the form is available for use. The default form cannot be made inactive',
  ),
  'agent_conditions?': type(type(TicketFormAgentConditionObjectSchema).array())
    .or('null')
    .describe(
      'The complete set of condition sets for the agent interface. Any existing agent condition not restated in the array\nis deleted, so send the full list. Passing an empty array or null deletes them all\n',
    ),
  'default?': type('boolean').describe(
    "Whether this is the account's default form. Setting it forces `end_user_visible` to true, demotes the previous\ndefault form, and is rejected for a `service_catalog` form or an inactive form. The current default form cannot\nclear its own flag — promote another form instead\n",
  ),
  'display_name?': type('string | null').describe(
    'The name of the form shown to end users. Sending null clears it, but only on a form that is not end-user visible —\non an end-user-visible form a null is rejected, and when the same request also sets `end_user_visible` the null is\nreplaced by `name`\n',
  ),
  'end_user_conditions?': type(type(TicketFormEndUserConditionObjectSchema).array())
    .or('null')
    .describe(
      'The complete set of condition sets for end-user products. Any existing end-user condition not restated in the\narray is deleted, so send the full list. Passing an empty array or null deletes them all\n',
    ),
  'end_user_visible?': type('boolean').describe(
    'Whether the form is visible to end users. Always true for the default form',
  ),
  'in_all_brands?': type('boolean | null').describe(
    'Whether the form is available in every brand on this account. A null value is ignored rather than applied',
  ),
  'name?': type('string').describe('The name of the form'),
  'position?': type('number.integer').describe(
    "The position of this form among the account's other forms. Unlike a create, an update will not default it: a null\nis rejected because a live form must have a position\n",
  ),
  'raw_display_name?': type('string | null').describe(
    'A dynamic content placeholder for the display name. Takes the place of `display_name` when both are given,\nincluding when it is an empty string. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/).\nSending null is accepted and discarded: `display_name` is left as sent\n',
  ),
  'raw_name?': type('string | null').describe(
    'A dynamic content placeholder for the name. Takes the place of `name` when both are given, including when it is an\nempty string. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/). Sending null is\naccepted and discarded: `name` is left as sent\n',
  ),
  'restricted_brand_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .or('null')
    .describe(
      'The complete set of brands this form is restricted to. Any brand currently restricting the form whose ID is absent\nfrom the array is removed, so send the full list rather than a partial one. Passing an empty array or null removes\nevery restriction. IDs that do not name an active brand on the account are silently dropped. Only applied on\naccounts with more than one active brand\n',
    ),
  'ticket_field_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .or('null')
    .describe(
      "The complete, ordered set of ticket fields on this form. Any field currently on the form whose ID is absent from\nthe array is REMOVED from the form, so a partial list silently drops fields — send the full list, or omit the\nattribute entirely to leave the form's fields untouched. An empty array and null are also treated as omitted and\ncannot be used to clear the form. The account's system-required fields are prepended automatically\n",
    ),
}).describe(
  "The writable attributes accepted when updating a ticket form. Every attribute is optional and an omitted attribute is\nleft unchanged, but `ticket_field_ids`, `restricted_brand_ids`, `agent_conditions` and `end_user_conditions` are\nreplaced wholesale rather than merged — see each description. A form's `form_type` cannot be changed after creation.\n",
)

export type TicketFormUpdateInputSchema = typeof TicketFormUpdateInputSchema.infer

export const TicketFormUpdateRequestSchema = type({ ticket_form: TicketFormUpdateInputSchema })

export type TicketFormUpdateRequestSchema = typeof TicketFormUpdateRequestSchema.infer

export const TicketFormsResponseSchema = type({
  'ticket_forms?': type(TicketFormObjectSchema).array(),
})

export type TicketFormsResponseSchema = typeof TicketFormsResponseSchema.infer

export const TicketImportRequestSchema = type({ 'ticket?': TicketImportInputSchema })

export type TicketImportRequestSchema = typeof TicketImportRequestSchema.infer

export const TicketMergeInputSchema = type({
  ids: type('number.integer[]').describe('Ids of tickets to merge into the target ticket'),
  'source_comment?': type('string').describe('Private comment to add to the source ticket'),
  'source_comment_is_public?': type('boolean').describe(
    'Whether comment in source tickets are public or private',
  ),
  'target_comment?': type('string').describe('Private comment to add to the target ticket'),
  'target_comment_is_public?': type('boolean').describe(
    'Whether comment in target ticket is public or private',
  ),
})

export type TicketMergeInputSchema = typeof TicketMergeInputSchema.infer

export const TicketMetricEventBreachObjectSchema = type(TicketMetricEventBaseObjectSchema).and(
  type({
    'deleted?': type('boolean').describe(
      'Available if `type` is `breach`. In general, you can ignore any breach event when `deleted` is true. See [deleted](#deleted)',
    ),
  }),
)

export type TicketMetricEventBreachObjectSchema = typeof TicketMetricEventBreachObjectSchema.infer

export const TicketMetricEventGroupSLAObjectSchema = type(TicketMetricEventBaseObjectSchema).and(
  type({
    'group_sla?': type({}).describe(
      'Available if `type` is "apply_group_sla". The Group SLA policy and target being enforced on the ticket and metric in question, if any. See [group_sla](#group_sla)',
    ),
  }),
)

export type TicketMetricEventGroupSLAObjectSchema =
  typeof TicketMetricEventGroupSLAObjectSchema.infer

export const TicketMetricEventSLAObjectSchema = type(TicketMetricEventBaseObjectSchema).and(
  type({
    'sla?': type({}).describe(
      'Available if `type` is `apply_sla`. The SLA policy and target being enforced on the ticket and metric in question, if any. See [sla](#sla)',
    ),
  }),
)

export type TicketMetricEventSLAObjectSchema = typeof TicketMetricEventSLAObjectSchema.infer

export const TicketMetricEventUpdateStatusObjectSchema = type(
  TicketMetricEventBaseObjectSchema,
).and(
  type({
    'status?': type({}).describe(
      'Available if `type` is `update_status`. Minutes since the metric has been open. See [status](#status)',
    ),
  }),
)

export type TicketMetricEventUpdateStatusObjectSchema =
  typeof TicketMetricEventUpdateStatusObjectSchema.infer

export const TicketMetricEventsResponseSchema = type(
  type({ 'ticket_metric_events?': type(TicketMetricEventBaseObjectSchema).array() }),
).and(
  type({
    'count?': 'number.integer',
    'end_of_stream?': type('boolean').describe(
      'Whether the export has caught up with the most recent data',
    ),
    'end_time?': 'number.integer | null',
    'links?': type({ 'next?': 'string | null', 'prev?': 'string | null' }).describe(
      'Cursor pagination links. Present when cursor pagination (page[size]) is used',
    ),
    'meta?': type({
      'after_cursor?': 'string | null',
      'before_cursor?': 'string | null',
      'has_more?': 'boolean',
    }).describe('Cursor pagination metadata. Present when cursor pagination (page[size]) is used'),
    'next_page?': 'string | null',
  }),
)

export type TicketMetricEventsResponseSchema = typeof TicketMetricEventsResponseSchema.infer

export const TicketMetricTimeObjectSchema = type({
  'business?': type('number.integer').describe('Time in business hours'),
  'calendar?': type('number.integer').describe('Time in calendar hours'),
})

export type TicketMetricTimeObjectSchema = typeof TicketMetricTimeObjectSchema.infer

export const TicketMetricObjectSchema = type({
  'agent_wait_time_in_minutes?': TicketMetricTimeObjectSchema.describe(
    'Number of minutes the agent spent waiting during calendar and business hours',
  ),
  'assigned_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the ticket was assigned'),
  'assignee_stations?': type('number.integer').describe('Number of assignees the ticket had'),
  'assignee_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the assignee last updated the ticket'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the record was created'),
  'custom_status_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The date and time the ticket's custom status was last updated"),
  'first_resolution_time_in_minutes?': TicketMetricTimeObjectSchema.describe(
    'Number of minutes to the first resolution time during calendar and business hours',
  ),
  'full_resolution_time_in_minutes?': TicketMetricTimeObjectSchema.describe(
    'Number of minutes to the full resolution during calendar and business hours',
  ),
  'group_stations?': type('number.integer').describe('Number of groups the ticket passed through'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when the client is created'),
  'initially_assigned_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the ticket was initially assigned'),
  'latest_comment_added_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the latest comment was added'),
  'on_hold_time_in_minutes?': TicketMetricTimeObjectSchema.describe('Number of minutes on hold'),
  'reopens?': type('number.integer').describe('Total number of times the ticket was reopened'),
  'replies?': type('number.integer').describe(
    'The number of public replies added to a ticket by an agent',
  ),
  'reply_time_in_minutes?': TicketMetricTimeObjectSchema.describe(
    'Number of minutes to the first reply during calendar and business hours',
  ),
  'reply_time_in_seconds?': TicketMetricTimeObjectSchema.describe(
    'Number of seconds to the first reply during calendar hours, only available for Messaging tickets',
  ),
  'requester_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the requester last updated the ticket'),
  'requester_wait_time_in_minutes?': TicketMetricTimeObjectSchema.describe(
    'Number of minutes the requester spent waiting during calendar and business hours',
  ),
  'solved_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the ticket was solved'),
  'status_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the status of the ticket was last updated'),
  'ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Id of the associated ticket'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the record was last updated'),
  'url?': type('string').describe('The API url of the ticket metric'),
})

export type TicketMetricObjectSchema = typeof TicketMetricObjectSchema.infer

export const TicketMetricsByTicketMetricIdResponseSchema = type({
  'ticket_metric?': TicketMetricObjectSchema,
})

export type TicketMetricsByTicketMetricIdResponseSchema =
  typeof TicketMetricsByTicketMetricIdResponseSchema.infer

export const TicketMetricsResponseSchema = type({
  'ticket_metrics?': type(TicketMetricObjectSchema).array(),
})

export type TicketMetricsResponseSchema = typeof TicketMetricsResponseSchema.infer

export const TicketRedactionConflictErrorSchema = type({
  'description?': type('string').describe('An explanation of the error'),
  'error?': type('string').describe('The error type'),
})

export type TicketRedactionConflictErrorSchema = typeof TicketRedactionConflictErrorSchema.infer

export const TicketRelatedInformationSchema = type({
  'followup_source_ids?': type(type('string').describe('Sources to follow up')).array(),
  'from_archive?': type('boolean').describe('Is true if the current ticket is archived'),
  'incidents?': type('number.integer').describe('A count of related incident occurrences'),
  'jira_issue_ids?': type(type('string').describe('Associated jira issues')).array(),
  'topic_id?': type('string | null').describe(
    'Related topic in the Web portal (deprecated feature)',
  ),
})

export type TicketRelatedInformationSchema = typeof TicketRelatedInformationSchema.infer

export const TicketResponseSchema = type({ 'ticket?': TicketObjectSchema })

export type TicketResponseSchema = typeof TicketResponseSchema.infer

export const TicketSkipCreateInputSchema = type({
  skip: type({
    'reason?': type('string').describe('Reason for skipping the ticket'),
    ticket_id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('ID of the ticket to skip'),
  }),
})

export type TicketSkipCreateInputSchema = typeof TicketSkipCreateInputSchema.infer

export const TicketSkipObjectSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the skip was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'reason?': type('string').describe('Reason for skipping the ticket'),
  'ticket?': TicketObjectSchema.describe(
    'The skipped ticket. See the [Ticket object reference](/api-reference/ticketing/tickets/tickets/#json-format)',
  ),
  'ticket_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the skipped ticket'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the skip was last updated'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the skipping agent'),
})

export type TicketSkipObjectSchema = typeof TicketSkipObjectSchema.infer

export const TicketSkipCreationSchema = type({ 'skip?': TicketSkipObjectSchema })

export type TicketSkipCreationSchema = typeof TicketSkipCreationSchema.infer

export const TicketSkipsResponseSchema = type({ 'skips?': type(TicketSkipObjectSchema).array() })

export type TicketSkipsResponseSchema = typeof TicketSkipsResponseSchema.infer

export const TicketUpdateRequestSchema = type({
  'system_metadata?': type('unknown').describe(
    'System metadata for the request, typically set by internal clients',
  ),
  'ticket?': TicketObjectSchema,
  '+': 'delete',
})

export type TicketUpdateRequestSchema = typeof TicketUpdateRequestSchema.infer

export const TicketUpdateResponseSchema = type({
  'audit?': AuditObjectSchema,
  'ticket?': TicketObjectSchema,
})

export type TicketUpdateResponseSchema = typeof TicketUpdateResponseSchema.infer

export const TicketsCreateRequestSchema = type({ 'tickets?': type(TicketObjectSchema).array() })

export type TicketsCreateRequestSchema = typeof TicketsCreateRequestSchema.infer

export const TicketsResponseSchema = type({ 'tickets?': type(TicketObjectSchema).array() })

export type TicketsResponseSchema = typeof TicketsResponseSchema.infer

export const TicketsUpdateRequestSchema = type(
  type({
    ticket: type(TicketObjectSchema).and(
      type({
        'additional_tags?': type('string[]').describe(
          'Tags to add to existing tags without overwriting',
        ),
        'remove_tags?': type('string[]').describe('Tags to remove from the ticket'),
      }),
    ),
  }),
).or(
  type({
    tickets: type(
      type(
        type(TicketObjectSchema).and(
          type({
            'additional_tags?': type('string[]').describe(
              'Tags to add to existing tags without overwriting',
            ),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The ID of the ticket to update'),
            'remove_tags?': type('string[]').describe('Tags to remove from the ticket'),
          }),
        ),
      ).array(),
    ).and(type('unknown[] <= 100')),
  }),
)

export type TicketsUpdateRequestSchema = typeof TicketsUpdateRequestSchema.infer

export const TimeBasedExportIncrementalTicketsResponseSchema = type({
  'count?': 'number.integer',
  'end_of_stream?': 'boolean',
  'end_time?': 'number.integer',
  'next_page?': 'string | null',
  'tickets?': type(TicketObjectSchema).array(),
}).describe('See [Tickets](/api-reference/ticketing/tickets/tickets/) for a detailed example.\n')

export type TimeBasedExportIncrementalTicketsResponseSchema =
  typeof TimeBasedExportIncrementalTicketsResponseSchema.infer

export const TimeBasedExportIncrementalUsersResponseSchema = type({
  'count?': 'number.integer',
  'end_of_stream?': 'boolean',
  'end_time?': 'number.integer',
  'next_page?': 'string | null',
  'users?': type(UserObjectSchema).array(),
})

export type TimeBasedExportIncrementalUsersResponseSchema =
  typeof TimeBasedExportIncrementalUsersResponseSchema.infer

export const TokenRequestSchema = type({
  'auth_origin?': type('string').describe(
    'Optional identifier tracking where the authentication request originated,\nused for analytics and logging.\n',
  ),
  'brand_id?': type('string').describe(
    'Optional brand identifier for multi-brand accounts. When specified, the\nlookup and token generation will be scoped to that brand if brand user\nseparation is enabled.\n',
  ),
  email: type('string.email').describe(
    'Email address to send the OTP token to. The endpoint will look up a user\nwith this email and send them a token if they are permitted to use SSO\nbypass (typically account owners and/or admins).\n',
  ),
  'return_to_on_failure?': type('string').describe(
    "Optional URL to redirect to if authentication fails. Currently accepted\nby the controller's parameter allowlist but may not be actively used by\nthis endpoint.\n",
  ),
}).describe(
  'Request payload for `POST /access/token`, used to request a one-time password\naccess token via email. The controller accepts several optional parameters\nthat provide context for the authentication flow.\n',
)

export type TokenRequestSchema = typeof TokenRequestSchema.infer

export const TokenResponseSchema = type({
  success: type('boolean').describe(
    'Always returns `true` to indicate the request was processed. This does\nnot confirm that an email was sent - the actual delivery depends on\nSSO bypass configuration and user permissions.\n',
  ),
}).describe(
  'Response from `POST /access/token`. Always returns a success indicator\nregardless of whether a token was actually sent, to prevent email\nenumeration attacks.\n',
)

export type TokenResponseSchema = typeof TokenResponseSchema.infer

export const TrialAccountAddressInputSchema = type({
  'city?': type('string | null').describe('City.'),
  phone: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('number.integer')
    .describe(
      'Contact phone number. A missing or blank value returns `422 Unprocessable Entity` with "Address phone can\'t be blank" (`Zendesk::Accounts::CreationParamsValidator`). No format is enforced.',
    ),
  'province?': type('string | null').describe('State, province or region.'),
  'street?': type('string | null').describe('Street address.'),
  'zip?': type('string | null').describe('Postal code.'),
}).describe(
  'Contact address for the trial account. Corresponds to `Api::V2::AccountsController::ADDRESS_PARAMETER`.',
)

export type TrialAccountAddressInputSchema = typeof TrialAccountAddressInputSchema.infer

export const TrialAccountAgentInputSchema = type({
  'email?': type('string').describe("The agent's email address."),
  'name?': type('string').describe("The agent's full name."),
  'role?': type('string').describe(
    "The agent's role, for example `Admin` or `Agent`. Not validated by this controller.",
  ),
}).describe(
  'An additional agent to create in the new account. Corresponds to `Api::V2::AccountsController::AGENTS_PARAMETER`.',
)

export type TrialAccountAgentInputSchema = typeof TrialAccountAgentInputSchema.infer

export const TrialAccountRemoteAuthenticationInputSchema = type({
  'fingerprint?': type('string | null').describe(
    "Fingerprint of the identity provider's signing certificate, for SAML configurations.",
  ),
  'remote_login_url?': type('string').describe(
    'The URL users are redirected to in order to sign in.',
  ),
  'remote_logout_url?': type('string | null').describe(
    'The URL users are redirected to after signing out.',
  ),
  'type?': type('string').describe(
    'The single sign-on protocol, for example `saml`. Not validated by this controller.',
  ),
}).describe(
  'Single sign-on configuration for the new account. Corresponds to the `remote_authentication` member of `Api::V2::AccountsController::ACCOUNT_PARAMETER`.',
)

export type TrialAccountRemoteAuthenticationInputSchema =
  typeof TrialAccountRemoteAuthenticationInputSchema.infer

export const TrialAccountInputSchema = type({
  '_zd_choose_shard_udupi?': type('number.integer | null').describe(
    'Preferred database shard for the new account. Formerly read by `Zendesk::Accounts::Initializer` on the Classic creation path, which PLATOPS-1372 removed; the value is now accepted and forwarded verbatim, and whether the account service honours it is outside this repository.',
  ),
  'currency?': type('string | null').describe('Currency code for the account.'),
  'employee_service_suite_trial?': type('boolean | null | string | number.integer').describe(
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
  'multiproduct?': type('boolean | null | string | number.integer').describe(
    "Legacy switch for the account's product configuration. PLATOPS-1372 removed the multiproduct branch and the legacy Classic fallback from `create`, so this controller no longer reads the value and it has no effect on which service handles the request. It is still accepted by the parameter gate and forwarded verbatim to the account service like every other permitted property; whether it affects provisioning is decided by the account service, outside this repository. The value the account service returns is echoed back as `account.multiproduct` in the response body.",
  ),
  'name?': type('string | null').describe(
    "The name of the account. Not enforced by this controller's own gates; accepted and forwarded to the account service, which decides whether it is required. `null` and omission are indistinguishable here.",
  ),
  'remote_authentication?': type(TrialAccountRemoteAuthenticationInputSchema)
    .or(type(type({})).or('null'))
    .describe(
      'Single sign-on configuration for the new account. Accepted and forwarded to the account service verbatim; this controller does not read it.',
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
  'suite_trial?': type('boolean | null | string | number.integer').describe(
    'Provisions a `suite` trial SKU instead of the default `support` SKU. Also copied into `trial_extras.suite_trial` when present. Declared as a boolean in the parameter gate, which also accepts and coerces the string and integer spellings `"true"`, `"1"`, `"on"`, `1`, `"false"`, `"0"` and `0`.',
  ),
  'utc_offset?': type('number.integer | null | string').describe(
    'Time zone for the new account, given either as a UTC offset (for example `7` or `"7"`) or as an ActiveSupport time zone name. Resolved by `Account::Localization.utc_to_tz` into `account.time_zone`; an unrecognised, empty or `null` value falls back to `Eastern Time (US & Canada)`.',
  ),
  'zendesk_suite_trial?': type('boolean | null | string | number.integer').describe(
    'Provisions a Zendesk Suite trial (a professional-plan `zendesk_suite` SKU expiring in 14 days) rather than the default SKU. Enabled by any value the parameter gate coerces to true (`1`, `"1"`, `true`, `"true"`, `"on"`); every other value is ignored. Evaluated before `employee_service_suite_trial`.',
  ),
}).describe(
  'Attributes of the trial account to provision. Corresponds to `Api::V2::AccountsController::ACCOUNT_PARAMETER`.',
)

export type TrialAccountInputSchema = typeof TrialAccountInputSchema.infer

export const TrialAccountObjectSchema = type({
  'name?': type('string').describe('The name of the account'),
  'subdomain?': type('string').describe('The subdomain of the account'),
  'url?': type('string').describe('The URL of the account'),
})

export type TrialAccountObjectSchema = typeof TrialAccountObjectSchema.infer

export const TrialAccountOwnerInputSchema = type({
  email: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The owner's email address. A malformed address returns `422 Unprocessable Entity` (`Zendesk::Accounts::CreationParamsValidator#valid_owner_email`).",
    ),
  'is_verified?': type('string | null | boolean | number.integer').describe(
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
}).describe(
  'Attributes of the owner to create alongside the trial account. Corresponds to `Api::V2::AccountsController::OWNER_PARAMETER`.',
)

export type TrialAccountOwnerInputSchema = typeof TrialAccountOwnerInputSchema.infer

export const TrialAccountPartnerInputSchema = type({
  'name?': type('string').describe(
    "The partner's name. Accepted and forwarded to the account service verbatim; this controller does not read it.",
  ),
  'url?': type('string').describe(
    "The partner's URL. Accepted and forwarded to the account service verbatim; this controller does not read it.",
  ),
}).describe(
  'Reseller/partner attribution for the new account. Corresponds to `Api::V2::AccountsController::PARTNER_PARAMETER`.',
)

export type TrialAccountPartnerInputSchema = typeof TrialAccountPartnerInputSchema.infer

export const TrialAccountRequestSchema = type({
  account: TrialAccountInputSchema.describe('Attributes of the account to provision.'),
  address: TrialAccountAddressInputSchema.describe(
    'Contact address of the account. Only `phone` is required.',
  ),
  'agents?': type(type(TrialAccountAgentInputSchema).array())
    .or('null')
    .describe(
      'Additional agents to invite into the new account. Forwarded to the account creator; this controller does not read the value.',
    ),
  'force_pod_id?': type('string | null').describe(
    'Pins the new account to a specific pod. When present it is forwarded as `pod_id` to the account creator.',
  ),
  owner: TrialAccountOwnerInputSchema.describe('Attributes of the account owner to create.'),
  'partner?': type(TrialAccountPartnerInputSchema)
    .or(type(type({})).or('null'))
    .describe(
      'Reseller/partner attribution for the account. Accepted and forwarded to the account service verbatim; this controller does not read it. The `partner_name`/`partner_url` account settings these historically became were written on the Classic creation path, removed by PLATOPS-1372.',
    ),
  'trial_extras?': type('unknown | null').describe(
    'Free-form bag of trial metadata. Every value is coerced to a string, and the controller then injects `confirm_origin`, `creation_channel`, `original_remote_ip`, `region`, and copies `account.source` and `account.suite_trial` into it (`AccountsController#account_creation_params_trial_extras`). Declared as `Parameters.anything`, so a non-object value passes the parameter gate but then fails when the controller iterates it.',
  ),
}).describe(
  'Payload for provisioning a trial account through the reseller API. This controller does not filter the payload down before use: after the parameter gate it forwards the whole request body verbatim to the account creator, adding `skus`, `pod_id` and the derived `account.time_zone`, `account.locale`, `account.account_type` and `owner.is_verified`. Every request goes to `api/services/accounts` on the account service, with the SKU chosen by `account.zendesk_suite_trial` and `account.employee_service_suite_trial`; the multiproduct branch and the legacy Classic fallback that PLATOPS-1372 removed were the only alternatives. All requests merge a `trial_extras` bag into the payload. Unknown keys are stripped before the request is forwarded.',
)

export type TrialAccountRequestSchema = typeof TrialAccountRequestSchema.infer

export const TrialAccountResponseSchema = type({ 'account?': TrialAccountObjectSchema })

export type TrialAccountResponseSchema = typeof TrialAccountResponseSchema.infer

export const TriggerActionDefinitionObjectSchema = type({
  'group?': 'string',
  'nullable?': 'boolean',
  'repeatable?': 'boolean',
  'subject?': 'string',
  'title?': 'string',
  'type?': 'string',
  'values?': type(type({ 'enabled?': 'boolean', 'title?': 'string', 'value?': 'string' })).array(),
})

export type TriggerActionDefinitionObjectSchema = typeof TriggerActionDefinitionObjectSchema.infer

export const TriggerChangeObjectSchema = type({
  'change?': type('string').describe('One of `-`, `+`, `=` representing the type of change'),
  'content?': type(type(type('boolean').or('string | null')).or('number.integer'))
    .or(type('string | number.integer | boolean').array())
    .describe('The value of the item it represents'),
})

export type TriggerChangeObjectSchema = typeof TriggerChangeObjectSchema.infer

export const TriggerActionDiffObjectSchema = type({
  'field?': type(TriggerChangeObjectSchema)
    .array()
    .describe('An array of [change](#change) objects.'),
  'value?': type(TriggerChangeObjectSchema)
    .array()
    .describe('An array of [change](#change) objects.'),
})

export type TriggerActionDiffObjectSchema = typeof TriggerActionDiffObjectSchema.infer

export const TriggerBulkUpdateItemSchema = type({
  'active?': type('boolean').describe('The active status of the ticket trigger (true or false)'),
  'category_id?': type('string').describe(
    'The ID of the new category the ticket trigger is to be moved to',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the ticket trigger to update'),
  'position?': type('number.integer').describe('The new position of the ticket trigger'),
})

export type TriggerBulkUpdateItemSchema = typeof TriggerBulkUpdateItemSchema.infer

export const TriggerBulkUpdateRequestSchema = type({
  'triggers?': type(type(TriggerBulkUpdateItemSchema).array()).and(type('unknown[] <= 100')),
})

export type TriggerBulkUpdateRequestSchema = typeof TriggerBulkUpdateRequestSchema.infer

export const TriggerCategoryRuleCountsSchema = type({
  'active_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'inactive_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TriggerCategoryRuleCountsSchema = typeof TriggerCategoryRuleCountsSchema.infer

export const TriggerCategoriesResponseSchema = type({
  'trigger_categories?': type(TriggerCategoryRuleCountsSchema).array(),
})

export type TriggerCategoriesResponseSchema = typeof TriggerCategoriesResponseSchema.infer

export const TriggerCategoryIdSchema = type('string')

export type TriggerCategoryIdSchema = typeof TriggerCategoryIdSchema.infer

export const TriggerCategoryRequestSchema = type({
  'name?': 'string',
  'position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TriggerCategoryRequestSchema = typeof TriggerCategoryRequestSchema.infer

export const TriggerCategoryRequestRequiredSchema = type({ name: 'unknown' })

export type TriggerCategoryRequestRequiredSchema = typeof TriggerCategoryRequestRequiredSchema.infer

export const TriggerCategoryResponseSchema = type({ 'trigger_category?': TriggerCategorySchema })

export type TriggerCategoryResponseSchema = typeof TriggerCategoryResponseSchema.infer

export const TriggerConditionDiffObjectSchema = type({
  'field?': type(TriggerChangeObjectSchema)
    .array()
    .describe('An array of [change](#change) objects'),
  'operator?': type(TriggerChangeObjectSchema)
    .array()
    .describe('An array of [change](#change) objects'),
  'value?': type(TriggerChangeObjectSchema)
    .array()
    .describe('An array of [change](#change) objects'),
})

export type TriggerConditionDiffObjectSchema = typeof TriggerConditionDiffObjectSchema.infer

export const TriggerConditionsDiffObjectSchema = type({
  'all?': type(type(TriggerConditionDiffObjectSchema).array()).or('null'),
  'any?': type(type(TriggerConditionDiffObjectSchema).array()).or('null'),
})

export type TriggerConditionsDiffObjectSchema = typeof TriggerConditionsDiffObjectSchema.infer

export const TriggerDefinitionObjectSchema = type({
  'actions?': type(TriggerActionDefinitionObjectSchema).array(),
  'conditions_all?': type(TriggerConditionDefinitionObjectAllSchema).array(),
  'conditions_any?': type(TriggerConditionDefinitionObjectAnySchema).array(),
})

export type TriggerDefinitionObjectSchema = typeof TriggerDefinitionObjectSchema.infer

export const TriggerDefinitionResponseSchema = type({
  'definitions?': TriggerDefinitionObjectSchema,
})

export type TriggerDefinitionResponseSchema = typeof TriggerDefinitionResponseSchema.infer

export const TriggerLimitsResponseSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of active ticket triggers on the account'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The maximum number of active ticket triggers allowed on the account's plan"),
})

export type TriggerLimitsResponseSchema = typeof TriggerLimitsResponseSchema.infer

export const TriggerReorderRequestSchema = type({
  trigger_ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The ID of an active ticket trigger in the account'),
  )
    .array()
    .describe(
      'The complete set of active ticket trigger ids in the account, in the firing order to apply. Each id\'s new position is its 1-based index in this array. The array must contain exactly the ids of every **active** ticket trigger in the account — no more, no fewer. A partial or padded list is rejected with a `400 Bad Request` ("Invalid attribute: all triggers are not provided") and nothing is reordered, so a generated call must first read the account\'s active ticket triggers and send all of them. Inactive triggers are not reordered and must not be included. An empty array is only accepted on an account that has no active ticket triggers; otherwise it is the same `400`. Omitting the property is not supported.',
    ),
})

export type TriggerReorderRequestSchema = typeof TriggerReorderRequestSchema.infer

export const TriggerResponseSchema = type({ 'trigger?': TriggerObjectSchema })

export type TriggerResponseSchema = typeof TriggerResponseSchema.infer

export const TriggerRevisionErrorResponseSchema = type({
  'error?': type({ 'message?': 'string', 'title?': 'string' }),
})

export type TriggerRevisionErrorResponseSchema = typeof TriggerRevisionErrorResponseSchema.infer

export const TriggerSnapshotObjectSchema = type({
  'actions?': type(TriggerActionObjectSchema)
    .array()
    .describe('An array of [Actions](#actions) describing what the ticket trigger will do'),
  'active?': type('boolean').describe('Whether the ticket trigger is active'),
  'category_name?': type('string | null').describe(
    'The name of the trigger category at the time of the revision',
  ),
  'conditions?': TriggerConditionsObjectSchema,
  'description?': type('string | null').describe('The description of the ticket trigger'),
  'title?': type('string').describe('The title of the ticket trigger'),
})

export type TriggerSnapshotObjectSchema = typeof TriggerSnapshotObjectSchema.infer

export const TriggerRevisionObjectSchema = type({
  'author_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the user who made the revision'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the revision was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the revision'),
  'snapshot?': TriggerSnapshotObjectSchema,
  'url?': type('string').describe('The API url of this revision'),
})

export type TriggerRevisionObjectSchema = typeof TriggerRevisionObjectSchema.infer

export const TriggerRevisionResponseSchema = type({
  'trigger_revision?': TriggerRevisionObjectSchema,
  'users?': type(UserObjectSchema)
    .array()
    .describe('The user that authored the revision, sideloaded when `include=users` is requested'),
})

export type TriggerRevisionResponseSchema = typeof TriggerRevisionResponseSchema.infer

export const TriggerRevisionsResponseSchema = type({
  'after_cursor?': type('string | null').describe(
    'The cursor to request more recent results. Null if no more records are available',
  ),
  'after_url?': type('string | null').describe(
    'The API url that requests more recent results. Null if no more records are available',
  ),
  'before_cursor?': type('string | null').describe(
    'The cursor to request older results. Null if no more records are available',
  ),
  'before_url?': type('string | null').describe(
    'The API url that requests older results. Null if no more records are available',
  ),
  'count?': type('number.integer').describe('Total number of revisions across all pages'),
  'trigger_revisions?': type(
    type(TriggerRevisionObjectSchema).and(
      type({
        'diff?': type({
          'actions?': type(TriggerActionDiffObjectSchema)
            .array()
            .describe('An array that contain [action diff objects](#Action Diffs)'),
          'active?': type(TriggerChangeObjectSchema)
            .array()
            .describe('An array of [change](#change) objects'),
          'category_name?': type(TriggerChangeObjectSchema)
            .array()
            .describe('An array of [change](#change) objects'),
          'conditions?': TriggerConditionsDiffObjectSchema,
          'description?': type(TriggerChangeObjectSchema)
            .array()
            .describe('An array of [change](#change) objects'),
          'source_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the source revision'),
          'target_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the target revision'),
          'title?': type(TriggerChangeObjectSchema)
            .array()
            .describe('An array of [change](#change) objects'),
        }).describe('Changes introduced in this revision'),
      }),
    ),
  )
    .array()
    .describe('A list of revisions of the ticket trigger'),
  'users?': type(UserObjectSchema)
    .array()
    .describe(
      'The users that authored the revisions, sideloaded when `include=users` is requested',
    ),
})

export type TriggerRevisionsResponseSchema = typeof TriggerRevisionsResponseSchema.infer

export const TriggerUpdateObjectSchema = type({
  'actions?': type(TriggerActionObjectSchema)
    .array()
    .describe(
      'An array of actions describing what the ticket trigger will do. See [Actions reference](/documentation/ticketing/reference-guides/actions-reference)',
    ),
  'active?': type('boolean').describe('Whether the ticket trigger is active'),
  'all?': type(TriggerConditionObjectSchema)
    .array()
    .describe('Legacy format for conditions (deprecated). Use conditions.all instead'),
  'any?': type(TriggerConditionObjectSchema)
    .array()
    .describe('Legacy format for conditions (deprecated). Use conditions.any instead'),
  'brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the brand the ticket trigger belongs to'),
  'category?': type({ 'name?': 'string', 'position?': 'number.integer' }).describe(
    'A category to create and assign to the trigger',
  ),
  'category_id?': type('string | null').describe(
    'The ID of the category the ticket trigger belongs to',
  ),
  'conditions?': TriggerConditionsObjectSchema,
  'created_at?': type('string').describe('The time the ticket trigger was created'),
  'default?': type('boolean').describe('If true, the ticket trigger is a standard trigger'),
  'description?': type('string').describe('The description of the ticket trigger'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'position?': type('number.integer').describe(
    'Position of the ticket trigger, determines the order they will execute in',
  ),
  'raw_title?': type('string').describe('The raw format of the title of the ticket trigger'),
  'restriction?': type('unknown | null').describe(
    'Access restriction for this trigger. A null value allows unrestricted access',
  ),
  'title?': type('string').describe('The title of the ticket trigger'),
  'updated_at?': type('string').describe('The time of the last update of the ticket trigger'),
  'url?': type('string').describe('The url of the ticket trigger'),
})

export type TriggerUpdateObjectSchema = typeof TriggerUpdateObjectSchema.infer

export const TriggerUpdateRequestSchema = type({ 'trigger?': TriggerUpdateObjectSchema })

export type TriggerUpdateRequestSchema = typeof TriggerUpdateRequestSchema.infer

export const TriggerValidationResponseSchema = type({
  'errors?': type(
    type({
      'code?': type('string').describe('Machine readable error code, when available'),
      'field?': type('string').describe('The trigger attribute the error applies to'),
      'message?': type('string').describe('Human readable description of the validation error'),
    }),
  )
    .array()
    .describe(
      'Validation errors found on the submitted ticket trigger definition. Empty when `valid` is true',
    ),
  'valid?': type('boolean').describe('Whether the submitted ticket trigger definition is valid'),
})

export type TriggerValidationResponseSchema = typeof TriggerValidationResponseSchema.infer

export const TriggerWithCategoryRequestSchema = type({ 'trigger?': TriggerObjectSchema })

export type TriggerWithCategoryRequestSchema = typeof TriggerWithCategoryRequestSchema.infer

export const TriggersResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'triggers?': type(TriggerObjectSchema).array(),
})

export type TriggersResponseSchema = typeof TriggersResponseSchema.infer

export const TwitterChannelObjectSchema = type({
  'allow_reply?': type('boolean').describe('If replies are allowed for this handle'),
  'avatar_url?': type('string').describe('The profile image url of the handle'),
  'brand_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('What brand the handle is associated with'),
  'can_reply?': type('boolean').describe('If replies are allowed for this handle'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the handle was created'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'name?': type('string').describe('The profile name of the handle'),
  screen_name: type('string').describe('The X handle'),
  twitter_user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The country's code"),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the handle'),
})

export type TwitterChannelObjectSchema = typeof TwitterChannelObjectSchema.infer

export const TwitterChannelResponseSchema = type({
  'monitored_twitter_handle?': TwitterChannelObjectSchema,
})

export type TwitterChannelResponseSchema = typeof TwitterChannelResponseSchema.infer

export const TwitterChannelTwicketStatusResponseSchema = type({
  'statuses?': type(
    type({
      'favorited?': 'boolean',
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'retweeted?': 'boolean',
      'user_followed?': 'boolean',
    }),
  ).array(),
})

export type TwitterChannelTwicketStatusResponseSchema =
  typeof TwitterChannelTwicketStatusResponseSchema.infer

export const TwitterChannelsResponseSchema = type({
  'monitored_twitter_handles?': type(TwitterChannelObjectSchema).array(),
})

export type TwitterChannelsResponseSchema = typeof TwitterChannelsResponseSchema.infer

export const TwitterEventErrorResponseSchema = type({
  error: type('string').describe('Human-readable error message.'),
}).describe('Error response for the X (Twitter) events webhook.')

export type TwitterEventErrorResponseSchema = typeof TwitterEventErrorResponseSchema.infer

export const UpdateApiTokenRequestSchema = type({
  api_token: type({
    'active?': type('boolean').describe(
      'If set to false, deactivates the token so it can no longer authenticate API requests',
    ),
    'description?': type('string').describe(
      'The description of the token that displays in the Admin Center',
    ),
  }),
})

export type UpdateApiTokenRequestSchema = typeof UpdateApiTokenRequestSchema.infer

export const UpdateEmailSettingsRequestSchema = type({
  settings: type({ email: AccountSettingsEmailObjectSchema }),
})

export type UpdateEmailSettingsRequestSchema = typeof UpdateEmailSettingsRequestSchema.infer

export const UpdateGroupRequestSchema = type({
  group: type({
    'description?': type('string').describe('The description of the group'),
    'is_public?': type('boolean').describe(
      "If true, the group is public.\nIf false, the group is private.\nYou can't change a private group to a public group\n",
    ),
    'name?': type('string').describe('The name of the group'),
  }),
})

export type UpdateGroupRequestSchema = typeof UpdateGroupRequestSchema.infer

export const UpdateOrganizationRequestSchema = type({
  'organization?': OrganizationUpdateInputSchema,
})

export type UpdateOrganizationRequestSchema = typeof UpdateOrganizationRequestSchema.infer

export const UpdateTicketFormStatusesParamsSchema = type({
  ticket_form_status: type(TicketFormStatusesUpdateParamsSchema).array(),
})

export type UpdateTicketFormStatusesParamsSchema = typeof UpdateTicketFormStatusesParamsSchema.infer

export const UrlObjectSchema = type({ 'url?': 'string' })

export type UrlObjectSchema = typeof UrlObjectSchema.infer

export const UserBrandSeparationInputSchema = type({
  brand_id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  ).or(
    type('string')
      .and(/^\s*(?:[0-9]+|-0+)\s*$/)
      .describe('The same non-negative signed 64-bit bounds apply after integer coercion'),
  ),
  'scope?': "'brand'",
}).describe(
  'A destination brand scope. The brand must be active and currently accept\nusers into its separated scope. Supplying brand_id without scope infers\nscope: brand. Numeric-string IDs are coerced to integers by the API.\n',
)

export type UserBrandSeparationInputSchema = typeof UserBrandSeparationInputSchema.infer

export const UserCloneRequestSchema = type({
  user: type({ separation: UserBrandSeparationInputSchema }),
})

export type UserCloneRequestSchema = typeof UserCloneRequestSchema.infer

export const UserIdentityInputSchema = type({
  'auto_ownership?': type('boolean').describe(
    'When true, creates the email identity as "owned", or as "shared" if another user owns the address. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'ownership?': type("'owned' | 'shared'").describe(
    'Sets the email identity to "owned" or "shared". Defaults to "owned". See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'primary?': type('boolean').describe(
    'If the identity is the primary identity. Writable only when creating, not when updating.',
  ),
  type: "'email' | 'twitter' | 'facebook' | 'google' | 'phone_number' | 'agent_forwarding' | 'any_channel' | 'foreign' | 'sdk' | 'messaging'",
  value: 'string',
  'verification_method?': type("'none' | 'low' | 'sso' | 'embed' | 'full'").describe(
    'Indicates the state of user identity verification.',
  ),
  'verified?': type('boolean').describe(
    "If the identity has been verified. Deprecated. Use `verification_method` as a more accurate representation of a user's state of verification.",
  ),
})

export type UserIdentityInputSchema = typeof UserIdentityInputSchema.infer

export const UserCreateInputSchema = type({
  'active_brand_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The id of the brand to assign to the user'),
  'agent_brand_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'alias?': type('string | null').describe('An alias displayed to end users'),
  'auto_ownership?': type('boolean').describe(
    'When true, creates the identity specified by `email` as "owned", or as "shared" if another user owns the address. Does not apply to `identities[]`. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'custom_role_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('A custom role if the user is an agent on the Enterprise plan or above'),
  'default_group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("The id of the user's default group"),
  'details?': type('string | null').describe(
    'Any details you want to store about the user, such as an address',
  ),
  'email?': 'string',
  'external_id?': type('string | null').describe('A unique identifier from another system'),
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("The id of the user's default group. Alias for default_group_id"),
  'group_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The ids of the groups to assign to the user'),
  'identities?': type(UserIdentityInputSchema).array(),
  'language?': type('string | null').describe("The user's language preference. Alias for locale."),
  'locale?': type('string | null').describe(
    'The user\'s locale. A BCP-47 compliant tag for the locale. If both "locale" and "locale_id" are present on create or update, "locale_id" is ignored and only "locale" is used.',
  ),
  'locale_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("The user's language identifier"),
  'moderator?': type('boolean | null').describe(
    'Designates whether the user has forum moderation capabilities',
  ),
  name: 'string',
  'notes?': type('string | null').describe('Any notes you want to store about the user'),
  'only_private_comments?': type('boolean | null').describe(
    'true if the user can only create private comments',
  ),
  'organization?': type({ name: 'string' }),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("The id of the user's organization"),
  'organization_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .or('null')
    .describe("The ids of the user's organizations"),
  'organization_name?': type('string | null').describe(
    "The name of the user's organization (deprecated, use organization object instead)",
  ),
  'password?': type('string').describe("The user's password"),
  'phone?': type('string | null').describe("The user's primary phone number"),
  'remote_photo_url?': type('string | null').describe(
    "A URL pointing to the user's profile picture",
  ),
  'role?': 'string',
  'separation?': type(
    type({ scope: "'account'", '+': 'reject' }).describe('Scopes the user to the full account.'),
  )
    .or(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The id of the brand to scope the end user to.'),
        scope: "'brand'",
        '+': 'reject',
      }).describe('Scopes the user to a specific brand.'),
    )
    .describe(
      'Assigns the end user to a specific brand when brand separation is enabled.\nOnly applicable to end users (not agents or admins). Immutable after creation.\n',
    ),
  'shared_phone_number?': type('boolean | null').describe(
    'Whether the phone number is shared or not',
  ),
  'signature?': type('string | null').describe(
    "The user's signature. Only agents and admins can have signatures",
  ),
  'skip_verify_email?': type('boolean | null').describe(
    "If true, the user won't receive a verification email",
  ),
  'suspended?': type('boolean | null').describe('If the user is suspended'),
  'tags?': type('string[] | null').describe("The user's tags"),
  'ticket_restriction?': type('string | null').describe(
    'Specifies which tickets the user has access to',
  ),
  'time_zone?': type('string | null').describe("The user's time zone"),
  'user_fields?': type('unknown | null').describe("Values of custom fields in the user's profile"),
  'verified?': type('boolean | null').describe("Any of the user's identities is verified"),
})

export type UserCreateInputSchema = typeof UserCreateInputSchema.infer

export const UserEntitlementObjectSchema = type({
  'is_active?': type('boolean').describe('Whether the entitlement is active for the product'),
  'name?': type('string').describe('The role name for the product entitlement'),
})

export type UserEntitlementObjectSchema = typeof UserEntitlementObjectSchema.infer

export const UserEntitlementsFullResponseSchema = type({
  'entitlements?': type({
    'chat?': UserEntitlementObjectSchema,
    'explore?': UserEntitlementObjectSchema,
    'guide?': UserEntitlementObjectSchema,
    'talk?': UserEntitlementObjectSchema,
  }).describe('Entitlements for Zendesk products (Live Chat, Explore, Voice, Knowledge)'),
})

export type UserEntitlementsFullResponseSchema = typeof UserEntitlementsFullResponseSchema.infer

export const UserEntitlementsFullUpdateRequestSchema = type({
  'entitlements?': type({ 'explore?': UserEntitlementObjectSchema }).describe(
    'Entitlements to update, keyed by product. Currently only `explore` (Explore) is accepted; other product keys (`chat` for Live Chat, `talk` for Voice, `guide` for Knowledge) are reserved and ignored.',
  ),
})

export type UserEntitlementsFullUpdateRequestSchema =
  typeof UserEntitlementsFullUpdateRequestSchema.infer

export const UserFieldOptionInputSchema = type({
  name: type('string').describe('The presentation name of the option. Must not be blank'),
  'raw_name?': type('string | null').describe(
    "The dynamic content placeholder for the option's name. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen supplied, this value is written to `name` and any `name` sent alongside it is discarded. Sending null is\naccepted and discarded: `name` is left as sent.\n",
  ),
  value: type('string').describe(
    "The tag value applied to the user when the option is selected. Must be unique across the account's field options",
  ),
}).describe('An option for a `dropdown`, `tagger`, or `multiselect` custom user field.')

export type UserFieldOptionInputSchema = typeof UserFieldOptionInputSchema.infer

export const UserFieldPermissionsRoleInputSchema = type({
  'role_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the custom agent role'),
  'scopes?': type("'read' | 'update'")
    .array()
    .describe(
      'The scopes granted to the role. `["update"]` on its own is rejected with a 400, because update access requires read\naccess. `["read"]` on its own is only honored on accounts with the `permissions_custom_user_fields_read_only_release`\nfeature enabled; without it, the API silently upgrades the role to `["read", "update"]`.\n',
    ),
}).describe("A custom agent role's access to a user field's values.")

export type UserFieldPermissionsRoleInputSchema = typeof UserFieldPermissionsRoleInputSchema.infer

export const UserFieldPermissionsInputSchema = type(
  type({
    'restrict_access_by_role?': type('boolean | null').describe(
      "Whether access to this field's values is restricted to the roles listed in `roles`. When false, all agents retain\naccess. Null is treated as false, so sending null lifts the restriction rather than leaving it unchanged.\n",
    ),
    'roles?': type(type(UserFieldPermissionsRoleInputSchema).array())
      .or('null')
      .describe(
        "The custom agent roles granted access to this field, and the scopes each is granted. This list is a full\nreplacement, and null is treated the same as `[]`: sending either alongside `restrict_access_by_role: true` leaves\nonly the account's admin roles with access and drops every other role's grant.\n",
      ),
  }),
)
  .or('null')
  .describe(
    "Restricts which agent roles can read and update this field's values. Only honored on accounts with the\n`permissions_custom_user_fields` feature enabled; on all other accounts the key is accepted and silently ignored.\nSending null is equivalent to omitting the key and leaves any existing permissions untouched.\n",
  )

export type UserFieldPermissionsInputSchema = typeof UserFieldPermissionsInputSchema.infer

export const UserFieldRelationshipFilterConditionSchema = type({
  'field?': type('string | null').describe(
    'The field the condition applies to. Effectively required: a condition with a null or missing `field` is silently\ndiscarded from the filter rather than rejected.\n',
  ),
  'operator?': type('string | null').describe(
    'The comparison operator for the condition. Defaults to `is` when omitted or null',
  ),
  'value?': type('string | null | string[]').describe(
    'The value or values to compare against. Accepts a string, an array of strings, or null',
  ),
}).describe(
  "A single condition used to filter which records a lookup field's autocomplete returns.",
)

export type UserFieldRelationshipFilterConditionSchema =
  typeof UserFieldRelationshipFilterConditionSchema.infer

export const UserFieldInputSchema = type({
  'active?': type('boolean | null').describe(
    'Whether this field is available. Defaults to `true`; sending null has the same effect',
  ),
  'custom_field_options?': type(type(UserFieldOptionInputSchema).array())
    .or('null')
    .describe(
      "Required for `dropdown`, `tagger`, and `multiselect` fields; at least one option must be supplied. The array order\ndetermines each option's position.\n\nDo not send this for any other field type. It is not ignored: the options association is defined on every field\ntype, so the options are persisted against a field that can never present them, leaving unreachable rows behind.\n\nSending null is equivalent to omitting the key: no options are created. An empty array behaves the same way on\ncreate.\n",
    ),
  'description?': type('string | null').describe(
    "User-defined description of this field's purpose. Defaults to the field's `title` when omitted; sending null has\nthe same effect and writes the `title` into `description`, rather than leaving it empty.\n",
  ),
  key: type('string').describe(
    'A unique key that identifies this custom field. Used for updating the field and referencing in placeholders.\nMay contain only letters, digits, and underscores, must contain at least one letter or underscore, and is limited\nto 255 characters. The values `count`, `reorder`, `check_permissions`, and `show_many` are reserved. Cannot be\nchanged after creation.\n',
  ),
  'permissions?': UserFieldPermissionsInputSchema,
  'position?': type('number.integer | null').describe(
    "Ordering of the field relative to other fields. The field is inserted at this index in the account's existing user\nfield order; when omitted or null, the field is appended last.\n",
  ),
  'raw_description?': type('string | null').describe(
    'The dynamic content placeholder for the description. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen supplied, this value is written to `description` and any `description` sent alongside it is discarded. Sending\nnull is accepted and discarded: `description` is left as sent.\n',
  ),
  'raw_title?': type('string | null').describe(
    'The dynamic content placeholder for the title. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen supplied, this value is written to `title` and any `title` sent alongside it is discarded. Sending null is\naccepted and discarded: `title` is left as sent.\n',
  ),
  'regexp_for_validation?': type('string').describe(
    'For `regexp` fields only. The validation pattern for a field value to be deemed valid',
  ),
  'relationship_filter?': type(
    type({
      'all?': type(type(UserFieldRelationshipFilterConditionSchema).array())
        .or('null')
        .describe('Conditions that must all match. Sending null is equivalent to omitting it'),
      'any?': type(type(UserFieldRelationshipFilterConditionSchema).array())
        .or('null')
        .describe(
          'Conditions of which at least one must match. Sending null is equivalent to omitting it',
        ),
    }),
  )
    .or('null')
    .describe(
      "For `lookup` fields only. A filter definition that limits which records the field's autocomplete returns. Sending\nnull is equivalent to omitting it and leaves the field with no filter.\n",
    ),
  'relationship_target_type?': type('string | null').describe(
    'Required for `lookup` fields; omitting it returns a 400. A representation of what type of object the field\nreferences. For user fields the options are `zen:user`, `zen:organization`, `zen:ticket`, `zen:attachment`, or\n`zen:custom_object:{key}` where key is a custom object key. Values are downcased by the API. `zen:article`,\n`zen:group`, and `zen:brand` are not valid on user fields and are rejected. Cannot be changed after creation.\nSending null is equivalent to omitting it, so a `lookup` field still returns a 400.\n',
  ),
  'tag?': type('string | null').describe(
    'For `checkbox` fields only. A tag added to the user when the checkbox field is selected. Supplying `tag` for any\nother field type fails validation. Values are downcased by the API. Sending null is accepted and leaves the field\nwith no tag.\n',
  ),
  title: type('string').describe('The title of the user field'),
  'type?': type(
    "'checkbox' | 'date' | 'decimal' | 'integer' | 'regexp' | 'text' | 'textarea' | 'dropdown' | 'tagger' | 'multiselect' | 'lookup' | null",
  ).describe(
    'The type of the user field. Determines which additional attributes are relevant (for example `custom_field_options`\nis required for `dropdown`, `tagger`, and `multiselect`). Defaults to `text` when not specified. Cannot be changed\nafter creation. Sending null is equivalent to omitting it and creates a `text` field.\n',
  ),
}).describe('The writable attributes accepted when creating a user field.')

export type UserFieldInputSchema = typeof UserFieldInputSchema.infer

export const UserFieldObjectSchema = type(CustomFieldObjectSchema).and(
  type({
    'relationship_target_type?': type('string').describe(
      'A representation of what type of object the field references. Options are "zen:user", "zen:organization", "zen:ticket", and "zen:custom_object:{key}" where key is a custom object key. For example "zen:custom_object:apartment".',
    ),
  }),
)

export type UserFieldObjectSchema = typeof UserFieldObjectSchema.infer

export const UserFieldOptionCreateOrUpdateInputSchema = type({
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "The id of an existing, active option to update. A deleted option's id is not accepted and returns 404; a deleted\noption can only be restored through the `value` match below. Omit `id` or send null to create a new option, or to\nmatch an existing one by `value`.\n",
    ),
  name: type('string').describe('The presentation name of the option'),
  'position?': type('number.integer').describe(
    "The relative position of the option in the field's option list. Defaults to the end of the list when creating a new option",
  ),
  'value?': type('string').describe(
    "The tag value applied to the user when the option is selected. Must be unique across the account's field options.\nRequired when creating an option; when updating an existing option by `id`, omitting it leaves the current value\nunchanged.\n",
  ),
}).describe(
  'A single option for a `dropdown` user field, created or updated in place. Fields created with `type: tagger` are\ndropdown fields and are also supported. `multiselect` fields are not: this endpoint returns 404 for them, and their\noptions must be managed through the `custom_field_options` array on Update User Field.\n\nSupplying `id` updates that option. When `id` is omitted or null, the API looks up an option on the field with the\nsame `value`, whether that option is active or previously deleted. If one is found it is updated in place, restored if\nit had been deleted, and the response is a 200 rather than a 201 — so reusing an existing `value` silently mutates\nthat option instead of creating a new one. Otherwise a new option is created.\n',
)

export type UserFieldOptionCreateOrUpdateInputSchema =
  typeof UserFieldOptionCreateOrUpdateInputSchema.infer

export const UserFieldOptionRequestSchema = type({
  custom_field_option: UserFieldOptionCreateOrUpdateInputSchema,
})

export type UserFieldOptionRequestSchema = typeof UserFieldOptionRequestSchema.infer

export const UserFieldOptionUpdateInputSchema = type({
  id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string | null')
    .describe(
      'The id of an existing option to update in place. To add a new option, send null or an empty string. The key\nitself is mandatory on every entry: an option with no `id` key is rejected with a `BlankValue` error.\n',
    ),
  'name?': type('string').describe(
    'The presentation name of the option. Must not be blank. Required when adding a new option',
  ),
  'raw_name?': type('string | null').describe(
    "The dynamic content placeholder for the option's name. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen supplied, this value is written to `name` and any `name` sent alongside it is discarded. Sending null is\naccepted and discarded: `name` is left as sent.\n",
  ),
  'value?': type('string').describe(
    "The tag value applied to the user when the option is selected. Must be unique across the account's field options.\nRequired when adding a new option; when updating an existing option by `id`, omitting it leaves the current value\nunchanged.\n\nWhen adding an option whose `value` matches one that was previously deleted, the deleted option is restored\ninstead. That match is case-sensitive, so a value differing only in case does not restore the old option.\n",
  ),
}).describe(
  'An option for a `dropdown`, `tagger`, or `multiselect` custom user field, as supplied when updating the field. The\n`id` key must always be present.\n',
)

export type UserFieldOptionUpdateInputSchema = typeof UserFieldOptionUpdateInputSchema.infer

export const UserFieldRequestSchema = type({ user_field: UserFieldInputSchema })

export type UserFieldRequestSchema = typeof UserFieldRequestSchema.infer

export const UserFieldResponseSchema = type({ 'user_field?': UserFieldObjectSchema })

export type UserFieldResponseSchema = typeof UserFieldResponseSchema.infer

export const UserFieldUpdateInputSchema = type({
  'active?': type('boolean | null').describe(
    'Whether this field is available. Sending null does not leave the field unchanged: it reactivates the field, because\na nil `is_active` is defaulted back to `true`.\n',
  ),
  'custom_field_options?': type(type(UserFieldOptionUpdateInputSchema).array())
    .or('null')
    .describe(
      'For `dropdown`, `tagger`, and `multiselect` fields only. Sending it for any other field type fails with an\n`Invalid` error on the request.\n\n**Destructive:** this array is a full replacement, not a patch. Every existing option you want to keep must be\npresent in every update request. Any option you omit is deleted, and those values are removed from the users that\nheld them. Passing an empty array deletes every option on the field. Omitting the `custom_field_options` key\nentirely leaves the options untouched, so a partial update must omit the key rather than send a partial list.\n\nEvery entry must include an `id`: supply an existing option\'s `id` to update it in place, or a null or empty `id`\nto add a new option. An entry with no `id` key at all is rejected. The array order determines each option\'s\nposition.\n\nNull and `[]` are **not** interchangeable here. `custom_field_options: null` is accepted and ignored, leaving the\noptions untouched — it is the same as omitting the key. `custom_field_options: []` deletes every option on the\nfield and returns a 200. Send null, or omit the key, if you mean "leave the options alone".\n',
    ),
  'description?': type('string | null').describe(
    "User-defined description of this field's purpose. Sending null does not clear it: the field's current `title` is\nwritten into `description` instead.\n",
  ),
  'permissions?': UserFieldPermissionsInputSchema,
  'position?': type('number.integer').describe(
    "Ordering of the field relative to other fields. Unlike on create, this writes the field's position directly without\nshifting its siblings, so it can leave two fields sharing a position. Use Reorder User Field to reposition a field\nwithin the account's ordering.\n",
  ),
  'raw_description?': type('string | null').describe(
    'The dynamic content placeholder for the description. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen supplied, this value is written to `description` and any `description` sent alongside it is discarded. Sending\nnull is accepted and discarded: `description` is left as sent, or unchanged if no `description` was sent.\n',
  ),
  'raw_title?': type('string | null').describe(
    'The dynamic content placeholder for the title. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/).\nWhen supplied, this value is written to `title` and any `title` sent alongside it is discarded. Sending null is\naccepted and discarded: `title` is left as sent, or unchanged if no `title` was sent.\n',
  ),
  'regexp_for_validation?': type('string').describe(
    'For `regexp` fields only. The validation pattern for a field value to be deemed valid',
  ),
  'relationship_filter?': type(
    type({
      'all?': type(type(UserFieldRelationshipFilterConditionSchema).array())
        .or('null')
        .describe('Conditions that must all match. Sending null is equivalent to omitting it'),
      'any?': type(type(UserFieldRelationshipFilterConditionSchema).array())
        .or('null')
        .describe(
          'Conditions of which at least one must match. Sending null is equivalent to omitting it',
        ),
    }),
  )
    .or('null')
    .describe(
      "For `lookup` fields only. A filter definition that limits which records the field's autocomplete returns. Sending\nnull is accepted and ignored, leaving the existing filter untouched; send `{}` to clear it.\n",
    ),
  'tag?': type('string | null').describe(
    'For `checkbox` fields only. A tag added to the user when the checkbox field is selected. Supplying `tag` for any\nother field type fails validation. Values are downcased by the API. Sending null is accepted and clears the tag.\n',
  ),
  'title?': type('string').describe('The title of the user field'),
}).describe(
  "The writable attributes accepted when updating a user field. The field's `type`, `key`, and\n`relationship_target_type` cannot be changed after creation, so none of them is listed here. `type` and\n`relationship_target_type` are discarded if sent; sending a `key` different from the field's current key fails\nvalidation.\n",
)

export type UserFieldUpdateInputSchema = typeof UserFieldUpdateInputSchema.infer

export const UserFieldUpdateRequestSchema = type({ user_field: UserFieldUpdateInputSchema })

export type UserFieldUpdateRequestSchema = typeof UserFieldUpdateRequestSchema.infer

export const UserFieldsReorderRequestSchema = type({
  user_field_ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      "The ids of the account's user fields, in the order you want them positioned. Must be present; omitting it returns\na 400. An empty array is accepted and does nothing.\n\nThe list does not have to be exhaustive: any active user field whose id is absent keeps its relative order but is\npushed after the listed fields. Omitting a field does not delete it.\n",
    ),
})

export type UserFieldsReorderRequestSchema = typeof UserFieldsReorderRequestSchema.infer

export const UserFieldsResponseSchema = type({
  'count?': type('number.integer').describe('Total count of records retrieved'),
  'next_page?': type('string | null').describe('URL of the next page'),
  'previous_page?': type('string | null').describe('URL of the previous page'),
  'user_fields?': type(UserFieldObjectSchema).array(),
})

export type UserFieldsResponseSchema = typeof UserFieldsResponseSchema.infer

export const UserIdentitiesResponseSchema = type({
  'identities?': type(UserIdentityObjectSchema).array(),
})

export type UserIdentitiesResponseSchema = typeof UserIdentitiesResponseSchema.infer

export const UserIdentityCreateInputSchema = type({
  'auto_ownership?': type('boolean | null').describe(
    'When true, creates the email identity as "owned", or as "shared" if another user owns the address. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'ownership?': type("'owned' | 'shared' | null").describe(
    'Sets the email identity to "owned" or "shared". Defaults to "owned". See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'primary?': type('boolean | null').describe(
    'Makes the new identity the primary one. null is accepted and ignored. Only takes effect for `email` identities. For a verified\nemail identity (`verified: true` or `verification_method: low`) the identity becomes primary\nimmediately; for an unverified one the promotion is deferred - the verification email link carries\n`make_primary=true`, so the identity becomes primary (and the former primary is removed) when the\nrecipient verifies. Ignored for non-email identity types, including `google`.\n\nTo promote an identity that already exists, use the\n[Make Identity Primary](#make-identity-primary) endpoint instead.\n',
  ),
  'skip_verify_email?': type('boolean | null').describe(
    'Suppresses the verification or welcome email for the new identity. null is accepted and treated\nexactly like `false`. Only effective when an agent\ncreates an identity for a different user - it is ignored when adding an identity to your own\nprofile.\n',
  ),
  type: type(
    "'email' | 'twitter' | 'facebook' | 'google' | 'agent_forwarding' | 'phone_number' | 'messaging' | 'slack'",
  ).describe(
    'The type of identity to create.\n\nOnly the types listed here can be created through this endpoint. The remaining identity types\n(`any_channel`, `foreign`, `sdk`, `microsoft`) are created by internal systems only, and a request\nfor one of them is rejected with a `400`. The deprecated `phone` alias is likewise rejected\nhere - use `phone_number`.\n\n`messaging` and `slack` back internal channel integrations. `slack` additionally requires the\nSlack identity feature to be enabled on the account.\n',
  ),
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The identifier for this identity. An email address for `email` and `google`, the screen name for\n`twitter`, the Facebook user id for `facebook`, and an E.164 phone number for `phone_number` and\n`agent_forwarding`. Phone numbers are validated unless the account has phone number validation\nturned off.\n',
    ),
  'verification_method?': type("'none' | 'low' | null").describe(
    'The verification state to create the identity with. `low` creates a verified identity and\nsuppresses the verification email. Only `none` and `low` are accepted here; the higher methods\n(`sso`, `embed`, `full`) are set by the corresponding authentication flows.\n\nHas no effect for `phone_number` and `agent_forwarding` identities, which are always verified, nor\nfor `slack`. Also ignored when creating an email identity (including `google`) for the account owner: that identity is\nalways created unverified and a verification email is sent.\n\nnull is accepted and treated exactly like `none`. Because this property wins over `verified`,\nsending `verified: true` alongside `verification_method: null` creates an unverified identity.\n',
  ),
  'verified?': type('boolean | null').describe(
    'Creates the identity already verified, equivalent to `verification_method: low`. Deprecated - use\n`verification_method` instead. Ignored when `verification_method` is also sent - that property\nwins. null is accepted and treated exactly like `false`.\n\nHas no effect for `phone_number` and `agent_forwarding` identities, which are always verified, nor\nfor `slack`. Also ignored when creating an email identity (including `google`) for the account owner: that identity is\nalways created unverified and a verification email is sent.\n',
  ),
})

export type UserIdentityCreateInputSchema = typeof UserIdentityCreateInputSchema.infer

export const UserIdentityCreateRequestSchema = type({ identity: UserIdentityCreateInputSchema })

export type UserIdentityCreateRequestSchema = typeof UserIdentityCreateRequestSchema.infer

export const UserIdentityResponseSchema = type({ 'identity?': UserIdentityObjectSchema })

export type UserIdentityResponseSchema = typeof UserIdentityResponseSchema.infer

export const UserIdentityUpdateInputSchema = type({
  'auto_ownership?': type('boolean | null').describe(
    'When true, sets the email identity to "owned", or to "shared" if another user owns the address. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'deliverable_state?': type("'deliverable' | null").describe(
    'Clears the undeliverable state of an email identity, so that Zendesk resumes sending to it. `deliverable` is the only value that has any effect, and only on an `email` identity that is currently undeliverable. Every other value, including null, is ignored.',
  ),
  'ownership?': type("'owned' | 'shared' | null").describe(
    'Sets the email identity to "owned" or "shared". See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'value?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      'The new identifier for this identity.\n\nChanging the value resets `verification_method` to `none`, so the identity becomes unverified\nunless the same request also sets `verified` or `verification_method`.\n\nnull is accepted and ignored - the current value is kept. It does not clear the value.\n',
    ),
  'verification_method?': type("'none' | 'low' | null").describe(
    'Verifies (`low`) or unverifies (`none`) the identity. Only `none` and `low` are accepted here; the\nhigher methods (`sso`, `embed`, `full`) are set by the corresponding authentication flows.\n\nIgnored for identities that belong to the account owner. `phone_number` and `agent_forwarding`\nidentities are re-verified on every save, so `none` has no effect on them.\n\nnull is **not** ignored here: it is treated like `none` and unverifies the identity. Because this\nproperty wins over `verified`, sending `verified: true` alongside `verification_method: null`\nunverifies it.\n',
  ),
  'verified?': type('boolean | null').describe(
    'Verifies (`true`) or unverifies (`false`) the identity. null is **not** ignored here: it is\ntreated like `false` and unverifies the identity. Equivalent to setting\n`verification_method` to `low` or `none`. Deprecated - use `verification_method` instead. Ignored\nwhen `verification_method` is also sent - that property wins.\n\nIgnored for identities that belong to the account owner. `phone_number` and `agent_forwarding`\nidentities are re-verified on every save, so they cannot be unverified through this endpoint.\n',
  ),
}).describe(
  'A partial update. Only the properties listed here can be changed on an existing identity - `type` and\n`primary` cannot, and are ignored if sent. Omitting a property leaves it unchanged.\n\nOne exception to "leaves it unchanged": if the identity is a non-primary email identity of the account\nowner, sending an `identity` object unverifies the identity and sends a verification email. The\ntrigger is the presence of the object - its contents make no difference, and `verified: true` or\n`verification_method: low` does not prevent it. Sending `"identity": null` instead of an object is the\none way to avoid it, because the whole update branch is then skipped. The account owner\'s primary\nemail identity cannot be updated at all.\n',
)

export type UserIdentityUpdateInputSchema = typeof UserIdentityUpdateInputSchema.infer

export const UserIdentityUpdateRequestSchema = type({
  'identity?': type(UserIdentityUpdateInputSchema)
    .or('null | null')
    .describe(
      'The attributes to change. An explicit null is accepted and is a complete no-op: the whole update\nbranch is skipped, so unlike `{}` it does not unverify and re-mail a non-primary email identity of\nthe account owner.\n',
    ),
})

export type UserIdentityUpdateRequestSchema = typeof UserIdentityUpdateRequestSchema.infer

export const UserMergeInputSchema = type({
  'active_brand_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'agent_brand_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'alias?': 'string | null',
  'custom_role_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'default_group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'details?': 'string | null',
  'email?': 'string',
  'external_id?': 'string | null',
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'group_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The user's id"),
  'identities?': type(UserIdentityInputSchema).array(),
  'language?': 'string | null',
  'locale?': 'string | null',
  'locale_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'moderator?': 'boolean | null',
  'name?': 'string',
  'notes?': 'string | null',
  'only_private_comments?': 'boolean | null',
  'organization?': type({ name: 'string' }),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'organization_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  ).or('null'),
  'organization_name?': 'string | null',
  'password?': type('string').describe("The user's password"),
  'phone?': 'string | null',
  'remote_photo_url?': 'string | null',
  'role?': 'string',
  'shared_phone_number?': 'boolean | null',
  'signature?': 'string | null',
  'skip_verify_email?': 'boolean | null',
  'suspended?': 'boolean | null',
  'tags?': 'string[] | null',
  'ticket_restriction?': 'string | null',
  'time_zone?': 'string | null',
  'user_fields?': type('unknown | null').describe("Values of custom fields in the user's profile"),
  'verified?': 'boolean | null',
}).describe(
  'Variant for create_or_update when identifying an existing user by id,\nemail, or external_id. No fields are strictly required since the caller\nmay use any of these identifiers.\n',
)

export type UserMergeInputSchema = typeof UserMergeInputSchema.infer

export const UserInputSchema = type(UserCreateInputSchema).or(UserMergeInputSchema)

export type UserInputSchema = typeof UserInputSchema.infer

export const UserMigrationEligibilityResponseSchema = type({
  clone: type('boolean').describe(
    'Whether the source user is eligible to be cloned into the requested scope',
  ),
  merge: type('boolean').describe(
    'Whether the source user can be merged into the target user. Always false when no target user is supplied.',
  ),
  move_references: type('boolean').describe(
    "Whether the source user's references can be moved to the target user. Always false when no target user is supplied.",
  ),
  update: type('boolean').describe(
    'Whether the source user is eligible to be moved in place into the requested scope',
  ),
})

export type UserMigrationEligibilityResponseSchema =
  typeof UserMigrationEligibilityResponseSchema.infer

export const UserMigrationJobStatusResponseSchema = type({
  job_status: UserMigrationJobStatusSchema,
})

export type UserMigrationJobStatusResponseSchema = typeof UserMigrationJobStatusResponseSchema.infer

export const UserMoveReferencesRequestSchema = type({
  'brand?': type({
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('ID of an active brand in the account, not the account-scope ID zero'),
  }).describe(
    'Selects the brand whose references move. Explicit selection is recommended.\nIf brand.id is omitted, the API uses the source brand for a brand-to-account\nmove, otherwise the destination brand. When the destination is brand-scoped,\nthis must identify that same brand.\n',
  ),
  user: type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('ID of the existing destination user in the account'),
  }),
})

export type UserMoveReferencesRequestSchema = typeof UserMoveReferencesRequestSchema.infer

export const UserMoveReferencesResponseSchema = type({
  brand_user_migration: type({
    id: 'string',
    job_status: UserMigrationJobStatusSchema,
    migration_action: "'move_references'",
    migration_id: 'null | null',
    source_user: BrandUserMigrationUserSchema,
    status: "'in_progress' | 'completed' | 'failed'",
    '+': 'reject',
  }).describe(
    'An asynchronous ad-hoc reference move, independent of a brand migration\nrun. migration_id is null and the recorded action remains move_references.\nNormal acceptance is in_progress; because the row is reloaded after\nenqueue, a fast worker may already have completed or failed it. The\nresponse includes job_status instead of migrated_user in every case.\n',
  ),
})

export type UserMoveReferencesResponseSchema = typeof UserMoveReferencesResponseSchema.infer

export const UserOrganizationMembershipInputSchema = type({
  organization_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the organization to assign the user to. The organization must belong to the same account as\nthe user.\n\nCreating a membership has effects beyond the new row:\n\n* If this is the user's first organization membership, it is created as the default, which also sets\n  the user's `organization_id`, and every unclosed ticket requested by the user is reassigned to this\n  organization.\n* On accounts **without** the multiple organizations feature, all of the user's other organization\n  memberships are **deleted**, and the user's unclosed requested tickets that belonged to those\n  removed organizations move to the user's new default organization — or have their organization\n  cleared, if the account has the `unset_ticket_org_when_removing_default_user_org` feature. Tickets\n  the user has in other organizations are left alone.\n* Returns a 422 if the user is already at the account's `max_organization_memberships_per_user` limit\n  (300 by default).\n",
    ),
})

export type UserOrganizationMembershipInputSchema =
  typeof UserOrganizationMembershipInputSchema.infer

export const UserOrganizationMembershipRequestSchema = type({
  organization_membership: UserOrganizationMembershipInputSchema,
})

export type UserOrganizationMembershipRequestSchema =
  typeof UserOrganizationMembershipRequestSchema.infer

export const UserPasswordRequirementsResponseSchema = type({ 'requirements?': 'string[]' })

export type UserPasswordRequirementsResponseSchema =
  typeof UserPasswordRequirementsResponseSchema.infer

export const UserRelatedObjectSchema = type({
  'assigned_tickets?': type('number.integer').describe('Count of assigned tickets'),
  'ccd_tickets?': type('number.integer').describe('Count of collaborated tickets'),
  'organization_subscriptions?': type('number.integer').describe(
    'Count of organization subscriptions',
  ),
  'requested_tickets?': type('number.integer').describe('Count of requested tickets'),
})

export type UserRelatedObjectSchema = typeof UserRelatedObjectSchema.infer

export const UserRelatedResponseSchema = type({ 'user_related?': UserRelatedObjectSchema })

export type UserRelatedResponseSchema = typeof UserRelatedResponseSchema.infer

export const UserRequestSchema = type({ user: UserInputSchema })

export type UserRequestSchema = typeof UserRequestSchema.infer

export const UserResponseSchema = type({ 'user?': UserObjectSchema })

export type UserResponseSchema = typeof UserResponseSchema.infer

export const UserSeatObjectSchema = type({
  'role?': type('number.integer').describe('The role the user has been granted for this seat'),
  'seat_type?': type('string').describe('The product the seat is for'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type UserSeatObjectSchema = typeof UserSeatObjectSchema.infer

export const UserSeatsResponseSchema = type({ 'user_seats?': type(UserSeatObjectSchema).array() })

export type UserSeatsResponseSchema = typeof UserSeatsResponseSchema.infer

export const UserSettingsResponseSchema = type({
  'settings?': type({
    'admin_center?': type({ 'has_admin_center_side_nav_open?': 'boolean', '+': 'delete' }).describe(
      'Admin Center UI settings',
    ),
    'agent_home_pinned_views?': type(
      type('number.integer[]')
        .and(type('unknown[] <= 8'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
      .or('null')
      .describe('Ordered list of view IDs pinned in the Agent Home sidebar (max 8)'),
    'lotus?': type({
      'agent_workspace_theme_preference?': type("'0' | '1' | '2'").describe(
        'Agent workspace theme preference (0=light, 1=dark, 2=system)',
      ),
      'agent_workspace_theme_preference_for_conversation_panel?': type("'0' | '1' | '2'").describe(
        'Theme preference for conversation panel (0=light, 1=dark, 2=system)',
      ),
      'keyboard_shortcuts_enabled?': 'boolean',
      'macro_shortcuts_enabled?': 'boolean',
      'show_onboarding_tooltips?': 'boolean',
      'two_factor_authentication?': type('boolean').describe('Whether user is eligible for 2FA'),
      '+': 'delete',
    }).describe('Lotus UI settings for onboarding, tooltips, and feature preferences'),
    'shared_views_order?': type('number.integer[] | null').describe(
      'Order of shared views (array of view IDs)',
    ),
  }).describe('User settings'),
})

export type UserSettingsResponseSchema = typeof UserSettingsResponseSchema.infer

export const UserSettingsUpdateRequestSchema = type({
  settings: type({
    'admin_center?': type({
      'has_admin_center_side_nav_open?': type('boolean').describe(
        'Whether the Admin Center side navigation is open',
      ),
      '+': 'delete',
    }).describe('Admin Center UI settings for onboarding and preferences'),
    'agent_home_pinned_views?': type(
      type('number.integer[]')
        .and(type('unknown[] <= 8'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
      .or('null')
      .describe('Ordered list of view IDs pinned in the Agent Home sidebar (max 8)'),
    'lotus?': type({
      'agent_workspace_theme_preference?': type("'0' | '1' | '2'").describe(
        'Agent workspace theme preference (0=light, 1=dark, 2=system)',
      ),
      'agent_workspace_theme_preference_for_conversation_panel?': type("'0' | '1' | '2'").describe(
        'Theme preference for conversation panel (0=light, 1=dark, 2=system)',
      ),
      'keyboard_shortcuts_enabled?': type('boolean').describe('Enable keyboard shortcuts in Lotus'),
      'macro_shortcuts_enabled?': type('boolean').describe('Enable macro shortcuts in Lotus'),
      'show_onboarding_tooltips?': type('boolean').describe('Show tooltips for first-time user'),
      '+': 'delete',
    }).describe('Lotus UI settings for onboarding, tooltips, and feature preferences'),
    'shared_views_order?': type('number.integer[] | null').describe(
      'Order of shared views (array of view IDs)',
    ),
  }).describe('User settings to update'),
})

export type UserSettingsUpdateRequestSchema = typeof UserSettingsUpdateRequestSchema.infer

export const UserSuspensionsListResponseSchema = type(
  type({
    'user_suspensions?': type(SuspensionObjectSchema)
      .array()
      .describe('A list of end-user suspensions.'),
  }),
).and(CursorPaginationMetaSchema)

export type UserSuspensionsListResponseSchema = typeof UserSuspensionsListResponseSchema.infer

export const UserUpdateInputSchema = type({
  'agent_brand_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .or('null')
    .describe('The IDs of the brands the agent is assigned to'),
  'alias?': type('string | null').describe('An alias displayed to end users'),
  'auto_ownership?': type('boolean').describe(
    'When true, creates the identity specified by `email` as "owned", or as "shared" if another user owns the address. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email).',
  ),
  'custom_role_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('A custom role if the user is an agent on the Enterprise plan or above'),
  'default_group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("The id of the user's default group"),
  'details?': type('string | null').describe(
    'Any details you want to store about the user, such as an address',
  ),
  'email?': type('string').describe("The user's primary email address"),
  'external_id?': type('string | null').describe('A unique identifier from another system'),
  'group_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("The id of the user's default group. Alias for default_group_id"),
  'identities?': type(UserIdentityInputSchema).array(),
  'language?': type('string | null').describe("The user's language preference. Alias for locale."),
  'locale?': type('string | null').describe(
    'The user\'s locale. A BCP-47 compliant tag for the locale. If both "locale" and "locale_id" are present on create or update, "locale_id" is ignored and only "locale" is used.',
  ),
  'locale_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("The user's language identifier"),
  'moderator?': type('boolean | null').describe(
    'Designates whether the user has forum moderation capabilities',
  ),
  'name?': type('string').describe("The user's name"),
  'notes?': type('string | null').describe('Any notes you want to store about the user'),
  'only_private_comments?': type('boolean | null').describe(
    'true if the user can only create private comments',
  ),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("The id of the user's organization"),
  'organization_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .or('null')
    .describe("The ids of the user's organizations"),
  'phone?': type('string | null').describe("The user's primary phone number"),
  'photo?': type('unknown | null').describe("The user's profile picture"),
  'remote_photo_url?': type('string | null').describe(
    "A URL pointing to the user's profile picture",
  ),
  'role?': type('string').describe("The user's role"),
  'shared_phone_number?': type('boolean | null').describe(
    'Whether the phone number is shared or not',
  ),
  'signature?': type('string | null').describe(
    "The user's signature. Only agents and admins can have signatures",
  ),
  'skip_verify_email?': type('boolean | null').describe(
    "If true, the user won't receive a verification email",
  ),
  'suspended?': type('boolean | null').describe('If the user is suspended'),
  'tags?': type('string[] | null').describe("The user's tags"),
  'ticket_restriction?': type('string | null').describe(
    'Specifies which tickets the user has access to',
  ),
  'time_zone?': type('string | null').describe("The user's time zone"),
  'user_fields?': type('unknown | null').describe("Values of custom fields in the user's profile"),
  'verified?': type('boolean | null').describe("Any of the user's identities is verified"),
}).describe(
  'Input schema for updating a user. All fields are optional - only include\nthe fields you want to update.\n',
)

export type UserUpdateInputSchema = typeof UserUpdateInputSchema.infer

export const UserUpdateRequestSchema = type({ user: UserUpdateInputSchema })

export type UserUpdateRequestSchema = typeof UserUpdateRequestSchema.infer

export const UserUpdateWithSeparationRequestSchema = type({
  user: type(UserUpdateInputSchema).and(
    type({
      'separation?': type(UserBrandSeparationInputSchema)
        .or(
          type({ scope: "'account'" }).narrow(
            (data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data),
          ),
        )
        .describe(
          'Requested separation scope for single-user Update only. Requires full\nbrand user separation and customer-directed migrations. The source\nmust be an active account-scoped end user with no confirmed brand\ninteractions, including with the destination; comment interactions\ncan also prevent a move. The destination must be active and accept\nseparated users. Identity and external-ID ownership must not conflict\nwith the proposed values, including other changes in this request.\nThe caller needs edit permission in both scopes. The update preserves\nthe user ID, finishes synchronously, and returns the normal user, not\na migration or job. No migration_id is needed. Brand-to-account and\nbrand-to-brand moves are unsupported. Repeating the current scope is\nan ordinary update. Supplying brand_id can infer scope: brand.\nIneligible moves return 422; permission failures return 403. If Search\nor side conversations cannot check eligibility, retry after 503.\nOrdinary updates remain available independently of this capability.\n',
        ),
      '+': 'delete',
    }),
  ),
})

export type UserUpdateWithSeparationRequestSchema =
  typeof UserUpdateWithSeparationRequestSchema.infer

export const UserViewExportResponseSchema = type({
  'export?': type({
    'status?': 'string',
    'user_view_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
})

export type UserViewExportResponseSchema = typeof UserViewExportResponseSchema.infer

export const UserViewObjectSchema = type({
  'active?': type('boolean').describe(
    'Indicates if this view is shown by default in the agent interface',
  ),
  'conditions?': type('unknown').describe('Describes how the user view is constructed'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the user view was created'),
  'default?': type('boolean').describe('If true, the view is a default view'),
  'execution?': type('unknown').describe('Describes how the user view should be executed'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'raw_title?': type('string').describe(
    'The dynamic content placeholder, if present, or the title',
  ),
  'restriction?': type('unknown | null').describe(
    'Who may access this user view. Null when everyone in the account can access it',
  ),
  'title?': type('string').describe('The title of the user view'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the user view was last updated'),
  'url?': type('string').describe('The API URL of this user view'),
})

export type UserViewObjectSchema = typeof UserViewObjectSchema.infer

export const UserViewResponseSchema = type({ 'user_view?': UserViewObjectSchema })

export type UserViewResponseSchema = typeof UserViewResponseSchema.infer

export const UserViewsResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'user_views?': type(UserViewObjectSchema).array(),
})

export type UserViewsResponseSchema = typeof UserViewsResponseSchema.infer

export const UsersRequestSchema = type({ users: type(UserInputSchema).array() })

export type UsersRequestSchema = typeof UsersRequestSchema.infer

export const ViewCategorySchema = type({
  'created_at?': type('string').describe('The time the view category was created'),
  'id?': type('string').describe('Automatically assigned when a view category is created'),
  'name?': type('string').describe('The name of the view category'),
  'parent_id?': type('string | null').describe('The id of the parent category'),
  'position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Position of the view category. Determines the order in which it will be displayed'),
  'updated_at?': type('string').describe('The time of the last update of the view category'),
  'url?': type('string').describe('The url of the view category'),
})

export type ViewCategorySchema = typeof ViewCategorySchema.infer

export const ViewCategoriesResponseSchema = type({
  'view_categories?': type(ViewCategorySchema).array(),
})

export type ViewCategoriesResponseSchema = typeof ViewCategoriesResponseSchema.infer

export const ViewCategoryErrorSchema = type({
  code: 'string',
  'detail?': 'string',
  'id?': 'string',
  'links?': type({}),
  'source?': type({}),
  'status?': 'string',
  title: 'string',
})

export type ViewCategoryErrorSchema = typeof ViewCategoryErrorSchema.infer

export const ViewCategoryErrorsSchema = type({ 'errors?': type(ViewCategoryErrorSchema).array() })

export type ViewCategoryErrorsSchema = typeof ViewCategoryErrorsSchema.infer

export const ViewCategoryRequestSchema = type({ 'name?': 'string', 'parent_id?': 'string | null' })

export type ViewCategoryRequestSchema = typeof ViewCategoryRequestSchema.infer

export const ViewCategoryRequestRequiredSchema = type({ name: 'unknown' })

export type ViewCategoryRequestRequiredSchema = typeof ViewCategoryRequestRequiredSchema.infer

export const ViewCategoryResponseSchema = type({ 'view_category?': ViewCategorySchema })

export type ViewCategoryResponseSchema = typeof ViewCategoryResponseSchema.infer

export const ViewConditionInputSchema = type({
  'field?': type('string | null').describe(
    'The ticket property the condition tests, for example "status", "priority", "group_id" or "current_tags".\nUse "custom_fields_{id}" (or "ticket_fields_{id}") for a custom field. A condition object with no `field`\nis silently discarded instead of returning an error, and so is one whose `field` is null.\n',
  ),
  'operator?': type('string | null').describe(
    'The comparison operator, for example "is", "is_not", "less_than", "greater_than" or "includes". Defaults to "is" when omitted or null',
  ),
  'value?': type('string | null | string[]').describe(
    'The value the condition compares against. A scalar and a single-element array are equivalent - the value is\nalways wrapped in an array before it is stored. null is normalized to an empty value, which is what\nvalue-less conditions such as "group_is_set_with_no_assignee" expect. Numbers must be sent as strings on\nthis endpoint.\n',
  ),
}).describe(
  'A single view condition. See the [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\nfor the fields, operators and values a view accepts.\n',
)

export type ViewConditionInputSchema = typeof ViewConditionInputSchema.infer

export const ViewCountObjectSchema = type({
  'active?': type('boolean').describe(
    'Only active views if true, inactive views if false, all views if null.',
  ),
  'fresh?': type('boolean').describe(
    'false if the cached data is stale and the system is still loading and caching new data',
  ),
  'pretty?': type('string').describe('A pretty-printed text approximation of the view count'),
  'url?': type('string').describe('The API url of the count'),
  'value?': type('number.integer | null').describe(
    'The cached number of tickets in the view. Can also be null if the system is loading and caching new data. Not to be confused with 0 tickets',
  ),
  'view_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the view'),
})

export type ViewCountObjectSchema = typeof ViewCountObjectSchema.infer

export const ViewCountResponseSchema = type({ 'view_count?': ViewCountObjectSchema })

export type ViewCountResponseSchema = typeof ViewCountResponseSchema.infer

export const ViewCountsResponseSchema = type({
  'view_counts?': type(ViewCountObjectSchema).array(),
})

export type ViewCountsResponseSchema = typeof ViewCountsResponseSchema.infer

export const ViewExportResponseSchema = type({
  'export?': type({
    'status?': 'string',
    'view_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
})

export type ViewExportResponseSchema = typeof ViewExportResponseSchema.infer

export const ViewOutputInputSchema = type(
  type({
    'columns?': type(
      type(
        type('string').or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      ).array(),
    )
      .or('null')
      .describe(
        'The columns to display, in order. System columns are given by name (see [View columns](#view-columns));\ncustom fields by their numeric id or by their title. Entries that resolve to no field, and the "score"\ncolumn, are silently dropped rather than rejected. A maximum of 15 columns is enforced after that filtering -\nmore than that fails validation. null and an empty array differ, and neither matches omitting the property:\n`[]` is a real empty column set, while null falls back to "satisfaction_score", "description", "requester",\n"created", "status", "assignee" - not to the "description", "requester", "created", "updated", "group",\n"assignee" set an omitted `columns` produces. On the `id` form of `POST /api/v2/views/preview/count` null\nkeeps the referenced view\'s columns instead\n',
      ),
    'group_by?': type('string | null').describe(
      'The column the tickets are grouped by. Unrecognised values are stored without error and simply do not group\nthe view. An explicit null is accepted and leaves the view ungrouped\n',
    ),
    'group_order?': type('string | null').describe(
      'The direction the groups are ordered in. "asc" (case-insensitive) orders ascending and any other value,\nincluding null, orders descending. Leaving it out orders descending when the output is built from scratch; on\nthe `id` form of `POST /api/v2/views/preview/count` the existing view\'s grouping direction is kept\n',
    ),
    'sort_by?': type('string | null').describe(
      'The column the tickets are sorted by. "id" is stored as "nice_id". An explicit null is accepted and leaves\nthe view unsorted, which on the `id` form of `POST /api/v2/views/preview/count` clears the referenced view\'s\nsort rather than keeping it\n',
    ),
    'sort_order?': type('string | null').describe(
      'The direction the tickets are sorted in. Send it explicitly, because the two paths disagree on the fallback:\nwhen the output is built from scratch only "asc" (case-insensitive) sorts ascending, but on the `id` form of\n`POST /api/v2/views/preview/count` anything other than "desc", including an absent or null value, sorts\nascending\n',
    ),
  }),
)
  .or('null')
  .describe(
    'The columns, grouping and sorting used when the view is rendered in the agent interface.',
  )

export type ViewOutputInputSchema = typeof ViewOutputInputSchema.infer

export const ViewRestrictionInputSchema = type(
  type({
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
      .or('string')
      .describe(
        'The id of the single group or user the view is restricted to. Ignored when `ids` is present. A numeric string\nis accepted and coerced, as in the example request body on the Create View endpoint\n',
      ),
    'ids?': type(
      type(
        type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
      ).array(),
    )
      .or('null')
      .describe(
        'The ids of the groups the view is restricted to, and the preferred form for `type` "Group". All of them\nbecome the view\'s groups. For `type` "User" only the first id is used. Either `id` or `ids` must resolve to\nan existing group or user, otherwise the request fails validation. null, like an empty array, falls back to\n`id`\n',
      ),
    type: type('string').describe(
      'Whether the view is restricted to a user ("User") or to one or more groups ("Group"). The value is\nnormalized before it is checked, so lower case and plural spellings are accepted too. "Account" is also\nvalid, but it requires the account\'s own id in `id`, so sending `restriction: null` is the usual way to make\na view account-wide. Any other value, for example "Role" or "Actor", is rejected with a 400 on\n`restriction.type`. Omitting `type` still raises a server error rather than returning a 400\n',
    ),
  }),
)
  .or('null')
  .describe(
    'Who may access the view. Send null to remove any restriction and give every agent in the account access.\nOmitting the property on an update leaves the current restriction untouched.\n',
  )

export type ViewRestrictionInputSchema = typeof ViewRestrictionInputSchema.infer

export const ViewInputSchema = type({
  'active?': type('boolean | null').describe(
    'Whether the view is displayed. null is accepted and ignored, leaving the view active',
  ),
  'all?': type(type(ViewConditionInputSchema).array())
    .or('null')
    .describe(
      'The conditions a ticket must all meet to be included in the view. Required in practice: at least one `all`\ncondition must be on "status", "type", "group_id", "assignee_id", "requester_id", "organization_id",\n"due_date", "support_type", one of the status duration fields ("OPEN", "PENDING", "HOLD", "CLOSED") or, on\naccounts with custom statuses, "custom_status_id", otherwise the request fails validation. May also be\nsupplied as `conditions.all`. null is accepted and ignored, exactly as if the property were left out, while an\nempty array is a real empty condition set and fails that validation. A form-urlencoded client may send the\narray as an indexed hash (`all[0][field]=status`), which is accepted like the JSON array form - also for\n`any` and the nested `conditions` arrays\n',
    ),
  'any?': type(type(ViewConditionInputSchema).array())
    .or('null')
    .describe(
      'The conditions a ticket must meet at least one of to be included in the view. May also be supplied as\n`conditions.any`. null is accepted and ignored, exactly as if the property were left out; an empty array is a\nreal empty condition set\n',
    ),
  'conditions?': type(
    type({
      'all?': type(type(ViewConditionInputSchema).array())
        .or('null')
        .describe(
          'See the top-level `all` property. Unlike the top-level property, null here is not ignored: it is treated\nas an empty condition set, the same as leaving it out of the `conditions` object\n',
        ),
      'any?': type(type(ViewConditionInputSchema).array())
        .or('null')
        .describe(
          'See the top-level `any` property. Unlike the top-level property, null here is not ignored: it is treated\nas an empty condition set, the same as leaving it out of the `conditions` object\n',
        ),
    }),
  )
    .or('null')
    .describe(
      'An alternative way of supplying `all` and `any`, mirroring the `conditions` object of the response. The\ntop-level `all` and `any` properties take precedence when both forms are sent. null is accepted and ignored,\nexactly as if the property were left out\n',
    ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  )
    .or('null')
    .describe(
      'The description of the view. Must not exceed 512 characters. null is accepted and leaves the description empty',
    ),
  'output?': ViewOutputInputSchema.describe(
    'The columns, grouping and sorting of the view. The object is not partial: of its properties only `columns`\nfalls back to the default column set when it is left out. `group_by`, `group_order`, `sort_by` and\n`sort_order` are left unset instead of taking their system defaults, so send the complete object if you care\nhow the view is rendered. Omit `output` altogether, or send null, to get the default output\n',
  ),
  'position?': type('number.integer | null').describe(
    'The position of the view relative to the other views. null is accepted and behaves exactly like leaving the\nproperty out, which places the view last\n',
  ),
  'restriction?': ViewRestrictionInputSchema,
  title: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title of the view. Must not exceed 255 characters'),
}).describe('The writable attributes accepted when creating a view.')

export type ViewInputSchema = typeof ViewInputSchema.infer

export const ViewObjectSchema = type({
  'active?': type('boolean').describe('Whether the view is active'),
  'conditions?': type('unknown').describe(
    'Describes how the view is constructed. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the view was created'),
  'default?': type('boolean').describe('If true, the view is a default view'),
  'description?': type('string').describe('The description of the view'),
  'execution?': type('unknown').describe(
    'Describes how the view should be executed. See [Execution](#execution)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned when created'),
  'position?': type('number.integer').describe('The position of the view'),
  'restriction?': type('unknown').describe(
    'Who may access this view. Is null when everyone in the account can access it',
  ),
  'title?': type('string').describe('The title of the view'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the view was last updated'),
})

export type ViewObjectSchema = typeof ViewObjectSchema.infer

export const ViewPreviewConditionInputSchema = type({
  'field?': type('string').describe(
    'The ticket property the condition tests, such as "status", "priority", "group_id" or "current_tags".\nUse "custom_fields_{id}" (or "ticket_fields_{id}") for a custom field. A condition object with no `field`\nis silently discarded instead of returning an error.\n',
  ),
  'operator?': type('string').describe(
    'The comparison operator, such as "is", "is_not", "less_than", "greater_than" or "includes". Defaults to "is" when omitted',
  ),
  'value?': type(
    type('string | null').or(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ),
  )
    .or(
      type(
        type('string').or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      ).array(),
    )
    .describe(
      'The value the condition compares against. A scalar and a single-element array are equivalent - the value is\nalways wrapped in an array before it is used. null is normalized to an empty value, which is what\nvalue-less conditions such as "group_is_set_with_no_assignee" expect\n',
    ),
}).describe(
  'A single condition of the previewed view definition. See the\n[Conditions reference](/documentation/ticketing/reference-guides/conditions-reference).\n',
)

export type ViewPreviewConditionInputSchema = typeof ViewPreviewConditionInputSchema.infer

export const ViewPreviewCountConditionInputSchema = type({
  'field?': type('string | null').describe(
    'The ticket property the condition tests, for example "status", "priority", "group_id" or "current_tags".\nUse "custom_fields_{id}" (or "ticket_fields_{id}") for a custom field. A condition object with no `field`\nis silently discarded instead of returning an error, and so is one whose `field` is null.\n',
  ),
  'operator?': type('string | null').describe(
    'The comparison operator, for example "is", "is_not", "less_than", "greater_than" or "includes". Defaults to "is" when omitted or null',
  ),
  'value?': type(
    type('string | null').or(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ),
  )
    .or(
      type(
        type('string').or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      ).array(),
    )
    .describe(
      'The value the condition compares against. A scalar and a single-element array are equivalent - the value is\nalways wrapped in an array before it is used. null is normalized to an empty value, which is what\nvalue-less conditions such as "group_is_set_with_no_assignee" expect\n',
    ),
}).describe(
  'A single condition of the previewed view definition. See the\n[Conditions reference](/documentation/ticketing/reference-guides/conditions-reference).\n',
)

export type ViewPreviewCountConditionInputSchema = typeof ViewPreviewCountConditionInputSchema.infer

export const ViewPreviewCountInputSchema = type({
  'all?': type(type(ViewPreviewCountConditionInputSchema).array())
    .or('null')
    .describe(
      'The conditions a ticket must all meet to be counted. May also be supplied as `conditions.all`',
    ),
  'any?': type(type(ViewPreviewCountConditionInputSchema).array())
    .or('null')
    .describe(
      'The conditions a ticket must meet at least one of to be counted. May also be supplied as `conditions.any`',
    ),
  'conditions?': type(
    type({
      'all?': type(type(ViewPreviewCountConditionInputSchema).array())
        .or('null')
        .describe('See the top-level `all` property'),
      'any?': type(type(ViewPreviewCountConditionInputSchema).array())
        .or('null')
        .describe('See the top-level `any` property'),
    }),
  )
    .or('null')
    .describe(
      'An alternative way of supplying `all` and `any`, mirroring the `conditions` object of the response. The\ntop-level `all` and `any` properties take precedence when both forms are sent\n',
    ),
  'id?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('null'),
  )
    .or('string')
    .describe(
      'An existing active view to base the preview on, or the string alias "incoming" for the built-in incoming\nview. The conditions supplied here are then merged into that view\'s own conditions rather than replacing\nthem. Inactive views cannot be previewed. A numeric string is accepted for the id and coerced. null is\naccepted and previews a view built from scratch, the same as leaving the property out\n',
    ),
  'output?': ViewOutputInputSchema.describe(
    "The columns, grouping and sorting of the previewed view. It does not change the returned count, but it is\nstill validated, so more than 15 columns fails the request. When `id` is given the supplied properties are\nmerged into that view's own output; otherwise the object is built from scratch, where only `columns` falls\nback to the default column set and the grouping and sorting properties are left unset\n",
  ),
}).describe(
  'The view definition to count tickets for. Nothing is persisted. Unless `id` is given, at least one `all`\ncondition must be on "status", "type", "group_id", "assignee_id", "requester_id", "organization_id", "due_date",\n"support_type", one of the status duration fields ("OPEN", "PENDING", "HOLD", "CLOSED") or, on accounts with\ncustom statuses, "custom_status_id", otherwise the definition is rejected as invalid. With `id` the referenced\nview\'s own conditions are merged in first and can satisfy the requirement on their own. Each of the properties\nbelow accepts an explicit null, which behaves exactly like leaving that property out.\n',
)

export type ViewPreviewCountInputSchema = typeof ViewPreviewCountInputSchema.infer

export const ViewPreviewCountRequestSchema = type({
  '_include_archive?': type('boolean | null').describe(
    'Internal. Whether archived tickets are included in the count. Defaults to false, and an explicit null is treated as false',
  ),
  view: ViewPreviewCountInputSchema,
})

export type ViewPreviewCountRequestSchema = typeof ViewPreviewCountRequestSchema.infer

export const ViewPreviewOutputInputSchema = type({
  'columns?': type(
    type('string').or(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ),
  )
    .array()
    .describe(
      'The ticket fields to display, in order. System columns are given by name (see [View columns](#view-columns)).\nCustom fields are given by their numeric id or by their title. Unrecognized names and the "score" column are silently\ndropped rather than rejected. A maximum of 15 columns is enforced after that filtering - more than that\nfails validation.\n',
    ),
  'group_by?': type('string').describe(
    'The column the tickets are grouped by. Unrecognized values are stored without error and simply do not group the view',
  ),
  'group_order?': type('string').describe(
    'The direction the groups are ordered in. May be "asc" or "desc"',
  ),
  'sort_by?': type('string').describe(
    'The column the tickets are sorted by. "id" is stored as "nice_id"',
  ),
  'sort_order?': type('string').describe(
    'The direction the tickets are sorted in. May be "asc" or "desc"',
  ),
}).describe('The columns, grouping and sorting used when the previewed view is rendered.')

export type ViewPreviewOutputInputSchema = typeof ViewPreviewOutputInputSchema.infer

export const ViewPreviewInputSchema = type({
  'all?': type(ViewPreviewConditionInputSchema)
    .array()
    .describe(
      'The conditions a ticket must all meet to appear in the preview. May also be supplied as `conditions.all`',
    ),
  'any?': type(ViewPreviewConditionInputSchema)
    .array()
    .describe(
      'The conditions, at least one of which a ticket must meet to appear in the preview. May also be supplied as `conditions.any`',
    ),
  'conditions?': type({
    'all?': type(ViewPreviewConditionInputSchema)
      .array()
      .describe('See the top-level `all` property'),
    'any?': type(ViewPreviewConditionInputSchema)
      .array()
      .describe('See the top-level `any` property'),
  }).describe(
    'An alternative way of supplying `all` and `any`, mirroring the `conditions` object of the response. The\ntop-level `all` and `any` properties take precedence when both forms are sent\n',
  ),
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'An existing active view to base the preview on, or the string alias "incoming" for the built-in incoming\nview. The conditions and output supplied here are then merged into that view\'s own definition rather than\nreplacing them. Inactive views cannot be previewed. A numeric string is accepted for the id and coerced\nto an integer\n',
    ),
  'output?': ViewPreviewOutputInputSchema.describe(
    "The columns, grouping and sorting of the previewed view. When `id` is given the supplied properties are\nmerged into that view's own output; otherwise anything left out falls back to its system default\n",
  ),
}).describe(
  'The view definition to preview. Nothing is persisted. Unless `id` is given, at least one `all` condition must\nbe on "status", "type", "group_id", "assignee_id", "requester_id", "organization_id", "due_date",\n"support_type", one of the status duration fields ("OPEN", "PENDING", "HOLD", "CLOSED") or, on accounts with\ncustom statuses, "custom_status_id". Otherwise the definition is rejected as invalid. With `id` the referenced\nview\'s own conditions are merged in first and can satisfy the requirement on their own.\n',
)

export type ViewPreviewInputSchema = typeof ViewPreviewInputSchema.infer

export const ViewPreviewRequestSchema = type({
  '_include_archive?': type('boolean').describe(
    'Internal. Whether archived tickets are included in the preview. Defaults to false',
  ),
  'paginate?': type('boolean').describe(
    'When true, the preview results are paginated using the `page` and `per_page` query parameters',
  ),
  view: ViewPreviewInputSchema,
})

export type ViewPreviewRequestSchema = typeof ViewPreviewRequestSchema.infer

export const ViewRequestSchema = type({ view: ViewInputSchema })

export type ViewRequestSchema = typeof ViewRequestSchema.infer

export const ViewResponseSchema = type({
  'columns?': 'unknown[]',
  'groups?': 'unknown[]',
  'rows?': 'unknown[]',
  'view?': ViewObjectSchema,
})

export type ViewResponseSchema = typeof ViewResponseSchema.infer

export const ViewUpdateInputSchema = type({
  'active?': type('boolean | null').describe(
    'Whether the view is displayed. null is accepted and ignored, leaving the current value unchanged',
  ),
  'all?': type(type(ViewConditionInputSchema).array())
    .or('null')
    .describe(
      'The conditions a ticket must all meet to be included in the view. The whole condition set is replaced, so\nsend every condition you want to keep: sending `all` on its own **also clears the view\'s `any` conditions**.\nAt least one `all` condition must be on "status", "type", "group_id", "assignee_id", "requester_id",\n"organization_id", "due_date", "support_type", one of the status duration fields ("OPEN", "PENDING", "HOLD",\n"CLOSED") or, on accounts with custom statuses, "custom_status_id", otherwise the request fails validation -\nwhich is why sending `any` on its own always fails. May also be supplied as `conditions.all`. **null and an\nempty array are not the same thing here**: null is accepted and ignored, leaving the view\'s conditions\nuntouched, while `[]` is a real replacement with an empty condition set and fails the validation above. There\nis no way to clear a view\'s conditions. A form-urlencoded client may send the array as an indexed hash\n(`all[0][field]=status`), which is accepted like the JSON array form - also for `any` and the nested\n`conditions` arrays\n',
    ),
  'any?': type(type(ViewConditionInputSchema).array())
    .or('null')
    .describe(
      "The conditions a ticket must meet at least one of to be included in the view. The whole condition set is\nreplaced, so send every condition you want to keep, together with the `all` conditions. May also be supplied\nas `conditions.any`. **null and an empty array are not the same thing here**: null is accepted and ignored,\nleaving the view's conditions untouched, while `[]` replaces the `any` set with an empty one\n",
    ),
  'conditions?': type(
    type({
      'all?': type(type(ViewConditionInputSchema).array())
        .or('null')
        .describe(
          'See the top-level `all` property. Unlike the top-level property, null here is not ignored: it is treated\nas an empty condition set, the same as leaving it out of the `conditions` object\n',
        ),
      'any?': type(type(ViewConditionInputSchema).array())
        .or('null')
        .describe(
          'See the top-level `any` property. Unlike the top-level property, null here is not ignored: it is treated\nas an empty condition set, the same as leaving it out of the `conditions` object\n',
        ),
    }),
  )
    .or('null')
    .describe(
      "An alternative way of supplying `all` and `any`, mirroring the `conditions` object of the response. The\ntop-level `all` and `any` properties take precedence when both forms are sent. Supplying only one of\n`conditions.all` or `conditions.any` clears the other one. null is accepted and ignored, leaving the view's\nconditions untouched\n",
    ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  )
    .or('null')
    .describe(
      'The description of the view. Must not exceed 512 characters. Send null to clear the description',
    ),
  'output?': ViewOutputInputSchema.describe(
    "The columns, grouping and sorting of the view. **This object is not merged into the current one.** Anything\nyou leave out is discarded: only `columns` falls back to the default column set, while `group_by`,\n`group_order`, `sort_by` and `sort_order` are cleared rather than defaulted. So sending `output` with only\n`columns` clears the view's grouping and sorting, and sending it with only `group_by` resets the view's\ncolumns to the default set. Send the complete `output` object on every update. Leaving it out keeps the\nview's current output, and so does sending null - an explicit null is accepted but changes nothing on this\nendpoint, it does not reset the output\n",
  ),
  'restriction?': ViewRestrictionInputSchema,
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title of the view. Must not exceed 255 characters'),
}).describe(
  'The writable attributes accepted when updating a view. Every property is optional and anything left out is\nleft unchanged, with the exception of the condition and `output` properties noted below.\n',
)

export type ViewUpdateInputSchema = typeof ViewUpdateInputSchema.infer

export const ViewUpdateRequestSchema = type({ view: ViewUpdateInputSchema })

export type ViewUpdateRequestSchema = typeof ViewUpdateRequestSchema.infer

export const ViewsCountResponseSchema = type({
  'count?': type({
    'refreshed_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'value?': 'number.integer',
  }),
})

export type ViewsCountResponseSchema = typeof ViewsCountResponseSchema.infer

export const ViewsResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'views?': type(ViewObjectSchema).array(),
})

export type ViewsResponseSchema = typeof ViewsResponseSchema.infer

export const VoiceSettingsUpdateInputSchema = type({
  'voice?': type('boolean').describe('Whether Zendesk Talk is enabled for the account.'),
  'voice_agent_confirmation_when_forwarding?': type('boolean').describe(
    'Whether agents must confirm when a call is being forwarded to them.',
  ),
  'voice_agent_wrap_up_after_calls?': type('boolean').describe(
    'Whether agents enter wrap-up state after each call.',
  ),
  'voice_knowledge_suggestions_enabled?': type('boolean').describe(
    'Whether knowledge suggestions (Copilot) are enabled for Voice calls.',
  ),
  'voice_knowledge_suggestions_group_ids?': type('number.integer[]').describe(
    'List of group IDs for which knowledge suggestions are enabled.',
  ),
  'voice_maximum_queue_size?': type('number.integer <= 2000').describe(
    'Maximum number of callers allowed in the queue at once.',
  ),
  'voice_maximum_queue_wait_time?': type('number.integer >= 1 & number.integer <= 120').describe(
    'Maximum time in minutes a caller can wait in the queue.',
  ),
  'voice_only_during_business_hours?': type('boolean').describe(
    'Whether Talk accepts calls only during business hours.',
  ),
  'voice_outbound_enabled?': type('boolean').describe('Whether outbound calling is enabled.'),
  'voice_recordings_public?': type('boolean').describe(
    'Whether call recordings are publicly accessible.',
  ),
  'voice_voice_ai_display_transcript?': type('boolean').describe(
    'Whether the AI-generated transcript is displayed to agents.',
  ),
  'voice_voice_ai_enabled?': type('boolean').describe('Whether Voice AI features are enabled.'),
  'voice_voice_transcriptions_boosted_keywords?': type('string').describe(
    'Comma-separated list of keywords to boost during transcription. Requires the Deepgram transcription service.',
  ),
  'voice_voice_transcriptions_boosted_keywords_enabled?': type('boolean').describe(
    'Whether boosted keywords are applied during transcription. Requires the Deepgram transcription service.',
  ),
  'voice_voice_transcriptions_pci_redaction?': type('boolean').describe(
    'Whether PCI (payment card information) is redacted in transcriptions. Requires the Deepgram transcription service.',
  ),
  'voice_voice_transcriptions_pii_redaction?': type('boolean').describe(
    'Whether PII (personally identifiable information) is redacted in transcriptions. Requires the Deepgram transcription service.',
  ),
  'voice_voice_zendesk_qa_enabled?': type('boolean').describe(
    'Whether Zendesk QA integration is enabled for Voice.',
  ),
}).describe(
  'Zendesk Talk account-level settings that can be updated via [Update Voice Settings](#update-voice-settings).',
)

export type VoiceSettingsUpdateInputSchema = typeof VoiceSettingsUpdateInputSchema.infer

export const VoiceSettingsUpdateRequestSchema = type({ settings: VoiceSettingsUpdateInputSchema })

export type VoiceSettingsUpdateRequestSchema = typeof VoiceSettingsUpdateRequestSchema.infer

export const WhatsappTemplateLanguagesResponseSchema = type({
  'integration_id?': type('string | null').describe(
    'The integration the languages were scoped to, or `null` when scoped to the whole account',
  ),
  'whatsapp_template_languages?': type(
    type({
      code: type('string').describe('Language code from the template, for example `en_US`'),
      label: type('string').describe('Localized display name for the language'),
    }),
  )
    .array()
    .describe("The distinct languages present across the account's synced templates"),
})

export type WhatsappTemplateLanguagesResponseSchema =
  typeof WhatsappTemplateLanguagesResponseSchema.infer

export const WhatsappTemplateObjectSchema = type({
  'category?': type('string | null').describe(
    'Template category assigned by WhatsApp, for example `MARKETING`, `UTILITY`, or `AUTHENTICATION`',
  ),
  'components?': type('unknown[] | null').describe(
    "The template's WhatsApp components (header, body, footer, and buttons) as returned by WhatsApp",
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the template was first synced'),
  id: type('string').describe('Automatically assigned ULID upon creation'),
  integrations: type(
    type({
      id: type('string').describe('The SunCo integration ID'),
      'name?': type('string | null').describe('Display name of the integration'),
    }),
  )
    .array()
    .describe('The WhatsApp integrations this template is currently active on'),
  is_active: type('boolean').describe('Whether the template is enabled for use in this account'),
  language: type('string').describe(
    'BCP 47 language tag the template is authored in, for example `en_US`',
  ),
  name: type('string').describe('Name of the WhatsApp message template'),
  status: type("'approved'").describe(
    'Approval status of the template. Only approved templates are synced.',
  ),
  template_id: type('string').describe("The template's identifier at WABA (WhatsApp)"),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update to the template'),
})

export type WhatsappTemplateObjectSchema = typeof WhatsappTemplateObjectSchema.infer

export const WhatsappTemplatesResponseSchema = type({
  'count?': 'number.integer',
  'next_page?': 'string | null',
  'previous_page?': 'string | null',
  'syncing?': type('boolean').describe(
    'Whether a background sync with SunCo is still in progress. While it is\nset, the returned list may be incomplete and the client should poll again.\n',
  ),
  'whatsapp_templates?': type(WhatsappTemplateObjectSchema).array(),
})

export type WhatsappTemplatesResponseSchema = typeof WhatsappTemplatesResponseSchema.infer

export const WorkspaceInputSchema = type({
  'conditions?': ConditionsObjectSchema,
  'description?': type('string').describe("User-defined description of this workspace's purpose"),
  'macros?': 'number[]',
  'ticket_form_id?': 'number',
  'title?': type('string').describe('The title of the workspace'),
})

export type WorkspaceInputSchema = typeof WorkspaceInputSchema.infer

export const WorkspaceObjectSchema = type({
  'activated?': type('boolean').describe('If true, this workspace is available for use'),
  'apps?': type('unknown[]').describe('The apps associated to this workspace'),
  'conditions?': ConditionsObjectSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the workspace was created'),
  'description?': type('string').describe("User-defined description of this workspace's purpose"),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Automatically assigned upon creation'),
  'macro_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The ids of the macros associated to this workspace'),
  'macros?': type('number.integer[]').describe(
    'The ids of the macros associated to this workspace',
  ),
  'position?': type('number.integer').describe(
    'Ordering of the workspace relative to other workspaces',
  ),
  'prefer_workspace_app_order?': type('boolean').describe(
    'If true, the order of apps within the workspace will be preserved',
  ),
  'selected_macros?': type(MacroObjectSchema)
    .array()
    .describe(
      'An array of the macro objects that will be used in this workspace. See [Macros](/api-reference/ticketing/business-rules/macros/)',
    ),
  'ticket_form_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the ticket web form associated to this workspace'),
  'title?': type('string').describe('The title of the workspace'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the last update of the workspace'),
  'url?': type('string').describe('The URL for this resource'),
})

export type WorkspaceObjectSchema = typeof WorkspaceObjectSchema.infer

export const WorkspaceResponseSchema = type(
  type({ 'workspaces?': type(WorkspaceObjectSchema).array() }),
).and(OffsetPaginationObjectSchema)

export type WorkspaceResponseSchema = typeof WorkspaceResponseSchema.infer
