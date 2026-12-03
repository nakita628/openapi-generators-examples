export const AccessRuleCreateRequestExampleExample = {
  value: {
    access_rule: {
      conditions: {
        all: [{ field: 'created_by_user', operator: 'matches', value: 'current_user' }],
        any: [
          { field: 'custom_object.order.custom_fields.status', operator: 'is', value: 'pending' },
        ],
      },
      description: 'Access rule that limits access to orders created by the current user',
      title: 'Orders Created by Current User',
    },
  },
} as const

export const AccessRuleDefinitionsResponseExampleExample = {
  value: {
    definitions: {
      conditions_all: [
        {
          group: 'custom_object',
          metadata: {
            collection_key: 'users',
            field_id: null,
            item_key: 'user',
            source: null,
            url: 'api/v2/users/autocomplete',
          },
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Matches', value: 'matches' },
          ],
          repeatable: false,
          subject: 'created_by_user',
          title: 'Created By',
          type: 'autocomplete',
          values: [
            { dynamic: true, enabled: true, title: '(current user)', value: 'current_user' },
          ],
        },
        {
          group: 'custom_object',
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Is not', value: 'is_not' },
          ],
          repeatable: false,
          subject: 'name',
          title: 'Name',
          type: 'text',
        },
        {
          group: 'custom_object',
          nullable: true,
          operators: [
            { terminal: false, title: 'Includes', value: 'includes' },
            { terminal: false, title: 'Does not include', value: 'not_includes' },
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
          ],
          repeatable: false,
          subject: 'custom_object.all_field_type_object.custom_fields.custom_multiselect',
          title: 'custom_multiselect',
          type: 'list',
          values: [
            { enabled: true, title: '111', value: '111' },
            { enabled: true, title: '222', value: '222' },
            { enabled: true, title: '333', value: '333' },
          ],
        },
        {
          group: 'custom_object',
          metadata: {
            collection_key: 'brands',
            field_id: 12345678,
            item_key: 'brand',
            source: null,
            url: 'api/v2/brands/autocomplete',
          },
          nullable: true,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Is not', value: 'is_not' },
            { terminal: false, title: 'Matches', value: 'matches' },
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
          ],
          repeatable: false,
          subject: 'custom_object.all_field_type_object.custom_fields.assigned_brand',
          title: 'Assigned Brand',
          type: 'autocomplete',
          values: [
            {
              dynamic: true,
              enabled: true,
              title: "(current user's brands)",
              value: 'current_user_brand',
            },
          ],
        },
      ],
      conditions_any: [
        {
          group: 'custom_object',
          metadata: {
            collection_key: 'users',
            field_id: null,
            item_key: 'user',
            source: null,
            url: 'api/v2/users/autocomplete',
          },
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Matches', value: 'matches' },
          ],
          repeatable: false,
          subject: 'created_by_user',
          title: 'Created By',
          type: 'autocomplete',
          values: [
            { dynamic: true, enabled: true, title: '(current user)', value: 'current_user' },
          ],
        },
        {
          group: 'custom_object',
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Is not', value: 'is_not' },
          ],
          repeatable: false,
          subject: 'name',
          title: 'Name',
          type: 'text',
        },
        {
          group: 'custom_object',
          metadata: {
            collection_key: 'brands',
            field_id: 12345678,
            item_key: 'brand',
            source: null,
            url: 'api/v2/brands/autocomplete',
          },
          nullable: true,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Is not', value: 'is_not' },
            { terminal: false, title: 'Matches', value: 'matches' },
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
          ],
          repeatable: false,
          subject: 'custom_object.all_field_type_object.custom_fields.assigned_brand',
          title: 'Assigned Brand',
          type: 'autocomplete',
          values: [
            {
              dynamic: true,
              enabled: true,
              title: "(current user's brands)",
              value: 'current_user_brand',
            },
          ],
        },
      ],
    },
  },
} as const

export const AccessRuleResponseExampleExample = {
  value: {
    access_rule: {
      conditions: {
        all: [{ field: 'created_by_user', operator: 'matches', value: 'current_user' }],
        any: [
          { field: 'custom_object.order.custom_fields.status', operator: 'is', value: 'pending' },
        ],
      },
      created_at: '2025-09-17T10:15:30Z',
      description: 'Access rule that limits access to orders created by the current user',
      id: 6862342718335,
      title: 'Orders Created by Current User',
      updated_at: '2025-09-17T14:30:45Z',
    },
  },
} as const

export const AccessRuleUpdateRequestExampleExample = {
  value: {
    access_rule: {
      conditions: {
        all: [
          {
            field: 'custom_object.order.custom_fields.total_amount',
            operator: 'greater_than',
            value: '1000',
          },
        ],
      },
      description: 'Access rule for orders above a certain value',
      title: 'High Value Orders',
    },
  },
} as const

export const AccessRulesResponseExampleExample = {
  value: {
    access_rules: [
      {
        conditions: {
          all: [{ field: 'created_by_user', operator: 'matches', value: 'current_user' }],
          any: [
            { field: 'custom_object.order.custom_fields.status', operator: 'is', value: 'pending' },
          ],
        },
        created_at: '2025-09-17T10:15:30Z',
        description: 'Access rule that limits access to orders created by the current user',
        id: 6862342718335,
        title: 'Orders Created by Current User',
        updated_at: '2025-09-17T14:30:45Z',
      },
    ],
  },
} as const

export const AccountExploreSubscriptionResponseExampleExample = {
  value: {
    subscription: {
      plans: {
        explore: {
          active: true,
          boost_expires_at: null,
          boosted_name: null,
          boosted_plan_type: null,
          boosted_weight: null,
          days_left_in_trial: -1,
          onboarded_status: {},
          plan_name: 'Professional',
          plan_type: 1,
          plan_weight: 1,
          precanned_dashboards: [],
          state: 'subscribed',
          trial: false,
          trial_expires_on: null,
        },
      },
    },
  },
} as const

export const AccountSettingsResponseExampleExample = {
  value: {
    settings: {
      active_features: {
        agent_forwarding: false,
        allow_ccs: true,
        allow_email_template_customization: true,
        automatic_answers: false,
        bcc_archiving: false,
        benchmark_opt_out: false,
        business_hours: false,
        chat: false,
        chat_about_my_ticket: false,
        csat_reason_code: false,
        custom_dkim_domain: true,
        customer_context_as_default: false,
        customer_satisfaction: false,
        customer_satisfaction_survey: false,
        dynamic_contents: false,
        explore: true,
        explore_on_support_ent_plan: false,
        explore_on_support_pro_plan: false,
        facebook: false,
        facebook_login: false,
        fallback_composer: false,
        forum_analytics: true,
        good_data_and_explore: false,
        google_login: false,
        is_abusive: false,
        light_agents: false,
        markdown: false,
        on_hold_status: false,
        organization_access_enabled: true,
        rich_content_in_emails: true,
        sandbox: false,
        satisfaction_prediction: false,
        suspended_ticket_notification: false,
        ticket_forms: true,
        ticket_tagging: true,
        topic_suggestion: false,
        twitter: true,
        twitter_login: false,
        user_org_fields: true,
        user_tagging: true,
        voice: true,
      },
      agents: {
        agent_home: false,
        agent_workspace: false,
        aw_self_serve_migration_enabled: true,
        focus_mode: false,
        idle_timeout_enabled: false,
        unified_agent_statuses: false,
      },
      api: {
        accepted_api_agreement: true,
        api_password_access_end_users: true,
        api_token_access: 'true',
      },
      apps: { create_private: true, create_public: false, use: true },
      billing: { backend: 'zuora' },
      branding: {
        favicon_url: null,
        header_color: '78A300',
        header_logo_url: null,
        page_background_color: '333333',
        tab_background_color: '7FA239',
        text_color: 'FFFFFF',
      },
      brands: {
        default_brand_id: 1873,
        end_user_across_brand_requests: false,
        require_brand_on_new_tickets: false,
      },
      cdn: {
        cdn_provider: 'default',
        fallback_cdn_provider: 'secondary',
        hosts: [
          { name: 'default', url: 'https://static.zdassets.com' },
          { name: 'secondary', url: 'https://static-fallback.zdassets.com' },
        ],
      },
      chat: {
        available: true,
        enabled: false,
        integrated: true,
        maximum_request_count: 1,
        welcome_message: 'Hi there. How can I help today?',
      },
      cross_sell: { show_chat_tooltip: true, xsell_source: null },
      email: {
        accept_wildcard_emails: false,
        custom_dkim_domain: false,
        email_sender_authentication: true,
        email_sender_authentication_profile: 'enhanced',
        email_status: true,
        email_template_photos: true,
        email_template_selection: false,
        gmail_actions: true,
        html_mail_template:
          "<!DOCTYPE html>\r\n<html dir=\"auto\" {{lang}}>\r\n<head>\r\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\r\n  <style type=\"text/css\">\r\n    table td {\r\n      border-collapse: collapse;\r\n    }\r\n    {{styles}}\r\n  </style>\r\n</head>\r\n<body {{attributes}} style=\"width: 100%!important; margin: 0; padding: 0;\">\r\n  <div style=\"font-family: 'system-ui','-apple-system','BlinkMacSystemFont','Segoe UI','Roboto','Oxygen-Sans','Ubuntu','Cantarell','Helvetica Neue','Arial','sans-serif'; font-size: 14px; line-height: 1.5; color:#444444;\">\r\n    <div style=\"color: #b5b5b5;\">{{delimiter}}</div>\r\n    {{content}}\r\n  </div><br/>\r\n  <div style=\"font-family: 'system-ui','-apple-system','BlinkMacSystemFont','Segoe UI','Roboto','Oxygen-Sans','Ubuntu','Cantarell','Helvetica Neue','Arial','sans-serif'; font-size: 12px; line-height: 1.5; color: #49545c; margin: 10px 0 14px 0; padding-top: 10px;\">\r\n    {{footer}} {{footer_link}}\r\n  </div><br/>\r\n  {{quoted_content}}\r\n</body>\r\n</html>\r\n",
        mail_delimiter: '{{txt.email.delimiter}}',
        modern_email_template: true,
        multi_recipient_email_tickets: true,
        no_mail_delimiter: true,
        personalized_replies: true,
        rich_content_in_emails: true,
        send_gmail_messages_via_gmail: true,
        text_mail_template: '{{content}}\r\n\r\n{{footer}}\r\n\r\n{{quoted_content}}',
      },
      google_apps: { has_google_apps: false, has_google_apps_admin: false },
      groups: { check_group_name_uniqueness: true },
      limits: { attachment_size: 52428800 },
      localization: { locale_ids: [1042] },
      lotus: { pod_id: 999, prefer_lotus: true, reporting: true },
      messaging_inactivity: {
        default_localized_messages: {
          pre_solved_message_1:
            "Waiting on your response. If we don't hear from you within a few minutes, this ticket will be marked as solved.",
          pre_solved_message_2:
            'This ticket will be marked as solved soon. We hope to hear from you.',
          solved_message:
            "As we haven't heard from you in a while, we'll be marking this ticket as solved.",
        },
        enabled: true,
        reminders: [
          {
            message:
              "Waiting on your response. If we don't hear from you within a few minutes, this ticket will be marked as solved.",
          },
          {
            message: 'This ticket will be marked as solved soon. We hope to hear from you.',
            ticket_status_id: null,
            timeout: 300,
          },
          {
            message:
              "As we haven't heard from you in a while, we'll be marking this ticket as solved.",
            ticket_status_id: 8678123367037,
            timeout: 60,
          },
        ],
        ticket_status_id: 8001424138749,
        timeout: 5,
      },
      metrics: { account_size: '100-399' },
      onboarding: {
        checklist_onboarding_version: 2,
        onboarding_segments: null,
        product_sign_up: null,
      },
      routing: {
        autorouting_tag: '',
        enabled: false,
        max_email_capacity: 0,
        max_messaging_capacity: 0,
      },
      rule: {
        macro_most_used: true,
        macro_order: 'alphabetical',
        skill_based_filtered_views: [],
        using_skill_based_routing: false,
      },
      side_conversations: {
        email_channel: false,
        msteams_channel: false,
        show_in_context_panel: false,
        slack_channel: false,
        tickets_channel: false,
      },
      statistics: { forum: true, rule_usage: true, search: true },
      ticket_form: {
        raw_ticket_forms_instructions: 'Please choose your issue below',
        ticket_forms_instructions: 'Please choose your issue below',
      },
      tickets: {
        accepted_new_collaboration_tos: false,
        agent_collision: true,
        agent_invitation_enabled: true,
        agent_ticket_deletion: false,
        allow_group_reset: true,
        assign_default_organization: true,
        assign_tickets_upon_solve: true,
        auto_translation_enabled: false,
        auto_updated_ccs_followers_rules: false,
        chat_sla_enablement: false,
        collaboration: true,
        comments_public_by_default: true,
        default_solved_ticket_reassignment_strategy: 'legacy',
        default_to_draft_mode: false,
        email_attachments: false,
        emoji_autocompletion: true,
        follower_and_email_cc_collaborations: false,
        has_color_text: true,
        is_first_comment_private_enabled: true,
        light_agent_email_ccs_allowed: false,
        list_empty_views: true,
        list_newest_comments_first: true,
        markdown_ticket_comments: false,
        maximum_personal_views_to_list: 8,
        modern_ticket_reassignment: false,
        private_attachments: false,
        rich_text_comments: true,
        show_modern_ticket_reassignment: false,
        status_hold: false,
        tagging: true,
        using_skill_based_routing: false,
      },
      twitter: { shorten_url: 'optional' },
      user: {
        agent_created_welcome_emails: true,
        end_user_phone_number_validation: false,
        have_gravatars_enabled: true,
        language_selection: true,
        multiple_organizations: false,
        tagging: true,
        time_zone_selection: true,
      },
      voice: {
        agent_confirmation_when_forwarding: true,
        agent_wrap_up_after_calls: true,
        enabled: true,
        logging: true,
        maximum_queue_size: 5,
        maximum_queue_wait_time: 1,
        only_during_business_hours: false,
        outbound_enabled: true,
        recordings_public: true,
        uk_mobile_forwarding: true,
      },
    },
  },
} as const

export const AccountSettingsUpdateRequestExampleExample = {
  value: { settings: { active_features: { customer_satisfaction: false } } },
} as const

export const AccountSubscriptionCancelRequestExampleExample = {
  value: { confirm: 'mysubdomain' },
} as const

export const AccountSubscriptionCancelResponseExampleExample = {
  value: { status: 'Subscription Cancelled' },
} as const

export const AccountSubscriptionCreateRequestExampleExample = {
  value: {
    subscription: {
      billing_cycle_type: 1,
      max_agents: 3,
      payment_method_reference_id: '3alkdj3w4opuioouit',
      plan_type: 2,
    },
  },
} as const

export const AccountSubscriptionCreateResponseExampleExample = {
  value: { message: 'Subscription created.' },
} as const

export const AccountSubscriptionErrorResponseExampleExample = {
  value: {
    description: 'Unable to apply changes to plan, please contact support@zendesk.com',
    details: [
      {
        exception: {
          description: 'Unable to apply changes to plan, please contact support@zendesk.com',
        },
      },
    ],
    error: 'ZBC::Zuora::InvalidPlanConfigurationError',
  },
} as const

export const AccountSubscriptionPreviewResponseExampleExample = {
  value: {
    subscription: {
      account_type: 'customer',
      active: true,
      billing_backend: 'zuora',
      created_at: null,
      days_left_in_trial: 0,
      dunning: 'OK',
      file_upload_cap: 7,
      help_desk_size: 'Small team',
      is_elite: false,
      max_agents: 3,
      plan_name: 'Regular',
      plan_type: 'Medium',
      plans: {
        voice: { voice_customer: false },
        zendesk: {
          days_left_in_trial: 0,
          file_upload_cap: 7,
          help_desk_size: 'Small team',
          is_elite: false,
          max_agents: 3,
          plan_name: 'Regular',
          plan_type: 'Medium',
          trial: false,
          trial_expires_on: '2014-09-04',
        },
        zopim: { max_agents: 2, plan_type: 'basic' },
      },
      sales_model: 'Self-service',
      source: '',
      suspended: false,
      trial: false,
      trial_expires_on: '2014-09-04',
      updated_at: null,
      voice_customer: false,
    },
  },
} as const

export const AccountSubscriptionResponseExampleExample = {
  value: {
    subscription: {
      active: true,
      created_at: '2012-12-13T19:43:05Z',
      days_left_in_trial: 0,
      dunning: 'OK',
      help_desk_size: 'Small team',
      max_agents: 5,
      plan_name: 'Enterprise',
      plan_type: 'ExtraLarge',
      source: null,
      suspended: false,
      trial: false,
      updated_at: '2012-12-13T19:43:11Z',
      voice_customer: false,
      zuora_payment_method_type: 'credit card',
    },
  },
} as const

export const AcknowledgedRiskCreateRequestExampleExample = {
  value: {
    acknowledged_risk: {
      duration: 'P1Y',
      reason: 'Accepted for the current quarter pending the SSO rollout.',
      setting_code: 'require-2fa',
      severity_at_dismissal: 'critical',
    },
  },
} as const

export const AcknowledgedRiskResponseExampleExample = {
  value: {
    acknowledged_risk: {
      account_id: 124125123,
      created_at: '2009-07-20T22:55:29Z',
      dismissed_by_id: 9873843,
      duration: 'P1Y',
      expires_at: '2010-07-20T22:55:29Z',
      id: '01H04XAA433S53SRVPN0KKCTCZ',
      reason: 'Accepted for the current quarter pending the SSO rollout.',
      setting_code: 'require-2fa',
      severity_at_dismissal: 'critical',
      status: 'active',
      updated_at: '2009-07-20T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/security/acknowledged_risks/01H04XAA433S53SRVPN0KKCTCZ.json',
    },
  },
} as const

export const AcknowledgedRiskUpdateRequestExampleExample = {
  value: {
    acknowledged_risk: {
      duration: 'P1M',
      reason: 'Extending acceptance through next month while remediation completes.',
    },
  },
} as const

export const AcknowledgedRiskWithdrawnResponseExampleExample = {
  value: {
    acknowledged_risk: {
      account_id: 124125123,
      created_at: '2009-07-20T22:55:29Z',
      dismissed_by_id: 9873843,
      duration: 'P1Y',
      expires_at: '2010-07-20T22:55:29Z',
      id: '01H04XAA433S53SRVPN0KKCTCZ',
      reason: 'Accepted for the current quarter pending the SSO rollout.',
      setting_code: 'require-2fa',
      severity_at_dismissal: 'critical',
      status: 'withdrawn',
      updated_at: '2010-07-20T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/security/acknowledged_risks/01H04XAA433S53SRVPN0KKCTCZ.json',
    },
  },
} as const

export const AcknowledgedRisksResponseExampleExample = {
  value: {
    acknowledged_risks: [
      {
        account_id: 124125123,
        created_at: '2009-07-20T22:55:29Z',
        dismissed_by_id: 9873843,
        duration: 'P1Y',
        expires_at: '2010-07-20T22:55:29Z',
        id: '01H04XAA433S53SRVPN0KKCTCZ',
        reason: 'Accepted for the current quarter pending the SSO rollout.',
        setting_code: 'require-2fa',
        severity_at_dismissal: 'critical',
        status: 'active',
        updated_at: '2009-07-20T22:55:29Z',
        url: 'https://company.zendesk.com/api/v2/security/acknowledged_risks/01H04XAA433S53SRVPN0KKCTCZ.json',
      },
      {
        account_id: 124125123,
        created_at: '2009-07-21T10:12:03Z',
        dismissed_by_id: 9873843,
        duration: 'INDEFINITE',
        expires_at: null,
        id: '01H04XB9F7XSYKNCCJ5BKBA1SM',
        reason: 'API tokens are required by our legacy integrations.',
        setting_code: 'api-tokens',
        severity_at_dismissal: 'recommended',
        status: 'active',
        updated_at: '2009-07-21T10:12:03Z',
        url: 'https://company.zendesk.com/api/v2/security/acknowledged_risks/01H04XB9F7XSYKNCCJ5BKBA1SM.json',
      },
    ],
    links: { next: null, prev: null },
    meta: { after_cursor: null, before_cursor: null, has_more: false },
  },
} as const

export const ActivitiesCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 102 } },
} as const

export const ActivitiesResponseExampleExample = {
  value: {
    activities: [
      {
        actor: {
          active: true,
          alias: '',
          created_at: '2020-11-17T00:32:12Z',
          custom_role_id: null,
          default_group_id: 1873,
          details: '',
          email: 'cgoddard+ted@zendesk.com',
          external_id: null,
          iana_time_zone: 'America/Juneau',
          id: 158488612,
          last_login_at: '2020-11-17T00:33:44Z',
          locale: 'en-gb',
          locale_id: 5,
          moderator: true,
          name: 'Tedd',
          notes: '',
          only_private_comments: false,
          organization_id: null,
          phone: null,
          photo: null,
          report_csv: true,
          restricted_agent: false,
          role: 'admin',
          role_type: null,
          shared: false,
          shared_agent: false,
          shared_phone_number: null,
          signature: '',
          suspended: false,
          tags: [],
          ticket_restriction: null,
          time_zone: 'Alaska',
          two_factor_auth_enabled: null,
          updated_at: '2020-11-17T00:34:38Z',
          url: 'https://example.zendesk.com/api/v2/users/158488612',
          user_fields: { its_remember_september: null, skittles: null, user_field_1: null },
          verified: true,
        },
        actor_id: 158488612,
        created_at: '2020-11-17T00:34:40Z',
        id: 29183462,
        object: { ticket: { id: 1521, subject: 'test' } },
        target: { ticket: { id: 1521, subject: 'test' } },
        title: 'Tedd assigned ticket #1521 to you.',
        updated_at: '2020-11-17T00:34:40Z',
        url: 'https://example.zendesk.com/api/v2/activities/29183462',
        user: {
          active: true,
          alias: 'test',
          created_at: '2017-08-14T20:13:53Z',
          custom_role_id: null,
          default_group_id: 1873,
          details: '',
          email: 'user@zendesk.com',
          external_id: 'oev7jj',
          iana_time_zone: 'Pacific/Pago_Pago',
          id: 3343,
          last_login_at: '2020-11-16T22:57:45Z',
          locale: 'en-gb',
          locale_id: 5,
          moderator: true,
          name: 'Samwise Gamgee',
          notes: 'test',
          only_private_comments: false,
          organization_id: 1873,
          phone: null,
          photo: {
            content_type: 'image/gif',
            content_url: 'https://example.zendesk.com/system/photos/8730791/1f84950b8d7949b3.gif',
            deleted: false,
            file_name: '1f84950b8d7949b3.gif',
            height: 80,
            id: 8730791,
            inline: false,
            mapped_content_url:
              'https://example.zendesk.com/system/photos/8730791/1f84950b8d7949b3.gif',
            size: 4566,
            thumbnails: [
              {
                content_type: 'image/gif',
                content_url:
                  'https://example.zendesk.com/system/photos/8730801/1f84950b8d7949b3_thumb.gif',
                deleted: false,
                file_name: '1f84950b8d7949b3_thumb.gif',
                height: 32,
                id: 8730801,
                inline: false,
                mapped_content_url:
                  'https://example.zendesk.com/system/photos/8730801/1f84950b8d7949b3_thumb.gif',
                size: 1517,
                url: 'https://example.zendesk.com/api/v2/attachments/8730801',
                width: 32,
              },
            ],
            url: 'https://example.zendesk.com/api/v2/attachments/8730791',
            width: 80,
          },
          report_csv: true,
          restricted_agent: false,
          role: 'admin',
          role_type: null,
          shared: false,
          shared_agent: false,
          shared_phone_number: null,
          signature: 'test',
          suspended: false,
          tags: ['101'],
          ticket_restriction: null,
          time_zone: 'American Samoa',
          two_factor_auth_enabled: null,
          updated_at: '2020-11-17T00:33:55Z',
          url: 'https://example.zendesk.com/api/v2/users/3343',
          user_fields: {
            its_remember_september: null,
            skittles: '2018-09-14T00:00:00+00:00',
            user_field_1: '101',
          },
          verified: true,
        },
        user_id: 3343,
        verb: 'tickets.assignment',
      },
    ],
    actors: [
      {
        active: true,
        alias: '',
        created_at: '2020-11-17T00:32:12Z',
        custom_role_id: null,
        default_group_id: 1873,
        details: '',
        email: 'cgoddard+ted@zendesk.com',
        external_id: null,
        iana_time_zone: 'America/Juneau',
        id: 158488612,
        last_login_at: '2020-11-17T00:33:44Z',
        locale: 'en-gb',
        locale_id: 5,
        moderator: true,
        name: 'Tedd',
        notes: '',
        only_private_comments: false,
        organization_id: null,
        phone: null,
        photo: null,
        report_csv: true,
        restricted_agent: false,
        role: 'admin',
        role_type: null,
        shared: false,
        shared_agent: false,
        shared_phone_number: null,
        signature: '',
        suspended: false,
        tags: [],
        ticket_restriction: null,
        time_zone: 'Alaska',
        two_factor_auth_enabled: null,
        updated_at: '2020-11-17T00:34:38Z',
        url: 'https://example.zendesk.com/api/v2/users/158488612',
        user_fields: { its_remember_september: null, skittles: null, user_field_1: null },
        verified: true,
      },
    ],
    count: 1,
    next_page: null,
    previous_page: null,
    users: [
      {
        active: true,
        alias: 'test',
        created_at: '2017-08-14T20:13:53Z',
        custom_role_id: null,
        default_group_id: 1873,
        details: '',
        email: 'user@zendesk.com',
        external_id: 'oev7jj',
        iana_time_zone: 'Pacific/Pago_Pago',
        id: 3343,
        last_login_at: '2020-11-16T22:57:45Z',
        locale: 'en-gb',
        locale_id: 5,
        moderator: true,
        name: 'Samwise Gamgee',
        notes: 'test',
        only_private_comments: false,
        organization_id: 1873,
        phone: null,
        photo: {
          content_type: 'image/gif',
          content_url: 'https://example.zendesk.com/system/photos/8730791/1f84950b8d7949b3.gif',
          deleted: false,
          file_name: '1f84950b8d7949b3.gif',
          height: 80,
          id: 8730791,
          inline: false,
          mapped_content_url:
            'https://example.zendesk.com/system/photos/8730791/1f84950b8d7949b3.gif',
          size: 4566,
          thumbnails: [
            {
              content_type: 'image/gif',
              content_url:
                'https://example.zendesk.com/system/photos/8730801/1f84950b8d7949b3_thumb.gif',
              deleted: false,
              file_name: '1f84950b8d7949b3_thumb.gif',
              height: 32,
              id: 8730801,
              inline: false,
              mapped_content_url:
                'https://example.zendesk.com/system/photos/8730801/1f84950b8d7949b3_thumb.gif',
              size: 1517,
              url: 'https://example.zendesk.com/api/v2/attachments/8730801',
              width: 32,
            },
          ],
          url: 'https://example.zendesk.com/api/v2/attachments/8730791',
          width: 80,
        },
        report_csv: true,
        restricted_agent: false,
        role: 'admin',
        role_type: null,
        shared: false,
        shared_agent: false,
        shared_phone_number: null,
        signature: 'test',
        suspended: false,
        tags: ['101'],
        ticket_restriction: null,
        time_zone: 'American Samoa',
        two_factor_auth_enabled: null,
        updated_at: '2020-11-17T00:33:55Z',
        url: 'https://example.zendesk.com/api/v2/users/3343',
        user_fields: {
          its_remember_september: null,
          skittles: '2018-09-14T00:00:00+00:00',
          user_field_1: '101',
        },
        verified: true,
      },
    ],
  },
} as const

export const ActivityResponseExampleExample = {
  value: {
    activity: {
      actor: {
        active: true,
        alias: '',
        created_at: '2020-11-17T00:32:12Z',
        custom_role_id: null,
        default_group_id: 1873,
        details: '',
        email: 'cgoddard+ted@zendesk.com',
        external_id: null,
        iana_time_zone: 'America/Juneau',
        id: 158488612,
        last_login_at: '2020-11-17T00:33:44Z',
        locale: 'en-gb',
        locale_id: 5,
        moderator: true,
        name: 'Tedd',
        notes: '',
        only_private_comments: false,
        organization_id: null,
        phone: null,
        photo: null,
        report_csv: true,
        restricted_agent: false,
        role: 'admin',
        role_type: null,
        shared: false,
        shared_agent: false,
        shared_phone_number: null,
        signature: '',
        suspended: false,
        tags: [],
        ticket_restriction: null,
        time_zone: 'Alaska',
        two_factor_auth_enabled: null,
        updated_at: '2020-11-17T00:34:38Z',
        url: 'https://example.zendesk.com/api/v2/users/158488612',
        user_fields: { its_remember_september: null, skittles: null, user_field_1: null },
        verified: true,
      },
      actor_id: 158488612,
      created_at: '2020-11-17T00:34:40Z',
      id: 29183462,
      object: { ticket: { id: 1521, subject: 'test' } },
      target: { ticket: { id: 1521, subject: 'test' } },
      title: 'Tedd assigned ticket #1521 to you.',
      updated_at: '2020-11-17T00:34:40Z',
      url: 'https://example.zendesk.com/api/v2/activities/29183462',
      user: {
        active: true,
        alias: 'test',
        created_at: '2017-08-14T20:13:53Z',
        custom_role_id: null,
        default_group_id: 1873,
        details: '',
        email: 'user@zendesk.com',
        external_id: 'oev7jj',
        iana_time_zone: 'Pacific/Pago_Pago',
        id: 3343,
        last_login_at: '2020-11-16T22:57:45Z',
        locale: 'en-gb',
        locale_id: 5,
        moderator: true,
        name: 'Samwise Gamgee',
        notes: 'test',
        only_private_comments: false,
        organization_id: 1873,
        phone: null,
        photo: {
          content_type: 'image/gif',
          content_url: 'https://example.zendesk.com/system/photos/8730791/1f84950b8d7949b3.gif',
          deleted: false,
          file_name: '1f84950b8d7949b3.gif',
          height: 80,
          id: 8730791,
          inline: false,
          mapped_content_url:
            'https://example.zendesk.com/system/photos/8730791/1f84950b8d7949b3.gif',
          size: 4566,
          thumbnails: [
            {
              content_type: 'image/gif',
              content_url:
                'https://example.zendesk.com/system/photos/8730801/1f84950b8d7949b3_thumb.gif',
              deleted: false,
              file_name: '1f84950b8d7949b3_thumb.gif',
              height: 32,
              id: 8730801,
              inline: false,
              mapped_content_url:
                'https://example.zendesk.com/system/photos/8730801/1f84950b8d7949b3_thumb.gif',
              size: 1517,
              url: 'https://example.zendesk.com/api/v2/attachments/8730801',
              width: 32,
            },
          ],
          url: 'https://example.zendesk.com/api/v2/attachments/8730791',
          width: 80,
        },
        report_csv: true,
        restricted_agent: false,
        role: 'admin',
        role_type: null,
        shared: false,
        shared_agent: false,
        shared_phone_number: null,
        signature: 'test',
        suspended: false,
        tags: ['101'],
        ticket_restriction: null,
        time_zone: 'American Samoa',
        two_factor_auth_enabled: null,
        updated_at: '2020-11-17T00:33:55Z',
        url: 'https://example.zendesk.com/api/v2/users/3343',
        user_fields: {
          its_remember_september: null,
          skittles: '2018-09-14T00:00:00+00:00',
          user_field_1: '101',
        },
        verified: true,
      },
      user_id: 3343,
      verb: 'tickets.assignment',
    },
  },
} as const

export const AddTagsByObjectIdResponseExampleExample = {
  value: { tags: ['urgent', 'printer', 'fire', 'paper'] },
} as const

export const AiAgentChannelForbiddenExampleExample = {
  value: {
    error: {
      message:
        'You do not have access to this page. Please contact the account owner of this help desk for further help.',
      title: 'Forbidden',
    },
  },
} as const

export const AiAgentChannelNotFoundExampleExample = {
  value: {
    error: {
      message:
        'You’ve reached this page because what you were looking for does not exist or there’s been an error.',
      title: 'Not Found',
    },
  },
} as const

export const AiAgentChannelResponseExampleExample = {
  summary: 'Header lookup or show',
  value: {
    ai_agent_channel: {
      channel_identifier: '360012345678:360012345679',
      channel_type: 'email_web_form',
      created_at: '2026-05-01T12:00:00Z',
      id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
      service: 'ultimate',
      updated_at: '2026-05-01T12:00:00Z',
      url: 'https://example.zendesk.com/api/v2/internal/ai_agent_channels/01J4JXETB5Q4RZHHG0KYZE1W4V.json',
    },
  },
} as const

export const AiAgentChannelsResponseExampleExample = {
  summary: 'Channel page',
  value: {
    ai_agent_channels: [
      {
        channel_identifier: 'support@example.com',
        channel_type: 'email_support_address',
        created_at: '2026-05-01T12:00:00Z',
        id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
        service: 'ultimate',
        updated_at: '2026-05-01T12:00:00Z',
        url: 'https://example.zendesk.com/api/v2/internal/ai_agent_channels/01J4JXETB5Q4RZHHG0KYZE1W4V.json',
      },
    ],
    links: {
      next: 'https://example.zendesk.com/api/v2/internal/ai_agent_channels.json?page[after]=eyJvIjoiaWQiLCJ2IjoiYVFFIn0=',
      prev: 'https://example.zendesk.com/api/v2/internal/ai_agent_channels.json?page[before]=eyJvIjoiaWQiLCJ2IjoiYVFFIn0=',
    },
    meta: {
      after_cursor: 'eyJvIjoiaWQiLCJ2IjoiYVFFIn0=',
      before_cursor: 'eyJvIjoiaWQiLCJ2IjoiYVFFIn0=',
      has_more: false,
    },
  },
} as const

export const AiAgentChannelsWriteRequestExampleExample = {
  value: {
    ai_agent_channels: [
      { channel_identifier: 'support@example.com', channel_type: 'email_support_address' },
      { channel_identifier: '360012345678:360012345679', channel_type: 'email_web_form' },
      { channel_identifier: '360012345680', channel_type: 'email_web_service' },
    ],
  },
} as const

export const AiAgentChannelsWriteResponseExampleExample = {
  value: {
    ai_agent_channels: [
      {
        channel_identifier: 'support@example.com',
        channel_type: 'email_support_address',
        created_at: '2026-05-01T12:00:00Z',
        id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
        service: 'ultimate',
        updated_at: '2026-05-01T12:00:00Z',
        url: 'https://example.zendesk.com/api/v2/internal/ai_agent_channels/01J4JXETB5Q4RZHHG0KYZE1W4V.json',
      },
    ],
    count: 1,
    next_page: null,
    previous_page: null,
  },
} as const

export const AiAgentProfileCreateRequestExampleExample = {
  value: {
    ai_agent_profile: { avatar_upload_id: '01M49Q8TZBKXZBDGGAK96FHFXY', name: 'Support Agent' },
  },
} as const

export const AiAgentProfileCreateResponseExampleExample = {
  value: {
    ai_agent_profile: {
      avatar_upload_id: '01M49Q8TZBKXZBDGGAK96FHFXY',
      avatar_url: 'https://example.zendesk.com/api/v2/avatar_images/01J4JXETB5Q4RZHHG0KYZE1W4V',
      created_at: '2025-03-18T03:59:19Z',
      id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
      name: 'Support Agent',
      service: 'ultimate',
      updated_at: '2025-03-18T03:59:19Z',
      url: 'https://example.zendesk.com/api/v2/internal/ai_agent_profiles/01J4JXETB5Q4RZHHG0KYZE1W4V.json',
    },
  },
} as const

export const AiAgentProfileCreateWithoutAvatarResponseExampleExample = {
  value: {
    ai_agent_profile: {
      avatar_upload_id: null,
      avatar_url: null,
      created_at: '2025-03-18T03:59:19Z',
      id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
      name: 'Support Agent',
      service: 'ultimate',
      updated_at: '2025-03-18T03:59:19Z',
      url: 'https://example.zendesk.com/api/v2/internal/ai_agent_profiles/01J4JXETB5Q4RZHHG0KYZE1W4V.json',
    },
  },
} as const

export const AiAgentProfileForbiddenErrorExampleExample = {
  value: {
    error: {
      message:
        'You do not have access to this page. Please contact the account owner of this help desk for further help.',
      title: 'Forbidden',
    },
  },
} as const

export const AiAgentProfileNotFoundErrorExampleExample = {
  value: {
    error: {
      message:
        'You’ve reached this page because what you were looking for does not exist or there’s been an error.',
      title: 'Not Found',
    },
  },
} as const

export const AiAgentProfileResponseExampleExample = {
  value: {
    ai_agent_profile: {
      avatar_upload_id: '01M49Q8TZBKXZBDGGAK96FHFXY',
      avatar_url: 'https://example.zendesk.com/api/v2/avatar_images/01J4JXETB5Q4RZHHG0KYZE1W4V',
      created_at: '2025-03-18T03:59:19Z',
      id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
      name: 'Support Agent',
      service: 'ultimate',
      updated_at: '2025-03-18T03:59:19Z',
      url: 'https://example.zendesk.com/api/v2/internal/ai_agent_profiles/01J4JXETB5Q4RZHHG0KYZE1W4V.json',
    },
  },
} as const

export const AiAgentProfileUpdateRequestExampleExample = {
  value: { ai_agent_profile: { name: 'Renamed Agent' } },
} as const

export const AiAgentProfileUpdateResponseExampleExample = {
  value: {
    ai_agent_profile: {
      avatar_upload_id: null,
      avatar_url: null,
      created_at: '2025-03-18T03:59:19Z',
      id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
      name: 'Renamed Agent',
      service: 'ultimate',
      updated_at: '2025-04-18T03:59:19Z',
      url: 'https://example.zendesk.com/api/v2/internal/ai_agent_profiles/01J4JXETB5Q4RZHHG0KYZE1W4V.json',
    },
  },
} as const

export const AiAgentProfilesResponseExampleExample = {
  value: {
    ai_agent_profiles: [
      {
        avatar_upload_id: '01M49Q8TZBKXZBDGGAK96FHFXY',
        avatar_url: 'https://example.zendesk.com/api/v2/avatar_images/01J4JXETB5Q4RZHHG0KYZE1W4V',
        created_at: '2025-03-18T03:59:19Z',
        id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
        name: 'Support Agent',
        service: 'ultimate',
        updated_at: '2025-03-18T03:59:19Z',
        url: 'https://example.zendesk.com/api/v2/internal/ai_agent_profiles/01J4JXETB5Q4RZHHG0KYZE1W4V.json',
      },
    ],
    links: {
      next: 'https://example.zendesk.com/api/v2/internal/ai_agent_profiles.json?page[after]=eyJvIjoiaWQiLCJ2IjoiYVFFIn0=&page[size]=100',
      prev: 'https://example.zendesk.com/api/v2/internal/ai_agent_profiles.json?page[before]=eyJvIjoiaWQiLCJ2IjoiYVFFIn0=&page[size]=100',
    },
    meta: {
      after_cursor: 'eyJvIjoiaWQiLCJ2IjoiYVFFIn0=',
      before_cursor: 'eyJvIjoiaWQiLCJ2IjoiYVFFIn0=',
      has_more: false,
    },
  },
} as const

export const ApiTokenCreateResponseExampleExample = {
  value: {
    api_token: {
      active: true,
      created_at: '2021-07-22T00:11:12Z',
      description: 'token 1',
      id: 3,
      last_used: null,
      token: 'gKGF9GQu7dfX93JD09n3ue5PIjlK',
      updated_at: '2021-07-22T00:11:12Z',
    },
  },
} as const

export const ApiTokenForbiddenErrorExampleExample = {
  value: {
    error: {
      message:
        'You do not have access to this page. Please contact the account owner of this help desk for further help.',
      title: 'Forbidden',
    },
  },
} as const

export const ApiTokenNotFoundErrorExampleExample = {
  value: {
    error: {
      message:
        "You've reached this page because what you were looking for does not exist or there's been an error.",
      title: 'Not Found',
    },
  },
} as const

export const ApiTokenUpdateResponseExampleExample = {
  value: {
    api_token: {
      active: false,
      created_at: '2009-05-13T00:07:08Z',
      description: 'token 2',
      id: 1,
      last_used: '2021-05-13T00:07:08Z',
      updated_at: '2021-07-22T00:11:12Z',
      visible_token: 'gKGF9GQu',
    },
  },
} as const

export const ApiTokenUpdateValidationErrorExampleExample = {
  value: {
    description: 'Record validation errors',
    details: { base: [{ description: 'is invalid' }] },
    error: 'RecordInvalid',
  },
} as const

export const ApiTokenValidationErrorExampleExample = {
  value: {
    description: 'Record validation errors',
    details: { base: [{ description: 'Maximum number of API tokens reached' }] },
    error: 'RecordInvalid',
  },
} as const

export const ApiTokensResponseExampleExample = {
  value: {
    api_tokens: [
      {
        active: true,
        created_at: '2009-05-13T00:07:08Z',
        description: 'token 1',
        id: 1,
        last_used: '2021-05-13T00:07:08Z',
        updated_at: '2011-07-22T00:11:12Z',
        visible_token: 'gKGF9GQu',
      },
      {
        active: false,
        created_at: '2009-08-26T00:07:08Z',
        description: 'token 2',
        id: 2,
        last_used: null,
        updated_at: '2010-05-13T00:07:08Z',
        visible_token: 'Jl9Sr28H',
      },
    ],
  },
} as const

export const ApprovalClarificationFlowMessagesShowResponseExampleExample = {
  value: {
    approval_request_id: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
    clarification_flow_messages: [
      {
        author: {
          avatar: 'https://company.zendesk.com/system/photos/12345/avatar.png',
          id: 12345,
          name: 'Jane Doe',
          role: 'end_user',
        },
        created_at: '2026-09-29T14:32:00Z',
        id: 'msg_123',
        message: 'Can you clarify the budget line?',
        via: 'SUPPORT',
      },
    ],
  },
} as const

export const ApprovalRequestCreateParallelRequestExampleExample = {
  summary: 'Parallel (multiple approval requests)',
  value: {
    approval_attachment_tokens: ['01JAR7ZK3M9Q2VX8B5C4D6E7F8', '01JAR7ZK3M9Q2VX8B5C4D6E7F9'],
    approval_requests: [{ assignee_user_id: 101 }, { assignee_group_id: 202 }],
    message: 'Please approve the Q1 budget',
    subject: 'Budget Approval',
    ticket_id: 123,
  },
} as const

export const ApprovalRequestCreateRequestExampleExample = {
  value: {
    approval_attachment_tokens: ['01JAR7ZK3M9Q2VX8B5C4D6E7F8', '01JAR7ZK3M9Q2VX8B5C4D6E7F9'],
    assignee_user_id: 456,
    message: 'Please approve this request for a new laptop for the engineering team',
    subject: 'Laptop Purchase Approval',
    ticket_id: 123,
  },
} as const

export const ApprovalRequestCreateRequestWithGroupExampleExample = {
  value: {
    assignee_group_id: 789,
    message: 'Please approve this request for new office equipment for the support team',
    subject: 'Office Equipment Approval',
    ticket_id: 123,
  },
} as const

export const ApprovalRequestErrorExampleExample = {
  value: {
    errors: [
      {
        code: 'ApprovalRequestCreationFailed',
        title:
          "Approval request couldn't be sent because one active, approved, or denied request already exists",
      },
    ],
  },
} as const

export const ApprovalRequestMixedAssigneeErrorExampleExample = {
  summary: 'Top-level assignee combined with approval_requests array',
  value: {
    errors: [
      {
        code: 'ApprovalRequestCreationFailed',
        title:
          'Cannot specify assignee_user_id or assignee_group_id at top level when using approval_requests array',
      },
    ],
  },
} as const

export const ApprovalRequestSimpleResponseExampleExample = {
  value: {
    approval_request: {
      assignee_group_id: null,
      assignee_user_id: 456,
      created_at: '2026-01-23T19:02:36Z',
      created_by_id: 789,
      id: '01KFP3S9EVXF9CKAYY080NV98C',
      message: 'Please approve this request for a new laptop for the engineering team',
      origination_type: 'API_ORIGINATION',
      status: 'active',
      subject: 'Laptop Purchase Approval',
      ticket_id: 123,
    },
  },
} as const

export const ApprovalRequestsListResponseExampleExample = {
  value: {
    approval_requests: [
      {
        approval_workflow_instance_id: '01HX123ABD',
        assignee_user: { id: 12345, name: 'Jane Approver' },
        clarification_flow_messages: [],
        created_at: '2025-02-26T10:30:00Z',
        created_by_user: {
          id: 789,
          name: 'John Requester',
          photo: { content_url: 'https://example.zendesk.com/photos/789.jpg' },
        },
        decided_at: null,
        decisions: [],
        id: '01HX123ABC',
        message: 'Please approve the software license request',
        origination_type: 'API_ORIGINATION',
        status: 'active',
        subject: 'Software License Approval',
        ticket_id: 101,
        withdrawn_reason: null,
      },
      {
        approval_workflow_instance_id: '01HX123DEG',
        assignee_group: { id: 456, name: 'Approval Team' },
        clarification_flow_messages: [
          {
            author: {
              avatar: 'https://example.zendesk.com/avatars/999.jpg',
              email: 'mike@example.com',
              id: 999,
              name: 'Mike Approver',
              role: 'agent',
            },
            created_at: '2025-02-25T15:00:00Z',
            id: 'msg_123',
            message: 'Can you provide more details about the expected ROI?',
          },
        ],
        created_at: '2025-02-25T14:15:00Z',
        created_by_user: {
          id: 888,
          name: 'Sarah Requester',
          photo: { content_url: 'https://example.zendesk.com/photos/888.jpg' },
        },
        decided_at: '2025-02-25T16:30:00Z',
        decisions: [
          {
            decided_at: '2025-02-25T16:30:00Z',
            decided_by_user: {
              id: 999,
              name: 'Mike Approver',
              photo: { content_url: 'https://example.zendesk.com/photos/999.jpg' },
            },
            decision_notes: 'Approved for Q1 budget',
            origination_type: 'UI_ORIGINATION',
            status: 'approved',
          },
        ],
        id: '01HX123DEF',
        message: 'Please approve the hardware request',
        origination_type: 'UI_ORIGINATION',
        status: 'approved',
        subject: 'Hardware Request',
        ticket_id: 102,
        withdrawn_reason: null,
      },
    ],
    links: { next: null, prev: null },
    meta: { after_cursor: null, before_cursor: null, has_more: false },
  },
} as const

export const ApprovalRequestsListResponseWithDeeplinksExampleExample = {
  value: {
    approval_requests: [
      {
        approval_workflow_instance_id: '01HX123ABD',
        assignee_user: { id: 12345, name: 'Jane Approver' },
        clarification_flow_messages: [],
        created_at: '2025-02-26T10:30:00Z',
        created_by_user: {
          id: 789,
          name: 'John Requester',
          photo: { content_url: 'https://example.zendesk.com/photos/789.jpg' },
        },
        decided_at: null,
        decisions: [],
        deeplink: 'https://example.zendesk.com/agent/tickets/101/approvals/01HX123ABC',
        id: '01HX123ABC',
        message: 'Please approve the software license request',
        origination_type: 'API_ORIGINATION',
        status: 'active',
        subject: 'Software License Approval',
        ticket_id: 101,
        withdrawn_reason: null,
      },
    ],
    links: { next: null, prev: null },
    meta: { after_cursor: null, before_cursor: null, has_more: false },
  },
} as const

export const ApprovalRequestsParallelResponseExampleExample = {
  summary: 'Parallel approval requests',
  value: {
    approval_requests: [
      {
        approval_workflow_instance_id: '01KFP3S9EVXF9CKAYY080NV98D',
        assignee_group_id: null,
        assignee_user_id: 101,
        created_at: '2026-01-23T19:02:36Z',
        created_by_id: 789,
        id: '01KFP3S9EVXF9CKAYY080NV98C',
        message: 'Please approve the Q1 budget',
        origination_type: 'API_ORIGINATION',
        status: 'active',
        subject: 'Budget Approval',
        ticket_id: 123,
      },
      {
        approval_workflow_instance_id: '01KFP3S9EVXF9CKAYY080NV98D',
        assignee_group_id: 202,
        assignee_user_id: null,
        created_at: '2026-01-23T19:02:36Z',
        created_by_id: 789,
        id: '01KFP3S9EVXF9CKAYY080NV98E',
        message: 'Please approve the Q1 budget',
        origination_type: 'API_ORIGINATION',
        status: 'active',
        subject: 'Budget Approval',
        ticket_id: 123,
      },
    ],
  },
} as const

export const ApprovalWorkflowInstanceWithdrawResponseExampleExample = {
  value: {
    approval_requests: [
      {
        approval_workflow_instance_id: '01KFP3S9EVXF9CKAYY080NV98D',
        assignee_group: null,
        assignee_user: { id: 456, name: 'Jane Approver' },
        created_at: '2026-01-23T19:02:36Z',
        created_by_user: {
          id: 789,
          name: 'John Requester',
          photo: { content_url: 'https://company.zendesk.com/system/photos/789/photo.png' },
        },
        decided_at: null,
        decisions: [],
        id: '01KFP3S9EVXF9CKAYY080NV98C',
        message: 'Please approve',
        origination_type: 'API_ORIGINATION',
        status: 'withdrawn',
        subject: 'Budget Approval',
        ticket_id: 123,
        withdrawn_reason: 'No longer needed',
      },
    ],
  },
} as const

export const AssigneeFieldAssignableGroupAgentsResponseExampleExample = {
  value: {
    agents: [
      {
        avatar_url: 'https://z3n-example.zendesk.com/system/photos/900005192023/my_profile.png',
        id: 6473829100,
        name: 'Joe Smith',
      },
      {
        avatar_url: 'https://z3n-example.zendesk.com/system/photos/412005192023/my_profile.png',
        id: 9182736400,
        name: 'Jane Doe',
      },
      {
        avatar_url: 'https://z3n-example.zendesk.com/system/photos/887005192023/my_profile.png',
        id: 1928373460,
        name: 'Cookie Monster',
      },
    ],
    count: 3,
    next_page: null,
    previous_page: null,
  },
} as const

export const AssigneeFieldAssignableGroupsAndAgentsSearchResponseExampleExample = {
  value: {
    agents: [
      {
        group: 'Tech',
        group_id: 6574839201,
        id: 8392017465,
        name: 'Sam Technologist',
        photo_url: 'https://z3n-example.zendesk.com/system/photos/410305192023/my_profile.png',
      },
    ],
    count: 2,
    groups: [{ id: 6574839201, name: 'Tech' }],
  },
} as const

export const AssigneeFieldAssignableGroupsResponseExampleExample = {
  value: {
    count: 3,
    groups: [
      { description: 'Engineering', id: 9182736455, name: 'Group for Bugs for Engineering' },
      { description: 'Product', id: 1928374655, name: 'Group for feature requests' },
      { description: 'Customer Support', id: 5519283746, name: 'Group for customer inquiries' },
    ],
    next_page: null,
    previous_page: null,
  },
} as const

export const AttachmentResponseExampleExample = {
  value: {
    attachment: {
      content_type: 'application/binary',
      content_url: 'https://company.zendesk.com/attachments/myfile.dat',
      file_name: 'myfile.dat',
      id: 498483,
      size: 2532,
      thumbnails: [],
      url: 'https://company.zendesk.com/api/v2/attachments/498483',
    },
  },
} as const

export const AttachmentUpdateRequestExampleExample = {
  value: { attachment: { malware_access_override: true } },
} as const

export const AttachmentUploadResponseExampleExample = {
  value: {
    upload: {
      attachment: {
        content_type: 'image/png',
        content_url:
          'https://company.zendesk.com/attachments/token/tyBq1ms40dFaHefSIigxZpwGg/?name=crash.png',
        deleted: false,
        file_name: 'crash.png',
        height: 62,
        id: 1503729607981,
        inline: false,
        mapped_content_url:
          'https://company.zendesk.com/attachments/token/tyBq1ms40dFaHefSIigxZpwGg/?name=crash.png',
        size: 5172,
        thumbnails: [],
        url: 'https://company.zendesk.com/api/v2/attachments/1503729607981',
        width: 80,
      },
      attachments: [
        {
          content_type: 'image/png',
          content_url:
            'https://company.zendesk.com/attachments/token/tyBq1ms40dFaHefSIigxZpwGg/?name=crash.png',
          deleted: false,
          file_name: 'crash.png',
          height: 62,
          id: 1503729607981,
          inline: false,
          mapped_content_url:
            'https://company.zendesk.com/attachments/token/tyBq1ms40dFaHefSIigxZpwGg/?name=crash.png',
          size: 5172,
          thumbnails: [],
          url: 'https://company.zendesk.com/api/v2/attachments/1503729607981',
          width: 80,
        },
      ],
      token: 'LXJdriewLBP8JrtzzkN7Ne4k6',
    },
  },
} as const

export const AuditLogResponseExampleExample = {
  value: {
    audit_log: {
      action: 'update',
      actor_id: 1234,
      actor_name: 'Sameer Patel',
      change_description: 'Role changed from Administrator to End User',
      created_at: '2012-03-05T11:32:44Z',
      id: 498483,
      ip_address: '209.119.38.228',
      source_id: 3456,
      source_label: 'John Doe',
      source_type: 'user',
      url: 'https://company.zendesk.com/api/v2/audit_logs/498483',
    },
  },
} as const

export const AuditLogsResponseExampleExample = {
  value: {
    audit_logs: [
      {
        action: 'update',
        actor_id: 1234,
        actor_name: 'Sameer Patel',
        change_description: 'Role changed from Administrator to End User',
        created_at: '2012-03-05T11:32:44Z',
        id: 498483,
        ip_address: '209.119.38.228',
        source_id: 3456,
        source_label: 'John Doe',
        source_type: 'user',
        url: 'https://company.zendesk.com/api/v2/audit_logs/498483',
      },
    ],
  },
} as const

export const AutocompleteOrganizationsResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    organizations: [
      {
        created_at: '2018-11-14T00:14:52Z',
        details: 'caterpillar =)',
        domain_names: ['remain.com'],
        external_id: null,
        group_id: 1835962,
        id: 35436,
        name: 'Important Customers',
        notes: 'donkey',
        organization_fields: {
          datepudding: '2018-11-04T00:00:00+00:00',
          org_field_1: 'happy happy',
          org_field_2: 'teapot_kettle',
        },
        shared_comments: false,
        shared_tickets: false,
        tags: ['smiley', 'teapot_kettle'],
        updated_at: '2018-11-14T00:54:22Z',
        url: 'https://example.zendesk.com/api/v2/organizations/4112492',
      },
      {
        created_at: '2017-08-14T20:13:52Z',
        details: 'test',
        domain_names: ['test.com'],
        external_id: null,
        group_id: null,
        id: 20057623,
        name: 'Imperial College',
        notes: '',
        organization_fields: {
          datepudding: '2018-11-02T00:00:00+00:00',
          org_field_1: 'malarky',
          org_field_2: 'teapot_kettle',
        },
        shared_comments: false,
        shared_tickets: false,
        tags: ['teapot_kettle'],
        updated_at: '2019-05-16T01:27:46Z',
        url: 'https://example.zendesk.com.com/api/v2/organizations/1873',
      },
    ],
    previous_page: null,
  },
} as const

export const AutomationCreateResponseExampleExample = {
  value: {
    automation: {
      actions: [{ field: 'priority', value: 'high' }],
      active: true,
      conditions: {
        all: [
          { field: 'status', operator: 'is', value: 'open' },
          { field: 'priority', operator: 'less_than', value: 'high' },
        ],
        any: [],
      },
      id: 9873843,
      position: 8,
      raw_title: 'Roger Wilco',
      title: 'Roger Wilco',
    },
  },
} as const

export const AutomationRequestExampleExample = {
  value: {
    automation: {
      actions: [{ field: 'priority', value: 'high' }],
      all: [
        { field: 'status', operator: 'is', value: 'open' },
        { field: 'priority', operator: 'less_than', value: 'high' },
      ],
      title: 'Roger Wilco',
    },
  },
} as const

export const AutomationResponseExampleExample = {
  value: {
    automation: {
      actions: [
        { field: 'status', value: 'open' },
        { field: 'assignee_id', value: '296220096' },
      ],
      active: true,
      conditions: {
        all: [
          { field: 'status', operator: 'less_than', value: 'solved' },
          { field: 'assignee_id', operator: 'is', value: '296220096' },
        ],
        any: [{ field: 'current_tags', operator: 'includes', value: 'hello' }],
      },
      id: 25,
      position: 8,
      raw_title: 'Close and Save',
      title: 'Close and Save',
    },
  },
} as const

export const AutomationUpdateRequestExampleExample = {
  value: { automation: { title: 'Roger Wilco II' } },
} as const

export const AutomationsResponseExampleExample = {
  value: {
    automations: [
      {
        actions: [
          { field: 'status', value: 'open' },
          { field: 'assignee_id', value: '296220096' },
        ],
        active: true,
        conditions: {
          all: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'assignee_id', operator: 'is', value: '296220096' },
          ],
          any: [{ field: 'current_tags', operator: 'includes', value: 'hello' }],
        },
        id: 25,
        position: 8,
        raw_title: 'Close and Save',
        title: 'Close and Save',
      },
      {
        actions: [
          { field: 'status', value: 'open' },
          { field: 'assignee_id', value: '296220096' },
        ],
        active: false,
        conditions: {
          all: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'assignee_id', operator: 'is', value: '296220096' },
          ],
          any: [{ field: 'current_tags', operator: 'includes', value: 'hello' }],
        },
        id: 26,
        position: 9,
        raw_title: '{{dc.assign_priority_tag}}',
        title: 'Assign priority tag',
      },
    ],
    count: 2,
    next_page: null,
    previous_page: null,
  },
} as const

export const AutomationsSearchResponseExampleExample = {
  value: {
    automations: [
      {
        actions: [
          { field: 'status', value: 'open' },
          { field: 'assignee_id', value: '296220096' },
        ],
        active: true,
        conditions: {
          all: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'assignee_id', operator: 'is', value: '296220096' },
          ],
          any: [{ field: 'current_tags', operator: 'includes', value: 'hello' }],
        },
        id: 25,
        position: 9,
        raw_title: 'Close and Save',
        title: 'Close and Save',
      },
      {
        actions: [
          { field: 'status', value: 'open' },
          { field: 'assignee_id', value: '296220096' },
        ],
        active: true,
        conditions: {
          all: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'assignee_id', operator: 'is', value: '296220096' },
          ],
          any: [{ field: 'current_tags', operator: 'includes', value: 'hello' }],
        },
        id: 28,
        position: 9,
        raw_title: '{{dc.close_and_redirect}}',
        title: 'Close and redirect to topics',
      },
    ],
    count: 2,
    next_page: null,
    previous_page: null,
  },
} as const

export const AutomationsUpdateManyRequestExampleExample = {
  value: {
    automations: [
      { id: 26, position: 8 },
      { id: 25, position: 15 },
    ],
  },
} as const

export const AutomationsUpdateManyResponseExampleExample = {
  value: {
    automations: [
      {
        actions: [
          { field: 'status', value: 'open' },
          { field: 'assignee_id', value: '296220096' },
        ],
        active: true,
        conditions: {
          all: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'assignee_id', operator: 'is', value: '296220096' },
          ],
          any: [{ field: 'current_tags', operator: 'includes', value: 'hello' }],
        },
        id: 25,
        position: 15,
        raw_title: 'Close and Save',
        title: 'Close and Save',
      },
      {
        actions: [
          { field: 'status', value: 'open' },
          { field: 'assignee_id', value: '296220096' },
        ],
        active: false,
        conditions: {
          all: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'assignee_id', operator: 'is', value: '296220096' },
          ],
          any: [{ field: 'current_tags', operator: 'includes', value: 'hello' }],
        },
        id: 26,
        position: 8,
        raw_title: '{{dc.assign_priority_tag}}',
        title: 'Assign priority tag',
      },
    ],
    count: 2,
    next_page: null,
    previous_page: null,
  },
} as const

export const AvailableAgentsResponseExampleExample = {
  value: {
    links: { next: null, prev: null },
    meta: { after_cursor: null, before_cursor: null, has_more: false },
    users: [
      {
        custom_role_id: null,
        email: 'john.doe@example.com',
        entitlements: ['support', 'chat'],
        id: 123,
        name: 'John Doe',
        photo_url: 'https://company.zendesk.com/photos/123.jpg',
        role: 'agent',
        role_type: 0,
        suspended: false,
      },
      {
        custom_role_id: null,
        email: 'jane.smith@example.com',
        entitlements: ['support', 'chat', 'voice'],
        id: 456,
        name: 'Jane Smith',
        photo_url: 'https://company.zendesk.com/photos/456.jpg',
        role: 'admin',
        role_type: 4,
        suspended: false,
      },
    ],
  },
} as const

export const BookmarkCreateRequestExample = { value: { bookmark: { ticket_id: 113 } } } as const

export const BookmarkResponseExample = {
  value: {
    bookmark: {
      created_at: '2020-10-01T08:33:45Z',
      id: 900000009567,
      ticket: {
        id: 123,
        priority: 'high',
        raw_subject: 'Chat with Visitor 19785128',
        requester_id: 156,
        subject: 'Chat with Visitor 19785128',
        url: 'https://{subdomain}.zendesk.com/api/v2/tickets/123',
      },
      url: 'https://{subdomain}.zendesk.com/api/v2/bookmarks/900000001111',
    },
  },
} as const

export const BookmarksResponseExample = {
  value: {
    bookmarks: [
      {
        created_at: '2020-10-01T08:33:45Z',
        id: 900000009567,
        ticket: {
          id: 123,
          priority: 'high',
          raw_subject: 'Chat with Visitor 19785128',
          requester_id: 165,
          subject: 'Chat with Visitor 19785128',
          url: 'https://{subdomain}.zendesk.com/api/v2/tickets/123',
        },
        url: 'https://{subdomain}.zendesk.com/api/v2/bookmarks/900000001111',
      },
      {
        created_at: '2020-09-11T10:22:45Z',
        id: 900000009568,
        ticket: {
          id: 123,
          priority: 'high',
          raw_subject: 'Chat with Visitor 19785128',
          requester_id: 156,
          subject: 'Chat with Visitor 19785128',
          url: 'https://{subdomain}.zendesk.com/api/v2/tickets/123',
        },
        url: 'https://{subdomain}.zendesk.com/api/v2/bookmarks/900000001112',
      },
    ],
    count: 1,
    next_page: null,
    previous_page: null,
  },
} as const

export const BoostsResponseExampleExample = {
  value: {
    boosts: [
      { days_remaining: 20, name: 'light_agents', type: 'addon' },
      { days_remaining: 7, name: 'Professional', type: 'plan' },
    ],
  },
} as const

export const BrandAgentCreateRequestExampleExample = {
  value: { brand_agent: { brand_id: 88, user_id: 72 } },
} as const

export const BrandAgentResponseExampleExample = {
  value: {
    brand_agent: {
      brand_id: 88,
      created_at: '2012-04-03T12:34:01Z',
      id: '461',
      updated_at: '2012-04-03T12:34:01Z',
      user_id: 72,
    },
  },
} as const

export const BrandAgentsResponseExampleExample = {
  value: {
    brand_agents: [
      {
        brand_id: 12,
        created_at: '2009-05-13T00:07:08Z',
        id: '4',
        updated_at: '2011-07-22T00:11:12Z',
        user_id: 29,
      },
      {
        brand_id: 3,
        created_at: '2012-03-13T22:01:32Z',
        id: '49',
        updated_at: '2012-03-13T22:01:32Z',
        user_id: 155,
      },
    ],
  },
} as const

export const BrandCreateRequestExampleExample = {
  value: { brand: { name: 'Brand 1', subdomain: 'Brand1' } },
} as const

export const BrandResponseExampleExample = {
  value: {
    brand: {
      active: true,
      brand_url: 'https://brand1.zendesk.com',
      created_at: '2019-08-06T02:43:39Z',
      default: true,
      has_help_center: true,
      help_center_state: 'enabled',
      host_mapping: 'brand1.com',
      id: 360002783572,
      is_deleted: false,
      logo: {
        content_type: 'image/png',
        content_url: 'https://company.zendesk.com/logos/brand1_logo.png',
        file_name: 'brand1_logo.png',
        id: 928374,
        mapped_content_url: 'https://company.com/logos/brand1_logo.png',
        size: 166144,
        thumbnails: [
          {
            content_type: 'image/png',
            content_url: 'https://company.zendesk.com/photos/brand1_logo_thumb.png',
            file_name: 'brand1_logo_thumb.png',
            id: 928375,
            mapped_content_url: 'https://company.com/photos/brand1_logo_thumb.png',
            size: 58298,
            url: 'https://company.zendesk.com/api/v2/attachments/928375',
          },
          {
            content_type: 'image/png',
            content_url: 'https://company.zendesk.com/photos/brand1_logo_small.png',
            file_name: 'brand1_logo_small.png',
            id: 928376,
            mapped_content_url: 'https://company.com/photos/brand1_logo_small.png',
            size: 58298,
            url: 'https://company.zendesk.com/api/v2/attachments/928376',
          },
        ],
        url: 'https://company.zendesk.com/api/v2/attachments/928374',
      },
      name: 'Brand 1',
      signature_template: '{{agent.signature}}',
      subdomain: 'hello-world',
      ticket_form_ids: [360000660811],
      updated_at: '2019-08-06T02:43:40Z',
      url: 'https://company.zendesk.com/api/v2/brands/360002783572',
    },
  },
} as const

export const BrandUpdateRequestExampleExample = {
  value: {
    brand: { active: true, host_mapping: 'brand1.com', name: 'Brand 1', subdomain: 'Brand1' },
  },
} as const

export const BrandUserMigrationBatchJobExampleExample = {
  value: {
    job_status: {
      id: 'V3-batch-example',
      job_type: 'Bulk Brand User Migration',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: 2,
      url: 'https://example.zendesk.com/api/v2/job_statuses/V3-batch-example.json',
    },
  },
} as const

export const BrandUserMigrationBatchRequestExampleExample = {
  value: { user_ids: [101, 102] },
} as const

export const BrandUserMigrationCompletedBatchJobExampleExample = {
  description:
    'The completed-message fallback is shown; a preexisting worker message takes precedence.',
  value: {
    job_status: {
      id: 'V3-migrate-example',
      job_type: 'Bulk Brand User Migration',
      message: 'Completed at 2026-11-19 10:00:00 +0000',
      progress: 3,
      results: [
        {
          action: 'update',
          brand_user_migration_id: '01J8X4Q3Z9K7M2N5P8R6T0V1WY',
          id: 101,
          migrated_user_id: 101,
          status: 'completed',
          success: true,
        },
        {
          error: { code: 'migration_already_in_progress' },
          id: 102,
          status: 'already_in_flight',
          success: false,
        },
        { error: { code: 'unexpected_error' }, id: 103, status: 'failed', success: false },
      ],
      status: 'completed',
      total: 3,
      url: 'https://example.zendesk.com/api/v2/job_statuses/V3-migrate-example.json',
    },
  },
} as const

export const BrandUserMigrationCompletedPreviewJobExampleExample = {
  summary:
    'Completed preview job with selected-field user excerpts, including a missing-user placeholder',
  description:
    'The completed-message fallback is shown; a preexisting worker message takes precedence.',
  value: {
    job_status: {
      id: 'V3-preview-example',
      job_type: 'Bulk Brand User Migration Preview',
      message: 'Completed at 2026-11-19 10:00:00 +0000',
      progress: 3,
      results: [
        {
          id: 101,
          success: true,
          user_migration: {
            action: 'update',
            description: 'Migrating this user will update their record to the target scope.',
            reason: 'No matching user was found in the target scope.',
            source_user: {
              email: 'alex@example.com',
              id: 101,
              name: 'Alex Example',
              role: 'end-user',
            },
          },
        },
        {
          id: 102,
          success: true,
          user_migration: {
            action: 'ignore',
            description: 'Migrating this user will have no effect.',
            reason: 'The user was not found or is deleted.',
            source_user: { created_at: null, email: null, id: 102, name: null, updated_at: null },
          },
        },
        { error: { code: 'preview_result_too_large' }, id: 103, success: false },
      ],
      status: 'completed',
      total: 3,
      url: 'https://example.zendesk.com/api/v2/job_statuses/V3-preview-example.json',
    },
  },
} as const

export const BrandUserMigrationConflictExampleExample = {
  value: {
    description: 'an active migration already exists for this account',
    error: 'Active migration',
  },
} as const

export const BrandUserMigrationCreateRequestExampleExample = {
  value: {
    user_migration: {
      direction: { from: { scope: 'account' }, to: { scope: 'brand' } },
      mode: 'manual',
    },
  },
} as const

export const BrandUserMigrationEnqueueFailedExampleExample = {
  value: {
    description: 'An error occurred while enqueuing BrandUserMigrationBatchJobV3. Try again later.',
    error: 'EnqueueFailed',
  },
} as const

export const BrandUserMigrationExampleExample = {
  value: {
    user_migration: {
      account_id: 1234567,
      active: true,
      brand_id: 360002783572,
      completed_at: null,
      direction: { from: { scope: 'account' }, to: { scope: 'brand' } },
      id: '01J8X4Q3Z9K7M2N5P8R6T0V1WY',
      jobs: [{ id: 'V3-validation', type: 'validation' }],
      mode: 'manual',
      status: 'in_progress',
      updated_at: '2025-09-15T10:30:00Z',
      url: 'https://example.zendesk.com/api/v2/brands/360002783572/user_migrations/01J8X4Q3Z9K7M2N5P8R6T0V1WY',
    },
  },
} as const

export const BrandUserMigrationInconsistenciesExampleExample = {
  value: {
    inconsistencies: [
      {
        reference_brand_id: 360002783572,
        reference_brand_user_separation: 'brand',
        reference_id: 42,
        reference_type: 'ticket_requester',
        suggested_user_id: null,
        user_id: 101,
        user_separation: { scope: 'account' },
      },
      {
        identity_type: 'email',
        reference_id: 301,
        reference_scope: { scope: 'account' },
        reference_type: 'identity',
        user_id: 102,
        user_separation: { brand_id: 360002783572, scope: 'brand' },
      },
    ],
    links: {
      next: 'https://example.zendesk.com/api/v2/brands/360002783572/user_migrations/01J8X4Q3Z9K7M2N5P8R6T0V1WY/users/inconsistent?page%5Bsize%5D=100&page%5Bafter%5D=example-after-cursor',
      prev: 'https://example.zendesk.com/api/v2/brands/360002783572/user_migrations/01J8X4Q3Z9K7M2N5P8R6T0V1WY/users/inconsistent?page%5Bsize%5D=100&page%5Bbefore%5D=example-before-cursor',
    },
    meta: {
      after_cursor: 'example-after-cursor',
      before_cursor: 'example-before-cursor',
      has_more: false,
    },
  },
} as const

export const BrandUserMigrationParameterErrorExampleExample = {
  value: {
    error: {
      message:
        'You passed an invalid value for the user_ids attribute. Invalid parameter: user_ids must have between 1 and 100 elements from api/v2/brands/user_migrations/perform_many',
      title: 'Invalid attribute',
    },
  },
} as const

export const BrandUserMigrationPreviewEnqueueFailedExampleExample = {
  value: {
    description:
      'An error occurred while enqueuing BrandUserMigrationPreviewJobV3. Try again later.',
    error: 'EnqueueFailed',
  },
} as const

export const BrandUserMigrationPreviewExampleExample = {
  summary: 'Offboarding Update preview with a selected-field user excerpt',
  value: {
    user_migration: {
      action: 'update',
      description: 'Migrating this user will update their record to the target scope.',
      reason: 'No matching user was found in the target scope.',
      source_user: {
        created_at: '2026-11-01T10:00:00Z',
        default_group_id: null,
        email: null,
        id: 101,
        last_login_at: null,
        name: 'Alex Example',
        organization_id: null,
        phone: '+12025550101',
        photo: null,
        role: 'end-user',
        signature: null,
        updated_at: '2026-11-19T10:00:00Z',
      },
    },
  },
} as const

export const BrandUserMigrationPreviewJobExampleExample = {
  value: {
    job_status: {
      id: 'V3-preview-example',
      job_type: 'Bulk Brand User Migration Preview',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: 2,
      url: 'https://example.zendesk.com/api/v2/job_statuses/V3-preview-example.json',
    },
  },
} as const

export const BrandUserMigrationPreviewTooManyJobsExampleExample = {
  value: {
    current_job_ids: ['V3-existing-example'],
    description:
      'Too many BrandUserMigrationPreviewJobV3 jobs are currently queued or running. Try again later.',
    error: 'TooManyJobs',
  },
} as const

export const BrandUserMigrationQueuedResultExampleExample = {
  summary: 'Normal asynchronous acceptance with a selected-field user excerpt',
  value: {
    brand_user_migration: {
      id: '01J8X4Q3Z9K7M2N5P8R6T0V1WZ',
      job_status: {
        id: 'V3-user-migration-example',
        job_type: 'Brand User Migration',
        message: null,
        progress: null,
        results: null,
        status: 'queued',
        total: null,
        url: 'https://example.zendesk.com/api/v2/job_statuses/V3-user-migration-example.json',
      },
      migration_action: 'merge',
      migration_id: '01J8X4Q3Z9K7M2N5P8R6T0V1WY',
      source_user: { email: 'alex@example.com', id: 101, name: 'Alex Example', role: 'end-user' },
      status: 'in_progress',
    },
  },
} as const

export const BrandUserMigrationRecordInvalidExampleExample = {
  value: {
    description: 'Record validation errors',
    details: { base: [{ description: 'The user could not be updated' }] },
    error: 'RecordInvalid',
  },
} as const

export const BrandUserMigrationReferencesValidationEnqueueFailedExampleExample = {
  value: {
    description:
      'An error occurred while enqueuing BrandMigrationUserReferencesValidationJob. Try again later.',
    error: 'EnqueueFailed',
  },
} as const

export const BrandUserMigrationReferencesValidationTooManyJobsExampleExample = {
  value: {
    current_job_ids: ['V3-existing-example'],
    description:
      'Too many BrandMigrationUserReferencesValidationJob jobs are currently queued or running. Try again later.',
    error: 'TooManyJobs',
  },
} as const

export const BrandUserMigrationResultExampleExample = {
  summary: 'Completed attempt with selected-field user excerpts',
  value: {
    brand_user_migration: {
      id: '01J8X4Q3Z9K7M2N5P8R6T0V1WZ',
      migrated_user: { email: 'alex@example.com', id: 101, name: 'Alex Example', role: 'end-user' },
      migration_action: 'update',
      migration_id: '01J8X4Q3Z9K7M2N5P8R6T0V1WY',
      source_user: { email: 'alex@example.com', id: 101, name: 'Alex Example', role: 'end-user' },
      status: 'completed',
    },
  },
} as const

export const BrandUserMigrationTooManyJobsExampleExample = {
  value: {
    current_job_ids: ['V3-existing-example'],
    description:
      'Too many BrandUserMigrationBatchJobV3 jobs are currently queued or running. Try again later.',
    error: 'TooManyJobs',
  },
} as const

export const BrandUserMigrationUnprocessableEntityExampleExample = {
  value: {
    description: 'Record validation errors',
    details: {
      base: [
        { description: 'Brand migration direction from and to must differ.' },
        { description: 'Brand migration direction from must match brand user separation value.' },
      ],
    },
    error: 'RecordInvalid',
  },
} as const

export const BrandUserMigrationUsersExampleExample = {
  value: {
    links: {
      next: 'https://example.zendesk.com/api/v2/brands/360002783572/user_migrations/01J8X4Q3Z9K7M2N5P8R6T0V1WY/users?status=all&page%5Bsize%5D=100&page%5Bafter%5D=example-after-cursor',
      prev: 'https://example.zendesk.com/api/v2/brands/360002783572/user_migrations/01J8X4Q3Z9K7M2N5P8R6T0V1WY/users?status=all&page%5Bsize%5D=100&page%5Bbefore%5D=example-before-cursor',
    },
    meta: {
      after_cursor: 'example-after-cursor',
      before_cursor: 'example-before-cursor',
      has_more: false,
    },
    remaining_users: [
      { status: 'not_started', user_id: 101 },
      {
        matching_users: [{ id: 201 }, { id: 202 }],
        migration_id: '01J8X4Q3Z9K7M2N5P8R6T0V1WY',
        status: 'conflicted',
        status_info: 'multiple_target_matches',
        user_id: 102,
      },
    ],
  },
} as const

export const BrandUserMigrationUsersValidationEnqueueFailedExampleExample = {
  value: {
    description:
      'An error occurred while enqueuing BrandMigrationUsersValidationJob. Try again later.',
    error: 'EnqueueFailed',
  },
} as const

export const BrandUserMigrationUsersValidationTooManyJobsExampleExample = {
  value: {
    current_job_ids: ['V3-existing-example'],
    description:
      'Too many BrandMigrationUsersValidationJob jobs are currently queued or running. Try again later.',
    error: 'TooManyJobs',
  },
} as const

export const BrandUserMigrationValidationConflictExampleExample = {
  value: {
    description:
      'A validation is already queued or running for this migration. Try again after it finishes.',
    error: 'ValidationAlreadyActive',
  },
} as const

export const BrandUserMigrationValidationJobExampleExample = {
  value: {
    job_status: {
      id: 'V3-validation-example',
      job_type: 'Brand Migration Users Validation',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: null,
      url: 'https://example.zendesk.com/api/v2/job_statuses/V3-validation-example.json',
    },
  },
} as const

export const BrandUserMigrationsExampleExample = {
  value: {
    user_migrations: [
      {
        account_id: 1234567,
        active: true,
        brand_id: 360002783572,
        completed_at: null,
        direction: { from: { scope: 'account' }, to: { scope: 'brand' } },
        id: '01J8X4Q3Z9K7M2N5P8R6T0V1WY',
        jobs: [{ id: 'V3-validation', type: 'validation' }],
        mode: 'manual',
        status: 'in_progress',
        updated_at: '2025-09-15T10:30:00Z',
        url: 'https://example.zendesk.com/api/v2/brands/360002783572/user_migrations/01J8X4Q3Z9K7M2N5P8R6T0V1WY',
      },
      {
        account_id: 1234567,
        active: false,
        brand_id: 360002783572,
        completed_at: '2025-09-16T12:00:00Z',
        direction: { from: { scope: 'brand' }, to: { scope: 'account' } },
        id: '01J8X4Q7H2F5D8C6B9A4E3R1TY',
        jobs: [
          { id: 'V3-validation', type: 'validation' },
          { id: 'V3-reconciliation', type: 'reconciliation' },
        ],
        mode: 'auto',
        status: 'completed',
        updated_at: '2025-09-16T12:00:00Z',
        url: 'https://example.zendesk.com/api/v2/brands/360002783572/user_migrations/01J8X4Q7H2F5D8C6B9A4E3R1TY',
      },
    ],
  },
} as const

export const BrandsResponseExampleExample = {
  value: {
    brands: [
      {
        active: true,
        brand_url: 'https://brand1.zendesk.com',
        created_at: '2019-08-06T02:43:39Z',
        default: true,
        has_help_center: true,
        help_center_state: 'enabled',
        host_mapping: 'brand1.com',
        id: 360002783572,
        is_deleted: false,
        logo: {
          content_type: 'image/png',
          content_url: 'https://company.zendesk.com/logos/brand1_logo.png',
          file_name: 'brand1_logo.png',
          id: 928374,
          mapped_content_url: 'https://company.com/logos/brand1_logo.png',
          size: 166144,
          thumbnails: [
            {
              content_type: 'image/png',
              content_url: 'https://company.zendesk.com/photos/brand1_logo_thumb.png',
              file_name: 'brand1_logo_thumb.png',
              id: 928375,
              mapped_content_url: 'https://company.com/photos/brand1_logo_thumb.png',
              size: 58298,
              url: 'https://company.zendesk.com/api/v2/attachments/928375',
            },
            {
              content_type: 'image/png',
              content_url: 'https://company.zendesk.com/photos/brand1_logo_small.png',
              file_name: 'brand1_logo_small.png',
              id: 928376,
              mapped_content_url: 'https://company.com/photos/brand1_logo_small.png',
              size: 58298,
              url: 'https://company.zendesk.com/api/v2/attachments/928376',
            },
          ],
          url: 'https://company.zendesk.com/api/v2/attachments/928374',
        },
        name: 'Brand 1',
        signature_template: '{{agent.signature}}',
        subdomain: 'hello-world',
        ticket_form_ids: [360000660811],
        updated_at: '2019-08-06T02:43:40Z',
        url: 'https://company.zendesk.com/api/v2/brands/360002783572',
      },
    ],
    count: 1,
    next_page: null,
    previous_page: null,
  },
} as const

export const BulkCreateGroupMembershipsRequestExampleExample = {
  value: {
    group_memberships: [
      { group_id: 88, user_id: 72 },
      { group_id: 88, user_id: 73 },
    ],
  },
} as const

export const BulkSkillBasedRoutingAttributeValuesErrorExampleExample = {
  value: {
    error: {
      message:
        'You passed an invalid value for the job.items attribute. Invalid parameter: job.items must be an integer from api/v2/routing/instance_values/update_many_agent_instance_values',
      title: 'Invalid attribute',
    },
  },
} as const

export const BulkSkillBasedRoutingAttributeValuesJobStatusResponseExampleExample = {
  value: {
    job_status: {
      id: 'V3-25da3dc252ff0f7b63f65d9a8c3ead61',
      job_type: 'Bulk upsert/update/delete agent instance values',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: 2,
      url: 'https://example.zendesk.com/api/v2/job_statuses/82de0b0467893ac9fe64f1a99',
    },
  },
} as const

export const BulkSkillBasedRoutingAttributeValuesRequestExampleExample = {
  value: {
    job: {
      action: 'upsert',
      attributes: {
        attribute_values: [
          { agent_skill_priority: 'NORMAL', id: 'b376b35a-e38b-11e8-a292-e3b6377c5575' },
        ],
      },
      items: [224, 225],
    },
  },
} as const

export const BulkUpdateDefaultCustomStatusRequestExampleExample = {
  value: { ids: '1234567,1234577' },
} as const

export const BulkUpdateDefaultCustomStatusResponseExampleExample = { value: {} } as const

export const ChannelFrameworkPushResultsResponseExampleExample = {
  value: {
    results: [
      {
        external_resource_id: '234',
        status: { code: 'could_not_locate_parent_external_resource', description: '123' },
      },
    ],
  },
} as const

export const CloneTicketFormRequestExampleExample = {
  value: { prepend_clone_title: true },
} as const

export const ComplianceDeletionStatusesResponseExampleExample = {
  value: {
    compliance_deletion_statuses: [
      {
        account_subdomain: 'accountABC',
        action: 'request_deletion',
        application: 'all',
        created_at: '2009-07-20T22:55:23Z',
        executer_id: 2000,
        user_id: 1,
      },
      {
        account_subdomain: 'accountABC',
        action: 'started',
        application: 'support',
        created_at: '2009-07-20T22:55:29Z',
        executer_id: null,
        user_id: 1,
      },
      {
        account_subdomain: 'accountABC',
        action: 'complete',
        application: 'support',
        created_at: '2009-07-20T22:57:02Z',
        executer_id: null,
        user_id: 1,
      },
      {
        account_subdomain: 'accountABC',
        action: 'started',
        application: 'chat',
        created_at: '2009-07-21T02:51:18Z',
        executer_id: null,
        user_id: 1,
      },
    ],
  },
} as const

export const ConversationLogResponseExampleExample = {
  value: {
    events: [
      {
        attachments: [],
        author: {
          avatar_url: 'https://static.zdassets.com/web_widget/latest/default_avatar.png',
          display_name: 'SampleBot',
          type: 'bot',
          'zen:sunco:user_id': 'a21a91fd1234a',
          'zen:support:user_id': -1,
        },
        content: {
          actions: [
            {
              reply: {
                payload: 'goto_node=01J9WVC919KKCBB0WKC42YQMCT_01J9Z7SYB9EGXNGT8DQV3KX4F2',
                text: 'Talk to a human',
              },
            },
          ],
          text: "Hey! Have a question? I'm here to assist.",
          type: 'text',
        },
        created_at: '2025-04-22T09:24:26Z',
        id: '02JSED093DTX4RTDRRJXN2YKB0',
        metadata: { custom: {}, system: {}, ticket_version: 0 },
        received_at: '2025-04-22T09:24:26.861Z',
        reference: 'zen:sunco:conversation_message:6807603a38564290f5a086c2',
        source: { type: 'zd:answerBot' },
        type: 'Messaging::ConversationMessage',
      },
      {
        attachments: [],
        author: { display_name: 'sample user', type: 'user', 'zen:support:user_id': 8303911923701 },
        content: {
          body: '<div class="zd-comment" dir="auto"><p dir="auto">Conversation with wp native</p>\n\n<p dir="auto">URL: None</p></div>',
          type: 'html',
        },
        created_at: '2025-04-22T09:24:46Z',
        id: '01JSED0VSGBJP9TJ471NTUGYYD',
        metadata: { custom: {}, public: false, system: {}, ticket_version: 0 },
        reference: 'zen:ticket_event:8639371328313',
        type: 'Comment',
      },
    ],
    links: {
      next: 'https://company.zendesk.com/api/v2/tickets/123/conversation_log?page%5Bafter%5D=eyJvIjziaWQiLCJ2IjoiY3hvQUFBQXdNVXBUUlVSTk1WRkxXVGMxVFZSYVMwSk5SRXN8VnpRMVJ3PT0ifQ%3D%3D&sort=created_at',
      prev: 'https://company.zendesk.com/api/v2/tickets/123/conversation_log?page%5Bbefore%5D=eyJvIjoiaWQiJKJ2IjoiY3hvQUFBQXdNVXBUUlVRd09UTkVWRmcwVWxSRVVsSktXRTR3V1V0Q03BPT0ifQ%3D%3D&sort=created_at',
    },
    meta: {
      after_cursor:
        'eyJvIjoiaWQiLCJ2IjoiY3hvQUFBQXdNVXBUUlVERk1WRkxXVGMxVFZSYVMwSk5SRXN6VnpRMVJ3PT0ifQ==',
      before_cursor:
        'eyJvIjoiaWQiLCJ4IjoiY3hvQUFBQXdSDEBUUlVRd09UTkVWRmcwVWxSRVVsSktXRTR3V1V0Q01BPT0ifQ==',
      has_more: false,
    },
  },
} as const

export const CountOrganizationsResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 102 } },
} as const

export const CreateApiTokenRequestExampleExample = {
  value: { api_token: { description: 'token 1' } },
} as const

export const CreateDeletionScheduleRequestExampleExample = {
  value: {
    deletion_schedule: {
      active: true,
      conditions: {
        all: [{ field: 'duration_since_last_update', operator: 'greater_than', value: 'P1Y' }],
        any: [],
      },
      description: 'Delete tickets older than 1 year',
      title: 'some schedule',
    },
  },
} as const

export const CreateDeletionScheduleResponseExampleExample = {
  value: {
    deletion_schedule: {
      active: true,
      conditions: {
        all: [{ field: 'duration_since_last_update', operator: 'greater_than', value: 'P1Y' }],
        any: [],
      },
      created_at: '2021-07-20T22:55:29Z',
      default: false,
      description: 'Delete tickets older than 1 year',
      id: 7772196094461,
      title: 'some schedule',
      updated_at: '2021-07-20T22:55:29Z',
      url: 'https://{some domain}.zendesk.com/api/v2/deletion_schedules/7772196094461',
    },
  },
} as const

export const CreateGroupMembershipRequestExampleExample = {
  value: { group_membership: { group_id: 88, user_id: 72 } },
} as const

export const CreateGroupRequestExampleExample = { value: { group: { name: 'My Group' } } } as const

export const CreateMacroResponseExampleExample = {
  value: {
    macro: {
      actions: [{ field: 'status', value: 'solved' }],
      id: 25,
      restriction: {},
      title: 'Roger Wilco',
    },
  },
} as const

export const CreateManyOrganizationsRequestExampleExample = {
  value: { organizations: [{ name: 'Org1' }, { name: 'Org2' }] },
} as const

export const CreateOrUpdateOrganizationRequestExampleExample = {
  value: { organization: { id: '123', name: 'My Organization' } },
} as const

export const CreateOrganizationRequestExampleExample = {
  value: { organization: { name: 'My Organization' } },
} as const

export const CreateUserGroupMembershipRequestExampleExample = {
  value: { group_membership: { group_id: 88 } },
} as const

export const CreatedOrganizationResponseExampleExample = {
  value: {
    organization: {
      created_at: '2020-09-30T01:50:12Z',
      details: null,
      domain_names: [],
      external_id: null,
      group_id: null,
      id: 23409462,
      name: 'My Organization',
      notes: null,
      organization_fields: null,
      shared_comments: false,
      shared_tickets: false,
      tags: [],
      updated_at: '2020-09-30T01:50:12Z',
      url: 'https://example.zendesk.com/api/v2/organizations/23409462',
    },
  },
} as const

export const CurrentUserResponseExampleExample = {
  value: {
    user: {
      active: true,
      alias: 'Mr. Johnny',
      authenticity_token: '<CORS TOKEN>',
      created_at: '2009-07-20T22:55:29Z',
      custom_role_id: 9373643,
      details: '',
      email: 'johnny@example.com',
      external_id: 'sai989sur98w9',
      id: 35436,
      last_login_at: '2011-05-05T10:38:52Z',
      locale: 'en-US',
      locale_id: 1,
      moderator: true,
      name: 'Johnny Agent',
      notes: 'Johnny is a nice guy!',
      only_private_comments: false,
      organization_id: 57542,
      phone: '+15551234567',
      photo: {
        content_type: 'image/png',
        content_url: 'https://company.zendesk.com/photos/my_funny_profile_pic.png',
        id: 928374,
        name: 'my_funny_profile_pic.png',
        size: 166144,
        thumbnails: [
          {
            content_type: 'image/png',
            content_url: 'https://company.zendesk.com/photos/my_funny_profile_pic_thumb.png',
            id: 928375,
            name: 'my_funny_profile_pic_thumb.png',
            size: 58298,
          },
        ],
      },
      restricted_agent: true,
      role: 'agent',
      role_type: 0,
      shared: false,
      shared_agent: false,
      signature: 'Have a nice day, Johnny',
      suspended: false,
      suspension_details: null,
      tags: ['enterprise', 'other_tag'],
      ticket_restriction: 'assigned',
      time_zone: 'Copenhagen',
      updated_at: '2011-05-05T10:38:52Z',
      url: 'https://company.zendesk.com/api/v2/users/35436',
      user_fields: {
        user_date: '2012-07-23T00:00:00Z',
        user_decimal: 5.1,
        user_dropdown: 'option_1',
      },
      verified: true,
    },
  },
} as const

export const CursorBasedExportIncrementalTicketsResponseExampleExample = {
  value: {
    after_cursor: 'MTU3NjYxMzUzOS4wfHw0Njd8',
    after_url:
      'https://{subdomain}.zendesk.com/api/v2/incremental/tickets/cursor?cursor=MTU3NjYxMzUzOS4wfHw0Njd8',
    before_cursor: null,
    before_url: null,
    end_of_stream: true,
    tickets: [
      {
        assignee_id: 235323,
        collaborator_ids: [35334, 234],
        created_at: '2009-07-20T22:55:29Z',
        custom_fields: [
          { id: 27642, value: '745' },
          { id: 27648, value: 'yes' },
        ],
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
} as const

export const CursorBasedExportIncrementalUsersResponseExampleExample = {
  value: {
    after_cursor: 'MTU3NjYxMzUzOS4wfHw0Njd8',
    after_url:
      'https://{subdomain}.zendesk.com/api/v2/incremental/users/cursor?cursor=MTU3NjYxMzUzOS4wfHw0Njd8',
    before_cursor: null,
    before_url: null,
    end_of_stream: true,
    users: [
      {
        active: true,
        alias: 'Mr. Johnny',
        created_at: '2009-07-20T22:55:29Z',
        custom_role_id: 9373643,
        details: '',
        email: 'johnny@example.com',
        external_id: 'sai989sur98w9',
        id: 35436,
        last_login_at: '2011-05-05T10:38:52Z',
        locale: 'en-US',
        locale_id: 1,
        moderator: true,
        name: 'Johnny Agent',
        notes: 'Johnny is a nice guy!',
        only_private_comments: false,
        organization_id: 57542,
        phone: '+15551234567',
        photo: {
          content_type: 'image/png',
          content_url: 'https://company.zendesk.com/photos/my_funny_profile_pic.png',
          id: 928374,
          name: 'my_funny_profile_pic.png',
          size: 166144,
          thumbnails: [
            {
              content_type: 'image/png',
              content_url: 'https://company.zendesk.com/photos/my_funny_profile_pic_thumb.png',
              id: 928375,
              name: 'my_funny_profile_pic_thumb.png',
              size: 58298,
            },
          ],
        },
        restricted_agent: true,
        role: 'agent',
        role_type: 0,
        shared: false,
        shared_agent: false,
        signature: 'Have a nice day, Johnny',
        suspended: true,
        tags: ['enterprise', 'other_tag'],
        ticket_restriction: 'assigned',
        time_zone: 'Copenhagen',
        updated_at: '2011-05-05T10:38:52Z',
        url: 'https://company.zendesk.com/api/v2/users/35436',
        user_fields: {
          user_date: '2012-07-23T00:00:00Z',
          user_decimal: 5.1,
          user_dropdown: 'option_1',
        },
        verified: true,
      },
    ],
  },
} as const

export const CustomObjectFieldCreateResponseExampleExample = {
  value: {
    custom_object_field: {
      active: true,
      created_at: '2022-09-07T23:21:59Z',
      description: 'Make',
      id: 4398096842879,
      key: 'make',
      position: 0,
      raw_description: 'Make',
      raw_title: 'Make',
      regexp_for_validation: null,
      required: false,
      system: false,
      title: 'Make',
      type: 'text',
      updated_at: '2022-09-07T23:22:00Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/fields?id=4398096842879',
    },
  },
} as const

export const CustomObjectFieldsCreateRequestExampleExample = {
  value: { custom_object_field: { key: 'color', title: 'Color', type: 'text' } },
} as const

export const CustomObjectFieldsLimitResponseExampleExample = {
  value: { count: 44, limit: 400 },
} as const

export const CustomObjectFieldsReorderRequestExampleExample = {
  value: { custom_object_field_ids: ['4398096843007', '4398096842879'] },
} as const

export const CustomObjectFieldsResponseExampleExample = {
  value: {
    custom_object_fields: [
      {
        active: true,
        created_at: '2022-09-07T23:21:59Z',
        description: 'Name',
        id: 4398096842877,
        key: 'standard::name',
        position: 0,
        properties: {
          autoincrement_enabled: true,
          autoincrement_next_sequence: 1,
          autoincrement_padding: 5,
          autoincrement_prefix: 'Order # ',
          is_unique: false,
        },
        raw_description: 'Name',
        raw_title: 'Name',
        regexp_for_validation: null,
        required: true,
        system: false,
        title: 'Name',
        type: 'text',
        updated_at: '2022-09-07T23:22:00Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/fields?id=4398096842877',
      },
      {
        active: true,
        created_at: '2022-09-07T23:21:59Z',
        description: 'External ID',
        id: 4398096842878,
        key: 'standard::external_id',
        position: 1,
        raw_description: 'External ID',
        raw_title: 'External ID',
        regexp_for_validation: null,
        required: false,
        system: false,
        title: 'External ID',
        type: 'text',
        updated_at: '2022-09-07T23:22:00Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/fields?id=4398096842878',
      },
      {
        active: true,
        created_at: '2022-09-07T23:22:14Z',
        description: 'Model',
        id: 4398096843007,
        key: 'model',
        position: 2,
        raw_description: 'Model',
        raw_title: 'Model',
        regexp_for_validation: null,
        required: true,
        system: false,
        title: 'Model',
        type: 'text',
        updated_at: '2022-09-07T23:22:14Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/fields?id=4398096843007',
      },
    ],
  },
} as const

export const CustomObjectFieldsUpdateRequestExampleExample = {
  value: { custom_object_field: { title: 'Primary Color' } },
} as const

export const CustomObjectPermissionAssignmentsResponseExampleExample = {
  value: {
    apartment: {
      create: { rule_id: 123, rule_title: 'Agents can create apartments' },
      delete: { rule_id: 126, rule_title: 'Agents can delete apartments' },
      read: { rule_id: 124, rule_title: 'Agents can read apartments' },
      update: { rule_id: 125, rule_title: 'Agents can update apartments' },
    },
  },
} as const

export const CustomObjectRecordAttachmentCreateRequestExampleExample = {
  summary: 'Create custom object record attachment request',
  value: { uploaded_data: '[binary file content]' },
} as const

export const CustomObjectRecordAttachmentCreateResponseExampleExample = {
  summary: 'Create custom object record attachment response',
  value: {
    custom_object_record_attachment: {
      content_type: 'application/pdf',
      content_url:
        'https://company.zendesk.com/api/v2/custom_objects/apartment/records/01HQ2Z3X4Y5T6R7S8P9Q0W1E2/attachments/01HQ2Z3X4Y5T6R7S8P9Q0W1E2/download',
      created_at: '2024-01-15T14:30:00Z',
      created_by: 'John Doe',
      custom_object_record_id: '01HQ2Z3X4Y5T6R7S8P9Q0W1E2',
      filename: 'contract.pdf',
      id: '01HQ2Z3X4Y5T6R7S8P9Q0W1E2',
      malware_access_override: false,
      malware_scan_completed_at: null,
      malware_scan_status: 'not_scanned',
      size: 245760,
    },
  },
} as const

export const CustomObjectRecordAttachmentUpdateRequestExampleExample = {
  summary: 'Update custom object record attachment request',
  value: { custom_object_record_attachment: { malware_access_override: true } },
} as const

export const CustomObjectRecordAttachmentUpdateResponseExampleExample = {
  summary: 'Update custom object record attachment response',
  value: {
    custom_object_record_attachment: {
      content_type: 'application/octet-stream',
      content_url:
        'https://company.zendesk.com/api/v2/custom_objects/apartment/records/01HQ2Z3X4Y5T6R7S8P9Q0W1E2/attachments/01HQ2Z3X4Y5T6R7S8P9Q0W1E2/download',
      created_at: '2024-01-15T14:30:00Z',
      created_by: 'John Doe',
      custom_object_record_id: '01HQ2Z3X4Y5T6R7S8P9Q0W1E2',
      filename: 'potentially_malicious_file.exe',
      id: '01HQ2Z3X4Y5T6R7S8P9Q0W1E2',
      malware_access_override: true,
      malware_scan_completed_at: '2024-01-15T14:31:00Z',
      malware_scan_status: 'malware_found',
      size: 1024000,
    },
  },
} as const

export const CustomObjectRecordAttachmentsIndexResponseExampleExample = {
  summary: 'List custom object record attachments response',
  value: {
    custom_object_record_attachments: [
      {
        content_type: 'application/pdf',
        content_url:
          'https://company.zendesk.com/api/v2/custom_objects/apartment/records/01HQ2Z3X4Y5T6R7S8P9Q0W1E2/attachments/01HQ2Z3X4Y5T6R7S8P9Q0W1E2/download',
        created_at: '2024-01-15T14:30:00Z',
        created_by: 'John Doe',
        custom_object_record_id: '01HQ2Z3X4Y5T6R7S8P9Q0W1E2',
        filename: 'contract.pdf',
        id: '01HQ2Z3X4Y5T6R7S8P9Q0W1E2',
        malware_access_override: false,
        malware_scan_completed_at: '2024-01-15T14:31:00Z',
        malware_scan_status: 'malware_not_found',
        size: 245760,
      },
      {
        content_type: 'image/jpeg',
        content_url:
          'https://company.zendesk.com/api/v2/custom_objects/apartment/records/01HQ2Z3X4Y5T6R7S8P9Q0W1E2/attachments/01HQ2Z3X4Y5T6R7S8P9Q0W1E3/download',
        created_at: '2024-01-15T14:31:00Z',
        created_by: 'Jane Smith',
        custom_object_record_id: '01HQ2Z3X4Y5T6R7S8P9Q0W1E2',
        filename: 'floorplan.jpg',
        id: '01HQ2Z3X4Y5T6R7S8P9Q0W1E3',
        malware_access_override: false,
        malware_scan_completed_at: '2024-01-15T14:32:00Z',
        malware_scan_status: 'malware_not_found',
        size: 512000,
      },
    ],
  },
} as const

export const CustomObjectRecordsAutocompleteResponseExampleExample = {
  value: {
    count: 100,
    custom_object_records: [
      {
        created_at: '2022-09-12T19:29:59Z',
        created_by_user_id: '10001',
        custom_object_fields: { make: 'Tesla', model: 'S' },
        custom_object_key: 'car',
        external_id: 'Internal System Record 54848',
        id: '01GCSJW391QVSC80GYDH7E93Q6',
        name: 'My Tesla CO record',
        updated_at: '2022-09-15T21:07:03Z',
        updated_by_user_id: '10001',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/01GCSJW391QVSC80GYDH7E93Q6',
      },
      {
        created_at: '2022-09-26T22:24:15Z',
        created_by_user_id: '123123',
        custom_object_fields: { make: 'Honda', model: 'Civic' },
        custom_object_key: 'car',
        external_id: null,
        id: '01GDXYD7ZTWYP542BA8MDDTE36',
        name: 'My Tesla CO record2',
        updated_at: '2022-09-26T22:24:15Z',
        updated_by_user_id: '245159',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/01GDXYD7ZTWYP542BA8MDDTE36',
      },
    ],
    links: {
      next: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/autocomplete?page%5Bafter%5D=eyJmcm9tIjoxLCJzaXplIjoxLCJzZWFyY2hBZnRlciI6bnVsbCwic29ydCI6bnVsbH0%3D&page%5Bsize%5D=1&query=',
      prev: null,
    },
    meta: {
      after_cursor: 'eyJmcm9tIjoxLCJzaXplIjoxLCJzZWFyY2hBZnRlciI6bnVsbCwic29ydCI6bnVsbH0=',
      before_cursor: null,
      has_more: true,
    },
  },
} as const

export const CustomObjectRecordsBulkCreateRequestExampleExample = {
  value: {
    job: {
      action: 'create',
      items: [
        { custom_object_fields: { color: 'Red', year: 2020 }, name: '2020 Tesla' },
        {
          custom_object_fields: { color: 'Blue', external_id: 'ddd444', year: 2012 },
          name: '2012 Toyota',
        },
        {
          custom_object_fields: { color: 'Silver', external_id: 'ddd445', year: 2017 },
          name: '2017 Ford',
        },
      ],
    },
  },
} as const

export const CustomObjectRecordsCreateRequestExampleExample = {
  value: {
    custom_object_record: { custom_object_fields: { make: 'Tesla', model: 'Y' }, name: 'My car 1' },
  },
} as const

export const CustomObjectRecordsCreateResponseExampleExample = {
  value: {
    custom_object_record: {
      created_at: '2022-09-26T22:25:10Z',
      created_by_user_id: '10001',
      custom_object_fields: { color: 'white', make: 'Tesla', model: 'Y' },
      custom_object_key: 'car',
      external_id: null,
      id: '01GDXYEY1FQYN066VHF49YHJ21',
      name: 'My Tesla',
      photo: {
        content_type: 'image/png',
        content_url: 'https://company.zendesk.com/record_photos/my_funny_pic.png',
        id: 928374,
        name: 'my_funny_pic.png',
        size: 166144,
      },
      updated_at: '2022-09-26T22:25:10Z',
      updated_by_user_id: '10001',
      url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/01GDXYEY1FQYN066VHF49YHJ21',
    },
  },
} as const

export const CustomObjectRecordsFilteredSearchNestedRequestExampleExample = {
  summary: 'Nested $and / $or',
  value: {
    filter: {
      $and: [
        { 'custom_object_fields.special_terms': { $eq: 'Includes quarterly service reviews' } },
        { 'custom_object_fields.contract_term_months': { $gt: 5 } },
        {
          $or: [
            { 'custom_object_fields.status': { $eq: 'active' } },
            { 'custom_object_fields.status': { $eq: 'pending' } },
          ],
        },
      ],
    },
  },
} as const

export const CustomObjectRecordsFilteredSearchRequestExampleExample = {
  value: {
    filter: {
      $and: [
        { 'custom_object_fields.key_one': { $eq: 'foo' } },
        { 'custom_object_fields.key_two': { $eq: 'bar' } },
      ],
      $or: [
        { 'custom_object_fields.key_three': { $eq: 'foo' } },
        { 'custom_object_fields.key_four': { $eq: 'bar' } },
      ],
    },
  },
} as const

export const CustomObjectRecordsIndexResponseExampleExample = {
  value: {
    custom_object_records: [
      {
        created_at: '2022-09-12T19:29:59Z',
        created_by_user_id: '10001',
        custom_object_fields: { make: 'Tesla', model: 'S' },
        custom_object_key: 'car',
        external_id: 'Internal System Record 54848',
        id: '01GCSJW391QVSC80GYDH7E93Q6',
        name: 'My Tesla CO record',
        updated_at: '2022-09-15T21:07:03Z',
        updated_by_user_id: '10001',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/01GCSJW391QVSC80GYDH7E93Q6',
      },
      {
        created_at: '2022-09-26T22:24:15Z',
        created_by_user_id: '123123',
        custom_object_fields: { make: 'Honda', model: 'Civic' },
        custom_object_key: 'car',
        external_id: null,
        id: '01GDXYD7ZTWYP542BA8MDDTE36',
        name: 'My Tesla CO record2',
        updated_at: '2022-09-26T22:24:15Z',
        updated_by_user_id: '245159',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/01GDXYD7ZTWYP542BA8MDDTE36',
      },
    ],
    links: {
      next: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records?page%5Bafter%5D=eyJmcm9tIjoxLCJzaXplIjoxLCJzZWFyY2hBZnRlciI6bnVsbCwic29ydCI6bnVsbH0%3D&page%5Bsize%5D=1&query=',
      prev: null,
    },
    meta: {
      after_cursor: 'eyJmcm9tIjoxLCJzaXplIjoxLCJzZWFyY2hBZnRlciI6bnVsbCwic29ydCI6bnVsbH0=',
      before_cursor: null,
      has_more: true,
    },
  },
} as const

export const CustomObjectRecordsJobsResponseExampleExample = {
  value: {
    job_status: {
      id: 'V3-291e720c98aef4d953563ab090486213',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: 2,
      url: 'https://{subdomain}.zendesk.com/api/v2/job_statuses/V3-291e720c98aef4d953563ab090486213',
    },
  },
} as const

export const CustomObjectRecordsLimitResponseExampleExample = {
  value: { count: 10294, limit: 1000000 },
} as const

export const CustomObjectRecordsSearchResponseExampleExample = {
  value: {
    count: 100,
    custom_object_records: [
      {
        created_at: '2022-09-12T19:29:59Z',
        created_by_user_id: '10001',
        custom_object_fields: { make: 'Tesla', model: 'S' },
        custom_object_key: 'car',
        external_id: 'Internal System Record 54848',
        id: '01GCSJW391QVSC80GYDH7E93Q6',
        name: 'My Tesla CO record',
        updated_at: '2022-09-15T21:07:03Z',
        updated_by_user_id: '10001',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/01GCSJW391QVSC80GYDH7E93Q6',
      },
      {
        created_at: '2022-09-26T22:24:15Z',
        created_by_user_id: '123123',
        custom_object_fields: { make: 'Honda', model: 'Civic' },
        custom_object_key: 'car',
        external_id: null,
        id: '01GDXYD7ZTWYP542BA8MDDTE36',
        name: 'My Tesla CO record2',
        updated_at: '2022-09-26T22:24:15Z',
        updated_by_user_id: '245159',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/01GDXYD7ZTWYP542BA8MDDTE36',
      },
    ],
    links: {
      next: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/search?page%5Bafter%5D=eyJmcm9tIjoxLCJzaXplIjoxLCJzZWFyY2hBZnRlciI6bnVsbCwic29ydCI6bnVsbH0%3D&page%5Bsize%5D=1&query=',
      prev: null,
    },
    meta: {
      after_cursor: 'eyJmcm9tIjoxLCJzaXplIjoxLCJzZWFyY2hBZnRlciI6bnVsbCwic29ydCI6bnVsbH0=',
      before_cursor: null,
      has_more: true,
    },
  },
} as const

export const CustomObjectRecordsUpdateRequestExampleExample = {
  value: { custom_object_record: { custom_object_fields: { model: 'Civic', year: 2002 } } },
} as const

export const CustomObjectRecordsUpsertRequestExampleExample = {
  value: {
    custom_object_record: {
      custom_object_fields: { make: 'Oldsmobile', model: 'Cutlass Supreme' },
      name: '1997 Cutlass Supreme',
    },
  },
} as const

export const CustomObjectRecordsUpsertResponseExampleExample = {
  value: {
    custom_object_record: {
      created_at: '2023-09-26T22:25:10Z',
      created_by_user_id: '10001',
      custom_object_fields: { make: 'Oldsmobile', model: 'Cutlass Supreme' },
      custom_object_key: 'car',
      external_id: 'X90001',
      id: '01GDXYEY1FQYN066VHF49YHJ21',
      name: '1997 Cutlass Supreme',
      updated_at: '2023-09-26T22:25:10Z',
      updated_by_user_id: '10001',
      url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/car/records/01GDXYEY1FQYN066VHF49YHJ21',
    },
  },
} as const

export const CustomObjectsCreateRequestExampleExample = {
  value: {
    custom_object: { key: 'apartment', title: 'Apartment', title_pluralized: 'Apartments' },
  },
} as const

export const CustomObjectsCreateResponseExampleExample = {
  value: {
    custom_object: {
      created_at: '2022-09-02T22:44:35Z',
      created_by_user_id: '16485',
      description: 'The list of cars in our fleet',
      include_in_list_view: true,
      key: 'car',
      raw_description: '{{dc.car_description}}',
      raw_title: '{{dc.car_title}}',
      raw_title_pluralized: '{{dc.car_title_plural}}',
      title: 'Car',
      title_pluralized: 'Cars',
      updated_at: '2022-09-02T22:44:35Z',
      updated_by_user_id: '10234',
      url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/01GC0617DV48CAXK6WA4DW51HD',
    },
  },
} as const

export const CustomObjectsLimitResponseExampleExample = { value: { count: 19, limit: 50 } } as const

export const CustomObjectsResponseExampleExample = {
  value: {
    custom_objects: [
      {
        created_at: '2022-09-02T22:44:35Z',
        created_by_user_id: '16485',
        description: 'The list of cars in our fleet',
        include_in_list_view: true,
        key: 'car',
        raw_description: '{{dc.car_description}}',
        raw_title: '{{dc.car_title}}',
        raw_title_pluralized: '{{dc.car_title_plural}}',
        title: 'Car',
        title_pluralized: 'Cars',
        updated_at: '2022-09-02T22:44:35Z',
        updated_by_user_id: '10234',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/01GC0617DV48CAXK6WA4DW51HD',
      },
      {
        created_at: '2022-08-01T22:44:35Z',
        created_by_user_id: '123123',
        description: 'The list of vessels in our fleet',
        include_in_list_view: true,
        key: 'vessel',
        raw_description: '{{dc.vessel_description}}',
        raw_title: '{{dc.vessel_title}}',
        raw_title_pluralized: '{{dc.vessel_title_plural}}',
        title: 'Vessel',
        title_pluralized: 'Vessel',
        updated_at: '2022-09-02T22:44:35Z',
        updated_by_user_id: '251251',
        url: 'https://{subdomain}.zendesk.com/api/v2/custom_objects/01GC9TXVMNT6VHB5GBGAR09WPF',
      },
    ],
  },
} as const

export const CustomObjectsUpdateRequestExampleExample = {
  value: { custom_object: { title: 'Electric Car', title_pluralized: 'Electric Cars' } },
} as const

export const CustomRoleResponseExampleExample = {
  value: {
    custom_role: {
      configuration: {
        actions_access: 'none',
        assign_tickets_to_any_group: false,
        capacity_rules_access: 'view-and-assign',
        chat_access: true,
        delete_brands: false,
        end_user_list_access: 'full',
        end_user_profile_access: 'readonly',
        explore_access: 'edit',
        forum_access: 'readonly',
        forum_access_restricted_content: false,
        group_access: true,
        light_agent: false,
        macro_access: 'full',
        manage_brands: 'none',
        manage_business_rules: true,
        manage_contextual_workspaces: false,
        manage_dynamic_content: false,
        manage_extensions_and_channels: true,
        manage_facebook: false,
        manage_organization_fields: false,
        manage_support_apps: false,
        manage_ticket_fields: false,
        manage_ticket_forms: false,
        manage_user_fields: false,
        moderate_forums: false,
        organization_editing: false,
        organization_notes_editing: false,
        report_access: 'none',
        side_conversation_create: true,
        ticket_access: 'within-groups',
        ticket_comment_access: 'none',
        ticket_deletion: false,
        ticket_editing: true,
        ticket_merge: false,
        ticket_tag_editing: true,
        twitter_search_access: true,
        user_view_access: 'readonly',
        view_access: 'full',
        view_deleted_tickets: false,
        voice_access: true,
        voice_dashboard_access: false,
      },
      created_at: '2012-03-12T16:32:22Z',
      description: 'sample description',
      id: 10127,
      name: 'sample role',
      role_type: 0,
      team_member_count: 10,
      updated_at: '2012-03-12T16:32:22Z',
    },
  },
} as const

export const CustomRolesResponseExampleExample = {
  value: {
    custom_roles: [
      {
        configuration: {
          assign_tickets_to_any_group: false,
          capacity_rules_access: 'all',
          chat_access: true,
          delete_brands: false,
          end_user_list_access: 'full',
          end_user_profile_access: 'readonly',
          explore_access: 'edit',
          export_views: false,
          forum_access: 'readonly',
          forum_access_restricted_content: false,
          group_access: true,
          light_agent: false,
          macro_access: 'full',
          manage_brands: 'none',
          manage_business_rules: true,
          manage_contextual_workspaces: false,
          manage_dynamic_content: false,
          manage_end_user_settings: false,
          manage_extensions_and_channels: true,
          manage_facebook: false,
          manage_organization_fields: false,
          manage_support_apps: false,
          manage_ticket_fields: false,
          manage_ticket_forms: false,
          manage_ticket_settings: false,
          manage_user_fields: false,
          manage_user_own_contacts: false,
          manage_user_own_forwarding_numbers: false,
          manage_user_own_photo: false,
          moderate_forums: false,
          organization_editing: false,
          organization_notes_editing: false,
          report_access: 'none',
          side_conversation_create: true,
          ticket_access: 'within-groups',
          ticket_comment_access: 'none',
          ticket_deletion: false,
          ticket_editing: true,
          ticket_merge: false,
          ticket_tag_editing: true,
          twitter_search_access: true,
          update_user_own_alias: false,
          update_user_own_name: false,
          update_user_own_signature: false,
          user_view_access: 'readonly',
          view_access: 'full',
          view_deleted_tickets: false,
          voice_access: true,
          voice_dashboard_access: false,
        },
        created_at: '2012-03-12T16:32:22Z',
        description:
          "Advisors manage the workflow and configure the help desk. They create or manage automations, macros, triggers, views, and SLA targets. They also set up channels and extensions. Advisors don't solve tickets, they can only make private comments.",
        id: 16,
        name: 'Advisor',
        role_type: 0,
        team_member_count: 10,
        updated_at: '2012-03-12T16:32:22Z',
      },
      {
        configuration: {
          assign_tickets_to_any_group: false,
          capacity_rules_access: 'view-and-assign',
          chat_access: true,
          delete_brands: false,
          end_user_list_access: 'full',
          end_user_profile_access: 'readonly',
          explore_access: 'edit',
          export_views: true,
          forum_access: 'readonly',
          forum_access_restricted_content: false,
          group_access: true,
          light_agent: false,
          macro_access: 'full',
          manage_brands: 'none',
          manage_business_rules: true,
          manage_contextual_workspaces: false,
          manage_dynamic_content: false,
          manage_end_user_settings: false,
          manage_extensions_and_channels: true,
          manage_facebook: false,
          manage_organization_fields: false,
          manage_support_apps: false,
          manage_ticket_fields: false,
          manage_ticket_forms: false,
          manage_ticket_settings: false,
          manage_user_fields: false,
          manage_user_own_contacts: true,
          manage_user_own_forwarding_numbers: true,
          manage_user_own_photo: true,
          moderate_forums: false,
          organization_editing: false,
          organization_notes_editing: false,
          report_access: 'none',
          side_conversation_create: true,
          ticket_access: 'within-groups',
          ticket_comment_access: 'none',
          ticket_deletion: false,
          ticket_editing: true,
          ticket_merge: false,
          ticket_tag_editing: true,
          twitter_search_access: true,
          update_user_own_alias: true,
          update_user_own_name: true,
          update_user_own_signature: true,
          user_view_access: 'readonly',
          view_access: 'full',
          view_deleted_tickets: false,
          voice_access: true,
          voice_dashboard_access: false,
        },
        created_at: '2011-07-20T04:31:29Z',
        description:
          "A Staff agent's primary role is to solve tickets. They can edit tickets within their groups, view reports, and add or edit personal views and macros.",
        id: 6,
        name: 'Staff',
        role_type: 0,
        team_member_count: 10,
        updated_at: '2012-02-02T10:32:59Z',
      },
    ],
  },
} as const

export const CustomStatusCreateRequestExampleExample = {
  value: {
    custom_status: {
      active: true,
      agent_label: 'Responding quickly',
      description: 'Customer needs a response quickly',
      end_user_description: 'Your ticket is being responded to',
      end_user_label: 'Urgent processing',
      status_category: 'open',
    },
  },
} as const

export const CustomStatusResponseExampleExample = {
  value: {
    custom_status: {
      active: true,
      agent_label: 'Responding quickly',
      created_at: '2021-07-20T22:55:29Z',
      default: false,
      description: 'Customer needs a response quickly',
      end_user_description: 'Your ticket is being responded to',
      end_user_label: 'Urgent processing',
      id: 35436,
      raw_agent_label: 'Responding quickly',
      raw_description: 'Customer needs a response quickly',
      raw_end_user_description: 'Your ticket is being responded to',
      raw_end_user_label: 'Urgent processing',
      status_category: 'open',
      updated_at: '2021-07-20T22:55:29Z',
    },
  },
} as const

export const CustomStatusUpdateRequestExampleExample = {
  value: {
    custom_status: {
      active: true,
      agent_label: 'Responding quickly',
      description: 'Customer needs a response quickly',
      end_user_description: 'Your ticket is being responded to',
      end_user_label: 'Urgent processing',
    },
  },
} as const

export const CustomStatusesResponseExampleExample = {
  value: {
    custom_statuses: [
      {
        active: true,
        agent_label: 'Responding quickly',
        created_at: '2021-07-20T22:55:29Z',
        default: false,
        description: 'Customer needs a response quickly',
        end_user_description: 'Your ticket is being responded to',
        end_user_label: 'Urgent processing',
        id: 35436,
        raw_agent_label: 'Responding quickly',
        raw_description: 'Customer needs a response quickly',
        raw_end_user_description: 'Your ticket is being responded to',
        raw_end_user_label: 'Urgent processing',
        status_category: 'open',
        updated_at: '2021-07-20T22:55:29Z',
      },
    ],
  },
} as const

export const CustomTicketFieldOptionCreateResponseExampleExample = {
  value: {
    custom_field_option: {
      allow_solving: true,
      id: 10002,
      name: 'Grapes',
      position: 2,
      raw_name: 'Grapes',
      url: 'http://{subdomain}.zendesk.com/api/v2/ticket_fields/1/options/10002',
      value: 'grape',
    },
  },
} as const

export const CustomTicketFieldOptionResponseExampleExample = {
  value: {
    custom_field_option: {
      allow_solving: true,
      id: 10001,
      name: 'Bananas',
      position: 1,
      raw_name: 'Bananas',
      url: 'http://{subdomain}.zendesk.com/api/v2/ticket_fields/1/options/10001',
      value: 'banana',
    },
  },
} as const

export const CustomTicketFieldOptionUpdateResponseExampleExample = {
  value: {
    custom_field_option: {
      allow_solving: true,
      id: 10002,
      name: 'Pineapples',
      position: 2,
      raw_name: 'Pineapples',
      url: 'http://{subdomain}.zendesk.com/api/v2/ticket_fields/1/options/10002',
      value: 'pineapple',
    },
  },
} as const

export const CustomTicketFieldOptionsResponseExampleExample = {
  value: {
    count: 2,
    custom_field_options: [
      {
        allow_solving: true,
        id: 10000,
        name: 'Apples',
        position: 0,
        raw_name: 'Apples',
        url: 'http://{subdomain}.zendesk.com/api/v2/ticket_fields/1/options/10000',
        value: 'apple',
      },
      {
        allow_solving: true,
        id: 10001,
        name: 'Bananas',
        position: 1,
        raw_name: 'Bananas',
        url: 'http://{subdomain}.zendesk.com/api/v2/ticket_fields/1/options/10001',
        value: 'banana',
      },
    ],
    next_page: null,
    previous_page: null,
  },
} as const

export const CustomUserFieldOptionCreateResponseExampleExample = {
  value: {
    custom_field_option: {
      id: 10002,
      name: 'Grapes',
      position: 2,
      raw_name: 'Grapes',
      url: 'http://{subdomain}.zendesk.com/api/v2/user_fields/1/options/10002',
      value: 'grape',
    },
  },
} as const

export const CustomUserFieldOptionResponseExampleExample = {
  value: {
    custom_field_option: {
      id: 10001,
      name: 'Bananas',
      position: 1,
      raw_name: 'Bananas',
      url: 'http://{subdomain}.zendesk.com/api/v2/user_fields/1/options/10001',
      value: 'banana',
    },
  },
} as const

export const CustomUserFieldOptionUpdateResponseExampleExample = {
  value: {
    custom_field_option: {
      id: 10002,
      name: 'Pineapples',
      position: 2,
      raw_name: 'Pineapples',
      url: 'http://{subdomain}.zendesk.com/api/v2/user_fields/1/options/10002',
      value: 'pineapple',
    },
  },
} as const

export const CustomUserFieldOptionsResponseExampleExample = {
  value: {
    count: 2,
    custom_field_options: [
      {
        id: 10000,
        name: 'Apples',
        position: 0,
        raw_name: 'Apples',
        url: 'http://{subdomain}.zendesk.com/api/v2/user_fields/1/options/10000',
        value: 'apple',
      },
      {
        id: 10001,
        name: 'Bananas',
        position: 1,
        raw_name: 'Bananas',
        url: 'http://{subdomain}.zendesk.com/api/v2/user_fields/1/options/10001',
        value: 'banana',
      },
    ],
    next_page: null,
    previous_page: null,
  },
} as const

export const DefinitionsResponseExampleExample = {
  value: {
    definitions: {
      conditions_all: [
        {
          group: 'ticket',
          nullable: false,
          operators: [{ terminal: false, title: 'Is', value: 'is' }],
          repeatable: false,
          subject: 'status',
          title: 'Status',
          type: 'list',
          values: [{ enabled: false, title: 'Closed', value: 'closed' }],
        },
      ],
      conditions_any: [
        {
          group: 'ticket',
          nullable: false,
          operators: [{ terminal: false, title: 'Is', value: 'is' }],
          repeatable: false,
          subject: 'status',
          title: 'Status',
          type: 'list',
          values: [{ enabled: false, title: 'Closed', value: 'closed' }],
        },
      ],
    },
  },
} as const

export const DeleteUserResponseExampleExample = {
  value: { user: { active: false, id: 9873843, name: 'Roger Wilco II' } },
} as const

export const DeletedUserResponseExampleExample = {
  value: {
    deleted_user: {
      active: false,
      created_at: '2019-08-26T02:10:24Z',
      email: 'david@email.com',
      id: 189304711533,
      locale: 'en-US',
      locale_id: 1,
      name: 'David',
      organization_id: 360000000008,
      phone: null,
      photo: null,
      role: 'end-user',
      shared_phone_number: null,
      time_zone: 'Eastern Time (US & Canada)',
      updated_at: '2019-08-26T02:10:27Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/deleted_users/189304711533',
    },
  },
} as const

export const DeletedUsersCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 13 } },
} as const

export const DeletedUsersResponseExampleExample = {
  value: {
    deleted_users: [
      {
        active: false,
        created_at: '2019-08-26T02:10:24Z',
        email: 'david@gmail.com',
        id: 189304711533,
        locale: 'en-US',
        locale_id: 1,
        name: 'David',
        organization_id: 12312312,
        phone: null,
        photo: null,
        role: 'end-user',
        shared_phone_number: null,
        time_zone: 'Eastern Time (US & Canada)',
        updated_at: '2019-08-26T02:10:27Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/deleted_users/189304711533',
      },
      {
        active: false,
        created_at: '2019-08-26T02:10:28Z',
        email: 'linda@gmail.com',
        id: 12204720593,
        locale: 'en-US',
        locale_id: 1,
        name: 'Linda',
        organization_id: 123123123,
        phone: null,
        photo: null,
        role: 'end-user',
        shared_phone_number: null,
        time_zone: 'Eastern Time (US & Canada)',
        updated_at: '2019-08-26T02:10:29Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/deleted_users/12204720593',
      },
    ],
  },
} as const

export const DeviceErrorResponseExampleExample = {
  value: { description: 'Record validation failed', error: 'RecordInvalid' },
} as const

export const DeviceInputExampleExample = { value: { device: { name: 'Home Laptop' } } } as const

export const DeviceNotFoundErrorExampleExample = {
  value: { description: 'Resource not found', error: 'RecordNotFound' },
} as const

export const DeviceObjectExampleExample = {
  value: {
    created_at: '2013-02-20T22:55:29Z',
    current: true,
    id: 16439,
    ip: '209.119.38.228',
    last_active_at: '2013-04-05T10:38:52Z',
    location: 'San Francisco, USA',
    mobile: false,
    name: 'Work Phone',
    updated_at: '2013-04-05T10:38:52Z',
    url: 'https://example.zendesk.com/api/v2/users/293864/devices.json',
    user_agent:
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_8_3) AppleWebKit/537.31 (KHTML, like Gecko) Chrome/26.0.1410.65 Safari/537.31',
  },
} as const

export const DeviceResponseExampleExample = {
  value: {
    device: {
      created_at: '2013-02-20T22:55:29Z',
      current: true,
      id: 16439,
      ip: '209.119.38.228',
      last_active_at: '2013-05-20T14:19:17Z',
      location: 'San Francisco, USA',
      mobile: false,
      name: 'Home Laptop',
      updated_at: '2013-05-20T14:19:17Z',
      url: 'https://example.zendesk.com/api/v2/users/293864/devices.json',
      user_agent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_8_3) AppleWebKit/537.31 (KHTML, like Gecko) Chrome/26.0.1410.65 Safari/537.31',
    },
  },
} as const

export const DevicesResponseExampleExample = {
  value: {
    devices: [
      {
        created_at: '2013-02-20T22:55:29Z',
        current: true,
        id: 16439,
        ip: '209.119.38.228',
        last_active_at: '2013-04-05T10:38:52Z',
        location: 'San Francisco, USA',
        mobile: false,
        name: 'Work Phone',
        updated_at: '2013-04-05T10:38:52Z',
        url: 'https://example.zendesk.com/api/v2/users/293864/devices.json',
        user_agent:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_8_3) AppleWebKit/537.31 (KHTML, like Gecko) Chrome/26.0.1410.65 Safari/537.31',
      },
      {
        created_at: '2013-01-15T14:22:18Z',
        current: false,
        id: 16440,
        ip: '192.168.1.100',
        last_active_at: '2013-04-03T08:15:42Z',
        location: 'New York, USA',
        mobile: false,
        name: 'Home Laptop',
        updated_at: '2013-04-03T08:15:42Z',
        url: 'https://example.zendesk.com/api/v2/users/293864/devices.json',
        user_agent:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    ],
  },
} as const

export const DynamicContentRequestExampleExample = {
  value: {
    item: {
      default_locale_id: 16,
      name: 'Snowboard Problem',
      variants: [
        { content: 'Voici mon contenu dynamique en français', default: true, locale_id: 16 },
        { content: 'Este es mi contenido dinámico en español', default: false, locale_id: 2 },
      ],
    },
  },
} as const

export const DynamicContentResponseExampleExample = {
  value: {
    item: {
      created_at: '2015-05-13T22:33:12Z',
      default_locale_id: 1,
      id: 47,
      name: 'Snowboard Problem',
      outdated: false,
      placeholder: '{{dc.snowboard_problem}}',
      updated_at: '2015-05-13T22:33:12Z',
      url: 'https://company.zendesk.com/api/v2/dynamic_content/items/47',
      variants: [
        {
          active: true,
          content: 'Voici mon contenu dynamique en français',
          created_at: '2015-05-13T22:33:12Z',
          default: true,
          id: 47,
          locale_id: 16,
          outdated: false,
          updated_at: '2015-05-13T22:33:12Z',
          url: 'https://company.zendesk.com/api/v2/dynamic_content/items/47/variants/47',
        },
        {
          active: true,
          content: 'Este es mi contenido dinámico en español',
          created_at: '2015-05-13T22:33:12Z',
          default: false,
          id: 48,
          locale_id: 2,
          outdated: false,
          updated_at: '2015-05-13T22:33:12Z',
          url: 'https://company.zendesk.com/api/v2/dynamic_content/items/47/variants/48',
        },
      ],
    },
  },
} as const

export const DynamicContentUpdateRequestExampleExample = {
  value: { item: { name: 'New name' } },
} as const

export const DynamicContentUpdateResponseExampleExample = {
  value: {
    item: {
      created_at: '2015-05-13T22:33:12Z',
      default_locale_id: 1,
      id: 47,
      name: 'New name',
      outdated: false,
      placeholder: '{{dc.snowboard_problem}}',
      updated_at: '2015-05-13T22:33:12Z',
      url: 'https://company.zendesk.com/api/v2/dynamic_content/items/47',
      variants: [
        {
          active: true,
          content: 'Voici mon contenu dynamique en français',
          created_at: '2015-05-13T22:33:12Z',
          default: true,
          id: 47,
          locale_id: 16,
          outdated: false,
          updated_at: '2015-05-13T22:33:12Z',
          url: 'https://company.zendesk.com/api/v2/dynamic_content/items/47/variants/47',
        },
        {
          active: true,
          content: 'Este es mi contenido dinámico en español',
          created_at: '2015-05-13T22:33:12Z',
          default: false,
          id: 48,
          locale_id: 2,
          outdated: false,
          updated_at: '2015-05-13T22:33:12Z',
          url: 'https://company.zendesk.com/api/v2/dynamic_content/items/47/variants/48',
        },
      ],
    },
  },
} as const

export const DynamicContentVariantRequestExampleExample = {
  value: {
    variant: {
      active: true,
      content: "C'est mon contenu dynamique en français",
      default: false,
      locale_id: 127,
    },
  },
} as const

export const DynamicContentVariantResponseExampleExample = {
  value: {
    variant: {
      active: true,
      content: "C'est mon contenu dynamique en français",
      created_at: '2014-04-09T19:53:23Z',
      default: false,
      id: 23,
      locale_id: 127,
      outdated: false,
      updated_at: '2014-04-09T19:53:23Z',
      url: 'https://subdomain.zendesk.com/api/v2/dynamic_content/items/3/variants/23',
    },
  },
} as const

export const DynamicContentVariantUpdateRequestExampleExample = {
  value: {
    variant: { active: false, content: "C'est mon contenu dynamique en français", default: false },
  },
} as const

export const DynamicContentVariantUpdateResponseExampleExample = {
  value: {
    variant: {
      active: false,
      content: "C'est mon contenu dynamique en français",
      created_at: '2014-04-09T19:53:23Z',
      default: false,
      id: 23,
      locale_id: 125,
      outdated: false,
      updated_at: '2014-04-09T19:53:23Z',
      url: 'https://subdomain.zendesk.com/api/v2/dynamic_content/items/3/variants/23',
    },
  },
} as const

export const DynamicContentVariantsCreateManyRequestExampleExample = {
  value: {
    variants: [
      {
        active: true,
        content: "C'est mon contenu dynamique en français",
        default: false,
        locale_id: 127,
      },
      {
        active: true,
        content: 'Este es mi contenido dinámico en español',
        default: false,
        locale_id: 126,
      },
    ],
  },
} as const

export const DynamicContentVariantsCreateManyResponseExampleExample = {
  value: {
    job_status: {
      id: 'V3-29e0814a9a29cd66c201831c1e218429',
      job_type: 'Bulk Create Variants',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: 2,
      url: 'https://company.zendesk.com/api/v2/job_statuses/V3-29e0814a9a29cd66c201831c1e218429.json',
    },
  },
} as const

export const DynamicContentVariantsResponseExampleExample = {
  value: {
    variants: [
      {
        active: true,
        content: 'This is my dynamic content in English',
        created_at: '2014-04-09T19:53:23Z',
        default: true,
        id: 23,
        locale_id: 125,
        outdated: false,
        updated_at: '2014-04-09T19:53:23Z',
        url: 'https://subdomain.zendesk.com/api/v2/dynamic_content/items/3/variants/23',
      },
      {
        active: false,
        content: 'Este es mi contenido dinámico en español',
        created_at: '2014-04-09T19:53:23Z',
        default: false,
        id: 24,
        locale_id: 126,
        outdated: true,
        updated_at: '2014-04-09T19:53:23Z',
        url: 'https://subdomain.zendesk.com/api/v2/dynamic_content/items/3/variants/24',
      },
    ],
  },
} as const

export const DynamicContentVariantsUpdateManyRequestExampleExample = {
  value: {
    variants: [
      {
        active: true,
        content: "C'est mon contenu dynamique en français",
        default: false,
        id: 2789787,
      },
      {
        active: true,
        content: 'Este es mi contenido dinámico en español',
        default: false,
        id: 2789807,
      },
    ],
  },
} as const

export const DynamicContentVariantsUpdateManyResponseExampleExample = {
  value: {
    job_status: {
      id: 'V3-98953fc49904266ca361ee711cdf71a8',
      job_type: 'Bulk Update Variants',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: 2,
      url: 'https://company.zendesk.com/api/v2/job_statuses/V3-98953fc49904266ca361ee711cdf71a8.json',
    },
  },
} as const

export const DynamicContentsResponseExampleExample = {
  value: {
    items: [
      {
        created_at: '2015-05-13T22:33:12Z',
        default_locale_id: 1,
        id: 47,
        name: 'Snowboard Problem',
        outdated: true,
        placeholder: '{{dc.snowboard_problem}}',
        updated_at: '2015-05-13T22:33:12Z',
        url: 'https://company.zendesk.com/api/v2/dynamic_content/items/47',
        variants: [
          {
            active: true,
            content: "C'est mon contenu dynamique en français",
            created_at: '2015-05-13T22:33:12Z',
            default: true,
            id: 47,
            locale_id: 1,
            outdated: false,
            updated_at: '2015-05-13T22:33:12Z',
            url: 'https://company.zendesk.com/api/v2/dynamic_content/items/47/variants/47',
          },
        ],
      },
    ],
  },
} as const

export const EmailNotificationResponseExampleExample = {
  value: {
    email_notification: {
      comment_id: 7824075373565,
      created_at: '2024-02-21T23:13:07Z',
      email_id: '01HQ6Z3DE28F34XBFCYH0SRM95',
      message_id: '<56Z97D7G67G_65d68382aa493_4639581606f3@example.com>',
      notification_id: 7824075373693,
      recipients: [
        {
          delivery_status: {
            code: '530 5.7.0',
            id: 24,
            message: 'Email failed to deliver. Status code: 530',
            name: 'authentication_required',
          },
          email_address: 'recipient1@example.com',
          user_id: 7612709251581,
        },
      ],
      ticket_id: 623,
      updated_at: '2024-02-21T23:13:07Z',
      url: 'https://example.zendesk.com/api/v2/email_notifications/7824075373693',
    },
  },
} as const

export const EmailNotificationTemplateCreateRequestExampleExample = {
  value: {
    email_notification_template: {
      body: '{{ticket.latest_comment_html}}',
      brand_ids: ['123456'],
      subject: 'Re: {{ticket.title}}',
      template_name: 'Brand AI Agent template',
    },
  },
} as const

export const EmailNotificationTemplateCreateResponseExampleExample = {
  value: {
    email_notification_template: {
      body: '{{ticket.latest_comment_html}}',
      brand_ids: ['123456'],
      created_at: '2026-09-03T23:25:19Z',
      default: false,
      id: '01HQ6Z3DE28F34XBFCYH0SRM95',
      subject: 'Re: {{ticket.title}}',
      template_name: 'Brand AI Agent template',
      updated_at: '2026-09-03T23:25:19Z',
      url: 'https://example.zendesk.com/api/v2/email_notification_templates/01HQ6Z3DE28F34XBFCYH0SRM95.json',
    },
  },
} as const

export const EmailNotificationTemplateDefaultResponseExampleExample = {
  summary: 'Unsaved default template',
  value: {
    email_notification_template: {
      body: '{{ticket.latest_comment_html}}',
      brand_ids: [],
      created_at: '2026-09-03T23:25:19Z',
      default: true,
      default_body: '{{ticket.latest_comment_html}}',
      default_subject: '[{{ticket.account}}] Re: {{ticket.title}}',
      id: '0',
      subject: '[{{ticket.account}}] Re: {{ticket.title}}',
      template_name: 'Default AI Agent template',
      updated_at: '2026-09-03T23:25:19Z',
      url: 'https://example.zendesk.com/api/v2/email_notification_templates/0.json',
    },
  },
} as const

export const EmailNotificationTemplateNotFoundErrorExampleExample = {
  value: {
    error: {
      message:
        'You’ve reached this page because what you were looking for does not exist or there’s been an error.',
      title: 'Not Found',
    },
  },
} as const

export const EmailNotificationTemplateResponseExampleExample = {
  value: {
    email_notification_template: {
      body: '{{ticket.latest_comment_html}}',
      brand_ids: ['123456'],
      created_at: '2026-09-03T23:25:19Z',
      default: false,
      id: '01HQ6Z3DE28F34XBFCYH0SRM95',
      subject: 'Re: {{ticket.title}}',
      template_name: 'Brand AI Agent template',
      updated_at: '2026-09-04T15:10:00Z',
      url: 'https://example.zendesk.com/api/v2/email_notification_templates/01HQ6Z3DE28F34XBFCYH0SRM95.json',
    },
  },
} as const

export const EmailNotificationTemplateUpdateRequestExampleExample = {
  value: {
    email_notification_template: {
      body: '{{ticket.latest_comment_html}}',
      brand_ids: ['654321'],
      subject: 'Updated: {{ticket.title}}',
      template_name: 'Brand AI Agent template',
    },
  },
} as const

export const EmailNotificationTemplateUpdateResponseExampleExample = {
  value: {
    email_notification_template: {
      body: '{{ticket.latest_comment_html}}',
      brand_ids: ['654321'],
      created_at: '2026-09-03T23:25:19Z',
      default: false,
      id: '01HQ6Z3DE28F34XBFCYH0SRM95',
      subject: 'Updated: {{ticket.title}}',
      template_name: 'Brand AI Agent template',
      updated_at: '2026-09-04T15:10:00Z',
      url: 'https://example.zendesk.com/api/v2/email_notification_templates/01HQ6Z3DE28F34XBFCYH0SRM95.json',
    },
  },
} as const

export const EmailNotificationTemplatesResponseExampleExample = {
  value: {
    email_notification_templates: [
      {
        body: '{{ticket.latest_comment_html}}',
        brand_ids: [],
        created_at: '2026-09-03T23:25:19Z',
        default: true,
        default_body: '{{ticket.latest_comment_html}}',
        default_subject: '[{{ticket.account}}] Re: {{ticket.title}}',
        id: '0',
        subject: '[{{ticket.account}}] Re: {{ticket.title}}',
        template_name: 'Default AI Agent template',
        updated_at: '2026-09-03T23:25:19Z',
        url: 'https://example.zendesk.com/api/v2/email_notification_templates/0.json',
      },
      {
        body: '{{ticket.latest_comment_html}}',
        brand_ids: ['123456'],
        created_at: '2026-09-03T23:25:19Z',
        default: false,
        id: '01HY1GPZVDQAQK3CKWD3MFPX7Z',
        subject: 'Re: {{ticket.title}}',
        template_name: 'Brand AI Agent template',
        updated_at: '2026-09-03T23:25:19Z',
        url: 'https://example.zendesk.com/api/v2/email_notification_templates/01HY1GPZVDQAQK3CKWD3MFPX7Z.json',
      },
    ],
  },
} as const

export const EmailNotificationTemplatesShowManyResponseExampleExample = {
  value: {
    email_notification_templates: [
      {
        body: '{{ticket.latest_comment_html}}',
        brand_ids: ['123456'],
        created_at: '2026-09-03T23:25:19Z',
        default: false,
        id: '01HQ6Z3DE28F34XBFCYH0SRM95',
        subject: 'Re: {{ticket.title}}',
        template_name: 'Brand AI Agent template',
        updated_at: '2026-09-03T23:25:19Z',
        url: 'https://example.zendesk.com/api/v2/email_notification_templates/01HQ6Z3DE28F34XBFCYH0SRM95.json',
      },
    ],
  },
} as const

export const EmailNotificationsResponseExampleExample = {
  value: {
    email_notifications: [
      {
        comment_id: 7824075373565,
        created_at: '2024-02-21T23:13:07Z',
        email_id: '01HQ6Z3DE28F34XBFCYH0SRM95',
        message_id: '<56Z97D7G67G_65d68382aa493_4639581606f3@example.com>',
        notification_id: 7824075373693,
        recipients: [
          {
            delivery_status: {
              code: '530 5.7.0',
              id: 24,
              message: 'Email failed to deliver. Status code: 530',
              name: 'authentication_required',
            },
            email_address: 'recipient1@example.com',
            user_id: 7612709251581,
          },
        ],
        ticket_id: 623,
        updated_at: '2024-02-21T23:13:07Z',
        url: 'https://example.zendesk.com/api/v2/email_notifications/7824075373693',
      },
      {
        comment_id: 7975134672637,
        created_at: '2024-05-16T20:15:20Z',
        email_id: '01HY1GPZVDQAQK3CKWD3MFPX7Z',
        message_id: '<DW8VPD4ZDQ1_6646695859d95_4c39f81091ee@example.com>',
        notification_id: 7975134674301,
        recipients: [
          {
            delivery_status: {
              code: '538 5.7.11',
              id: 27,
              message: 'Email failed to deliver. Status code: 538 5.7.11',
              name: 'encryption_required',
            },
            email_address: 'recipient1@example.com',
            user_id: 1100021780374,
          },
          {
            delivery_status: {
              code: '200',
              id: 5,
              message: 'Email was delivered.',
              name: 'delivered',
            },
            email_address: 'recipient2@example.com',
            user_id: 6020924697213,
          },
        ],
        ticket_id: 626,
        updated_at: '2024-05-16T20:15:20Z',
        url: 'https://example.zendesk.com/api/v2/email_notifications/7975134674301',
      },
      {
        comment_id: 7975121425149,
        created_at: '2024-05-16T20:15:58Z',
        email_id: '01HY1GR2T8VKSPZ73TMCWAFWS3',
        message_id: '<DW8VPD4ZDQ1_6646697dcf0d8_4b39f81553be@example.com>',
        notification_id: 7975121425661,
        recipients: [
          {
            delivery_status: {
              code: '0',
              id: 0,
              message: 'No delivery response has been received.',
              name: 'none',
            },
            email_address: 'recipient1@example.com',
            user_id: 1100021780374,
          },
          {
            delivery_status: {
              code: '501',
              id: 8,
              message: 'Recipient server rejected email. Status code: 501',
              name: 'syntax_error_in_arguments',
            },
            email_address: 'recipient2@example.com',
            user_id: 6020924697213,
          },
        ],
        ticket_id: 626,
        updated_at: '2024-05-16T20:15:58Z',
        url: 'https://example.zendesk.com/api/v2/email_notifications/7975121425661',
      },
    ],
  },
} as const

export const EndUserPermissionPolicyResponseExampleExample = {
  value: { policy: '{"configuration":{}}' },
} as const

export const ErrorAttachmentTooLargeExampleExample = {
  summary: 'Attachment too large error response',
  value: {
    description: 'Attachment exceeds the maximum size allowed',
    error: 'AttachmentTooLarge',
  },
} as const

export const ErrorAttachmentUnprocessableExampleExample = {
  summary: 'Attachment unprocessable error response',
  value: {
    description: 'The uploaded file could not be processed',
    error: 'AttachmentUnprocessable',
  },
} as const

export const ErrorBadRequestExampleExample = {
  summary: 'Bad request error response',
  value: { error: 'Invalid URI endpoint' },
} as const

export const ErrorFileRequiredExampleExample = {
  summary: 'File required error response',
  value: { error: 'File is required' },
} as const

export const ErrorInternalServerExampleExample = {
  summary: 'Internal server error response',
  value: { error: 'InternalServerError' },
} as const

export const ErrorMalwareDetectedExampleExample = {
  summary: 'Malware detected error response',
  value: {
    description: 'This attachment contains malware and cannot be downloaded',
    error: 'MalwareDetected',
  },
} as const

export const ErrorNotFoundExampleExample = {
  summary: 'Record not found error response',
  value: { error: 'RecordNotFound' },
} as const

export const EssentialsCardAvailableCustomFieldsResponseExampleExample = {
  value: {
    count: 2,
    fields: [
      {
        active: true,
        id: 12467,
        key: 'boat_name',
        title: 'Boat name',
        type: 'text',
        zrn: 'zen:user:field:custom:boat_name',
      },
      {
        active: true,
        id: 12469,
        key: 'boat_length',
        title: 'Boat length',
        type: 'integer',
        zrn: 'zen:user:field:custom:boat_length',
      },
    ],
    links: { next: null, prev: null },
    meta: { after_cursor: null, before_cursor: null, has_more: false },
  },
} as const

export const EssentialsCardAvailableStandardFieldsResponseExampleExample = {
  value: {
    fields: [
      {
        active: true,
        id: 411507473,
        key: 'email',
        title: null,
        type: 'text',
        zrn: 'zen:user:identity:email',
      },
      {
        active: true,
        id: 2748420679,
        key: 'external_id',
        title: null,
        type: 'text',
        zrn: 'zen:user:field:standard:external_id',
      },
    ],
  },
} as const

export const EssentialsCardExampleExample = {
  value: {
    object_layout: {
      created_at: '2022-04-02T22:55:29Z',
      default: true,
      fields: [
        { id: null, zrn: 'zen:user:identity:email' },
        { id: null, zrn: 'zen:user:field:standard:external_id' },
        { id: null, zrn: 'zen:user:field:standard:iana_time_zone' },
        { id: null, zrn: 'zen:user:field:standard:locale' },
        { id: null, zrn: 'zen:user:field:standard:organization_id' },
      ],
      id: null,
      key: 'zen:user',
      layout: 'essentials_card',
      max_count: 20,
      updated_at: '2022-04-02T22:55:29Z',
    },
  },
} as const

export const EssentialsCardPanelBadRequestErrorExampleExample = {
  value: { description: 'Action is not available for zen:user layouts', error: 'BadRequest' },
} as const

export const EssentialsCardPanelUpdateRequestExampleExample = {
  value: {
    object_layout: {
      fields: [{ zrn: 'zen:user:identity:email' }, { id: 12467 }, { id: 12469 }, { id: 12440 }],
    },
  },
} as const

export const EssentialsCardsExampleExample = {
  value: {
    object_layouts: [
      {
        created_at: '2022-04-02T22:55:29Z',
        default: true,
        fields: [],
        id: null,
        key: 'zen:user',
        layout: 'essentials_card',
        max_count: 20,
        updated_at: '2022-04-02T22:55:29Z',
      },
      {
        created_at: '2022-05-02T22:55:29Z',
        default: true,
        fields: [],
        id: null,
        key: 'zen:custome_object:car',
        layout: 'essentials_card',
        max_count: 20,
        updated_at: '2022-05-02T22:55:29Z',
      },
    ],
  },
} as const

export const ExportIncrementalOrganizationsResponseExampleExample = {
  value: {
    count: 1,
    end_of_stream: true,
    end_time: 1601357503,
    next_page: 'https://example.zendesk.com/api/v2/incremental/ticket_events?start_time=1601357503',
    organizations: [
      {
        created_at: '2018-11-14T00:14:52Z',
        details: 'caterpillar =)',
        domain_names: ['remain.com'],
        external_id: 'ABC198',
        group_id: 1835962,
        id: 4112492,
        name: 'Groablet Enterprises',
        notes: 'donkey',
        organization_fields: {
          datepudding: '2018-11-04T00:00:00+00:00',
          org_field_1: 'happy happy',
          org_field_2: 'teapot_kettle',
        },
        shared_comments: false,
        shared_tickets: false,
        tags: ['smiley', 'teapot_kettle'],
        updated_at: '2018-11-14T00:54:22Z',
        url: 'https://example.zendesk.com/api/v2/organizations/4112492',
      },
    ],
  },
} as const

export const ExportIncrementalTicketEventsResponseExampleExample = {
  value: {
    count: 1,
    end_of_stream: true,
    end_time: 1601357503,
    next_page: 'https://example.zendesk.com/api/v2/incremental/ticket_events?start_time=1601357503',
    ticket_events: [
      {
        id: 926256957613,
        instance_id: 1,
        metric: 'agent_work_time',
        ticket_id: 155,
        time: '2020-10-26T12:53:12Z',
        type: 'measure',
      },
    ],
  },
} as const

export const FacebookPagesResponseExampleExample = {
  value: {
    facebook_pages: [
      {
        brand_id: 10002,
        category: 'Computers/Technology',
        created_at: '2016-08-14T14:32:27Z',
        graph_object_id: '106686396330930',
        id: 10011,
        link: 'http://facebook.com/106686396330930',
        name: 'Grapesk_zd1',
        picture: null,
        settings: {
          comments_as_tickets: false,
          include_hidden_posts: false,
          include_messages: false,
          include_posts_by_page: true,
          include_promotable_posts: false,
          include_wall_posts: true,
          threaded_comments_create_tickets: false,
        },
        state: 3,
        updated_at: '2016-08-17T17:24:25Z',
        wall_posts_count: 0,
      },
    ],
  },
} as const

export const FeatureResponseExampleExample = {
  value: { feature: { enabled: true, name: 'polaris' } },
} as const

export const FeatureStatusResponseExampleExample = { value: { enabled: true } } as const

export const FeatureUsageMetricsResponseExampleExample = {
  value: {
    feature_usage_metrics: {
      automations: {
        count: 10,
        executed_past_day_count: 6,
        most_used_past_week: [
          {
            execution_count_past_week: 8,
            id: 100,
            title: 'Close ticket 4 days after status is set to solved',
            updated_at: '2019-09-16T02:17:38Z',
          },
        ],
        updated_past_day_count: 1,
        updated_recently: [
          {
            execution_count_past_week: 0,
            id: 101,
            title: 'Request customer satisfaction rating',
            updated_at: '2019-09-16T03:17:38Z',
          },
        ],
        used_past_day_count: 2,
        used_past_month_count: 4,
      },
      macros: {
        count: 33,
        executed_past_day_count: 10,
        most_used_past_week: [
          {
            execution_count_past_week: 12,
            id: 444,
            title: 'Close and redirect',
            updated_at: '2019-09-16T02:17:38Z',
          },
        ],
        updated_past_day_count: 2,
        updated_recently: [
          {
            execution_count_past_week: 0,
            id: 445,
            title: 'Assign priority tag',
            updated_at: '2019-09-16T03:17:38Z',
          },
        ],
        used_past_day_count: 3,
        used_past_month_count: 5,
      },
      triggers: {
        count: 20,
        executed_past_day_count: 50,
        most_used_past_week: [
          {
            execution_count_past_week: 40,
            id: 200,
            title: 'Notify requester of comment update',
            updated_at: '2019-09-16T02:17:38Z',
          },
        ],
        updated_past_day_count: 0,
        updated_recently: [
          {
            execution_count_past_week: 0,
            id: 201,
            title: 'Notify assignee of assignment',
            updated_at: '2019-09-16T03:17:38Z',
          },
        ],
        used_past_day_count: 5,
        used_past_month_count: 12,
      },
      views: {
        count: 15,
        updated_past_day_count: 1,
        updated_recently: [
          { id: 300, title: 'Your unsolved tickets', updated_at: '2019-09-16T02:17:38Z' },
        ],
      },
    },
  },
} as const

export const FeaturesResponseExampleExample = {
  value: {
    features: {
      agent_collision: { enabled: true },
      agent_display_names: { enabled: true },
      api_limit_200_rpm: { enabled: false },
      api_limit_400_rpm: { enabled: false },
      api_limit_700_rpm: { enabled: true },
      api_limit_700_rpm_legacy: { enabled: false },
      apps_private: { enabled: false },
      business_hours: { enabled: false },
      chat: { enabled: false },
      customer_satisfaction: { enabled: false },
      dynamic_contents: { enabled: false },
      explore: { enabled: true },
      light_agents: { enabled: false },
      ticket_forms: { enabled: true },
      user_org_fields: { enabled: true },
      voice: { enabled: true },
    },
  },
} as const

export const GetDeletionScheduleResponseExampleExample = {
  value: {
    deletion_schedule: {
      active: true,
      conditions: {
        all: [{ field: 'duration_since_last_update', operator: 'greater_than', value: 'P1Y' }],
        any: [],
      },
      created_at: '2021-07-20T22:55:29Z',
      default: false,
      description: 'Delete tickets older than 1 year',
      id: 7772196094461,
      title: 'some schedule',
      updated_at: '2021-07-20T22:55:29Z',
      url: 'https://{some domain}.zendesk.com/api/v2/deletion_schedules/7772196094461',
    },
  },
} as const

export const GetDeletionSchedulesResponseExampleExample = {
  value: {
    deletion_schedules: [
      {
        active: true,
        conditions: {
          all: [{ field: 'duration_since_last_update', operator: 'greater_than', value: 'P1Y' }],
          any: [],
        },
        created_at: '2021-07-20T22:55:29Z',
        default: false,
        description: 'Delete tickets older than 1 year',
        id: 7772196094461,
        title: 'some schedule',
        updated_at: '2021-07-20T22:55:29Z',
        url: 'https://{some domain}.zendesk.com/api/v2/deletion_schedules/7772196094461',
      },
    ],
  },
} as const

export const GlobalClientAccessStatesResponseExampleExample = {
  value: {
    global_client_access: [
      {
        access_state: 'allowed',
        extension_eligible: true,
        extension_expires_at: null,
        extension_ineligibility_reason: null,
        global_client_id: 223443,
      },
      {
        access_state: 'extended',
        extension_eligible: false,
        extension_expires_at: '2027-03-08T00:00:00Z',
        extension_ineligibility_reason: 'already_granted',
        global_client_id: 8678530,
      },
    ],
  },
} as const

export const GlobalClientResponseExampleExample = {
  value: {
    global_client: {
      company: 'Zendesk',
      description: 'Stats Widget Global Client',
      id: 223443,
      identifier: 'stats_widget',
      kind: 'public',
      logo_url: 'https://example.com/logo',
      name: 'Stats Widget',
    },
  },
} as const

export const GlobalClientsResponseExampleExample = {
  value: {
    global_clients: [
      {
        company: 'Zendesk',
        description: 'Stats Widget Global Client',
        id: 223443,
        identifier: 'stats_widget',
        kind: 'public',
        logo_url: 'https://example.com/logo',
        name: 'Stats Widget',
      },
      {
        company: 'Zendesk',
        description: 'Zendesk App Global Client',
        id: 8678530,
        identifier: 'zendesk_mobile_app',
        kind: 'public',
        logo_url: 'https://example.com/logo',
        name: 'Zendesk Mobile',
      },
    ],
  },
} as const

export const GlobalClientsTokenSummaryResponseExampleExample = {
  value: {
    global_clients: [
      { id: 223443, last_used_at: '2024-06-07T15:46:32Z', tokens_count: 321 },
      { id: 223481, last_used_at: '2024-08-07T15:46:32Z', tokens_count: 123 },
    ],
  },
} as const

export const GroupCreateResponseExampleExample = {
  value: {
    group: {
      created_at: '2009-08-26T00:07:08Z',
      id: 122,
      is_public: true,
      name: 'My Group',
      updated_at: '2010-05-13T00:07:08Z',
    },
  },
} as const

export const GroupDefaultResponseExampleExample = {
  value: {
    group: {
      created_at: '2009-08-26T00:07:08Z',
      default: true,
      id: 122,
      is_public: true,
      name: 'MCs',
      updated_at: '2010-05-13T00:07:08Z',
    },
  },
} as const

export const GroupMembershipResponseExampleExample = {
  value: {
    group_membership: {
      created_at: '2012-04-03T12:34:01Z',
      default: true,
      group_id: 88,
      id: 461,
      updated_at: '2012-04-03T12:34:01Z',
      user_id: 72,
    },
  },
} as const

export const GroupMembershipsResponseExampleExample = {
  value: {
    group_memberships: [
      {
        created_at: '2009-05-13T00:07:08Z',
        default: true,
        group_id: 12,
        id: 4,
        updated_at: '2011-07-22T00:11:12Z',
        user_id: 29,
      },
      {
        created_at: '2012-03-13T22:01:32Z',
        default: false,
        group_id: 3,
        id: 49,
        updated_at: '2012-03-13T22:01:32Z',
        user_id: 155,
      },
    ],
  },
} as const

export const GroupResponseExampleExample = {
  value: {
    group: {
      created_at: '2009-08-26T00:07:08Z',
      id: 122,
      is_public: true,
      name: 'MCs',
      updated_at: '2010-05-13T00:07:08Z',
    },
  },
} as const

export const GroupSLAPoliciesResponseExampleExample = {
  value: {
    count: 1,
    group_sla_policies: [
      {
        description:
          'For low priority tickets, the Tier 1 group will solve or reassign the ticket in one hour.',
        filter: { all: [{ field: 'group_id', operator: 'includes', value: [6] }], any: [] },
        id: '01H078CBDY28BZG7P6BONY09DN',
        policy_metrics: [
          {
            business_hours: false,
            metric: 'group_ownership_time',
            priority: 'low',
            target: 3600,
            target_in_seconds: 216000,
          },
        ],
        position: 3,
        title: 'Incidents',
        url: 'https://{subdomain}.zendesk.com/api/v2/group_slas/policies/01H078CBDY28BZG7P6BONY09DN',
      },
    ],
    next_page: null,
    previous_page: null,
  },
} as const

export const GroupSLAPolicyCreateResponseExample = {
  value: {
    group_sla_policy: {
      description:
        'The group with id 6 will have to solve or reassign normal priority tickets in 30 minutes and urgent tickets in 10.',
      filter: { all: [{ field: 'group_ownership_time', operator: 'includes', value: [6] }] },
      id: '01H078CBDY28BZG7P6BONY09DN',
      policy_metrics: [
        { business_hours: false, metric: 'group_ownership_time', priority: 'normal', target: 1800 },
        { business_hours: false, metric: 'group_ownership_time', priority: 'urgent', target: 600 },
      ],
      position: 3,
      title: 'Incidents',
      url: 'https://{subdomain}.zendesk.com/api/v2/group_slas/policies/01H078CBDY28BZG7P6BONY09DN',
    },
  },
} as const

export const GroupSLAPolicyFilterDefinitionResponseExampleExample = {
  value: {
    definitions: {
      all: [
        {
          group: 'ticket',
          operators: [
            { title: 'Contains at least one of the following', value: 'includes' },
            { title: 'Contains at least none of the following', value: 'not_includes' },
          ],
          output_key: null,
          target: null,
          title: 'Group',
          title_for_field: 'Group',
          value: 'group_id',
          values: { list: [{ title: 'Tier 1', value: 6 }], type: 'list' },
        },
      ],
      any: [
        {
          group: 'ticket',
          operators: [
            { title: 'Contains at least one of the following', value: 'includes' },
            { title: 'Contains at least none of the following', value: 'not_includes' },
          ],
          output_key: null,
          target: null,
          title: 'Group',
          title_for_field: 'Group',
          value: 'group_id',
          values: { list: [{ title: 'Tier 1', value: 6 }], type: 'list' },
        },
      ],
    },
  },
} as const

export const GroupSLAPolicyReorderRequestExampleExample = {
  value: { group_sla_policy_ids: ['01GBNW21N2XR7DKHRSRZW0FR97', '01GBNW2B51EWT9SE077G33X2ZA'] },
} as const

export const GroupSLAPolicyRequestExampleExample = {
  value: {
    group_sla_policy: {
      description: 'Tier 1 Group SLA',
      filter: { all: [{ field: 'group_id', operator: 'includes', value: [6] }] },
      policy_metrics: [
        { business_hours: true, metric: 'group_ownership_time', priority: 'normal', target: 1800 },
        { business_hours: false, metric: 'group_ownership_time', priority: 'urgent', target: 600 },
      ],
      position: 3,
      title: 'Tier 1 Group SLA',
    },
  },
} as const

export const GroupSLAPolicyResponseExampleExample = {
  value: {
    group_sla_policy: {
      description:
        'Low priority tickets assigned to the group with id 6 will be completed or reassigned in one hour.',
      filter: { all: [{ field: 'group_id', operator: 'includes', value: [6] }], any: [] },
      id: '01H078CBDY28BZG7P6BONY09DN',
      policy_metrics: [
        {
          business_hours: false,
          metric: 'group_ownership_time',
          priority: 'low',
          target: 3600,
          target_in_seconds: 216000,
        },
      ],
      position: 3,
      title: 'Incidents',
      url: 'https://{subdomain}.zendesk.com/api/v2/group_slas/policies/01H078CBDY28BZG7P6BONY09DN',
    },
  },
} as const

export const GroupSLAPolicyUpdateRequestExampleExample = {
  value: {
    group_sla_policy: {
      description: 'Tier 1 Group SLA',
      filter: { all: [{ field: 'group_id', operator: 'includes', value: [6] }] },
      policy_metrics: [
        { business_hours: true, metric: 'group_ownership_time', priority: 'normal', target: 1800 },
        { business_hours: false, metric: 'group_ownership_time', priority: 'urgent', target: 600 },
      ],
      position: 3,
      title: 'Tier 1 Group SLA',
    },
  },
} as const

export const GroupSLAPolicyUpdateResponseExample = {
  value: {
    group_sla_policy: {
      description:
        'Normal priority tickets assigned to the groups 6 or 7 will be completed or reassigned in 30 minutes.',
      filter: { all: [{ field: 'group_id', operator: 'includes', value: [6, 7] }] },
      id: '01H078CBDY28BZG7P6BONY09DN',
      policy_metrics: [
        { business_hours: false, metric: 'group_ownership_time', priority: 'normal', target: 1800 },
      ],
      position: 3,
      title: 'Urgent Incidents',
      url: 'https://{subdomain}.zendesk.com/api/v2/group_slas/policies/01H078CBDY28BZG7P6BONY09DN',
    },
  },
} as const

export const GroupUpdateResponseExampleExample = {
  value: {
    group: {
      created_at: '2009-08-26T00:07:08Z',
      id: 123,
      is_public: false,
      name: 'Interesting Group',
      updated_at: '2010-05-13T00:07:08Z',
    },
  },
} as const

export const GroupsAutocompleteResponseExampleExample = {
  value: {
    groups: [
      {
        created_at: '2009-05-13T00:07:08Z',
        default: false,
        deleted: false,
        id: 211,
        is_public: true,
        name: 'Support - Day',
        updated_at: '2011-07-22T00:11:12Z',
      },
      {
        created_at: '2009-05-13T00:07:08Z',
        default: false,
        deleted: false,
        id: 232,
        is_public: true,
        name: 'Support - Night',
        updated_at: '2011-07-22T00:11:12Z',
      },
    ],
  },
} as const

export const GroupsCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 102 } },
} as const

export const GroupsResponseExampleExample = {
  value: {
    groups: [
      {
        created_at: '2009-05-13T00:07:08Z',
        id: 211,
        is_public: true,
        name: 'DJs',
        updated_at: '2011-07-22T00:11:12Z',
      },
      {
        created_at: '2009-08-26T00:07:08Z',
        id: 122,
        is_public: true,
        name: 'MCs',
        updated_at: '2010-05-13T00:07:08Z',
      },
    ],
  },
} as const

export const HostMappingResponseInvalidCNAMEExampleExample = {
  value: { expected_cnames: ['bar.zendesk.com'], is_valid: false, reason: 'not_a_cname' },
} as const

export const HostMappingResponseValidExampleExample = {
  value: { cname: 'bar.zendesk.com', is_valid: true },
} as const

export const HostMappingResponseWrongCNAMEExampleExample = {
  value: {
    cname: 'bar.zendesk.com',
    expected_cnames: ['bar.zendesk.com'],
    is_valid: false,
    reason: 'google.com',
  },
} as const

export const IncrementalCustomObjectRecordsResponseExampleExample = {
  summary: 'Successful incremental export of custom object records',
  description:
    'Example response showing custom object records that have changed since the start time',
  value: {
    after_cursor: 'MTU3NjYxMzUzOS4wfHw0Njd8',
    after_url:
      'https://company.zendesk.com/api/v2/incremental/custom_objects/apartment/cursor?cursor=MTU3NjYxMzUzOS4wfHw0Njd8',
    before_cursor: null,
    before_url: null,
    custom_object_records: [
      {
        created_at: '2023-01-15T10:30:00Z',
        created_by_user_id: '360000000001',
        custom_object_fields: {
          address: '123 Main Street',
          bathrooms: '1',
          bedrooms: '2',
          rent: '2500',
          status: 'occupied',
          tenant_email: 'tenant@example.com',
          unit_number: '12A',
        },
        custom_object_key: 'apartment',
        external_id: 'apt-12a-main-st',
        id: '01HXAMPLE123456789',
        name: 'Apartment 12A',
        updated_at: '2023-01-15T14:45:00Z',
        updated_by_user_id: '360000000001',
        url: 'https://company.zendesk.com/api/v2/custom_objects/apartment/records/01HXAMPLE123456789',
      },
      {
        created_at: '2023-01-10T08:15:00Z',
        created_by_user_id: '360000000002',
        custom_object_fields: {
          address: '456 Oak Avenue',
          bathrooms: '1',
          bedrooms: '1',
          rent: '1800',
          status: 'vacant',
          tenant_email: null,
          unit_number: '5B',
        },
        custom_object_key: 'apartment',
        external_id: 'apt-5b-oak-ave',
        id: '01HXAMPLE987654321',
        name: 'Apartment 5B',
        updated_at: '2023-01-16T09:20:00Z',
        updated_by_user_id: '360000000003',
        url: 'https://company.zendesk.com/api/v2/custom_objects/apartment/records/01HXAMPLE987654321',
      },
      {
        created_at: '2023-01-05T12:00:00Z',
        created_by_user_id: '360000000001',
        custom_object_fields: {
          address: '[DELETED]',
          bathrooms: '[DELETED]',
          bedrooms: '[DELETED]',
          rent: '[DELETED]',
          status: '[DELETED]',
          tenant_email: '[DELETED]',
          unit_number: '[DELETED]',
        },
        custom_object_key: 'apartment',
        external_id: '[DELETED]',
        id: '01HXAMPLE555666777',
        name: '[DELETED]',
        updated_at: '2023-01-16T16:30:00Z',
        updated_by_user_id: '360000000001',
        url: 'https://company.zendesk.com/api/v2/custom_objects/apartment/records/01HXAMPLE555666777',
      },
    ],
    filter: { exclude_deleted: false },
    meta: { has_more: true },
  },
} as const

export const IncrementalSkillBasedRoutingAttributeValuesExampleExample = {
  value: {
    attribute_values: [
      {
        attribute_id: '15821cba-7326-11e8-b07e-950ba849aa27',
        id: '19ed17fb-7326-11e8-b07e-9de44e7e7f20',
        name: 'English',
        time: '2018-06-19T01:33:26Z',
        type: 'create',
      },
    ],
    count: 1200,
    end_time: 1533266020,
    next_page:
      'https://{subdomain}.zendesk.com/api/v2/incremental/routing/attribute_values?cursor=7d724c71-3911-11e8-9621-836b8c683dc6',
  },
} as const

export const IncrementalSkillBasedRoutingAttributesExampleExample = {
  value: {
    attributes: [
      {
        id: '15821cba-7326-11e8-b07e-950ba849aa27',
        name: 'Languages',
        time: '2018-06-19T01:33:19Z',
        type: 'create',
      },
    ],
    count: 1200,
    end_time: 1533266020,
    next_page:
      'https://{subdomain}.zendesk.com/api/v2/incremental/routing/attributes?cursor=7d724c71-3911-11e8-9621-836b8c683dc6',
  },
} as const

export const IncrementalSkillBasedRoutingInstanceValuesExampleExample = {
  value: {
    count: 1200,
    end_time: 1533266020,
    instance_values: [
      {
        attribute_value_id: '19ed17fb-7326-11e8-b07e-9ab44e7e7f28',
        id: '62055cad-7326-11e8-b07e-73653560136b',
        instance_id: '10001',
        time: '2019-06-19T01:35:27Z',
        type: 'associate_agent',
      },
      {
        attribute_value_id: '19ed17fb-7326-11e8-b07e-9ab44e7e7f28',
        id: '62055cad-7326-11e8-b07e-cf1082b7e6d4',
        instance_id: '11375',
        time: '2019-06-19T01:35:27Z',
        type: 'associate_agent',
      },
      {
        attribute_value_id: '19ed17fb-7326-11e8-b07e-9ab44e7e7f28',
        id: '62055cad-7326-11e8-b07e-5b8483a47e24',
        instance_id: '14187',
        time: '2020-11-14T16:32:22Z',
        type: 'unassociate_agent',
      },
    ],
    next_page:
      'https://{subdomain}.zendesk.com/api/v2/incremental/routing/instance_values?cursor=62055cad-7326-11e8-b07e-73653560136b',
  },
} as const

export const ItamAssetBulkJobRequestExampleExample = {
  value: {
    job: {
      action: 'create',
      items: [
        {
          asset_type_id: '01K9BW852KHGF59W0TM02J2F6H',
          custom_field_values: { manufacturer: 'Apple', model: 'MacBookPro18,1' },
          name: 'Laptop 1',
          status_id: '01K9BW8DD6Z2N7TXM313N8BR69',
        },
        {
          asset_type_id: '01K9BW852KHGF59W0TM02J2F6H',
          custom_field_values: { manufacturer: 'Dell', model: 'XPS 15' },
          name: 'Laptop 2',
          status_id: '01K9BW8DD6Z2N7TXM313N8BR69',
        },
      ],
    },
  },
} as const

export const ItamAssetBulkJobResponseExampleExample = {
  value: {
    job_status: {
      id: 'V3-291e720c98aef4d953563ab090486213',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: 2,
      url: 'https://{subdomain}.zendesk.com/api/v2/job_statuses/V3-291e720c98aef4d953563ab090486213',
    },
  },
} as const

export const ItamAssetCreateRequestExampleExample = {
  value: {
    asset: {
      asset_type_id: '01K9BW852KHGF59W0TM02J2F6H',
      custom_field_values: { ip_address: '1.2.3.4' },
      name: 'Laptop 1',
      notes: 'Replacing a laptop for someone',
      status_id: '01K9BW8DD6Z2N7TXM313N8BR69',
    },
  },
} as const

export const ItamAssetFieldGlobalCreateRequestExampleExample = {
  value: {
    asset_type_ids: 'all',
    field: { key: 'partner', position: 3, title: 'Asset Partner', type: 'text' },
  },
} as const

export const ItamAssetFieldGlobalUpdateRequestExampleExample = {
  value: {
    asset_type_ids: 'none',
    field: { key: 'partner', title: 'Asset Partner', type: 'text' },
  },
} as const

export const ItamAssetFieldResponseExampleExample = {
  value: {
    field: {
      active: true,
      created_at: '2025-10-22T21:08:45Z',
      description: 'IMEI',
      id: 9230426027902,
      key: 'imei',
      position: 9999,
      raw_description: '{{zd.itam_mobile_field_imei}}',
      raw_title: '{{zd.itam_mobile_field_imei}}',
      regexp_for_validation: null,
      system: false,
      title: 'IMEI',
      type: 'text',
      updated_at: '2025-10-22T21:08:45Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/fields/9230426027902',
    },
  },
} as const

export const ItamAssetFieldsIndexResponseExampleExample = {
  value: {
    fields: [
      {
        active: true,
        created_at: '2025-10-22T21:08:45Z',
        description: 'IMEI',
        id: 9230426027902,
        key: 'imei',
        position: 9999,
        raw_description: '{{zd.itam_mobile_field_imei}}',
        raw_title: '{{zd.itam_mobile_field_imei}}',
        regexp_for_validation: null,
        system: false,
        title: 'IMEI',
        type: 'text',
        updated_at: '2025-10-22T21:08:45Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/fields/9230426027902',
      },
      {
        active: true,
        created_at: '2025-10-22T21:08:45Z',
        description: 'Serial Number',
        id: 9230426027903,
        key: 'serial_number',
        position: 9999,
        raw_description: '{{zd.itam_hardware_field_serial_number}}',
        raw_title: '{{zd.itam_hardware_field_serial_number}}',
        regexp_for_validation: null,
        system: false,
        title: 'Serial Number',
        type: 'text',
        updated_at: '2025-10-22T21:08:45Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/fields/9230426027903',
      },
    ],
    links: {
      next: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/fields?page[after]=eyJvIjoiaWQiLCJ2IjoiYVlFQkFQVXFvQlFBIn0=',
      prev: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/fields?page[before]=eyJvIjoiaWQiLCJ2IjoiYVFFQkFQVXFvQlFBIn0=',
    },
    meta: {
      after_cursor: 'eyJvIjoiaWQiLCJ2IjoiYVlFQkFQVXFvQlFBIn0=',
      before_cursor: 'eyJvIjoiaWQiLCJ2IjoiYVFFQkFQVXFvQlFBIn0=',
      has_more: true,
    },
  },
} as const

export const ItamAssetLocationCreateRequestExampleExample = {
  value: { location: { external_id: 'NASH3F', name: 'Nashville Office - 3rd floor' } },
} as const

export const ItamAssetLocationResponseExampleExample = {
  value: {
    location: {
      created_at: '2025-11-06T05:39:35Z',
      external_id: null,
      id: '01KBFYA07WHH5R0HF94PNW1XFV',
      name: 'San Francisco Office',
      updated_at: '2025-12-02T09:29:26Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/locations/01KBFYA07WHH5R0HF94PNW1XFV',
    },
  },
} as const

export const ItamAssetLocationUpdateRequestExampleExample = {
  value: { location: { name: 'Updated Office Location' } },
} as const

export const ItamAssetLocationsIndexResponseExampleExample = {
  value: {
    links: {
      next: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/locations?page%5Bafter%5D=eyJvIjoiLV9zY29yZSwtaWQiLCJ2IjoiYVFFQUFBQUFBQUFBY3hvQUFBQXdNVXRDUmxsT00wUkxVMWRYTTFSWk1WWTFWRlJVVUZSQ1FnIn0',
      prev: null,
    },
    locations: [
      {
        created_at: '2025-12-02T16:34:42Z',
        external_id: null,
        id: '01KBFYN3WBM7201APTQ07SW036',
        name: 'Miami Office',
        updated_at: '2025-12-02T16:34:42Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/locations/01KBFYN3WBM7201APTQ07SW036',
      },
      {
        created_at: '2025-12-02T16:34:42Z',
        external_id: null,
        id: '01KBFYN3DKSWW3TY1V5TTTPTBB',
        name: 'San Francisco Office',
        updated_at: '2025-12-02T16:34:42Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/locations/01KBFYN3DKSWW3TY1V5TTTPTBB',
      },
    ],
    meta: {
      after_cursor:
        'eyJvIjoiLV9zY29yZSwtaWQiLCJ2IjoiYVFFQUFBQUFBQUFBY3hvQUFBQXdNVXRDUmxsT00wUkxVMWRYTTFSWk1WWTFWRlJVVUZSQ1FnIn0',
      before_cursor: null,
      has_more: true,
    },
  },
} as const

export const ItamAssetResponseExampleExample = {
  value: {
    asset: {
      asset_tag: 'loaner-ABC123XYZ',
      asset_type_icon_url:
        'https://{subdomain}.zendesk.com/system/record_photos/9812637452/large_1.png',
      asset_type_id: '01K9BT5X0115ZVH1X6T37WYMTE',
      created_at: '2025-11-06T05:28:57Z',
      created_by_user_id: 19837362232,
      custom_field_values: {
        compliance_state: null,
        cpu_type: null,
        device_ownership_type: null,
        encryption_status: null,
        enrollment_status: null,
        firmware_version: null,
        free_storage: null,
        ip_address: '1.1.1.1',
        last_sign_in_timestamp: null,
        last_sync_timestamp: null,
        mac_address: null,
        managed: 'yes',
        operating_system: null,
        os_version: null,
        ram_total: '24Gb',
        storage_capacity: '1Tb',
        udid: null,
      },
      external_id: null,
      id: '01K9BT7CVRJWP65442BWWCYAKV',
      location_id: null,
      manufacturer: null,
      model: null,
      name: 'My Laptop',
      notes: 'Replacement out of cycle',
      organization_id: null,
      purchase_cost: 999.99,
      purchase_date: '2025-11-03',
      serial_number: 'ABC123XYZ',
      status_id: '01K9BT5XE82QS5DG58F4J8WQWY',
      updated_at: '2025-11-06T05:39:35Z',
      updated_by_user_id: 19837362232,
      url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/assets/01K9BT7CVRJWP65442BWWCYAKV',
      user_id: null,
      vendor: null,
      warranty_expiration: '2026-11-03',
    },
  },
} as const

export const ItamAssetStatusCreateRequestExampleExample = {
  value: {
    status: {
      category: 'available',
      description: 'Asset is awaiting initial configuration',
      external_id: 'PENDING_SETUP',
      name: 'Pending Setup',
    },
  },
} as const

export const ItamAssetStatusResponseExampleExample = {
  value: {
    status: {
      category: 'available',
      created_at: '2025-11-06T05:28:00Z',
      description: 'Asset is ready for assignment',
      external_id: null,
      id: '01K9BT5XE82QS5DG58F4J8WQWY',
      is_standard: true,
      name: 'Available',
      updated_at: '2025-11-06T05:28:00Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/statuses/01K9BT5XE82QS5DG58F4J8WQWY',
    },
  },
} as const

export const ItamAssetStatusUpdateRequestExampleExample = {
  value: {
    status: {
      description: 'Asset has been configured and is ready for deployment',
      name: 'Setup Complete',
    },
  },
} as const

export const ItamAssetStatusesIndexResponseExampleExample = {
  value: {
    statuses: [
      {
        category: 'available',
        created_at: '2025-11-06T05:28:00Z',
        description: 'Asset is ready for assignment',
        external_id: null,
        id: '01K9BT5XE82QS5DG58F4J8WQWY',
        is_standard: true,
        name: 'Available',
        updated_at: '2025-11-06T05:28:00Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/statuses/01K9BT5XE82QS5DG58F4J8WQWY',
      },
      {
        category: 'end_of_life',
        created_at: '2025-11-06T05:28:01Z',
        description: 'Asset has been decommissioned',
        external_id: null,
        id: '01K9BT5XGEVP3TGTZDZK14YZJQ',
        is_standard: true,
        name: 'Retired',
        updated_at: '2025-11-06T05:28:01Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/statuses/01K9BT5XGEVP3TGTZDZK14YZJQ',
      },
      {
        category: 'unavailable',
        created_at: '2025-11-06T05:28:02Z',
        description: 'Asset is being serviced',
        external_id: 'CUSTOM_REPAIR',
        id: '01K9BT5XHKM2N4P6Q8R0S2T4V6',
        is_standard: false,
        name: 'Under Repair',
        updated_at: '2025-11-06T05:28:02Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/statuses/01K9BT5XHKM2N4P6Q8R0S2T4V6',
      },
    ],
  },
} as const

export const ItamAssetTypeCreateRequestExampleExample = {
  value: { asset_type: { name: 'Tablet', parent_id: '01K9BX5R6EAV3CH1J560S8SKHR' } },
} as const

export const ItamAssetTypeFieldsIndexResponseExampleExample = {
  value: {
    fields: [
      {
        active: true,
        created_at: '2025-10-22T21:08:45Z',
        description: 'IMEI',
        id: 9230426027902,
        key: 'imei',
        position: 9999,
        raw_description: '{{zd.itam_mobile_field_imei}}',
        raw_title: '{{zd.itam_mobile_field_imei}}',
        regexp_for_validation: null,
        system: false,
        title: 'IMEI',
        type: 'text',
        updated_at: '2025-10-22T21:08:45Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/asset_types/01K86W1EC23VPWFVR2XJVK7HED/fields/9230426027902',
      },
      {
        active: true,
        created_at: '2025-10-22T21:08:45Z',
        description: 'Phone number',
        id: 9230441335166,
        key: 'phone_number',
        position: 9999,
        raw_description: '{{zd.itam_mobile_field_phone_number}}',
        raw_title: '{{zd.itam_mobile_field_phone_number}}',
        regexp_for_validation: null,
        system: false,
        title: 'Phone number',
        type: 'text',
        updated_at: '2025-10-22T21:08:45Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/asset_types/01K86W1EC23VPWFVR2XJVK7HED/fields/9230441335166',
      },
    ],
  },
} as const

export const ItamAssetTypeResponseExampleExample = {
  value: {
    asset_type: {
      created_by_user_id: 19837362232,
      description: null,
      display_icon_url:
        'https://{subdomain}.zendesk.com/system/record_photos/9812637451/large_1.png',
      external_id: null,
      field_keys: ['imei', 'phone_number'],
      hierarchy_depth: 2,
      icon_url: 'https://{subdomain}.zendesk.com/system/record_photos/9812637451/large_1.png',
      id: '01K9BT5X539BKC8SEF430HAJHJ',
      is_standard: false,
      name: 'Mobile',
      parent_id: '01K9BT5SXPR60963HJVPWTZQHD',
      updated_by_user_id: 19837362232,
      url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/asset_types/01K9BT5X539BKC8SEF430HAJHJ',
    },
  },
} as const

export const ItamAssetTypeUpdateRequestExampleExample = {
  value: { asset_type: { name: 'Tablet' } },
} as const

export const ItamAssetTypesIndexResponseExampleExample = {
  value: {
    asset_types: [
      {
        created_by_user_id: 19837362232,
        description: null,
        display_icon_url:
          'https://{subdomain}.zendesk.com/system/record_photos/9812637451/large_1.png',
        external_id: null,
        field_keys: ['imei', 'phone_number'],
        hierarchy_depth: 2,
        icon_url: 'https://{subdomain}.zendesk.com/system/record_photos/9812637451/large_1.png',
        id: '01K9BT5X539BKC8SEF430HAJHJ',
        is_standard: false,
        name: 'Mobile',
        parent_id: '01K9BT5SXPR60963HJVPWTZQHD',
        updated_by_user_id: 19837362232,
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/asset_types/01K9BT5X539BKC8SEF430HAJHJ',
      },
      {
        created_by_user_id: 19837362232,
        description: null,
        display_icon_url: null,
        external_id: null,
        field_keys: [],
        hierarchy_depth: 2,
        icon_url: null,
        id: '01K9BT5X2VZQH191VYA3GQN7NY',
        is_standard: false,
        name: 'Desktop',
        parent_id: '01K9BT5SXPR60963HJVPWTZQHD',
        updated_by_user_id: 19837362232,
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/asset_types/01K9BT5X2VZQH191VYA3GQN7NY',
      },
      {
        created_by_user_id: 19837362232,
        description: null,
        display_icon_url: null,
        external_id: null,
        field_keys: [],
        hierarchy_depth: 2,
        icon_url: null,
        id: '01K9BT5X0115ZVH1X6T37WYMTE',
        is_standard: false,
        name: 'Laptop',
        parent_id: '01K9BT5SXPR60963HJVPWTZQHD',
        updated_by_user_id: 19837362232,
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/asset_types/01K9BT5X0115ZVH1X6T37WYMTE',
      },
      {
        created_by_user_id: 19837362232,
        description: null,
        display_icon_url: null,
        external_id: 'hardware',
        field_keys: [
          'last_sync_timestamp',
          'operating_system',
          'os_version',
          'ip_address',
          'mac_address',
          'storage_capacity',
          'free_storage',
          'enrollment_status',
          'udid',
          'encryption_status',
          'device_ownership_type',
          'managed',
          'compliance_state',
          'cpu_type',
          'ram_total',
          'firmware_version',
          'last_sign_in_timestamp',
        ],
        hierarchy_depth: 1,
        icon_url: null,
        id: '01K9BT5SXPR60963HJVPWTZQHD',
        is_standard: true,
        name: 'Hardware',
        parent_id: null,
        updated_by_user_id: 19837362232,
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/asset_types/01K9BT5SXPR60963HJVPWTZQHD',
      },
    ],
  },
} as const

export const ItamAssetUpdateRequestExampleExample = {
  value: {
    asset: {
      custom_field_values: { ip_address: '1.2.3.4', managed: 'no' },
      notes: 'Updating an asset',
    },
  },
} as const

export const ItamAssetsFilteredSearchRequestExampleExample = {
  value: {
    filter: {
      $and: [{ model: { $eq: 'MacBook Pro' } }, { status: { $eq: '01K9BT5XE82QS5DG58F4J8WQWY' } }],
      $or: [
        { 'custom_object_fields.ip_address': { $eq: '192.168.1.1' } },
        { 'custom_object_fields.ip_address': { $eq: '10.0.0.5' } },
      ],
    },
  },
} as const

export const ItamAssetsIndexResponseExampleExample = {
  value: {
    assets: [
      {
        asset_tag: 'loaner-ABC123XYZ',
        asset_type_icon_url:
          'https://{subdomain}.zendesk.com/system/record_photos/9812637452/large_1.png',
        asset_type_id: '01K9BT5X0115ZVH1X6T37WYMTE',
        created_at: '2025-11-06T05:28:57Z',
        created_by_user_id: 19837362232,
        custom_field_values: {
          compliance_state: null,
          cpu_type: null,
          device_ownership_type: null,
          encryption_status: null,
          enrollment_status: null,
          firmware_version: null,
          free_storage: null,
          ip_address: '1.1.1.1',
          last_sign_in_timestamp: null,
          last_sync_timestamp: null,
          mac_address: null,
          managed: 'yes',
          operating_system: null,
          os_version: null,
          ram_total: '24Gb',
          storage_capacity: '1Tb',
          udid: null,
        },
        external_id: null,
        id: '01K9BT7CVRJWP65442BWWCYAKV',
        location_id: null,
        manufacturer: null,
        model: null,
        name: 'My Laptop',
        notes: 'Replacement out of cycle',
        organization_id: null,
        purchase_cost: 999.99,
        purchase_date: '2025-11-03',
        serial_number: 'ABC123XYZ',
        status_id: '01K9BT5XE82QS5DG58F4J8WQWY',
        updated_at: '2025-11-06T05:39:35Z',
        updated_by_user_id: 19837362232,
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/assets/01K9BT7CVRJWP65442BWWCYAKV',
        user_id: null,
        vendor: null,
        warranty_expiration: '2026-11-03',
      },
      {
        asset_tag: null,
        asset_type_icon_url: null,
        asset_type_id: '01K9BT5X2VZQH191VYA3GQN7NY',
        created_at: '2025-11-06T05:29:19Z',
        created_by_user_id: 19837362232,
        custom_field_values: {
          compliance_state: null,
          cpu_type: null,
          device_ownership_type: null,
          encryption_status: null,
          enrollment_status: null,
          firmware_version: null,
          free_storage: null,
          ip_address: null,
          last_sign_in_timestamp: null,
          last_sync_timestamp: null,
          mac_address: null,
          managed: null,
          operating_system: null,
          os_version: null,
          ram_total: null,
          storage_capacity: null,
          udid: null,
        },
        external_id: null,
        id: '01K9BT82RZTDJ2V0MH3SG8ET4A',
        location_id: null,
        manufacturer: null,
        model: null,
        name: 'My Desktop',
        notes: null,
        organization_id: null,
        purchase_cost: null,
        purchase_date: null,
        serial_number: null,
        status_id: '01K9BT5XGEVP3TGTZDZK14YZJQ',
        updated_at: '2025-11-06T05:29:19Z',
        updated_by_user_id: 19837362232,
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/assets/01K9BT82RZTDJ2V0MH3SG8ET4A',
        user_id: null,
        vendor: null,
        warranty_expiration: null,
      },
    ],
    links: {
      next: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/assets?page%5Bafter%5D=eyJvIjoiLV9zY29yZSwtaWQiLCJ2IjoiYVFFQUFBQUFBQUFBY3hvQUFBQXdNVXRDUmxsWVJVc3lORUkzVVRCRVEwdEVXa1ZSTkRWQ1RRIn0',
      prev: null,
    },
    meta: {
      after_cursor:
        'eyJvIjoiLV9zY29yZSwtaWQiLCJ2IjoiYVFFQUFBQUFBQUFBY3hvQUFBQXdNVXRDUmxsWVJVc3lORUkzVVRCRVEwdEVXa1ZSTkRWQ1RRIn0',
      before_cursor: null,
      has_more: true,
    },
  },
} as const

export const ItamAssetsSearchResponseExampleExample = {
  value: {
    assets: [
      {
        asset_tag: 'loaner-ABC123XYZ',
        asset_type_icon_url:
          'https://{subdomain}.zendesk.com/system/record_photos/9812637452/large_1.png',
        asset_type_id: '01K9BT5X0115ZVH1X6T37WYMTE',
        created_at: '2025-11-06T05:28:57Z',
        created_by_user_id: 19837362232,
        custom_field_values: {
          ip_address: '1.1.1.1',
          managed: 'yes',
          ram_total: '24Gb',
          storage_capacity: '1Tb',
        },
        external_id: null,
        id: '01K9BT7CVRJWP65442BWWCYAKV',
        location_id: null,
        manufacturer: 'Apple',
        model: 'MacBook Pro',
        name: 'My Laptop',
        notes: 'Replacement out of cycle',
        organization_id: null,
        purchase_cost: 999.99,
        purchase_date: '2025-11-03',
        serial_number: 'ABC123XYZ',
        status_id: '01K9BT5XE82QS5DG58F4J8WQWY',
        updated_at: '2025-11-06T05:39:35Z',
        updated_by_user_id: 19837362232,
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/assets/01K9BT7CVRJWP65442BWWCYAKV',
        user_id: null,
        vendor: 'Apple Store',
        warranty_expiration: '2026-11-03',
      },
      {
        asset_tag: null,
        asset_type_icon_url: null,
        asset_type_id: '01K9BT5X2VZQH191VYA3GQN7NY',
        created_at: '2025-11-06T05:29:19Z',
        created_by_user_id: 19837362232,
        custom_field_values: { ip_address: '10.0.0.5', managed: 'no' },
        external_id: null,
        id: '01K9BT82RZTDJ2V0MH3SG8ET4A',
        location_id: null,
        manufacturer: 'Dell',
        model: 'OptiPlex 7090',
        name: 'My Desktop',
        notes: null,
        organization_id: null,
        purchase_cost: null,
        purchase_date: null,
        serial_number: null,
        status_id: '01K9BT5XGEVP3TGTZDZK14YZJQ',
        updated_at: '2025-11-06T05:29:19Z',
        updated_by_user_id: 19837362232,
        url: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/assets/01K9BT82RZTDJ2V0MH3SG8ET4A',
        user_id: null,
        vendor: null,
        warranty_expiration: null,
      },
    ],
    links: {
      next: 'https://{subdomain}.zendesk.com/api/v2/it_asset_management/assets/search?page%5Bafter%5D=eyJvIjoiLV9zY29yZSwtaWQiLCJ2IjoiYVFFQUFBQUFBQUFBY3hvQUFBQXdNVXRDUmxsWVJVc3lORUkzVVRCRVEwdEVXa1ZSTkRWQ1RRIn0&query=laptop',
      prev: null,
    },
    meta: {
      after_cursor:
        'eyJvIjoiLV9zY29yZSwtaWQiLCJ2IjoiYVFFQUFBQUFBQUFBY3hvQUFBQXdNVXRDUmxsWVJVc3lORUkzVVRCRVEwdEVXa1ZSTkRWQ1RRIn0',
      before_cursor: null,
      has_more: true,
    },
  },
} as const

export const JobStatusBulkDeleteResponseExampleExample = {
  value: {
    job_status: {
      id: '82de0b044094f0c67893ac9fe64f1a99',
      message: 'Completed at 2018-03-08 10:07:04 +0000',
      progress: 2,
      results: [
        { action: 'delete', id: 244, status: 'Deleted', success: true },
        { action: 'delete', id: 245, status: 'Deleted', success: true },
      ],
      status: 'completed',
      total: 2,
      url: 'https://example.zendesk.com/api/v2/job_statuses/82de0b0467893ac9fe64f1a99',
    },
  },
} as const

export const JobStatusResponseExampleExample = {
  value: {
    job_status: {
      id: '82de0b044094f0c67893ac9fe64f1a99',
      message: 'Completed at 2018-03-08 10:07:04 +0000',
      progress: 2,
      results: [
        { action: 'update', id: 244, status: 'Updated', success: true },
        { action: 'update', id: 245, status: 'Updated', success: true },
      ],
      status: 'completed',
      total: 2,
      url: 'https://example.zendesk.com/api/v2/job_statuses/82de0b0467893ac9fe64f1a99',
    },
  },
} as const

export const JobStatusesResponseExampleExample = {
  value: {
    job_statuses: [
      { id: '8b726e606741012ffc2d782bcb7848fe', status: 'completed' },
      { id: 'e7665094164c498781ebe4c8db6d2af5', status: 'completed' },
    ],
  },
} as const

export const LegacyAttachmentCreateErrorResponseExampleExample = {
  value: {
    content_type: ["can't be blank"],
    filename: ["can't be blank"],
    size: ["can't be blank", 'is not included in the list'],
  },
} as const

export const LegacyAttachmentCreateHtmlRequestExampleExample = {
  value: '<html>\n  <body>Crash report contents</body>\n</html>\n',
} as const

export const LegacyAttachmentCreateJsonRequestExampleExample = {
  value: { content_type: 'text/plain', filename: 'crash.log', uploaded_data: 'Hello world!' },
} as const

export const LegacyAttachmentCreateResponseExampleExample = {
  value: {
    content_type: 'text/plain',
    created_at: '2025-01-15T10:30:00Z',
    filename: 'crash.log',
    id: 498483,
    is_public: true,
    size: 13,
    token: 'LXJdriewLBP8JrtzzkN7Ne4k6',
    url: 'https://company.zendesk.com/attachments/token/LXJdriewLBP8JrtzzkN7Ne4k6/?name=crash.log',
  },
} as const

export const ListDeletedTicketsResponseExampleExample = {
  value: {
    count: 1,
    deleted_tickets: [
      {
        actor: { id: 3946, name: 'Taz Wombat' },
        deleted_at: '20140704T15:37:04Z',
        id: 581,
        previous_state: 'open',
        subject: 'Wombat Party',
      },
    ],
    next_page: null,
    previous_page: null,
  },
} as const

export const ListTicketCollaboratorsResponseExampleExample = {
  value: {
    users: [
      { id: 223443, name: 'Johnny Agent' },
      { id: 8678530, name: 'Peter Admin' },
    ],
  },
} as const

export const ListTicketEmailCCsResponseExampleExample = {
  value: {
    users: [
      { id: '223443', name: 'Johnny Agent' },
      { id: '8678530', name: 'Peter Admin' },
      { id: '6748530', name: 'Jane End User' },
    ],
  },
} as const

export const ListTicketFollowersResponseExampleExample = {
  value: {
    users: [
      { id: 223443, name: 'Johnny Agent' },
      { id: 8678530, name: 'Peter Admin' },
    ],
  },
} as const

export const ListTicketIncidentsResponseExampleExample = {
  value: {
    tickets: [
      {
        description: 'The fire is very colorful.',
        id: 33,
        status: 'open',
        subject: 'My printer is on fire',
      },
      {
        description: 'The fire is very colorful as well!',
        id: 34,
        status: 'pending',
        subject: 'The printer is on fire over here too',
      },
    ],
  },
} as const

export const ListTicketProblemsResponseExampleExample = {
  value: {
    tickets: [
      {
        custom_status_id: 123,
        description: 'The fire is very colorful.',
        id: 33,
        status: 'open',
        subject: 'My printer is on fire',
      },
      {
        custom_status_id: 231,
        description: 'The fire is very colorful as well!',
        id: 34,
        status: 'pending',
        subject: 'The printer is on fire over here too',
      },
    ],
  },
} as const

export const LocaleDetectBestLanguageResponseExampleExample = {
  value: {
    locale: {
      created_at: '2010-12-23T12:45:22Z',
      id: 1,
      locale: 'en',
      name: 'English',
      updated_at: '2012-04-01T10:44:12Z',
      url: 'https://company.zendesk.com/api/v2/locales/en-US',
    },
  },
} as const

export const LocaleResponseExampleExample = {
  value: {
    locale: {
      created_at: '2010-12-23T12:45:22Z',
      id: 8,
      locale: 'de',
      name: 'Deutsch',
      updated_at: '2012-04-01T10:44:12Z',
      url: 'https://company.zendesk.com/api/v2/locales/de',
    },
  },
} as const

export const LocalesResponseExampleExample = {
  value: {
    locales: [
      {
        created_at: '2009-07-20T22:55:29Z',
        id: 1,
        locale: 'en-US',
        name: 'English',
        updated_at: '2011-05-05T10:38:52Z',
        url: 'https://company.zendesk.com/api/v2/locales/en-US',
      },
      {
        created_at: '2010-12-23T12:45:22Z',
        id: 8,
        locale: 'de',
        name: 'Deutsch',
        updated_at: '2012-04-01T10:44:12Z',
        url: 'https://company.zendesk.com/api/v2/locales/de',
      },
    ],
  },
} as const

export const LookupFieldsResponseExampleExample = {
  value: {
    count: 1,
    lookup_fields: [
      {
        description: '',
        field_type: 'ticket_field',
        id: 360033,
        key: 'assigned_to_organization',
        source_title_pluralized: 'Tickets',
        source_type: 'zen:ticket',
        target_type: 'zen:organization',
        title: 'Assigned Organization',
      },
    ],
    next_page: null,
    previous_page: null,
  },
} as const

export const MacroActionsResponseExampleExample = {
  value: {
    actions: [
      {
        group: 'ticket',
        operators: [{ title: 'Is', value: 'is' }],
        output_key: null,
        target: null,
        title: 'Set subject',
        title_for_field: 'Set subject',
        value: 'subject',
        values: { list: [], type: 'text' },
      },
      {
        group: 'ticket',
        operators: [{ title: 'Is', value: 'is' }],
        output_key: null,
        target: null,
        title: 'Status',
        title_for_field: 'Set subject',
        value: 'subject',
        values: {
          list: [
            { enabled: true, title: 'Open', value: 'open' },
            { enabled: true, title: 'Pending', value: 'pending' },
            { enabled: true, title: 'Solved', value: 'solved' },
          ],
          type: 'list',
        },
      },
      {
        field: 'priority',
        group: 'ticket',
        operators: [{ title: 'Is', value: 'is' }],
        output_key: null,
        title: 'Priority',
        title_for_field: 'Priority',
        value: 'priority',
        values: {
          list: [
            { enabled: false, title: 'Low', value: 'low' },
            { enabled: true, title: 'Normal', value: 'normal' },
            { enabled: true, title: 'High', value: 'high' },
            { enabled: false, title: 'Urgent', value: 'urgent' },
          ],
          type: 'list',
        },
      },
    ],
  },
} as const

export const MacroAttachmentResponseExampleExample = {
  value: {
    macro_attachment: {
      content_type: 'image/jpeg',
      content_url: 'https://company.zendesk.com/api/v2/macros/attachments/100/content',
      created_at: '2016-08-15T16:04:06Z',
      filename: 'foobar.jpg',
      id: 100,
      size: 2532,
    },
  },
} as const

export const MacroAttachmentsResponseExampleExample = {
  value: {
    macro_attachments: [
      {
        content_type: 'image/jpeg',
        content_url: 'https://company.zendesk.com/api/v2/macros/attachments/100/content',
        created_at: '2016-08-15T16:04:06Z',
        filename: 'foobar.jpg',
        id: 100,
        size: 2532,
      },
      {
        content_type: 'image/jpeg',
        content_url: 'https://company.zendesk.com/api/v2/macros/attachments/342/content',
        created_at: '2016-08-16T12:42:25Z',
        filename: 'bazbat.jpg',
        id: 342,
        size: 5028,
      },
    ],
  },
} as const

export const MacroCategoriesResponseExampleExample = {
  value: { categories: ['FAQ', 'Triage'] },
} as const

export const MacroChangesToTicketsResponseExampleExample = {
  value: {
    result: {
      ticket: {
        assignee_id: 235323,
        comment: {
          body: 'Assigned to Agent Uno.',
          public: false,
          scoped_body: [['channel:all', 'Assigned to Agent Uno.']],
        },
        fields: [
          { id: 27642, value: '745' },
          { id: 27648, value: false },
          { id: 27650, value: null },
        ],
        group_id: 98738,
      },
    },
  },
} as const

export const MacroResponseExampleExample = {
  value: {
    macro: {
      actions: [],
      active: true,
      description: 'Sets the ticket status to `solved`',
      id: 25,
      position: 42,
      restriction: {},
      title: 'Close and Save',
    },
  },
} as const

export const MacrosResponseExampleExample = {
  value: {
    count: 2,
    macros: [
      {
        actions: [],
        active: true,
        description: 'Sets the ticket status to `solved`',
        id: 25,
        position: 42,
        restriction: {},
        title: 'Close and Save',
      },
      {
        actions: [],
        active: false,
        description: 'Adds a `priority` tag to the ticket',
        id: 26,
        restriction: {},
        title: 'Assign priority tag',
      },
    ],
    next_page: null,
    previous_page: null,
  },
} as const

export const MailRelaySmtpInboundAuthCreateExampleExample = {
  value: {
    mail_relay_smtp_inbound_auths: {
      account_id: 123,
      auth_type: 'login',
      created_at: '2026-01-15T10:30:00Z',
      domain: 'mail.example.com',
      id: '01JAVB8Q5X4M2K7N3PZ6RST9UV',
      name: 'Marketing mail',
      password: 'foobarbazbang',
      password_digest: 'foobar',
      recipient_addresses: [],
      updated_at: '2026-01-15T10:30:00Z',
    },
  },
} as const

export const MailRelaySmtpInboundAuthExampleExample = {
  value: {
    mail_relay_smtp_inbound_auths: {
      account_id: 123,
      auth_type: 'login',
      created_at: '2026-01-15T10:30:00Z',
      domain: 'mail.example.com',
      id: '01JAVB8Q5X4M2K7N3PZ6RST9UV',
      name: 'Marketing mail',
      password_digest: 'foobar',
      recipient_addresses: [
        {
          created_at: '2015-07-20T22:55:29Z',
          email: 'sales@example.zendesk.com',
          id: 33,
          updated_at: '2016-09-21T20:15:20Z',
        },
      ],
      updated_at: '2026-01-15T10:30:00Z',
    },
  },
} as const

export const MailRelaySmtpInboundAuthsListExampleExample = {
  value: {
    mail_relay_smtp_inbound_auths: [
      {
        account_id: 123,
        auth_type: 'login',
        created_at: '2026-01-15T10:30:00Z',
        domain: 'mail.example.com',
        id: '01JAVB8Q5X4M2K7N3PZ6RST9UV',
        name: 'Marketing mail',
        password_digest: 'foobar',
        recipient_addresses: [
          {
            created_at: '2015-07-20T22:55:29Z',
            email: 'sales@example.zendesk.com',
            id: 33,
            updated_at: '2016-09-21T20:15:20Z',
          },
        ],
        updated_at: '2026-01-15T10:30:00Z',
      },
    ],
  },
} as const

export const MailRelaySmtpOutboundAuthCreateExampleExample = {
  value: {
    mail_relay_smtp_outbound_auths: {
      account_id: 123,
      auth_type: 'login',
      id: '01JAVBC3Z8W6N4K2PZ7RST0UV',
      password_digest: 'foobar',
      port: 587,
      recipient_address_ids: [33],
      server: 'smtp.example.com',
      username: 'mailer',
    },
  },
} as const

export const MailRelaySmtpOutboundAuthExampleExample = {
  value: {
    mail_relay_smtp_outbound_auths: {
      account_id: 123,
      auth_type: 'login',
      id: '01JAVBC3Z8W6N4K2PZ7RST0UV',
      password_digest: 'foobar',
      port: 587,
      server: 'smtp.example.com',
      username: 'mailer',
    },
  },
} as const

export const MailRelaySmtpOutboundAuthsListExampleExample = {
  value: {
    mail_relay_smtp_outbound_auths: [
      {
        account_id: 123,
        auth_type: 'login',
        id: '01JAVBC3Z8W6N4K2PZ7RST0UV',
        password_digest: 'foobar',
        port: 587,
        server: 'smtp.example.com',
        username: 'mailer',
      },
    ],
  },
} as const

export const ManySkillBasedRoutingAttributeValuesErrorExampleExample = {
  value: {
    error: {
      message:
        'You passed an invalid value for the filter attribute. Invalid parameter: filter must be present from api/v2/routing/instance_values/show_many_agent_instance_values',
      title: 'Invalid attribute',
    },
  },
} as const

export const ManySkillBasedRoutingAttributeValuesResponseExampleExample = {
  value: {
    count: 2,
    instance_values: [
      {
        agent_id: 224,
        agent_skill_priority: 'NORMAL',
        attribute_id: '2e39fa8e-d88b-11ef-9229-e3c997c52841',
        attribute_value_id: '89137a1a-13e5-415a-8417-beb03e7c043e',
        created_at: '2025-01-23T02:24:00Z',
        id: 'f969d6c9-f3ba-4928-9046-2c006928c1b7',
        name: 'french',
        updated_at: '2025-01-23T02:24:00Z',
      },
      {
        agent_id: 225,
        agent_skill_priority: 'HIGH',
        attribute_id: '384b95cd-e59b-4dc0-9d94-a6a76d98fb3f',
        attribute_value_id: '32ae7078-b763-441d-bc2e-5a632a0283ec',
        created_at: '2025-01-23T02:24:00Z',
        id: '19ebcf64-306f-4982-b4a9-325c6d2fecfe',
        name: 'french',
        updated_at: '2025-01-23T02:24:00Z',
      },
    ],
    next_page: null,
    previous_page: null,
  },
} as const

export const MergeEndUsersRequestExampleExample = { value: { user: { id: 35436 } } } as const

export const MergeUserWithCurrentUserRequestExampleExample = {
  value: { user: { email: 'roge@example.org', password: 'foo1234' } },
} as const

export const MergeUserWithCurrentUserResponseExampleExample = {
  value: { user: { id: 9873843, name: 'Roger Wilco' } },
} as const

export const MobileAccountLookupResponseExampleExample = {
  value: {
    lookup: {
      active_products: ['support'],
      agent_logins: [
        { service: 'zendesk', url: 'https://example.zendesk.com/access/oauth_mobile' },
        {
          service: 'google',
          url: 'https://example.zendesk.com/access/google',
          zendesk_url: 'https://example.zendesk.com/auth/api/mobile/login/google',
        },
      ],
      name: 'Example Ltd.',
      subdomain: 'example',
      url: 'https://example.zendesk.com',
    },
  },
} as const

export const MobileCommentsResponseExampleExample = {
  value: {
    comments: [
      {
        attachments: [],
        author_id: 1,
        body: 'Thanks for your help!',
        created_at: '2009-07-20T22:55:29Z',
        html_body: '<p>Thanks for your help!</p>',
        id: 1274,
        plain_body: 'Thanks for your help!',
        public: true,
        request_id: 'UHF0CU0VsnnY3bR9jDSC1We1w',
        type: 'Comment',
        url: 'https://company.zendesk.com/api/mobile/requests/UHF0CU0VsnnY3bR9jDSC1We1w/comments/1274.json',
      },
    ],
    count: 1,
    next_page: null,
    previous_page: null,
  },
} as const

export const MobileGroupsResponseExampleExample = {
  value: {
    count: 1,
    groups: [
      {
        agents: [
          {
            default_membership: true,
            email: 'agent@company.com',
            id: 11,
            name: 'Agent Extraordinaire',
            photo: null,
            role: 'agent',
          },
          {
            default_membership: false,
            email: 'sally@company.com',
            id: 21,
            name: 'Sally Agent',
            photo: 'https://example.zendesk.com/system/photos/0000/0026/headshot.jpg',
            role: 'agent',
          },
        ],
        deleted: false,
        description: 'Support description',
        id: 11,
        name: 'Support',
      },
    ],
    next_page: null,
    previous_page: null,
  },
} as const

export const MobileRequestCreateRequestExampleExample = {
  value: {
    request: { comment: { body: 'My printer is on fire!' }, subject: 'Help!', tags: ['mobile'] },
  },
} as const

export const MobileRequestResponseExampleExample = {
  value: {
    request: {
      assignee_id: 72983,
      can_be_solved_by_me: true,
      collaborator_ids: [],
      comment_count: 2,
      created_at: '2009-07-20T22:55:29Z',
      csat: null,
      custom_fields: [],
      description: 'The fire is very colorful.',
      due_at: null,
      email_cc_ids: [],
      fields: [],
      followup_source_id: null,
      group_id: 8665,
      id: 'UHF0CU0VsnnY3bR9jDSC1We1w',
      is_public: true,
      last_commenting_agents_ids: [],
      organization_id: 509974,
      priority: 'normal',
      recipient: 'support@company.zendesk.com',
      requester_id: 1462,
      status: 'open',
      subject: 'Help, my printer is on fire!',
      ticket_form_id: 2,
      type: 'problem',
      updated_at: '2011-05-05T10:38:52Z',
      url: 'https://company.zendesk.com/api/mobile/requests/UHF0CU0VsnnY3bR9jDSC1We1w.json',
      via: { channel: 'mobile_sdk', source: { from: {}, rel: 'mobile_sdk', to: {} } },
    },
  },
} as const

export const MobileRequestsResponseExampleExample = {
  value: {
    count: 1,
    next_page: null,
    previous_page: null,
    requests: [
      {
        assignee_id: 72983,
        can_be_solved_by_me: true,
        collaborator_ids: [],
        comment_count: 2,
        created_at: '2009-07-20T22:55:29Z',
        csat: null,
        custom_fields: [],
        description: 'The fire is very colorful.',
        due_at: null,
        email_cc_ids: [],
        fields: [],
        followup_source_id: null,
        group_id: 8665,
        id: 'UHF0CU0VsnnY3bR9jDSC1We1w',
        is_public: true,
        last_commenting_agents_ids: [],
        organization_id: 509974,
        priority: 'normal',
        recipient: 'support@company.zendesk.com',
        requester_id: 1462,
        status: 'open',
        subject: 'Help, my printer is on fire!',
        ticket_form_id: 2,
        type: 'problem',
        updated_at: '2011-05-05T10:38:52Z',
        url: 'https://company.zendesk.com/api/mobile/requests/UHF0CU0VsnnY3bR9jDSC1We1w.json',
        via: { channel: 'mobile_sdk', source: { from: {}, rel: 'mobile_sdk', to: {} } },
      },
    ],
  },
} as const

export const MobileSdkSettingsResponseExampleExample = {
  value: {
    sdk: {
      authentication: 'jwt',
      blips: {
        collect_only_required_data: false,
        permissions: { behavioural: true, pathfinder: true, required: true },
      },
      brand_id: 2,
      contact_us: { tags: [] },
      conversations: { enabled: false },
      help_center: { enabled: true, help_center_article_voting_enabled: false, locale: 'en-us' },
      identifier: 'c06c0b5a10621911b4ce7930510cb3b84e165ccb8e99c65f',
      rma: {
        android_store_url: null,
        delay: 3,
        duration: 50,
        enabled: true,
        ios_store_url: 'https://itunes.apple.com/us/app/zendesk/id368796007?mt=8',
        tags: [],
        visits: 14,
      },
      ticket_forms: { available: false },
      updated_at: '2014-09-11T14:49:49Z',
    },
  },
} as const

export const MobileUserResponseExampleExample = {
  value: {
    user: {
      tags: ['foo', 'bar'],
      user_fields: {
        user_checkbox_field: false,
        user_decimal_field: 1,
        user_integer_field: 1,
        user_text_field: 'bar',
      },
    },
  },
} as const

export const MobileUserTagsRequestExampleExample = { value: { tags: ['foo', 'bar'] } } as const

export const MostUsedMacrosResponseExampleExample = {
  value: {
    most_used_macros: [
      {
        active: true,
        availability_type: 'everyone',
        created_at: '2019-09-16T02:17:38Z',
        description: 'Sets the ticket status to solved',
        id: 25,
        position: 42,
        raw_title: 'Close and Save',
        title: 'Close and Save',
        updated_at: '2019-09-16T02:17:38Z',
      },
      {
        active: false,
        availability_type: 'everyone',
        created_at: '2019-09-16T02:17:38Z',
        description: 'Adds a priority tag to the ticket',
        id: 26,
        position: 43,
        raw_title: '{{dc.assign_priority_tag}}',
        title: 'Assign priority tag',
        updated_at: '2019-09-16T02:17:38Z',
      },
    ],
  },
} as const

export const OAuthClientCimdLookupResponseExampleExample = {
  value: {
    cimd: {
      client_id: 'https://client.example.com/.well-known/oauth-client',
      client_name: 'Example Client',
      redirect_uris: ['https://client.example.com/callback'],
      scope: 'read write',
      token_endpoint_auth_method: 'none',
    },
  },
} as const

export const OAuthClientResponseExampleExample = {
  value: {
    client: {
      company: 'Zendesk',
      created_at: '2009-05-13T00:07:08Z',
      description: 'Zendesk Test Client',
      id: 223443,
      identifier: 'test_client',
      name: 'Test Client',
      redirect_uri: ['https://example.com/callback'],
      secret: 'af3t24tfj34h43s...',
      updated_at: '2011-07-22T00:11:12Z',
      url: 'https://example.zendesk.com/api/v2/clients/223443',
      user_id: 29,
    },
  },
} as const

export const OAuthClientUpdateResponseExampleExample = {
  value: {
    client: {
      company: 'Zendesk',
      created_at: '2009-05-13T00:07:08Z',
      description: 'Zendesk Test Client',
      id: 223443,
      identifier: 'test_client',
      name: 'My New OAuth2 Client',
      redirect_uri: ['https://example.com/callback'],
      secret: 'af3t24tfj34h43s...',
      updated_at: '2011-07-22T00:11:12Z',
      url: 'https://example.zendesk.com/api/v2/clients/223443',
      user_id: 29,
    },
  },
} as const

export const OAuthClientsResponseExampleExample = {
  value: {
    clients: [
      {
        company: 'Zendesk',
        created_at: '2009-05-13T00:07:08Z',
        description: 'Zendesk Test Client',
        id: 223443,
        identifier: 'test_client',
        name: 'Stats Widget',
        redirect_uri: ['https://example.com/callback'],
        secret: 'af3t24tfj34h43s...',
        updated_at: '2011-07-22T00:11:12Z',
        url: 'https://example.zendesk.com/api/v2/clients/223443',
        user_id: 29,
      },
      {
        company: 'Zendesk',
        created_at: '2009-05-13T00:07:08Z',
        description: 'Zendesk Mobile Client',
        id: 8678530,
        identifier: 'mobile_client',
        name: 'Zendesk Mobile',
        redirect_uri: ['https://example.com/callback'],
        secret: 'af3t24tfj34h43s...',
        updated_at: '2011-07-22T00:11:12Z',
        url: 'https://example.zendesk.com/api/v2/clients/8678530',
        user_id: 29,
      },
    ],
  },
} as const

export const OAuthDeviceAuthorizationResponseExampleExample = {
  value: {
    device_code: '1c73ef0ff5fb9eaf7826378c275c3bcd5b6178b5ce40667469d0ca73f8f5c515',
    expires_in: 300,
    interval: 5,
    user_code: 'DPKV-TJBF',
    verification_uri: 'https://example.zendesk.com/oauth/device',
    verification_uri_complete: 'https://example.zendesk.com/oauth/device?user_code=DPKV-TJBF',
  },
} as const

export const OAuthTokenForGrantTypesResponseExampleExample = {
  value: {
    access_token: 'gErypPlm4dOVgGRvA1ZzMH5MQ3nLo8bo',
    scope: 'organizations:write read',
    token_type: 'bearer',
  },
} as const

export const OAuthTokenResponseExampleExample = {
  value: {
    token: {
      client_id: 1234,
      created_at: '2009-05-13T00:07:08Z',
      expires_at: '2011-07-22T00:11:12Z',
      id: 223443,
      refresh_token: 'af3t24tfj34h43s...',
      scopes: ['read', 'write'],
      token: 'af3345kdj3',
      url: 'https://example.zendesk.com/api/v2/tokens/223443',
      used_at: '2010-01-22T00:11:12Z',
      user_id: 29,
    },
  },
} as const

export const OAuthTokensDeleteManyRequestExampleExample = {
  value: { token_ids: [1234, 5678] },
} as const

export const OAuthTokensResponseExampleExample = {
  value: {
    tokens: [
      {
        client_id: 41,
        created_at: '2009-05-13T00:07:08Z',
        expires_at: '2011-07-22T00:11:12Z',
        id: 223443,
        refresh_token: 'af3t24tfj34h43s...',
        scopes: ['read'],
        token: 'af3345kdj3',
        url: 'https://example.zendesk.com/api/v2/tokens/223443',
        used_at: '2010-01-22T00:11:12Z',
        user_id: 29,
      },
      {
        client_id: 41,
        created_at: '2009-05-13T00:07:08Z',
        expires_at: '2011-07-22T00:11:12Z',
        id: 8678530,
        refresh_token: 'af3t24tfj34h43s...',
        scopes: ['read'],
        token: '34hjgkjas4',
        url: 'https://example.zendesk.com/api/v2/tokens/8678530',
        used_at: '2010-01-22T00:11:12Z',
        user_id: 29,
      },
    ],
  },
} as const

export const ObjectTriggerBulkUpdateRequestExampleExample = {
  value: {
    triggers: [
      { id: 25, position: 1 },
      { active: false, id: 26 },
    ],
  },
} as const

export const ObjectTriggerDefinitionResponseExampleExample = {
  value: {
    definitions: {
      actions: [
        {
          group: 'custom_object',
          nullable: true,
          repeatable: false,
          subject: 'custom_object.order.custom_fields.due',
          title: 'due',
          type: 'date',
          values: [
            {
              enabled: true,
              format: 'date',
              title: 'Set to a specific date',
              value: 'specific_date',
            },
            {
              enabled: true,
              format: 'text',
              title: 'Set to a number of days from now',
              value: 'days_from_now',
            },
          ],
        },
        {
          group: 'custom_object',
          nullable: true,
          repeatable: false,
          subject: 'custom_object.order.custom_fields.fulfilled',
          title: 'Fulfilled',
          type: 'list',
          values: [
            { enabled: true, title: 'Checked', value: 'true' },
            { enabled: true, title: 'Unchecked', value: 'false' },
          ],
        },
        {
          group: 'custom_object',
          nullable: true,
          repeatable: false,
          subject: 'custom_object.order.custom_fields.heat',
          title: 'heat',
          type: 'text',
        },
        {
          group: 'custom_object',
          nullable: true,
          repeatable: false,
          subject: 'custom_object.order.custom_fields.miles',
          title: 'miles',
          type: 'text',
        },
      ],
      conditions_all: [
        {
          group: 'custom_object',
          nullable: false,
          operators: [{ terminal: false, title: 'Is', value: 'is' }],
          repeatable: false,
          subject: 'update_type',
          title: 'Order',
          type: 'list',
          values: [
            { enabled: true, title: 'Created', value: 'Create' },
            { enabled: true, title: 'Updated', value: 'Change' },
          ],
        },
        {
          group: 'custom_object',
          nullable: false,
          operators: [
            { format: 'date', terminal: false, title: 'Is', value: 'is' },
            { format: 'date', terminal: false, title: 'Is not', value: 'is_not' },
            { format: 'date', terminal: true, title: 'Present', value: 'present' },
            { format: 'date', terminal: true, title: 'Not present', value: 'not_present' },
            { format: 'date', terminal: false, title: 'Before', value: 'less_than' },
            { format: 'date', terminal: false, title: 'Before or on', value: 'less_than_equal' },
            { format: 'date', terminal: false, title: 'After', value: 'greater_than' },
            { format: 'date', terminal: false, title: 'After or on', value: 'greater_than_equal' },
            {
              format: 'integer',
              terminal: false,
              title: 'Is within the previous',
              value: 'within_previous_n_days',
            },
            {
              format: 'integer',
              terminal: false,
              title: 'Is within the next',
              value: 'within_next_n_days',
            },
          ],
          repeatable: false,
          subject: 'custom_object.order.custom_fields.due',
          title: 'due',
          type: 'date',
        },
        {
          group: 'custom_object',
          nullable: true,
          operators: [{ terminal: false, title: 'Is', value: 'is' }],
          repeatable: false,
          subject: 'custom_object.order.custom_fields.fulfilled',
          title: 'Fulfilled',
          type: 'list',
          values: [
            { enabled: true, title: 'Checked', value: 'true' },
            { enabled: true, title: 'Unchecked', value: 'false' },
          ],
        },
        {
          group: 'custom_object',
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Is not', value: 'is_not' },
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
            {
              terminal: false,
              title: 'Contains at least one of the following words',
              value: 'includes_words',
            },
            {
              terminal: false,
              title: 'Contains none of the following words',
              value: 'not_includes_words',
            },
            { terminal: false, title: 'Contains the following string', value: 'includes_string' },
            {
              terminal: false,
              title: 'Does not contain the following string',
              value: 'not_includes_string',
            },
          ],
          repeatable: false,
          subject: 'custom_object.order.custom_fields.heat',
          title: 'heat',
          type: 'text',
        },
        {
          group: 'custom_object',
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Less than', value: 'less_than' },
            { terminal: false, title: 'Less than or equal to', value: 'less_than_equal' },
            { terminal: false, title: 'Greater than', value: 'greater_than' },
            { terminal: false, title: 'Greater than or equal to', value: 'greater_than_equal' },
            { terminal: false, title: 'Is not', value: 'is_not' },
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
          ],
          repeatable: false,
          subject: 'custom_object.order.custom_fields.miles',
          title: 'miles',
          type: 'text',
        },
      ],
      conditions_any: [
        {
          group: 'custom_object',
          nullable: false,
          operators: [{ terminal: false, title: 'Is', value: 'is' }],
          repeatable: false,
          subject: 'update_type',
          title: 'Order',
          type: 'list',
          values: [
            { enabled: true, title: 'Created', value: 'Create' },
            { enabled: true, title: 'Updated', value: 'Change' },
          ],
        },
        {
          group: 'custom_object',
          nullable: false,
          operators: [
            { format: 'date', terminal: false, title: 'Is', value: 'is' },
            { format: 'date', terminal: false, title: 'Is not', value: 'is_not' },
            { format: 'date', terminal: true, title: 'Present', value: 'present' },
            { format: 'date', terminal: true, title: 'Not present', value: 'not_present' },
            { format: 'date', terminal: false, title: 'Before', value: 'less_than' },
            { format: 'date', terminal: false, title: 'Before or on', value: 'less_than_equal' },
            { format: 'date', terminal: false, title: 'After', value: 'greater_than' },
            { format: 'date', terminal: false, title: 'After or on', value: 'greater_than_equal' },
            {
              format: 'integer',
              terminal: false,
              title: 'Is within the previous',
              value: 'within_previous_n_days',
            },
            {
              format: 'integer',
              terminal: false,
              title: 'Is within the next',
              value: 'within_next_n_days',
            },
          ],
          repeatable: false,
          subject: 'custom_object.order.custom_fields.due',
          title: 'due',
          type: 'date',
        },
        {
          group: 'custom_object',
          nullable: true,
          operators: [{ terminal: false, title: 'Is', value: 'is' }],
          repeatable: false,
          subject: 'custom_object.order.custom_fields.fulfilled',
          title: 'Fulfilled',
          type: 'list',
          values: [
            { enabled: true, title: 'Checked', value: 'true' },
            { enabled: true, title: 'Unchecked', value: 'false' },
          ],
        },
        {
          group: 'custom_object',
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Is not', value: 'is_not' },
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
            {
              terminal: false,
              title: 'Contains at least one of the following words',
              value: 'includes_words',
            },
            {
              terminal: false,
              title: 'Contains none of the following words',
              value: 'not_includes_words',
            },
            { terminal: false, title: 'Contains the following string', value: 'includes_string' },
            {
              terminal: false,
              title: 'Does not contain the following string',
              value: 'not_includes_string',
            },
          ],
          repeatable: false,
          subject: 'custom_object.order.custom_fields.heat',
          title: 'heat',
          type: 'text',
        },
        {
          group: 'custom_object',
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Less than', value: 'less_than' },
            { terminal: false, title: 'Less than or equal to', value: 'less_than_equal' },
            { terminal: false, title: 'Greater than', value: 'greater_than' },
            { terminal: false, title: 'Greater than or equal to', value: 'greater_than_equal' },
            { terminal: false, title: 'Is not', value: 'is_not' },
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
          ],
          repeatable: false,
          subject: 'custom_object.order.custom_fields.miles',
          title: 'miles',
          type: 'text',
        },
      ],
    },
  },
} as const

export const ObjectTriggerRequestExampleExample = {
  value: {
    trigger: {
      actions: [{ field: 'custom_object.order.custom_fields.miles', value: '100' }],
      conditions: {
        all: [],
        any: [{ field: 'custom_object.order.custom_fields.heat', operator: 'not_present' }],
      },
      title: 'active test order trigger with any conditions',
    },
  },
} as const

export const ObjectTriggerResponseExampleExample = {
  value: {
    trigger: {
      actions: [{ field: 'custom_object.order.custom_fields.miles', value: '100' }],
      active: true,
      conditions: {
        all: [],
        any: [{ field: 'custom_object.order.custom_fields.heat', operator: 'not_present' }],
      },
      created_at: '2024-07-08T22:34:49Z',
      description: '',
      id: 27,
      position: 3,
      raw_title: 'active test order trigger with any conditions',
      title: 'active test order trigger with any conditions',
      updated_at: '2024-07-08T22:34:49Z',
      url: 'http://{subdomain}.zendesk.com/api/v2/custom_objects/order/triggers/27',
    },
  },
} as const

export const ObjectTriggerUpdateRequestExampleExample = {
  value: { trigger: { active: true } },
} as const

export const ObjectTriggersActiveResponseExampleExample = {
  value: {
    count: 1,
    next_page: null,
    previous_page: null,
    triggers: [
      {
        actions: [],
        active: true,
        conditions: {},
        created_at: '2024-06-27T16:51:54Z',
        description: 'A trigger for custom object of type = order',
        id: 25,
        position: 1,
        raw_title: 'Order object trigger',
        title: 'Order object trigger',
        updated_at: '2024-06-27T16:51:54Z',
        url: 'http://{subdomain}.zendesk.com/api/v2/custom_objects/order/triggers/25',
      },
    ],
  },
} as const

export const ObjectTriggersResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    triggers: [
      {
        actions: [],
        active: true,
        conditions: {},
        created_at: '2024-06-27T16:51:54Z',
        description: 'A trigger for custom object of type = order',
        id: 25,
        position: 1,
        raw_title: 'Order object trigger',
        title: 'Order object trigger',
        updated_at: '2024-06-27T16:51:54Z',
        url: 'http://{subdomain}.zendesk.com/api/v2/custom_objects/order/triggers/25',
      },
      {
        actions: [],
        active: false,
        conditions: {
          all: [{ field: 'custom_object.order.custom_fields.heat', operator: 'not_present' }],
          any: [],
        },
        created_at: '2024-07-08T20:44:32Z',
        description: "Check order's heat and set field as needed",
        id: 26,
        position: 2,
        raw_title: 'Set order miles when heat not present',
        title: 'Set order miles when heat not present',
        updated_at: '2024-07-08T20:44:32Z',
        url: 'http://{subdomain}.zendesk.com/api/v2/custom_objects/order/triggers/26',
      },
    ],
  },
} as const

export const ObjectTriggersSearchResponseExampleExample = {
  value: {
    count: 1,
    next_page: null,
    previous_page: null,
    triggers: [
      {
        actions: [{ field: 'custom_object.order.custom_fields.miles', value: '100' }],
        active: true,
        conditions: {
          all: [{ field: 'custom_object.order.custom_fields.heat', operator: 'is', value: '1' }],
          any: [],
        },
        created_at: '2024-07-09T21:29:59Z',
        description: '',
        id: 28,
        position: 1,
        raw_title: 'Testing CO trigger with tagger field condition',
        title: 'Testing CO trigger with tagger field condition',
        updated_at: '2024-07-09T21:29:59Z',
        url: 'http://{subdomain}.zendesk.com/api/v2/custom_objects/order/triggers/28',
      },
    ],
  },
} as const

export const OrganizationBatchUpdateRequestExampleExample = {
  value: {
    organizations: [
      { id: '1', notes: 'Something interesting' },
      { external_id: '2', notes: 'Something even more interesting' },
    ],
  },
} as const

export const OrganizationBulkUpdateRequestExampleExample = {
  value: { organization: { notes: 'Something interesting' } },
} as const

export const OrganizationFieldCreateResponseExampleExample = {
  value: {
    organization_field: {
      active: true,
      created_at: '2013-02-27T20:35:55Z',
      description: 'This field describes the support plan this organization has',
      id: 75,
      key: 'support_description',
      position: 0,
      raw_description: 'This field describes the support plan this organization has',
      raw_title: 'Support description',
      regexp_for_validation: null,
      title: 'Support description',
      type: 'text',
      updated_at: '2013-02-27T20:35:55Z',
      url: 'https://company.zendesk.com/api/v2/organization_fields/75',
    },
  },
} as const

export const OrganizationFieldRequestExampleExample = {
  value: {
    organization_field: {
      active: true,
      description: 'This field describes the support plan this organization has',
      key: 'support_description',
      position: 0,
      title: 'Support description',
      type: 'text',
    },
  },
} as const

export const OrganizationFieldResponseExampleExample = {
  value: {
    organization_field: {
      active: true,
      created_at: '2012-10-16T16:04:06Z',
      description: 'Description of Custom Field',
      id: 7,
      key: 'custom_field_1',
      position: 9999,
      raw_description: '{{dc.my_description}}',
      raw_title: 'Custom Field 1',
      regexp_for_validation: null,
      title: 'Custom Field 1',
      type: 'text',
      updated_at: '2012-10-16T16:04:06Z',
      url: 'https://company.zendesk.com/api/v2/organization_fields/7',
    },
  },
} as const

export const OrganizationFieldUpdateRequestExampleExample = {
  value: { organization_field: { title: 'Support description' } },
} as const

export const OrganizationFieldUpdateResponseExampleExample = {
  value: {
    organization_field: {
      active: true,
      created_at: '2013-02-27T20:35:55Z',
      description: 'This field describes the support plan this organization has',
      id: 75,
      key: 'support_description',
      position: 0,
      raw_description: 'This field describes the support plan this organization has',
      raw_title: 'Support description',
      regexp_for_validation: null,
      title: 'Support description',
      type: 'text',
      updated_at: '2013-02-27T20:35:55Z',
      url: 'https://company.zendesk.com/api/v2/organization_fields/75',
    },
  },
} as const

export const OrganizationFieldsReorderRequestExampleExample = {
  value: { organization_field_ids: [3, 4] },
} as const

export const OrganizationFieldsResponseExampleExample = {
  value: {
    count: 1,
    next_page: null,
    organization_fields: [
      {
        active: true,
        created_at: '2012-10-16T16:04:06Z',
        description: 'Description of Custom Field',
        id: 7,
        key: 'custom_field_1',
        position: 9999,
        raw_description: '{{dc.my_description}}',
        raw_title: 'Custom Field 1',
        regexp_for_validation: null,
        title: 'Custom Field 1',
        type: 'text',
        updated_at: '2012-10-16T16:04:06Z',
        url: 'https://company.zendesk.com/api/v2/organization_fields/7',
      },
    ],
    previous_page: null,
  },
} as const

export const OrganizationMembershipCreateManyRequestExampleExample = {
  value: {
    organization_memberships: [
      { organization_id: 88, user_id: 72 },
      { organization_id: 88, user_id: 27 },
    ],
  },
} as const

export const OrganizationMembershipCreateManyResponseExampleExample = {
  value: {
    job_status: {
      id: '8b726e606741012ffc2d782bcb7848fe',
      message: 'Completed at Fri Apr 13 02:51:53 +0000 2012',
      progress: 2,
      results: [{ action: 'create', id: 380, status: 'Created', success: true }],
      status: 'completed',
      total: 2,
      url: 'https://company.zendesk.com/api/v2/job_statuses/8b726e606741012ffc2d782bcb7848fe',
    },
  },
} as const

export const OrganizationMembershipCreateRequestExampleExample = {
  value: { organization_membership: { organization_id: 88, user_id: 72 } },
} as const

export const OrganizationMembershipCreateResponseExampleExample = {
  value: {
    organization_membership: {
      created_at: '2012-04-03T12:34:01Z',
      default: true,
      id: 461,
      organization_id: 88,
      updated_at: '2012-04-03T12:34:01Z',
      user_id: 72,
    },
  },
} as const

export const OrganizationMembershipResponseExampleExample = {
  value: {
    organization_membership: {
      created_at: '2009-05-13T00:07:08Z',
      default: true,
      id: 4,
      organization_id: 12,
      updated_at: '2011-07-22T00:11:12Z',
      user_id: 29,
    },
  },
} as const

export const OrganizationMembershipsResponseExampleExample = {
  value: {
    organization_memberships: [
      {
        created_at: '2009-05-13T00:07:08Z',
        default: true,
        id: 4,
        organization_id: 12,
        organization_name: 'first organization',
        updated_at: '2011-07-22T00:11:12Z',
        user_id: 29,
        view_tickets: true,
      },
      {
        created_at: '2012-03-13T22:01:32Z',
        default: null,
        id: 49,
        organization_id: 3,
        organization_name: 'second organization',
        updated_at: '2012-03-13T22:01:32Z',
        user_id: 155,
        view_tickets: true,
      },
    ],
  },
} as const

export const OrganizationMergeListResponseExampleExample = {
  value: {
    organization_merges: [
      {
        id: '01HPZM6206BF4G63783E5349AD',
        loser_id: 123,
        status: 'complete',
        url: 'https://company.zendesk.com/api/v2/organization_merges/01HPZM6206BF4G63783E5349AD',
        winner_id: 456,
      },
    ],
  },
} as const

export const OrganizationMergeRequestExampleExample = {
  value: { organization_merge: { winner_id: 54321 } },
} as const

export const OrganizationMergeResponseExampleExample = {
  value: {
    organization_merge: {
      id: '01HPZM6206BF4G63783E5349AD',
      loser_id: 123,
      status: 'new',
      url: 'https://company.zendesk.com/api/v2/organization_merges/01HPZM6206BF4G63783E5349AD',
      winner_id: 456,
    },
  },
} as const

export const OrganizationResponseExampleExample = {
  value: {
    organization: {
      created_at: '2018-11-14T00:14:52Z',
      details: 'caterpillar =)',
      domain_names: ['remain.com'],
      external_id: null,
      group_id: 1835962,
      id: 4112492,
      name: 'Groablet Enterprises',
      notes: 'donkey',
      organization_fields: {
        datepudding: '2018-11-04T00:00:00+00:00',
        org_field_1: 'happy happy',
        org_field_2: 'teapot_kettle',
      },
      shared_comments: false,
      shared_tickets: false,
      tags: ['smiley', 'teapot_kettle'],
      updated_at: '2018-11-14T00:54:22Z',
      url: 'https://example.zendesk.com/api/v2/organizations/4112492',
    },
  },
} as const

export const OrganizationSubscriptionCreateRequestExampleExample = {
  value: { organization_subscription: { organization_id: 32, user_id: 482 } },
} as const

export const OrganizationSubscriptionResponseExampleExample = {
  value: {
    organization_subscription: {
      created_at: '2009-07-20T22:55:29Z',
      id: 1234,
      organization_id: 32,
      user_id: 482,
    },
  },
} as const

export const OrganizationSubscriptionsResponseExampleExample = {
  value: {
    organization_subscriptions: [
      { created_at: '2009-07-20T22:55:29Z', id: 1234, organization_id: 32, user_id: 482 },
      { created_at: '2011-08-22T21:12:09Z', id: 43681, organization_id: 334, user_id: 49471 },
    ],
  },
} as const

export const OrganizationsRelatedResponseExample = {
  value: { organization_related: { tickets_count: 12, users_count: 4 } },
} as const

export const OrganizationsResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    organizations: [
      {
        created_at: '2018-11-14T00:14:52Z',
        details: 'caterpillar =)',
        domain_names: ['remain.com'],
        external_id: 'ABC198',
        group_id: 1835962,
        id: 4112492,
        name: 'Groablet Enterprises',
        notes: 'donkey',
        organization_fields: {
          datepudding: '2018-11-04T00:00:00+00:00',
          org_field_1: 'happy happy',
          org_field_2: 'teapot_kettle',
        },
        shared_comments: false,
        shared_tickets: false,
        tags: ['smiley', 'teapot_kettle'],
        updated_at: '2018-11-14T00:54:22Z',
        url: 'https://example.zendesk.com/api/v2/organizations/4112492',
      },
      {
        created_at: '2017-08-14T20:13:52Z',
        details: 'test',
        domain_names: ['test.com'],
        external_id: 'TTV273',
        group_id: null,
        id: 1873,
        name: 'Willy Wonkas Chocolate Factory',
        notes: '',
        organization_fields: {
          datepudding: '2018-11-02T00:00:00+00:00',
          org_field_1: 'malarky',
          org_field_2: 'teapot_kettle',
        },
        shared_comments: false,
        shared_tickets: false,
        tags: ['teapot_kettle'],
        updated_at: '2019-05-16T01:27:46Z',
        url: 'https://example.zendesk.com.com/api/v2/organizations/1873',
      },
    ],
    previous_page: null,
  },
} as const

export const OtpSettingResponseExampleExample = {
  value: {
    one_time_password: {
      configured: true,
      enforced: true,
      phone: '+18917389123',
      tfa_configured: true,
      time_based: true,
      url: 'https://example.zendesk.com/auth/api/one_time_password',
    },
  },
} as const

export const OtpSettingV2ErrorResponseExampleExample = {
  value: {
    description: 'Record validation errors',
    details: {
      confirmation: [{ description: 'Confirmation code: is invalid', error: 'InvalidValue' }],
    },
    error: 'RecordInvalid',
  },
} as const

export const OtpSettingV2GetResponseExampleExample = {
  value: {
    one_time_password: {
      configured: true,
      email: null,
      enforced: false,
      method_disallowed: false,
      phone: null,
      primary_email: false,
      tfa_configured: true,
      time_based: true,
      url: 'https://example.zendesk.com/auth/api/one_time_password.json',
    },
  },
} as const

export const OtpSettingV2UpdateRequestExampleExample = {
  value: { one_time_password: { force: true, time_based: true } },
} as const

export const OtpSettingV2UpdateResponseExampleExample = {
  value: {
    one_time_password: {
      configured: false,
      email: null,
      enforced: false,
      method_disallowed: false,
      phone: null,
      primary_email: false,
      provisioning_url:
        'otpauth://totp/example.zendesk.com:user@example.com?secret=JBSWY3DPEHPK3PXP&issuer=example.zendesk.com',
      secret_key: 'JBSWY3DPEHPK3PXP',
      tfa_configured: false,
      time_based: true,
      url: 'https://example.zendesk.com/auth/api/one_time_password.json',
    },
  },
} as const

export const ParentTicketTasksResponseExampleExample = {
  value: {
    parent_ticket_tasks: [
      {
        parent_ticket_id: 123456,
        private: false,
        status: 'Open',
        task_items: [
          {
            description: 'Create the employee hardware request',
            name: 'Provision laptop',
            task_item_id: '01KH2TPNQR5WB7MV9XEJD0FZHS',
          },
        ],
      },
    ],
  },
} as const

export const PermanentlyDeleteTicketJobStatusResponseExampleExample = {
  value: {
    job_status: {
      id: '82de0b044094f0c67893ac9fe64f1a99',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: null,
      url: 'https://example.zendesk.com/api/v2/job_statuses/82de0b0467893ac9fe64f1a99',
    },
  },
} as const

export const PermissionPoliciesResponseExampleExample = {
  value: {
    policies: [
      {
        id: 'custom-role-6678128886399',
        records: {
          create: { allowed: false, rule_id: null },
          delete: { allowed: true, rule_id: 6862342718335 },
          read: { allowed: true, rule_id: 6862342718335 },
          update: { allowed: true, rule_id: 6862342718335 },
        },
        role_name: 'Custom Role',
      },
      {
        id: 'end-user',
        records: {
          create: { allowed: true, rule_id: null },
          delete: { allowed: false, rule_id: null },
          read: { allowed: true, rule_id: null },
          update: { allowed: false, rule_id: null },
        },
        role_name: 'End User',
      },
      {
        id: 'anonymous',
        records: {
          create: { allowed: false, rule_id: null },
          delete: { allowed: false, rule_id: null },
          read: { allowed: true, rule_id: null },
          update: { allowed: false, rule_id: null },
        },
      },
    ],
  },
} as const

export const PermissionPolicyResponseExampleExample = {
  value: {
    policy: {
      id: 'custom-role-6678128886399',
      records: {
        create: { allowed: false, rule_id: null },
        delete: { allowed: false, rule_id: null },
        read: { allowed: true, rule_id: 6862342718335 },
        update: { allowed: true, rule_id: 6862342718335 },
      },
      role_name: 'Custom Role',
    },
  },
} as const

export const PermissionPolicyUpdateRequestExampleExample = {
  value: {
    policy: {
      records: {
        create: { allowed: false, rule_id: null },
        delete: { allowed: false, rule_id: null },
        read: { allowed: true, rule_id: 6862342718335 },
        update: { allowed: true, rule_id: 6862342718335 },
      },
    },
  },
} as const

export const PushNotificationDevicesRequestExampleExample = {
  value: { push_notification_devices: ['token1', 'token2'] },
} as const

export const QueueCreateResponseExampleExample = {
  value: {
    queue: {
      created_at: '2023-11-27T09:03:59Z',
      definition: { all: [{ field: 'priority', operator: 'is', value: 'urgent' }], any: [] },
      description: 'Queue description',
      id: '01HG80ATNNZK1N7XRFVKX48XD6',
      name: 'New queue with valid definition',
      order: 1,
      primary_groups: {
        count: 2,
        groups: [
          { id: 6784729637757, name: 'EW' },
          { id: 5399674286077, name: 'test' },
        ],
      },
      priority: 1,
      secondary_groups: { count: 0, groups: [] },
      updated_at: '2023-11-27T09:03:59Z',
      url: 'https://company.zendesk.com/api/v2/queues/01HG80ATNNZK1N7XRFVKX48XD6',
    },
  },
} as const

export const QueueRequestExampleExample = {
  value: {
    queue: {
      definition: {
        all: [{ field: 'priority', operator: 'is', value: 'urgent' }],
        any: [{ field: 'priority', operator: 'is', value: 'normal' }],
      },
      description: 'Queue description',
      name: 'New queue',
      primary_groups_id: [1100002759994],
      priority: 10,
      secondary_groups_id: [4398063790591],
    },
  },
} as const

export const QueueResponseExampleExample = {
  value: {
    queue: {
      created_at: '2023-11-27T09:03:59Z',
      definition: { all: [{ field: 'priority', operator: 'is', value: 'urgent' }], any: [] },
      description: 'Queue description',
      id: '01HG80ATNNZK1N7XRFVKX48XD6',
      name: 'New queue with valid definition',
      order: 1,
      primary_groups: {
        count: 2,
        groups: [
          { id: 6784729637757, name: 'EW' },
          { id: 5399674286077, name: 'test' },
        ],
      },
      priority: 1,
      secondary_groups: { count: 0, groups: [] },
      updated_at: '2023-11-27T09:03:59Z',
      url: 'https://company.zendesk.com/api/v2/queues/01HG80ATNNZK1N7XRFVKX48XD6',
    },
  },
} as const

export const QueueUpdateRequestExampleExample = {
  value: {
    queue: {
      definition: {
        all: [{ field: 'priority', operator: 'is', value: 'urgent' }],
        any: [{ field: 'priority', operator: 'is', value: 'normal' }],
      },
      description: 'Queue description 2',
      name: 'New queue 2',
      primary_groups_id: [1100002759994],
      priority: 10,
      secondary_groups_id: [4398063790591],
    },
  },
} as const

export const QueuesReorderRequestExampleExample = {
  value: { queue_ids: ['01HE5HE5RCZMCEVAVV60VTHA2G', '01HE5HHPM1RETPV4N0H3178P0N'] },
} as const

export const QueuesResponseExampleExample = {
  value: {
    queues: [
      {
        created_at: '2023-11-27T09:03:59Z',
        definition: { all: [{ field: 'priority', operator: 'is', value: 'urgent' }], any: [] },
        description: 'Queue description',
        id: '01HG80ATNNZK1N7XRFVKX48XD6',
        name: 'New queue with valid definition',
        order: 1,
        primary_groups: {
          count: 2,
          groups: [
            { id: 6784729637757, name: 'EW' },
            { id: 5399674286077, name: 'test' },
          ],
        },
        priority: 1,
        secondary_groups: { count: 0, groups: [] },
        updated_at: '2023-11-27T09:03:59Z',
        url: 'https://company.zendesk.com/api/v2/queues/01HG80ATNNZK1N7XRFVKX48XD6',
      },
    ],
  },
} as const

export const QueuesUpdateResponseExampleExample = {
  value: {
    queue: {
      created_at: '2023-09-27T09:06:34Z',
      definition: { all: [{ field: 'priority', operator: 'is', value: 'urgent' }], any: [] },
      description: 'Queue description 2',
      id: '01HG80ATNNZK1N7XRFVKX48XD6',
      name: 'New queue 2',
      order: 1,
      primary_groups: { count: 1, groups: [{ id: 1100002759994, name: 'Sales' }] },
      priority: 10,
      secondary_groups: { count: 1, groups: [{ id: 4398063790591, name: 'Support' }] },
      updated_at: '2023-10-13T10:58:25Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/queues/01HG80ATNNZK1N7XRFVKX48XD6',
    },
  },
} as const

export const RecoverSuspendedTicketResponseExampleExample = {
  value: {
    ticket: {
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
  },
} as const

export const RecoverSuspendedTicketsResponseExampleExample = {
  value: {
    tickets: [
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
        id: 3436,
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
        id: 3437,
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
} as const

export const RelationshipFilterDefinitionExampleExample = {
  value: {
    definitions: {
      conditions_all: [
        {
          group: 'ticket',
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Is not', value: 'is_not' },
            { terminal: false, title: 'Less than', value: 'less_than' },
            { terminal: false, title: 'Greater than', value: 'greater_than' },
            { terminal: true, title: 'Changed', value: 'changed' },
            { terminal: false, title: 'Changed to', value: 'value' },
            { terminal: false, title: 'Changed from', value: 'value_previous' },
            { terminal: true, title: 'Not changed', value: 'not_changed' },
            { terminal: false, title: 'Not changed to', value: 'not_value' },
            { terminal: false, title: 'Not changed from', value: 'not_value_previous' },
          ],
          repeatable: false,
          subject: 'status',
          title: 'Status',
          type: 'list',
          values: [
            { enabled: true, title: 'New', value: 'new' },
            { enabled: true, title: 'Open', value: 'open' },
            { enabled: true, title: 'Pending', value: 'pending' },
            { enabled: true, title: 'Solved', value: 'solved' },
            { enabled: true, title: 'Closed', value: 'closed' },
          ],
        },
        {
          group: 'custom_object',
          nullable: true,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Is not', value: 'is_not' },
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
            { terminal: false, title: 'Matches', value: 'matches' },
            { terminal: false, title: 'Does not match', value: 'not_matches' },
          ],
          repeatable: false,
          subject: 'custom_object.apartment.custom_fields.brand',
          title: 'Assigned Brand',
          type: 'autocomplete',
          values: [{ enabled: true, title: "(ticket's brand)", value: 'ticket_brand_id' }],
        },
      ],
      conditions_any: [
        {
          group: 'ticket',
          nullable: true,
          operators: [
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
          ],
          repeatable: false,
          subject: 'custom_fields_20513432',
          title: 'Happy Gilmore',
          type: 'list',
        },
        {
          group: 'ticket',
          nullable: true,
          operators: [
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
          ],
          repeatable: false,
          subject: 'custom_fields_86492341',
          title: 'total_time_field',
          type: 'list',
        },
      ],
    },
  },
} as const

export const RemoteAuthenticationsResponseExampleExample = {
  value: {
    remote_authentications: [
      {
        agent: false,
        agent_primary: false,
        auth_mode: 3,
        auth_mode_name: 'jwt',
        can_display_button_to_end_users: false,
        can_display_button_to_team_members: false,
        end_user: true,
        end_user_primary: false,
        id: 1234,
        ip_ranges: null,
        is_active: true,
        label: 'MyJWT',
        masked_secret: '16egqn******************************************',
        name: 'JWT Provider',
        priority: 1,
        remote_login_url: 'https://example.com/jwt/login',
        remote_logout_url: 'https://example.zendesk.com/jwt/logout',
        update_external_ids: false,
      },
      {
        agent: false,
        agent_primary: false,
        auth_mode: 2,
        auth_mode_name: 'saml',
        can_display_button_to_end_users: false,
        can_display_button_to_team_members: false,
        end_user: false,
        end_user_primary: false,
        fingerprint: 'asdfghasdfgasdfgasdfgasdfgasdfgasdfgasdfg',
        id: 5678,
        ip_ranges: null,
        is_active: false,
        label: 'MySAML',
        name: 'SAML Provider',
        priority: 2,
        remote_login_url: 'https://example.com/saml/login',
        remote_logout_url: 'https://example.zendesk.com/saml/logout',
      },
      {
        agent: false,
        agent_primary: false,
        auth_flow: 'PKCE',
        auth_mode: 4,
        auth_mode_name: 'oidc',
        auth_url: 'https://example.com/auth',
        auto_discovery: false,
        can_display_button_to_end_users: true,
        can_display_button_to_team_members: true,
        client_id: 'abcdef',
        end_user: false,
        end_user_primary: false,
        id: 9012,
        ip_ranges: null,
        is_active: false,
        issuer_url: 'https://example.com/issuer',
        jwks_url: 'https://example.com/jwks',
        label: 'MyOIDC',
        masked_client_secret: 'SRT2hj******************************************',
        name: 'OIDC',
        priority: 1,
        remote_login_url: '',
        remote_logout_url: '',
        scope: 'openid email',
        token_url: 'https://example.com/token',
        user_info_url: 'https://example.com/user',
      },
    ],
  },
} as const

export const RenewSessionResponseExampleExample = {
  value: { authenticity_token: 'huU19Z76zNC9Yvt+i9p7MviIOlOIg/JWqEdf6nGmnu9JInV04fksCIdtNDvoYAoV' },
} as const

export const ReorderTicketFormsRequestExampleExample = {
  value: { ticket_form_ids: [2, 23, 46, 50] },
} as const

export const RequestCreateRequestExampleExample = {
  value: {
    request: {
      comment: { body: 'My printer is on fire!', uploads: ['6bk3gql82t8ktc4'] },
      subject: 'Help!',
    },
  },
} as const

export const RequestCreateResponseExampleExample = {
  value: {
    request: {
      custom_status_id: 1,
      description: 'My printer is on fire!',
      id: 33,
      status: 'new',
      subject: 'Help!',
    },
  },
} as const

export const RequestGetCommentResponseExampleExample = {
  value: { comment: { body: 'Thanks!', id: 43 } },
} as const

export const RequestListCommentsResponseExampleExample = {
  value: { comments: [{ body: 'Thanks for your help', id: 43 }] },
} as const

export const RequestResponseExampleExample = {
  value: {
    request: {
      custom_status_id: 123,
      description: 'My printer is on fire!',
      id: 33,
      status: 'open',
      subject: 'Help!',
    },
  },
} as const

export const RequestUpdateRequestExampleExample = {
  value: { request: { comment: { body: 'Thanks!' } } },
} as const

export const RequestUserCreateRequestExampleExample = {
  value: { user: { email: 'roge@example.org', name: 'Roger Wilco' } },
} as const

export const RequestsResponseExampleExample = {
  value: {
    requests: [
      {
        custom_status_id: 123,
        description: 'My printer is on fire!',
        id: 33,
        status: 'open',
        subject: 'Help!',
      },
      {
        custom_status_id: 234,
        description: "I can't find my keys",
        id: 34,
        status: 'closed',
        subject: 'Help!',
      },
    ],
  },
} as const

export const ResourceCollectionCreateResponseExampleExample = {
  value: {
    job_status: {
      id: '0a3e49b038c40133d7380242ac110031',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: null,
      url: 'https://company.zendesk.com/api/v2/job_statuses/0a3e49b038c40133d7380242ac110031',
    },
  },
} as const

export const ResourceCollectionDeleteResponseExampleExample = {
  value: {
    job_status: {
      id: '2ee570d0398e0133e26e0242ac110017',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: null,
      url: 'https://company.zendesk.com/api/v2/job_statuses/2ee570d0398e0133e26e0242ac110017',
    },
  },
} as const

export const ResourceCollectionResponseExampleExample = {
  value: {
    resource_collection: {
      created_at: '2015-09-09T01:57:24Z',
      id: 10002,
      resources: [
        {
          deleted: false,
          identifier: 'email_on_ticket_solved',
          resource_id: 10824486485524,
          type: 'triggers',
        },
        {
          deleted: false,
          identifier: 'support_description',
          resource_id: 10824486482580,
          type: 'ticket_fields',
        },
      ],
      updated_at: '2015-09-09T01:57:24Z',
    },
  },
} as const

export const ResourceCollectionUpdateResponseExampleExample = {
  value: {
    job_status: {
      id: '4555831038d20133d7390242ac110031',
      message: null,
      progress: null,
      results: null,
      status: 'queued',
      total: null,
      url: 'https://company.zendesk.com/api/v2/job_statuses/4555831038d20133d7390242ac110031',
    },
  },
} as const

export const ResourceCollectionsResponseExampleExample = {
  value: {
    count: 0,
    next_page: null,
    previous_page: null,
    resource_collections: [
      {
        created_at: '2015-09-09T01:57:24Z',
        id: 10002,
        resources: [
          {
            deleted: false,
            identifier: 'email_on_ticket_solved',
            resource_id: 10824486485524,
            type: 'triggers',
          },
          {
            deleted: false,
            identifier: 'support_description',
            resource_id: 10824486482580,
            type: 'ticket_fields',
          },
        ],
        updated_at: '2015-09-09T01:57:24Z',
      },
      {
        created_at: '2015-09-10T02:01:03Z',
        id: 10002,
        resources: [
          {
            deleted: false,
            identifier: 'an_email_target',
            resource_id: 10827267902996,
            type: 'targets',
          },
        ],
        updated_at: '2015-09-10T02:02:15Z',
      },
    ],
  },
} as const

export const ReverseLookupUsersResponseExampleExample = {
  value: {
    users: [
      { id: 223443, name: 'Johnny Agent' },
      { id: 8678530, name: 'James A. Rosen' },
    ],
  },
} as const

export const SLAPoliciesReorderRequestExampleExample = {
  value: { sla_policy_ids: [12, 55] },
} as const

export const SLAPoliciesResponseExampleExample = {
  value: {
    count: 1,
    next_page: null,
    previous_page: null,
    sla_policies: [
      {
        description: 'For urgent incidents, we will respond to tickets in 10 minutes',
        filter: {
          all: [
            { field: 'type', operator: 'is', value: 'incident' },
            { field: 'via_id', operator: 'is', value: '4' },
          ],
          any: [],
        },
        id: 36,
        policy_metrics: [
          { business_hours: false, metric: 'first_reply_time', priority: 'low', target: 60 },
        ],
        position: 3,
        title: 'Incidents',
        url: 'https://{subdomain}.zendesk.com/api/v2/slas/policies/36',
      },
    ],
  },
} as const

export const SLAPolicyCreateResponseExample = {
  value: {
    sla_policy: {
      description: 'For urgent incidents, we will respond to tickets in 10 minutes',
      filter: { all: [{ field: 'type', operator: 'is', value: 'incident' }], any: [] },
      id: 36,
      policy_metrics: [
        { business_hours: false, metric: 'first_reply_time', priority: 'normal', target: 30 },
        { business_hours: false, metric: 'first_reply_time', priority: 'urgent', target: 10 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'low', target: 180 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'normal', target: 160 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'high', target: 140 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'urgent', target: 120 },
      ],
      position: 3,
      title: 'Incidents',
      url: 'https://{subdomain}.zendesk.com/api/v2/slas/policies/36',
    },
  },
} as const

export const SLAPolicyFilterDefinitionResponseExampleExample = {
  value: {
    definitions: {
      all: [
        {
          group: 'ticket',
          operators: [
            { title: 'Is', value: 'is' },
            { title: 'Is not', value: 'is_not' },
          ],
          target: null,
          title: 'Brand',
          value: 'brand_id',
          values: { list: [{ title: 'Support', value: '10001' }], type: 'list' },
        },
      ],
      any: [
        {
          group: 'ticket',
          operators: [
            { title: 'Is', value: 'is' },
            { title: 'Is not', value: 'is_not' },
          ],
          target: null,
          title: 'Brand',
          value: 'brand_id',
          values: { list: [{ title: 'Support', value: '10001' }], type: 'list' },
        },
      ],
    },
  },
} as const

export const SLAPolicyRequestExampleExample = {
  value: {
    sla_policy: {
      description: 'For urgent incidents, we will respond to tickets in 10 minutes',
      filter: { all: [{ field: 'type', operator: 'is', value: 'incident' }], any: [] },
      policy_metrics: [
        { business_hours: false, metric: 'first_reply_time', priority: 'normal', target: 30 },
        { business_hours: false, metric: 'first_reply_time', priority: 'urgent', target: 10 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'low', target: 180 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'normal', target: 160 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'high', target: 140 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'urgent', target: 120 },
      ],
      position: 3,
      title: 'Incidents',
    },
  },
} as const

export const SLAPolicyResponseExampleExample = {
  value: {
    sla_policy: {
      description: 'For urgent incidents, we will respond to tickets in 10 minutes',
      filter: {
        all: [
          { field: 'type', operator: 'is', value: 'incident' },
          { field: 'via_id', operator: 'is', value: '4' },
        ],
        any: [],
      },
      id: 36,
      policy_metrics: [
        { business_hours: false, metric: 'first_reply_time', priority: 'low', target: 60 },
      ],
      position: 3,
      title: 'Incidents',
      url: 'https://{subdomain}.zendesk.com/api/v2/slas/policies/36',
    },
  },
} as const

export const SLAPolicyUpdateRequestExampleExample = {
  value: {
    sla_policy: {
      description: 'For urgent incidents, we will resolve the ticket within 2 hours',
      filter: { all: [{ field: 'type', operator: 'is', value: 'incident' }], any: [] },
      policy_metrics: [
        { business_hours: false, metric: 'first_reply_time', priority: 'normal', target: 30 },
        { business_hours: false, metric: 'first_reply_time', priority: 'urgent', target: 10 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'low', target: 180 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'normal', target: 160 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'high', target: 140 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'urgent', target: 120 },
      ],
      position: 3,
      title: 'Urgent Incidents',
    },
  },
} as const

export const SLAPolicyUpdateResponseExample = {
  value: {
    sla_policy: {
      description: 'For urgent incidents, we will resolve the ticket within 2 hours',
      filter: { all: [{ field: 'type', operator: 'is', value: 'incident' }], any: [] },
      id: 36,
      policy_metrics: [
        { business_hours: false, metric: 'first_reply_time', priority: 'normal', target: 30 },
        { business_hours: false, metric: 'first_reply_time', priority: 'urgent', target: 10 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'low', target: 180 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'normal', target: 160 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'high', target: 140 },
        { business_hours: false, metric: 'requester_wait_time', priority: 'urgent', target: 120 },
      ],
      position: 3,
      title: 'Urgent Incidents',
      url: 'https://{subdomain}.zendesk.com/api/v2/slas/policies/36',
    },
  },
} as const

export const SandboxResponseExampleExample = {
  value: {
    account: {
      active: true,
      country_code: 'US',
      created_at: '2026-10-16T04:33:34Z',
      help_desk_size: null,
      id: 5678,
      is_trial: false,
      multiproduct: false,
      name: 'Example Company',
      owner_id: 16,
      region: null,
      sandbox: true,
      sandbox_creation_flow: 'trial_sandbox',
      subdomain: 'sandbox5678',
      time_format: 24,
      time_zone: 'Pacific Time (US & Canada)',
      url: 'https://sandbox5678.zendesk.com/',
    },
  },
} as const

export const SandboxesResponseExampleExample = {
  value: {
    accounts: [
      {
        active: true,
        country_code: 'US',
        created_at: '2026-01-01T00:00:00Z',
        help_desk_size: null,
        id: 1234,
        is_trial: false,
        multiproduct: false,
        name: 'Example Company',
        owner_id: 16,
        region: null,
        sandbox: true,
        sandbox_creation_flow: 'express',
        subdomain: 'sandbox1234',
        time_format: 24,
        time_zone: 'Pacific Time (US & Canada)',
        url: 'https://sandbox1234.zendesk.com/',
      },
      {
        active: true,
        country_code: 'US',
        created_at: '2026-10-16T04:33:34Z',
        help_desk_size: null,
        id: 5678,
        is_trial: false,
        multiproduct: false,
        name: 'Example Company',
        owner_id: 16,
        region: null,
        sandbox: true,
        sandbox_creation_flow: 'trial_sandbox',
        subdomain: 'sandbox5678',
        time_format: 24,
        time_zone: 'Pacific Time (US & Canada)',
        url: 'https://sandbox5678.zendesk.com/',
      },
    ],
    count: 2,
    next_page: null,
    previous_page: null,
  },
} as const

export const SatisfactionRatingRequestExampleExample = {
  value: { satisfaction_rating: { comment: 'Awesome support.', score: 'good' } },
} as const

export const SatisfactionRatingResponseExampleExample = {
  value: {
    satisfaction_rating: {
      assignee_id: 135,
      comment: 'Awesome support!',
      created_at: '2011-07-20T22:55:29Z',
      group_id: 44,
      id: 35436,
      requester_id: 7881,
      score: 'good',
      ticket_id: 208,
      updated_at: '2011-07-20T22:55:29Z',
      url: 'https://example.zendesk.com/api/v2/satisfaction_ratings/35436',
    },
  },
} as const

export const SatisfactionRatingsCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 102 } },
} as const

export const SatisfactionRatingsResponseExampleExample = {
  value: {
    satisfaction_ratings: [
      {
        assignee_id: 135,
        comment: 'Awesome support!',
        created_at: '2011-07-20T22:55:29Z',
        group_id: 44,
        id: 35436,
        requester_id: 7881,
        score: 'good',
        ticket_id: 208,
        updated_at: '2011-07-20T22:55:29Z',
        url: 'https://example.zendesk.com/api/v2/satisfaction_ratings/35436',
      },
      {
        assignee_id: 136,
        comment: 'Awesome support!',
        created_at: '2012-02-01T04:31:29Z',
        group_id: 44,
        id: 120447,
        requester_id: 7881,
        score: 'good',
        ticket_id: 209,
        updated_at: '2012-02-02T10:32:59Z',
        url: 'https://example.zendesk.com/api/v2/satisfaction_ratings/120447',
      },
    ],
  },
} as const

export const SatisfactionReasonResponseExampleExample = {
  value: {
    satisfaction_reason: {
      created_at: '2011-07-20T22:55:29Z',
      id: 35121,
      raw_value: '{{dc.reason_code_1000}}',
      reason_code: 1000,
      updated_at: '2011-07-20T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/satisfaction_reasons/35121',
      value: 'Agent did not respond quickly.',
    },
  },
} as const

export const SatisfactionReasonsResponseExampleExample = {
  value: {
    satisfaction_reasons: [
      {
        created_at: '2011-07-20T22:55:29Z',
        id: 35436,
        raw_value: '{{dc.reason_code_1000}}',
        reason_code: 1000,
        updated_at: '2011-07-20T22:55:29Z',
        url: 'https://company.zendesk.com/api/v2/satisfaction_reasons/35436',
        value: 'Agent did not respond quickly.',
      },
      {
        created_at: '2011-07-20T22:55:29Z',
        id: 120447,
        raw_value: '{{dc.reason_code_1000}}',
        reason_code: 1001,
        updated_at: '2011-07-20T22:55:29Z',
        url: 'https://company.zendesk.com/api/v2/satisfaction_reasons/120447',
        value: 'Issue is not resolved.',
      },
    ],
  },
} as const

export const SavedSearchConflictErrorExample = {
  value: { description: 'Conflict or other error', error: 'Conflict' },
} as const

export const SavedSearchCreateRequestExample = {
  value: { name: 'Open tickets test', query: 'status:open', type: 'ticket' },
} as const

export const SavedSearchErrorExample = {
  value: { description: 'Record not found', error: 'NotFound' },
} as const

export const SavedSearchIdRequiredErrorExample = {
  value: { description: 'Not Found: ID is required', error: 'IdRequired' },
} as const

export const SavedSearchResponseExample = {
  value: {
    saved_search: {
      created_at: '2024-08-11T09:21:49Z',
      id: '75df1490-6f7d-487a-b134-c8449ad0aa9d',
      name: 'Jane Doe',
      query: 'role:agent name:Doe',
      type: 'user',
    },
  },
} as const

export const SavedSearchValidationErrorExample = {
  value: {
    description: 'Validation failed',
    details: { name: [{ description: 'Name is required', error: 'NameRequired' }] },
    error: 'Create Failed',
  },
} as const

export const SavedSearchesResponseExample = {
  value: {
    saved_searches: [
      {
        created_at: '2024-05-23T13:34:55Z',
        filters: '["status","priority"]',
        id: 'd8e18434-97aa-48b3-b406-a325715a50ed',
        name: 'Open tickets test',
        query: 'status:open',
        type: 'ticket',
      },
      {
        created_at: '2024-08-11T09:21:49Z',
        id: '75df1490-6f7d-487a-b134-c8449ad0aa9d',
        name: 'Jane Doe',
        query: 'role:agent name:Doe',
        type: 'user',
      },
    ],
  },
} as const

export const SdkAnonymousLoginRequestExampleExample = {
  value: {
    client_id: 'mobile_sdk_client_123',
    user: {
      external_id: 'mobile-user-42',
      name: 'Jane Doe',
      sdk_guid: '3f1b1a4a-6b8e-4f2e-9c2d-6e1a2b3c4d5e',
    },
  },
} as const

export const SdkAnonymousLoginResponseExampleExample = {
  value: { authentication: { access_token: 'dGhpc2lzYW5hY2Nlc3N0b2tlbg', user_id: '9385712' } },
} as const

export const SdkJwtLoginRequestExampleExample = {
  value: {
    client_id: 'mobile_sdk_client_123',
    user: {
      token: 'eyJhbGciOiJIUzI1NiJ9.eyJuYW1lIjoiSm9obiBEb2UiLCJlbWFpbCI6ImpvaG5AZXhhbXBsZS5jb20ifQ',
    },
  },
} as const

export const SdkJwtLoginResponseExampleExample = {
  value: {
    access_token: 'dGhpc2lzYW5hY2Nlc3N0b2tlbg',
    account_id: '12345',
    refresh_token: 'dGhpc2lzYXJlZnJlc2h0b2tlbg',
    user_id: '9385712',
    user_role: 'end-user',
    username: 'enduser@example.com',
  },
} as const

export const SearchCountResponseExampleExample = { value: { count: 6 } } as const

export const SearchExportResponseExampleExample = {
  value: {
    facets: null,
    links: {
      next: 'https://example.zendesk.com/api/v2/search/export?filter%5Btype%5D=ticket&page%5Bafter%5D=eyJmaWVsZCI6ImNyZWF0ZWRfYXQiLCJkZXNjIjp0cnVlLCJ0aWVCcmVha0ZpZWxkIjoiaWQiLCJ0aWVCcmVha0Rlc2MiOmZhbHNlLCJzb3J0VmFsdWVzIjpudWxsLCJleHBvcnRlZFRodXNGYXIiOjAsInNlc3Npb25TdGFydCI6MTYwNzAzOTI1Mzk4NSwiY3JlYXRlZEF0IjoxNjA3MDM5MjUzOTg1LCJzYWx0ZWRSZXF1ZXN0SGFzaCI6LTQ5ODM0ODc3LCJzYWx0ZWRDdXJzb3JIYXNoIjotMjQwMzQ4MjgwfQ%3D%3D&page%5Bsize%5D=100&query=hello%26page%5Bsize%5D%3D100%26filter%5Btype%5D%3Dticket',
      prev: null,
    },
    meta: {
      after_cursor:
        'eyJmaWVsZCI6ImNyZWF0ZWRfYXQiLCJkZXNjIjp0cnVlLCJ0aWVCcmVha0ZpZWxkIjoiaWQiLCJ0aWVCcmVha0Rlc2MiOmZhbHNlLCJzb3J0VmFsdWVzIjpudWxsLCJleHBvcnRlZFRodXNGYXIiOjAsInNlc3Npb25TdGFydCI6MTYwNzAzOTI1Mzk4NSwiY3JlYXRlZEF0IjoxNjA3MDM5MjUzOTg1LCJzYWx0ZWRSZXF1ZXN0SGFzaCI6LTQ5ODM0ODc3LCJzYWx0ZWRDdXJzb3JIYXNoIjotMjQwMzQ4MjgwfQ==',
      before_cursor: null,
      has_more: true,
    },
    results: [],
  },
} as const

export const SearchResponseExampleExample = {
  value: {
    count: 1234,
    facets: null,
    next_page:
      'https://foo.zendesk.com/api/v2/search?query="type:Group hello"&sort_by=created_at&sort_order=desc&page=2',
    previous_page: null,
    results: [
      {
        created_at: '2009-05-13T00:07:08Z',
        id: 211,
        name: 'Hello DJs',
        result_type: 'group',
        updated_at: '2011-07-22T00:11:12Z',
        url: 'https://foo.zendesk.com/api/v2/groups/211',
      },
      {
        created_at: '2009-08-26T00:07:08Z',
        id: 122,
        name: 'Hello MCs',
        result_type: 'group',
        updated_at: '2010-05-13T00:07:08Z',
        url: 'https://foo.zendesk.com/api/v2/groups/122',
      },
    ],
  },
} as const

export const SearchUsersResponseExampleExample = {
  value: {
    users: [
      { id: 35436, name: 'Robert Jones', notes: 'sigil issue' },
      { id: 9873843, name: 'Terry Gilliam' },
    ],
  },
} as const

export const SecuritySettingsResponseExampleExample = {
  value: {
    security_settings: {
      admins_can_set_user_passwords: false,
      agent_session_timeout: 480,
      assumable: true,
      assumable_account_type: false,
      assumption_duration: 'day',
      assumption_expiration: '2025-10-10T12:12:12Z',
      authentication: {
        agent: {
          enforce_sso: false,
          google_login: false,
          office_365_allowed_tids: '',
          office_365_enforce_tid: false,
          office_365_login: false,
          password: {
            disallow_local_part_from_email: false,
            failed_attempts_allowed: 10,
            is_available: true,
            max_sequence: null,
            password_complexity: 0,
            password_duration: 0,
            password_history_length: 0,
            password_in_mixed_case: false,
            password_length: 5,
          },
          primary_external_auth: null,
          remote_bypass: 2,
          remote_bypass_name: 'admins',
          remote_login: false,
          security_policy_id: 350,
          security_policy_name: 'recommended',
          sso_auto_redirect: false,
          zendesk_login: true,
        },
        end_user: {
          enforce_sso: false,
          facebook_login: false,
          google_login: false,
          office_365_login: false,
          primary_external_auth: null,
          remote_login: false,
          security_policy_id: 350,
          security_policy_name: 'recommended',
          sso_auto_redirect: false,
          twitter_login: false,
          zendesk_login: true,
        },
      },
      csp_blocking_enabled: true,
      email_agent_when_sensitive_fields_changed: true,
      end_user_session_timeout: 480,
      ip: {
        enable_agent_ip_restrictions: false,
        ip_ranges: '127.0.0.1 127.0.0.2',
        ip_restriction_enabled: true,
      },
      maximum_session_duration: 720,
      maximum_session_duration_enabled: true,
      mobile_app_access: true,
      mobile_app_session_timeout: 300,
      two_factor_last_update: '2025-09-08T18:12:19Z',
    },
  },
} as const

export const SessionResponseExampleExample = {
  value: {
    session: [
      {
        authenticated_at: '2014-11-18T17:24:29Z',
        id: 3432,
        last_seen_at: '2014-11-18T17:30:52Z',
        url: 'https://company.zendesk.com/api/v2/users/12345/sessions/3432',
        user_id: 12345,
      },
    ],
  },
} as const

export const SessionsResponseExampleExample = {
  value: {
    sessions: [
      {
        authenticated_at: '2014-11-18T17:24:29Z',
        id: 3432,
        last_seen_at: '2014-11-18T17:30:52Z',
        url: 'https://company.zendesk.com/api/v2/users/12345/sessions/3432',
        user_id: 12345,
      },
    ],
  },
} as const

export const SharingAgreementCreateRequestExampleExample = {
  value: { sharing_agreement: { remote_subdomain: 'Foo' } },
} as const

export const SharingAgreementCreateResponseExampleExample = {
  value: {
    sharing_agreement: {
      created_at: '2012-02-20T22:55:29Z',
      id: 1,
      name: 'Foo @ Zendesk',
      partner_name: null,
      remote_subdomain: 'foo',
      status: 'accepted',
      type: 'inbound',
      updated_at: '2013-02-20T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/agreements/1',
    },
  },
} as const

export const SharingAgreementResponseExampleExample = {
  value: {
    sharing_agreement: {
      created_at: '2012-02-20T22:55:29Z',
      id: 1,
      name: 'Foo @ Zendesk',
      partner_name: null,
      remote_subdomain: 'foo',
      status: 'accepted',
      type: 'inbound',
      updated_at: '2013-02-20T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/agreements/1',
    },
  },
} as const

export const SharingAgreementUpdateRequestExampleExample = {
  value: { sharing_agreement: { status: 'accepted' } },
} as const

export const SharingAgreementUpdateResponseExampleExample = {
  value: {
    sharing_agreement: {
      created_at: '2012-02-20T22:55:29Z',
      id: 1,
      name: 'Foo @ Zendesk',
      partner_name: null,
      remote_subdomain: 'foo',
      status: 'accepted',
      type: 'inbound',
      updated_at: '2013-02-20T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/agreements/1',
    },
  },
} as const

export const SharingAgreementsResponseExampleExample = {
  value: {
    sharing_agreements: [
      {
        created_at: '2012-02-20T22:55:29Z',
        id: 1,
        name: 'Foo @ Zendesk',
        partner_name: 'jira',
        status: 'accepted',
        type: 'inbound',
        updated_at: '2013-02-20T22:55:29Z',
        url: 'https://company.zendesk.com/api/v2/agreements/1',
      },
    ],
  },
} as const

export const ShowDerivedMacroResponseExampleExample = {
  value: {
    definitions: {
      actions: [
        {
          group: 'ticket',
          nullable: false,
          repeatable: false,
          subject: 'status',
          title: 'Status',
          type: 'list',
          values: [
            { enabled: true, title: 'Open', value: '1' },
            { enabled: true, title: 'Pending', value: '2' },
            { enabled: true, title: 'Solved', value: '3' },
            { enabled: true, title: 'Closed', value: '4' },
          ],
        },
      ],
    },
  },
} as const

export const ShowJobStatusResponseExampleExample = {
  value: {
    job_status: {
      id: '8b726e606741012ffc2d782bcb7848fe',
      message: 'Completed at Fri Apr 13 02:51:53 +0000 2012',
      progress: 2,
      results: [{ action: 'update', id: 380, status: 'Updated', success: true }],
      status: 'completed',
      total: 2,
      url: 'https://company.zendesk.com/api/v2/job_statuses/8b726e606741012ffc2d782bcb7848fe',
    },
  },
} as const

export const ShowManyUsersResponseExampleExample = {
  value: {
    users: [
      { id: 345678, name: 'Johnny Appleseed' },
      { id: 901234, name: 'Rupert Root' },
    ],
  },
} as const

export const SkillBasedRoutingAgentAttributeValuesRequestExampleExample = {
  value: { attribute_value_ids: ['b376b35a-e38b-11e8-a292-e3b6377c5575'] },
} as const

export const SkillBasedRoutingAgentSearchResponseExampleExample = {
  value: {
    users: [
      {
        agent_skill_priority: 'HIGH',
        has_attribute_value: true,
        id: 35436,
        name: 'Johnny Agent',
        photo: {
          content_type: 'image/png',
          content_url: 'https://company.zendesk.com/photos/profile_pic.png',
          id: 928374,
          name: 'profile_pic.png',
          size: 166144,
        },
      },
      {
        agent_skill_priority: 'NORMAL',
        has_attribute_value: true,
        id: 35437,
        name: 'Jane Agent',
        photo: null,
      },
      { has_attribute_value: false, id: 35438, name: 'Bob Agent', photo: null },
    ],
  },
} as const

export const SkillBasedRoutingAgentSkillPriorityRequestExampleExample = {
  value: {
    agents_priority: [
      { agent_id: 35436, agent_skill_priority: 'HIGH' },
      { agent_id: 35437, agent_skill_priority: 'NORMAL' },
    ],
  },
} as const

export const SkillBasedRoutingAttributeCreateResponseExampleExample = {
  value: {
    attribute: {
      created_at: '2018-11-15T23:44:45Z',
      id: '6e279587-e930-11e8-a292-09cfcdea1b75',
      name: 'Language',
      updated_at: '2018-11-15T23:44:45Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/routing/attributes/6e279587-e930-11e8-a292-09cfcdea1b75',
    },
  },
} as const

export const SkillBasedRoutingAttributeDefinitionsExampleExample = {
  value: {
    definitions: {
      conditions_all: [{ subject: 'number_of_incidents', title: 'Number of incidents' }],
      conditions_any: [{ subject: 'brand', title: 'Brand' }],
    },
  },
} as const

export const SkillBasedRoutingAttributeResponseExampleExample = {
  value: {
    attribute: {
      created_at: '2018-11-15T23:44:45Z',
      id: '6e279587-e930-11e8-a292-09cfcdea1b75',
      name: 'Language',
      updated_at: '2018-11-15T23:44:45Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/routing/attributes/6e279587-e930-11e8-a292-09cfcdea1b75',
    },
  },
} as const

export const SkillBasedRoutingAttributeUpdateResponseExampleExample = {
  value: {
    attribute: {
      created_at: '2018-11-15T23:44:45Z',
      id: '6e279587-e930-11e8-a292-09cfcdea1b75',
      name: 'Lingua',
      updated_at: '2018-11-15T23:44:45Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/routing/attributes/6e279587-e930-11e8-a292-09cfcdea1b75',
    },
  },
} as const

export const SkillBasedRoutingAttributeValueCreateResponseExampleExample = {
  value: {
    attribute_value: {
      created_at: '2018-11-08T19:22:58Z',
      id: '6ccddacf-e85e-11e8-a292-ad7686bdff67',
      name: 'Japanese',
      updated_at: '2018-11-08T19:22:58Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/routing/attributes/afa31619-e38b-11e8-a292-5d17513d969b/values/6ccddacf-e85e-11e8-a292-ad7686bdff67',
    },
  },
} as const

export const SkillBasedRoutingAttributeValueIdsRequestExampleExample = {
  value: { attribute_value_ids: ['fa1131e2-d6cd-11e7-a492-dbdd5500c7e3'] },
} as const

export const SkillBasedRoutingAttributeValueResponseExampleExample = {
  value: {
    attribute_value: {
      created_at: '2018-11-08T19:22:58Z',
      id: 'b376b35a-e38b-11e8-a292-e3b6377c5575',
      name: 'French',
      updated_at: '2018-11-08T19:22:58Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/routing/attributes/afa31619-e38b-11e8-a292-5d17513d969b/values/b376b35a-e38b-11e8-a292-e3b6377c5575',
    },
  },
} as const

export const SkillBasedRoutingAttributeValueUpdateResponseExampleExample = {
  value: {
    attribute_value: {
      created_at: '2018-11-14T22:41:28Z',
      id: 'b376b35a-e38b-11e8-a292-e3b6377c5575',
      name: 'German (Advanced)',
      updated_at: '2018-11-14T22:45:01Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/routing/attributes/afa31619-e38b-11e8-a292-5d17513d969b/values/b376b35a-e38b-11e8-a292-e3b6377c5575',
    },
  },
} as const

export const SkillBasedRoutingAttributeValuesResponseExampleExample = {
  value: {
    attribute_values: [
      {
        agent_skill_priority: 'NORMAL',
        created_at: '2018-11-08T19:22:58Z',
        id: 'b376b35a-e38b-11e8-a292-e3b6377c5575',
        name: 'French',
        updated_at: '2018-11-08T19:22:58Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/routing/attributes/afa31619-e38b-11e8-a292-5d17513d969b/values/b376b35a-e38b-11e8-a292-e3b6377c5575',
      },
    ],
  },
} as const

export const SkillBasedRoutingAttributeValuesWithoutPriorityResponseExampleExample = {
  value: {
    attribute_values: [
      {
        created_at: '2018-11-08T19:22:58Z',
        id: 'b376b35a-e38b-11e8-a292-e3b6377c5575',
        name: 'French',
        updated_at: '2018-11-08T19:22:58Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/routing/attributes/afa31619-e38b-11e8-a292-5d17513d969b/values/b376b35a-e38b-11e8-a292-e3b6377c5575',
      },
    ],
  },
} as const

export const SkillBasedRoutingAttributesResponseExampleExample = {
  value: {
    attributes: [
      {
        created_at: '2017-12-01T19:29:31Z',
        id: '15821cba-7326-11e8-b07e-950ba849aa27',
        name: 'Color',
        updated_at: '2017-12-01T19:29:31Z',
      },
    ],
    count: 1,
    next_page: null,
    previous_page: null,
  },
} as const

export const SkillBasedRoutingSmallAgentsResponseExampleExample = {
  value: {
    users: [
      {
        agent_skill_priority: 'HIGH',
        id: 35436,
        name: 'Johnny Agent',
        photo: {
          content_type: 'image/png',
          content_url: 'https://company.zendesk.com/photos/profile_pic.png',
          id: 928374,
          name: 'profile_pic.png',
          size: 166144,
        },
      },
      { agent_skill_priority: 'NORMAL', id: 35437, name: 'Jane Agent', photo: null },
      { id: 35438, name: 'Bob Agent', photo: null },
    ],
  },
} as const

export const SkillBasedRoutingTicketAttributesResponseExampleExample = {
  value: {
    attribute_values: [
      {
        attribute_id: 'f4a604b1-d6cd-11e7-a492-657e7928664c',
        created_at: '2017-12-01T19:29:41Z',
        id: 'fa1131e2-d6cd-11e7-a492-dbdd5500c7e3',
        name: 'ocean',
        updated_at: '2017-12-01T19:35:45Z',
      },
    ],
  },
} as const

export const SkillBasedRoutingTicketFulfilledResponseExampleExample = {
  value: { fulfilled_ticket_ids: [1, 17] },
} as const

export const SubticketCreateRequestExampleExample = {
  value: {
    subticket: {
      comment: { body: 'Please provision a laptop for the new hire.' },
      requester_id: 123,
      subject: 'Need a laptop',
    },
  },
} as const

export const SubticketCreateResponseExampleExample = {
  value: {
    subticket: { id: 456 },
    task_object_link: {
      created_at: '2025-08-06T17:10:00Z',
      created_by: { id: 123, name: 'Ada Lovelace' },
      id: '01KH2Y95EFXWNA0BVXD4R2JH22',
      linked_object_status: 'New',
      nice_id: 456,
      object_type: 'Ticket',
      private: false,
      task_item_instance_id: '01KH2TPNQR5WB7MV9XEJD0FZHS',
      updated_at: '2025-08-06T17:10:00Z',
      updated_by: { id: 123, name: 'Ada Lovelace' },
    },
  },
} as const

export const SupportAddressCreateResponseExampleExample = {
  value: {
    recipient_address: {
      brand_id: 123,
      cname_status: 'verified',
      created_at: '2017-04-02T22:55:29Z',
      default: false,
      email: 'help@example.zendesk.com',
      forwarding_status: 'waiting',
      id: 33,
      name: 'Sales',
      spf_status: 'verified',
      updated_at: '2017-04-02T22:55:29Z',
    },
  },
} as const

export const SupportAddressResponseExampleExample = {
  value: {
    recipient_address: {
      brand_id: 123,
      cname_status: 'unknown',
      created_at: '2017-04-02T22:55:29Z',
      default: true,
      email: 'help@example.zendesk.com',
      forwarding_status: 'waiting',
      id: 33,
      name: 'Sales',
      spf_status: 'unknown',
      updated_at: '2017-04-02T22:55:29Z',
    },
  },
} as const

export const SupportAddressUpdateResponseExampleExample = {
  value: {
    recipient_address: {
      brand_id: 123,
      created_at: '2017-04-02T22:55:29Z',
      default: true,
      email: 'name2@example.com',
      forwarding_status: 'verified',
      id: 33,
      name: 'Sales',
      updated_at: '2017-05-02T22:55:29Z',
    },
  },
} as const

export const SupportAddressesResponseExampleExample = {
  value: {
    recipient_addresses: [
      {
        brand_id: 123,
        cname_status: 'verified',
        created_at: '2015-07-20T22:55:29Z',
        default: true,
        domain_verification_status: 'verified',
        email: 'sales@example.zendesk.com',
        forwarding_status: 'unknown',
        id: 33,
        name: 'Sales',
        spf_status: 'verified',
        updated_at: '2016-09-21T20:15:20Z',
      },
      {
        brand_id: 123,
        cname_status: 'verified',
        created_at: '2015-07-20T22:55:29Z',
        default: false,
        domain_verification_status: 'verified',
        email: 'marketing@example.zendesk.com',
        forwarding_status: 'unknown',
        id: 34,
        name: 'Marketing',
        spf_status: 'verified',
        updated_at: '2016-09-21T20:15:20Z',
      },
    ],
  },
} as const

export const SupportGroupPropertiesResponseExampleExample = {
  value: {
    account_id: 2,
    account_name: 'dev',
    company_size: 'Small team',
    has_active_suite: true,
    language: 'English',
    locale_id: 1,
    signup_source: 'mobile',
    subdomain: 'dev',
  },
} as const

export const SuspendedTicketResponseExampleExample = {
  value: {
    suspended_ticket: {
      author: { email: 'styx@example.com', id: 1, name: 'Mr. Roboto' },
      brand_id: 123,
      cause: 'Detected as spam',
      content: 'Out Of Office Reply',
      created_at: '2009-07-20T22:55:29Z',
      id: 3436,
      recipient: 'john@example.com',
      subject: 'Help I need somebody!',
      ticket_id: 67321,
      updated_at: '2011-05-05T10:38:52Z',
      url: 'https://example.zendesk.com/api/v2/tickets/35436',
      via: { channel: 'web' },
    },
  },
} as const

export const SuspendedTicketsAttachmentsResponseExampleExample = {
  value: {
    upload: {
      attachments: [
        {
          content_type: 'application/ics',
          content_url:
            'https://company.zendesk.com/attachments/token/tyBq1ms40dFaHefSIigxZpwGg/?name=calendar.ics',
          file_name: 'calendar.ics',
          id: 367,
          size: 1166,
          thumbnails: [],
          url: 'https://company.zendesk.com/api/v2/attachments/367',
        },
      ],
      token: 'yrznqgjoa24iw2f',
    },
  },
} as const

export const SuspendedTicketsExportResponseExampleExample = {
  value: { export: { status: 'enqueued', view_id: 'suspended' } },
} as const

export const SuspendedTicketsResponseExampleExample = {
  value: {
    suspended_tickets: [
      {
        attachments: [],
        author: { email: 'styx@example.com', id: 1, name: 'Mr. Roboto' },
        brand_id: 123,
        cause: 'Detected as spam',
        cause_id: 0,
        content: 'Out Of Office Reply',
        created_at: '2009-07-20T22:55:29Z',
        error_messages: null,
        id: 435,
        message_id: 'Spambot@spam.co.evil',
        recipient: 'john@example.com',
        subject: 'Help, my printer is on fire!',
        ticket_id: 67321,
        updated_at: '2011-05-05T10:38:52Z',
        url: 'https://example.zendesk.com/api/v2/tickets/35436',
        via: {
          channel: 'email',
          source: {
            from: { address: 'totallylegit@emailaddress.com', name: 'TotallyLegit' },
            rel: null,
            to: { address: 'support@example.zendesk.com', name: 'Example Account' },
          },
        },
      },
      {
        attachments: [],
        author: { email: 'styx@example.com', id: 1, name: 'Mr. Roboto' },
        brand_id: 123,
        cause: 'Automated response mail',
        cause_id: 0,
        content: 'Out Of Office Reply',
        created_at: '2009-07-20T22:55:29Z',
        error_messages: null,
        id: 207623,
        message_id: 'Spambot@spam.co.evil',
        recipient: 'john@example.com',
        subject: 'Not just anybody!',
        ticket_id: 67321,
        updated_at: '2011-05-05T10:38:52Z',
        url: 'https://example.zendesk.com/api/v2/tickets/35436',
        via: {
          channel: 'email',
          source: {
            from: { address: 'totallylegit@emailaddress.com', name: 'TotallyLegit' },
            rel: null,
            to: { address: 'support@example.zendesk.com', name: 'Example Account' },
          },
        },
      },
    ],
  },
} as const

export const SuspensionCreateRequestExampleExample = {
  value: {
    suspension: {
      additional_comments: 'User was impersonating other users',
      reason: 'impersonating_others',
    },
  },
} as const

export const SuspensionResponseExampleExample = {
  value: {
    suspension: {
      additional_comments: 'User was impersonating other users',
      id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
      reason: 'impersonating_others',
      suspended_at: '2024-08-06T03:59:19Z',
      suspended_by: { id: 6815177267197, name: 'Agent BBB' },
      suspended_by_actor: { id: '6815177267197', zrn_type: 'agent' },
      suspended_user: { email: 'userAAA@test.com', id: 4398314947583, name: 'User AAA' },
    },
  },
} as const

export const SuspensionSystemActorResponseExampleExample = {
  value: {
    suspension: {
      additional_comments: 'User was impersonating other users',
      id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
      reason: 'impersonating_others',
      suspended_at: '2024-08-06T03:59:19Z',
      suspended_by: {},
      suspended_by_actor: { id: '01JP2MNHBYTVW6B6V973VPHZ5C', zrn_type: 'messaging_trigger' },
      suspended_channels: ['all'],
      suspended_user: { email: 'userAAA@test.com', id: 4398314947583, name: 'User AAA' },
    },
  },
} as const

export const SuspensionUpdateRequestExampleExample = {
  value: {
    suspension: {
      additional_comments: 'Updated comments',
      reason: 'impersonating_others',
      suspended_channels: ['all'],
    },
  },
} as const

export const TagCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 102 } },
} as const

export const TagsAddRequestExampleExample = { value: { tags: ['customer'] } } as const

export const TagsAutocompleteResponseExampleExample = {
  value: { tags: ['attention', 'attack'] },
} as const

export const TagsByObjectIdResponseExample = {
  value: { tags: ['urgent', 'printer', 'fire'] },
} as const

export const TagsRemoveResponseExampleExample = { value: { tags: ['tag1'] } } as const

export const TagsResponseExampleExample = {
  value: { count: 1, next_page: null, previous_page: null, tags: [{ count: 10, name: 'Triage' }] },
} as const

export const TagsSetRequestExampleExample = { value: { tags: ['important'] } } as const

export const TargetCreateResponseExampleExample = {
  value: {
    target: {
      active: true,
      created_at: '2009-05-13T00:07:08Z',
      email: 'hello@example.com',
      subject: 'Test Target',
      title: 'Test Email Target',
      type: 'email_target',
    },
  },
} as const

export const TargetFailureResponseExampleExample = {
  value: {
    target_failure: {
      id: 1,
      raw_request: 'GET /api/v2/tickets HTTP/1.1\r\nUser-Agent: Zendesk Target\r\n ...',
      raw_response: 'HTTP/1.1 401 Unauthorized\r\nServer: nginx\r\n ...',
      status_code: 401,
      target_name: 'My URL Target',
    },
  },
} as const

export const TargetFailuresResponseExampleExample = {
  value: {
    target_failures: [
      { id: 1, status_code: 401, target_name: 'My URL Target' },
      { id: 2, status_code: 401, target_name: 'My URL Target' },
    ],
  },
} as const

export const TargetResponseExampleExample = {
  value: {
    target: {
      active: true,
      created_at: '2009-05-13T00:07:08Z',
      id: 211,
      title: 'Fancy box',
      type: 'basecamp_target',
    },
  },
} as const

export const TargetUpdateResponseExampleExample = {
  value: {
    target: {
      active: true,
      created_at: '2009-05-13T00:07:08Z',
      email: 'roger@example.com',
      subject: 'Test Target',
      title: 'Test Email Target',
      type: 'email_target',
    },
  },
} as const

export const TargetsResponseExampleExample = {
  value: {
    targets: [
      {
        active: true,
        created_at: '2009-05-13T00:07:08Z',
        id: 211,
        title: 'Fancy box',
        type: 'basecamp_target',
      },
    ],
  },
} as const

export const TaskItemCreateRequestExampleExample = {
  value: {
    task_item: {
      description: 'Check prior contacts with the customer',
      name: 'Review ticket history',
    },
  },
} as const

export const TaskItemInstanceResponseExampleExample = {
  value: {
    task_item: {
      created_at: '2025-08-06T17:09:00Z',
      description: 'Check prior contacts with the customer',
      id: '01KH2TPNQR5WB7MV9XEJD0FZHS',
      is_completed: false,
      is_custom: true,
      name: 'Review ticket history',
      updated_at: '2025-08-06T17:09:00Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/task_lists/01KFGZJGMQ3NA9DNX34Y5YGGYM/task_items/01KH2TPNQR5WB7MV9XEJD0FZHS.json',
    },
  },
} as const

export const TaskItemInstancesResponseExampleExample = {
  value: {
    count: 1,
    next_page: null,
    previous_page: null,
    task_items: [
      {
        created_at: '2025-08-06T17:09:00Z',
        description: 'Check prior contacts with the customer',
        id: '01KH2TPNQR5WB7MV9XEJD0FZHS',
        is_completed: false,
        is_custom: true,
        name: 'Review ticket history',
        updated_at: '2025-08-06T17:09:00Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/task_lists/01KFGZJGMQ3NA9DNX34Y5YGGYM/task_items/01KH2TPNQR5WB7MV9XEJD0FZHS.json',
      },
    ],
  },
} as const

export const TaskItemUpdateRequestExampleExample = {
  value: {
    task_item: { completed: true, description: 'Updated description', name: 'Updated task name' },
  },
} as const

export const TaskItemUpdateResponseExampleExample = {
  value: {
    task_item: {
      created_at: '2025-08-06T17:09:00Z',
      description: 'Check prior contacts with the customer',
      id: '01KH2TPNQR5WB7MV9XEJD0FZHS',
      is_completed: true,
      is_custom: true,
      name: 'Review ticket history',
      updated_at: '2025-08-06T17:10:00Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/task_lists/01KFGZJGMQ3NA9DNX34Y5YGGYM/task_items/01KH2TPNQR5WB7MV9XEJD0FZHS.json',
    },
  },
} as const

export const TaskListByTicketIdResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    task_lists: [
      {
        created_at: '2025-08-06T17:08:40Z',
        description: 'Complete HR, IT, and payroll setup for new employees.',
        id: '01K3KVF23JWZ5M98BJBQHENYZ9',
        is_required: false,
        name: 'Onboarding checklist',
        task_count: 2,
        task_list_template_id: '01K205PG0J2ET0B8AFHA106C1E',
        ticket_id: '1',
        updated_at: '2025-08-06T17:08:40Z',
      },
      {
        created_at: '2025-08-07T09:14:02Z',
        description: 'Issue and register the laptop, phone, and access badge.',
        id: '01KFGZJGMQ3NA9DNX34Y5YGGYM',
        is_required: false,
        name: 'Equipment handover',
        task_count: 3,
        task_list_template_id: null,
        ticket_id: '1',
        updated_at: '2025-08-07T09:14:02Z',
      },
    ],
  },
} as const

export const TaskListCreateRequestExampleExample = {
  value: { task_list: { task_list_template_id: '01K205PG0J2ET0B8AFHA106C1E' } },
} as const

export const TaskListCreateResponseExampleExample = {
  value: {
    task_list: {
      created_at: '2025-08-06T17:08:40Z',
      description: 'Complete HR, IT, and payroll setup for new employees.',
      id: '01K3KVF23JWZ5M98BJBQHENYZ9',
      is_required: false,
      name: 'Onboarding checklist',
      task_count: 2,
      task_list_template_id: '01K205PG0J2ET0B8AFHA106C1E',
      ticket_id: '1',
      updated_at: '2025-08-06T17:08:40Z',
    },
  },
} as const

export const TaskListCustomCreateRequestExampleExample = {
  value: {
    task_list: {
      description: 'Custom task list for this ticket',
      name: 'Custom follow-up checklist',
    },
  },
} as const

export const TaskListInstanceResponseExampleExample = {
  value: {
    task_list: {
      created_at: '2025-08-06T17:08:40Z',
      description: 'Custom task list for this ticket',
      id: '01KFGZJGMQ3NA9DNX34Y5YGGYM',
      is_completed: false,
      is_required: false,
      name: 'Custom follow-up checklist',
      task_count: 2,
      ticket_id: '1',
      updated_at: '2025-08-06T17:09:15Z',
    },
  },
} as const

export const TaskListInstanceUpdateRequestExampleExample = {
  value: { task_list: { description: 'Updated description', name: 'Updated checklist name' } },
} as const

export const TaskListInstanceUpdateResponseExampleExample = {
  value: {
    task_list: {
      created_at: '2025-08-06T17:08:40Z',
      description: 'Updated description',
      id: '01KFGZJGMQ3NA9DNX34Y5YGGYM',
      is_completed: false,
      is_required: false,
      name: 'Updated checklist name',
      task_count: 2,
      ticket_id: '1',
      updated_at: '2025-08-06T17:15:00Z',
    },
  },
} as const

export const TaskListLimitReachedErrorExampleExample = {
  value: {
    description: 'Record validation errors',
    details: { base: [{ description: 'Maximum of 5 task list(s) per ticket has been reached.' }] },
    error: 'RecordInvalid',
  },
} as const

export const TaskListTemplateCreateRequestExampleExample = {
  value: {
    task_list_template: {
      description: 'Complete HR, IT, and payroll setup for new employees.',
      name: 'Onboarding checklist',
      tasks: [
        {
          description:
            'Ensure the employee has signed and returned all required documents before proceeding.',
          name: 'Verify signed offer letter and contract',
          required: true,
        },
        {
          description:
            'Submit the background check request and verify employee eligibility before onboarding.',
          name: 'Initiate background check',
        },
      ],
    },
  },
} as const

export const TaskListTemplateResponseExampleExample = {
  value: {
    task_list_template: {
      created_at: '2025-08-06T17:08:40Z',
      description: 'Complete HR, IT, and payroll setup for new employees.',
      id: '01K205PG0J2ET0B8AFHA106C1E',
      is_active: true,
      is_required: false,
      name: 'Onboarding checklist',
      task_count: 2,
      updated_at: '2025-08-06T17:08:40Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/task_list_templates/01K205PG0J2ET0B8AFHA106C1E.json',
    },
  },
} as const

export const TaskListTemplateUpdateRequestExampleExample = {
  value: {
    task_list_template: {
      name: 'Updating a task list template',
      tasks: [
        { description: "Updating a task's description", id: '01K3KVF20JE2QNA47FY6HJWQKB' },
        { _destroy: true, id: '01K3KVF23JWZ5M98BJBQHENYZ9' },
        { description: 'A new task', name: 'New task' },
      ],
    },
  },
} as const

export const TaskListTemplateWithItemsResponseExampleExample = {
  value: {
    task_list_template: {
      created_at: '2025-08-26T18:50:21Z',
      description: 'Complete HR, IT, and payroll setup for new employees.',
      id: '01K205PG0J2ET0B8AFHA106C1E',
      is_active: true,
      is_required: false,
      name: 'Onboarding checklist',
      task_count: 2,
      tasks: [
        {
          created_at: '2025-08-26T18:50:21Z',
          description:
            'Ensure the employee has signed and returned all required documents before proceeding.',
          id: '01K3KVF20JE2QNA47FY6HJWQKB',
          name: 'Verify signed offer letter and contract',
          position: 1,
          required: true,
          updated_at: '2025-08-26T18:50:21Z',
        },
        {
          created_at: '2025-08-26T18:50:21Z',
          description:
            'Submit the background check request and verify employee eligibility before onboarding.',
          id: '01K3KVF23JWZ5M98BJBQHENYZ9',
          name: 'Initiate background check',
          position: 2,
          required: false,
          updated_at: '2025-08-26T18:50:21Z',
        },
      ],
      updated_at: '2025-08-26T18:50:21Z',
      url: 'https://{subdomain}.zendesk.com/api/v2/task_list_templates/01K205PG0J2ET0B8AFHA106C1E.json',
    },
  },
} as const

export const TaskListTemplatesResponseExampleExample = {
  value: {
    links: {
      next: 'https://{subdomain}.zendesk.com/api/v2/task_list_templates?page%5Bafter%5D=eyJvIjoiLV9zY29yZSwtaWQiLCJ2IjoiYVFFQUFBQUFBQUFBY3hvQUFBQXdNVXRDUmxsWVJVc3lORUkzVVRCRVEwdEVXa1ZSTkRWQ1RRIn0',
      prev: null,
    },
    meta: {
      after_cursor:
        'eyJvIjoiLV9zY29yZSwtaWQiLCJ2IjoiYVFFQUFBQUFBQUFBY3hvQUFBQXdNVXRDUmxsWVJVc3lORUkzVVRCRVEwdEVXa1ZSTkRWQ1RRIn0',
      before_cursor: null,
      has_more: true,
    },
    task_list_templates: [
      {
        created_at: '2025-08-06T17:08:40Z',
        description: 'Complete HR, IT, and payroll setup for new employees.',
        id: '01K205PG0J2ET0B8AFHA106C1E',
        is_active: true,
        is_required: false,
        name: 'Onboarding checklist',
        task_count: 2,
        updated_at: '2025-08-06T17:08:40Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/task_list_templates/01K205PG0J2ET0B8AFHA106C1E.json',
      },
      {
        created_at: '2025-08-06T17:08:40Z',
        description: 'Close out access, collect all equipment, and wrap up HR steps for departing.',
        id: '01K3KV7834EFJPHQC2VFXKSYGN',
        is_active: true,
        is_required: false,
        name: 'Offboarding checklist',
        task_count: 3,
        updated_at: '2026-01-12T18:31:19Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/task_list_templates/01K3KV7834EFJPHQC2VFXKSYGN.json',
      },
    ],
  },
} as const

export const TaskObjectLinkCreateRequestExampleExample = {
  value: { link: { linked_object_id: '456', object_type: 'Ticket' } },
} as const

export const TaskObjectLinkResponseExampleExample = {
  value: {
    task_object_link: {
      created_at: '2025-08-06T17:10:00Z',
      created_by: { id: 123, name: 'Ada Lovelace' },
      id: '01KH2Y95EFXWNA0BVXD4R2JH22',
      linked_object_status: 'Open',
      nice_id: 456,
      object_type: 'Ticket',
      private: false,
      task_item_instance_id: '01KH2TPNQR5WB7MV9XEJD0FZHS',
      updated_at: '2025-08-06T17:10:00Z',
      updated_by: { id: 123, name: 'Ada Lovelace' },
    },
  },
} as const

export const TaskObjectLinksResponseExampleExample = {
  value: {
    task_object_links: [
      {
        created_at: '2025-08-06T17:10:00Z',
        created_by: { id: 123, name: 'Ada Lovelace' },
        id: '01KH2Y95EFXWNA0BVXD4R2JH22',
        linked_object_status: 'Open',
        nice_id: 456,
        object_type: 'Ticket',
        private: false,
        task_item_instance_id: '01KH2TPNQR5WB7MV9XEJD0FZHS',
        updated_at: '2025-08-06T17:10:00Z',
        updated_by: { id: 123, name: 'Ada Lovelace' },
      },
    ],
  },
} as const

export const TasksByTaskListTemplateIdResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    tasks: [
      {
        created_at: '2025-08-26T18:50:21Z',
        description:
          'Ensure the employee has signed and returned all required documents before proceeding.',
        id: '01K3KVF20JE2QNA47FY6HJWQKB',
        name: 'Verify signed offer letter and contract',
        position: 1,
        required: false,
        updated_at: '2025-08-26T18:50:21Z',
      },
      {
        created_at: '2025-08-26T18:50:21Z',
        description:
          'Submit the background check request and verfiy employee elgibility before onboarding.',
        id: '01K3KVF23JWZ5M98BJBQHENYZ9',
        name: 'Initiate background check',
        position: 2,
        required: false,
        updated_at: '2025-08-26T18:50:21Z',
      },
    ],
  },
} as const

export const TicketAttachmentBadRequestErrorExampleExample = {
  value: { error: 'BadRequest' },
} as const

export const TicketAttachmentNotFoundErrorExampleExample = {
  value: { description: 'Not Found', error: 'NotFound' },
} as const

export const TicketAttachmentResponseExampleExample = {
  value: {
    ticket_attachment: {
      content_type: 'image/png',
      content_url:
        'https://company.zendesk.com/api/v2/ticket_attachments/01F937F0KJG52PPE0SF7QK0J7F/content',
      file_name: 'small.png',
      id: '01F937F0KJG52PPE0SF7QK0J7F',
      inline: false,
      malware_access_override: false,
      malware_scan_result: 'not_scanned',
      mapped_content_url:
        'https://company.zendesk.com/api/v2/ticket_attachments/01F937F0KJG52PPE0SF7QK0J7F/content',
      size: 12345,
      url: 'https://company.zendesk.com/api/v2/ticket_attachments/01F937F0KJG52PPE0SF7QK0J7F.json',
    },
  },
} as const

export const TicketAttachmentTooLargeErrorExampleExample = {
  value: {
    description: 'Attachment is too large. Limit 50 megabytes.',
    error: 'AttachmentTooLarge',
  },
} as const

export const TicketAttachmentUnprocessableErrorExampleExample = {
  value: {
    description: 'Attachment file could not be processed.',
    error: 'AttachmentUnprocessable',
  },
} as const

export const TicketAuditResponseExampleExample = {
  value: {
    audit: {
      author_id: 5246746,
      created_at: '2011-09-25T22:35:44Z',
      events: [
        {
          attachments: [],
          body: 'This is a new private comment',
          html_body: '<p>This is a new private comment</p>',
          id: 2127301148,
          public: false,
          type: 'Comment',
        },
        {
          field_name: 'status',
          id: 2127301163,
          previous_value: 'new',
          type: 'Change',
          value: 'open',
          via: {
            channel: 'rule',
            source: {
              from: { id: 22472716, title: 'Assign to first responder' },
              rel: 'trigger',
              to: {},
            },
          },
        },
        {
          field_name: 'custom_status_id',
          id: 2127301164,
          previous_value: 1,
          type: 'Change',
          value: 123,
          via: {
            channel: 'rule',
            source: {
              from: { id: 22472716, title: 'Assign to first responder' },
              rel: 'trigger',
              to: {},
            },
          },
        },
      ],
      id: 2127301143,
      metadata: {
        custom: {},
        system: {
          client:
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_6_8) AppleWebKit/535.1 (KHTML, like Gecko) Chrome/14.0.835.186 Safari/535.1',
          ip_address: '76.218.201.212',
          location: 'San Francisco, CA, United States',
        },
      },
      ticket_id: 666,
      via: { channel: 'web' },
    },
  },
} as const

export const TicketAuditsCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 18 } },
} as const

export const TicketAuditsForTicketResponseExampleExample = {
  value: {
    audits: [
      {
        author_id: 5246746,
        created_at: '2011-09-25T22:35:44Z',
        events: [
          {
            attachments: [],
            body: 'This is a new private comment',
            html_body: '<p>This is a new private comment</p>',
            id: 2127301148,
            public: false,
            type: 'Comment',
          },
          {
            field_name: 'status',
            id: 2127301163,
            previous_value: 'new',
            type: 'Change',
            value: 'open',
            via: {
              channel: 'rule',
              source: {
                from: { id: 35079792, title: 'Assign to first responder' },
                rel: 'trigger',
                to: {},
              },
            },
          },
          {
            field_name: 'custom_status_id',
            id: 2127301164,
            previous_value: 1,
            type: 'Change',
            value: 123,
            via: {
              channel: 'rule',
              source: {
                from: { id: 22472716, title: 'Assign to first responder' },
                rel: 'trigger',
                to: {},
              },
            },
          },
        ],
        id: 2127301143,
        metadata: {
          custom: {},
          system: {
            client:
              'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_6_8) AppleWebKit/535.1 (KHTML, like Gecko) Chrome/14.0.835.186 Safari/535.1',
            ip_address: '76.218.201.212',
            location: 'San Francisco, CA, United States',
          },
        },
        ticket_id: 666,
        via: { channel: 'web' },
      },
    ],
    count: 1,
    next_page: null,
    previous_page: null,
  },
} as const

export const TicketAuditsResponseExampleExample = {
  value: {
    after_cursor: 'MTUwMTYwNzUyMi4wfHwxMzQ3NTMxNjcxfA==',
    after_url:
      'https://subdomain.zendesk.com/api/v2/ticket_audits?cursor=MTUwMTYwNzUyMi4wfHwxMzQ3NTMxNjcxfA%3D%3D&limit=1000',
    audits: [
      {
        author_id: 35436,
        created_at: '2011-09-25T22:35:44Z',
        events: [
          {
            attachments: [],
            body: 'Thanks for your help!',
            id: 1564245,
            public: true,
            type: 'Comment',
          },
          {
            body: 'Ticket #47 has been updated',
            id: 1564246,
            subject: 'Your ticket has been updated',
            type: 'Notification',
          },
          {
            field_name: 'status',
            id: 1564247,
            previous_value: 'new',
            type: 'Change',
            value: 'open',
          },
          {
            field_name: 'custom_status_id',
            id: 1564248,
            previous_value: 1,
            type: 'Change',
            value: 123,
          },
        ],
        id: 2127301143,
        metadata: { custom: { time_spent: '3m22s' }, system: { ip_address: '184.106.40.75' } },
        ticket_id: 123,
        via: { channel: 'web' },
      },
    ],
    before_cursor: 'fDE1MDE1NzUxMjIuMHx8MTM0NzM0MzAxMQ==',
    before_url:
      'https://subdomain.zendesk.com/api/v2/ticket_audits?cursor=fDE1MDE1NzUxMjIuMHx8MTM0NzM0MzAxMQ%3D%3D&limit=1000',
  },
} as const

export const TicketBulkImportRequestExampleExample = {
  value: {
    tickets: [
      {
        assignee_id: 19,
        comments: [
          { author_id: 827, created_at: '2009-06-25T10:15:18Z', value: 'This is a comment' },
          { author_id: 19, public: false, value: 'This is a private comment' },
        ],
        description: 'A description',
        requester_id: 827,
        subject: 'Help',
        tags: ['foo', 'bar'],
      },
      {
        assignee_id: 21,
        comments: [
          { author_id: 830, created_at: '2009-06-25T10:15:18Z', value: 'This is a comment' },
          { author_id: 21, public: false, value: 'This is a private comment' },
        ],
        description: 'A description',
        requester_id: 830,
        subject: 'Missing Item',
        tags: ['foo', 'bar'],
      },
    ],
  },
} as const

export const TicketChatCommentAttachmentRedactionResponseExampleExample = {
  value: {
    chat_event: {
      id: 1932802680168,
      type: 'ChatStartedEvent',
      value: {
        chat_id: '2109.10502823.Sjuj2YrBpXwei',
        history: [
          { chat_index: 0, filename: 'redacted.txt', type: 'ChatFileAttachment' },
          { chat_index: 1, filename: 'redacted.txt', type: 'ChatFileAttachment' },
        ],
        visitor_id: '10502823-16EkM3T6VNq7KMd',
      },
    },
  },
} as const

export const TicketChatCommentRedactionResponseExampleExample = {
  value: {
    chat_event: {
      id: 1932802680168,
      type: 'ChatStartedEvent',
      value: {
        chat_id: '2109.10502823.Sjuj2YrBpXwei',
        history: [{ chat_index: 0, message: 'My ID number is ▇▇▇▇!', type: 'ChatMessage' }],
        visitor_id: '10502823-16EkM3T6VNq7KMd',
      },
    },
  },
} as const

export const TicketCommentStringRedactResponseExampleExample = {
  value: {
    comment: {
      author_id: 1,
      id: 35436,
      plain_body: 'My social security number is ▇▇▇▇!',
      type: 'Comment',
    },
  },
} as const

export const TicketCommentsCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 12 } },
} as const

export const TicketCommentsRedactionInAgentWorkspaceResponseExampleExample = {
  value: {
    comment: {
      attachments: [],
      author_id: 123,
      id: 100,
      plain_body: 'My ID number is ▇▇▇▇!',
      public: true,
      type: 'Comment',
    },
  },
} as const

export const TicketCommentsResponseExampleExample = {
  value: {
    comments: [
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
        audit_id: 432567,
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
  },
} as const

export const TicketContentPinExampleExample = {
  value: {
    ticket_content_pin: {
      account_id: 124125123,
      content_id: '01H04XB9F7XSYKNCCJ5BKBA1SM',
      content_type: 'external_content',
      created_at: '2009-07-20T22:55:29Z',
      id: '01H04XAA433S53SRVPN0KKCTCZ',
      locale: 'en_US',
      ticket_id: 5,
      url: 'https://{subdomain}.zendesk.com/hc/en-us/articles/34613040902417-how-to-reset-your-password',
    },
  },
} as const

export const TicketContentPinsExampleExample = {
  value: {
    count: 1,
    ticket_content_pins: [
      {
        account_id: 124125123,
        content_id: '01H04XB9F7XSYKNCCJ5BKBA1SM',
        content_type: 'external_content',
        created_at: '2009-07-20T22:55:29Z',
        id: '01H04XAA433S53SRVPN0KKCTCZ',
        locale: 'en_US',
        ticket_id: 5,
        url: 'https://{subdomain}.zendesk.com/hc/en-us/articles/34613040902417-how-to-reset-your-password',
      },
    ],
  },
} as const

export const TicketCreateRequestExampleExample = {
  value: {
    ticket: {
      comment: { body: 'The smoke is very colorful.' },
      priority: 'urgent',
      subject: 'My printer is on fire!',
    },
  },
} as const

export const TicketCreateTicketViaTalkRequestExampleExample = {
  value: {
    display_to_agent: 1234,
    ticket: {
      comment: { body: 'My printer is on fire!' },
      priority: 'urgent',
      via_id: 46,
      voice_comment: {
        answered_by_id: 28,
        call_duration: 40,
        from: '+16617480240',
        location: 'Dublin, Ireland',
        recording_type: 'call',
        recording_url: 'http://yourdomain.com/recordings/1.mp3',
        started_at: '2019-04-16T09:14:57Z',
        to: '+16617480123',
        transcription_text: 'The transcription of the call',
      },
    },
  },
} as const

export const TicketFieldCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 102 } },
} as const

export const TicketFieldRequestExampleExample = {
  value: {
    ticket_field: {
      active: true,
      agent_description: 'Select the car manufacturer',
      collapsed_for_agents: false,
      custom_field_options: [
        { name: 'Alfa Romeo', value: 'alfa_romeo' },
        { default: true, name: 'Aston Martin', value: 'aston_martin' },
      ],
      description: 'Car manufacturer',
      editable_in_portal: true,
      position: 2,
      required: false,
      required_in_portal: false,
      title: 'Make',
      type: 'tagger',
      visible_in_portal: true,
    },
  },
} as const

export const TicketFieldResponseExampleExample = {
  value: {
    ticket_field: {
      active: true,
      agent_description: 'Agent only description',
      collapsed_for_agents: false,
      created_at: '2012-04-02T22:55:29Z',
      description: 'Age',
      editable_in_portal: false,
      id: 89,
      position: 9999,
      raw_description: 'Age',
      raw_title: 'Age',
      raw_title_in_portal: 'Age',
      regexp_for_validation: null,
      required: true,
      required_in_portal: false,
      tag: null,
      title: 'Age',
      title_in_portal: 'Age',
      type: 'text',
      updated_at: '2012-04-02T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/ticket_fields/89',
      visible_in_portal: false,
    },
  },
} as const

export const TicketFieldUpdateRequestExampleExample = {
  value: {
    ticket_field: {
      custom_field_options: [
        { id: 21029772, name: 'Apple Pie', value: 'apple' },
        { default: true, name: 'Pecan Pie', value: 'pecan' },
      ],
    },
  },
} as const

export const TicketFieldUpdateResponseExampleExample = {
  value: {
    ticket_field: {
      active: true,
      agent_description: 'Agent only description',
      collapsed_for_agents: false,
      created_at: '2012-04-02T22:55:29Z',
      description: 'Your age',
      editable_in_portal: false,
      id: 89,
      position: 9999,
      raw_description: 'Your age',
      raw_title: 'Your age',
      raw_title_in_portal: 'Your age',
      regexp_for_validation: null,
      required: true,
      required_in_portal: false,
      tag: null,
      title: 'Your age',
      title_in_portal: 'Your age',
      type: 'text',
      updated_at: '2012-04-02T23:11:23Z',
      url: 'https://company.zendesk.com/api/v2/ticket_fields/89',
      visible_in_portal: false,
    },
  },
} as const

export const TicketFieldsResponseExampleExample = {
  value: {
    ticket_fields: [
      {
        active: true,
        agent_description: 'Agent only description',
        collapsed_for_agents: false,
        created_at: '2009-07-20T22:55:29Z',
        description: 'This is the subject field of a ticket',
        editable_in_portal: true,
        id: 34,
        position: 21,
        raw_description: 'This is the subject field of a ticket',
        raw_title: '{{dc.my_title}}',
        raw_title_in_portal: '{{dc.my_title_in_portal}}',
        regexp_for_validation: null,
        required: true,
        required_in_portal: true,
        tag: null,
        title: 'Subject',
        title_in_portal: 'Subject',
        type: 'subject',
        updated_at: '2011-05-05T10:38:52Z',
        url: 'https://company.zendesk.com/api/v2/ticket_fields/34',
        visible_in_portal: true,
      },
    ],
  },
} as const

export const TicketFieldsShowManyResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    ticket_fields: [
      {
        active: true,
        agent_description: 'Agent only description',
        collapsed_for_agents: false,
        created_at: '2009-07-20T22:55:29Z',
        description: 'This is the subject field of a ticket',
        editable_in_portal: true,
        id: 34,
        position: 21,
        raw_description: 'This is the subject field of a ticket',
        raw_title: '{{dc.my_title}}',
        raw_title_in_portal: '{{dc.my_title_in_portal}}',
        regexp_for_validation: null,
        required: true,
        required_in_portal: true,
        tag: null,
        title: 'Subject',
        title_in_portal: 'Subject',
        type: 'subject',
        updated_at: '2011-05-05T10:38:52Z',
        url: 'https://company.zendesk.com/api/v2/ticket_fields/34',
        visible_in_portal: true,
      },
      {
        active: true,
        agent_description: '',
        collapsed_for_agents: false,
        created_at: '2009-07-20T22:55:29Z',
        description: 'Request priority',
        editable_in_portal: false,
        id: 35,
        position: 22,
        raw_description: 'Request priority',
        raw_title: 'Priority',
        raw_title_in_portal: 'Priority',
        regexp_for_validation: null,
        required: false,
        required_in_portal: false,
        tag: null,
        title: 'Priority',
        title_in_portal: 'Priority',
        type: 'priority',
        updated_at: '2011-05-05T10:38:52Z',
        url: 'https://company.zendesk.com/api/v2/ticket_fields/35',
        visible_in_portal: true,
      },
    ],
  },
} as const

export const TicketFormCreateResponseExampleExample = {
  value: {
    ticket_form: {
      active: true,
      agent_conditions: [
        {
          child_fields: [
            {
              id: 44,
              is_required: false,
              required_on_statuses: {
                statuses: ['new', 'open', 'pending', 'hold'],
                type: 'SOME_STATUSES',
              },
            },
            {
              id: 32,
              is_required: true,
              required_on_statuses: { statuses: ['solved'], type: 'SOME_STATUSES' },
            },
          ],
          parent_field_id: 5,
          value: 'matching_value_1',
        },
        {
          child_fields: [
            { id: 44, is_required: true, required_on_statuses: { type: 'ALL_STATUSES' } },
            { id: 32, is_required: false, required_on_statuses: { type: 'NO_STATUSES' } },
          ],
          parent_field_id: 32,
          value: 'matching_value_2',
        },
      ],
      created_at: '2012-04-02T22:55:29Z',
      default: false,
      deleted_at: '2012-05-02T22:55:29Z',
      display_name: 'Snowboard Damage',
      end_user_conditions: [
        {
          child_fields: [{ id: 32, is_required: true }],
          parent_field_id: 5,
          value: 'matching_value_1',
        },
        {
          child_fields: [{ id: 44, is_required: false }],
          parent_field_id: 32,
          value: 'matching_value_2',
        },
      ],
      end_user_visible: true,
      form_type: 'standard',
      id: 47,
      in_all_brands: false,
      name: 'Snowboard Problem',
      position: 9999,
      raw_display_name: 'Snowboard Damage',
      raw_name: 'Snowboard Problem',
      restricted_brand_ids: [1, 4, 6, 12, 34],
      ticket_field_ids: [2, 4, 5, 32, 44],
      updated_at: '2012-04-02T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/ticket_forms/47',
    },
  },
} as const

export const TicketFormRequestExampleExample = {
  value: {
    ticket_form: {
      active: true,
      agent_conditions: [
        {
          child_fields: [
            {
              id: 44,
              is_required: false,
              required_on_statuses: {
                statuses: ['new', 'open', 'pending', 'hold'],
                type: 'SOME_STATUSES',
              },
            },
            {
              id: 32,
              is_required: true,
              required_on_statuses: { statuses: ['solved'], type: 'SOME_STATUSES' },
            },
          ],
          parent_field_id: 5,
          value: 'matching_value_1',
        },
        {
          child_fields: [
            { id: 44, is_required: true, required_on_statuses: { type: 'ALL_STATUSES' } },
            { id: 32, is_required: false, required_on_statuses: { type: 'NO_STATUSES' } },
          ],
          parent_field_id: 32,
          value: 'matching_value_2',
        },
      ],
      default: false,
      display_name: 'Snowboard Damage',
      end_user_conditions: [
        {
          child_fields: [{ id: 32, is_required: true }],
          parent_field_id: 5,
          value: 'matching_value_1',
        },
        {
          child_fields: [{ id: 44, is_required: false }],
          parent_field_id: 32,
          value: 'matching_value_2',
        },
      ],
      end_user_visible: true,
      in_all_brands: false,
      name: 'Snowboard Problem',
      position: 9999,
      restricted_brand_ids: [1, 4, 6, 12, 34],
      ticket_field_ids: [2, 4, 5, 32, 44],
    },
  },
} as const

export const TicketFormResponseExampleExample = {
  value: {
    ticket_form: {
      active: true,
      agent_conditions: [
        {
          child_fields: [
            {
              id: 44,
              is_required: false,
              required_on_statuses: {
                statuses: ['new', 'open', 'pending', 'hold'],
                type: 'SOME_STATUSES',
              },
            },
            {
              id: 32,
              is_required: true,
              required_on_statuses: { statuses: ['solved'], type: 'SOME_STATUSES' },
            },
          ],
          parent_field_id: 5,
          value: 'matching_value_1',
        },
        {
          child_fields: [
            { id: 44, is_required: true, required_on_statuses: { type: 'ALL_STATUSES' } },
            { id: 32, is_required: false, required_on_statuses: { type: 'NO_STATUSES' } },
          ],
          parent_field_id: 32,
          value: 'matching_value_2',
        },
      ],
      created_at: '2012-04-02T22:55:29Z',
      default: true,
      deleted_at: '2012-05-02T22:55:29Z',
      display_name: 'Snowboard Damage',
      end_user_conditions: [
        {
          child_fields: [{ id: 32, is_required: true }],
          parent_field_id: 5,
          value: 'matching_value_1',
        },
        {
          child_fields: [{ id: 44, is_required: false }],
          parent_field_id: 32,
          value: 'matching_value_2',
        },
      ],
      end_user_visible: true,
      form_type: 'standard',
      id: 47,
      in_all_brands: false,
      name: 'Snowboard Problem',
      position: 9999,
      raw_display_name: '{{dc.my_display_name}}',
      raw_name: 'Snowboard Problem',
      restricted_brand_ids: [1, 4, 6, 12, 34],
      ticket_field_ids: [2, 4, 5, 32, 44],
      updated_at: '2012-04-02T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/ticket_forms/47',
    },
  },
} as const

export const TicketFormStatusesResponseExampleExample = {
  value: {
    ticket_form_statuses: [
      {
        custom_status_id: 7485541848574,
        id: '01HFD81Y01D65FJ7EPNNM58GPK',
        ticket_form_id: 7485506877054,
      },
    ],
  },
} as const

export const TicketFormUpdateRequestExampleExample = {
  value: {
    ticket_form: {
      agent_conditions: [],
      display_name: 'Snowboard has been fixed',
      end_user_conditions: [],
      in_all_brands: true,
      name: 'Snowboard Fixed',
      restricted_brand_ids: [],
    },
  },
} as const

export const TicketFormUpdateResponseExampleExample = {
  value: {
    ticket_form: {
      active: true,
      agent_conditions: [],
      created_at: '2012-04-02T22:55:29Z',
      default: true,
      deleted_at: '2012-05-02T22:55:29Z',
      display_name: 'Snowboard has been fixed',
      end_user_conditions: [],
      end_user_visible: true,
      form_type: 'standard',
      id: 47,
      in_all_brands: true,
      name: 'Snowboard Fixed',
      position: 9999,
      raw_display_name: 'Snowboard has been fixed',
      raw_name: 'Snowboard Fixed',
      restricted_brand_ids: [],
      ticket_field_ids: [2, 4, 5, 32, 44],
      updated_at: '2012-04-02T22:55:29Z',
      url: 'https://company.zendesk.com/api/v2/ticket_forms/47',
    },
  },
} as const

export const TicketFormsResponseExampleExample = {
  value: {
    ticket_forms: [
      {
        active: true,
        agent_conditions: [
          {
            child_fields: [
              {
                id: 44,
                is_required: false,
                required_on_statuses: {
                  statuses: ['new', 'open', 'pending', 'hold'],
                  type: 'SOME_STATUSES',
                },
              },
              {
                id: 32,
                is_required: true,
                required_on_statuses: { statuses: ['solved'], type: 'SOME_STATUSES' },
              },
            ],
            parent_field_id: 5,
            value: 'matching_value_1',
          },
          {
            child_fields: [
              { id: 44, is_required: true, required_on_statuses: { type: 'ALL_STATUSES' } },
              { id: 32, is_required: false, required_on_statuses: { type: 'NO_STATUSES' } },
            ],
            parent_field_id: 32,
            value: 'matching_value_2',
          },
        ],
        created_at: '2012-04-02T22:55:29Z',
        default: true,
        deleted_at: '2012-05-02T22:55:29Z',
        display_name: 'Snowboard Damage',
        end_user_conditions: [
          {
            child_fields: [{ id: 32, is_required: true }],
            parent_field_id: 5,
            value: 'matching_value_1',
          },
          {
            child_fields: [{ id: 44, is_required: false }],
            parent_field_id: 32,
            value: 'matching_value_2',
          },
        ],
        end_user_visible: true,
        form_type: 'standard',
        id: 47,
        in_all_brands: false,
        name: 'Snowboard Problem',
        position: 9999,
        raw_display_name: '{{dc.my_display_name}}',
        raw_name: 'Snowboard Problem',
        restricted_brand_ids: [1, 4, 6, 12, 34],
        ticket_field_ids: [2, 4, 5, 32, 44],
        updated_at: '2012-04-02T22:55:29Z',
        url: 'https://company.zendesk.com/api/v2/ticket_forms/47',
      },
    ],
  },
} as const

export const TicketImportRequestExampleExample = {
  value: {
    ticket: {
      assignee_id: 19,
      comments: [
        { author_id: 827, created_at: '2009-06-25T10:15:18Z', value: 'This is a comment' },
        { author_id: 19, public: false, value: 'This is a private comment' },
      ],
      description: 'A description',
      requester_id: 827,
      subject: 'Help',
      tags: ['foo', 'bar'],
    },
  },
} as const

export const TicketMergeInputExampleExample = {
  value: {
    ids: [123, 456, 789],
    source_comment: 'Closing in favor of #111',
    target_comment: 'Combining with #123, #456, #789',
  },
} as const

export const TicketMetricEventsResponseExampleExample = {
  value: {
    count: 3,
    end_time: 1603716792,
    next_page:
      'https://company.zendesk.com/api/v2/incremental/ticket_metric_events?start_time=1603716792',
    ticket_metric_events: [
      {
        id: 926232157301,
        instance_id: 0,
        metric: 'agent_work_time',
        ticket_id: 155,
        time: '2020-10-26T12:53:12Z',
        type: 'measure',
      },
      {
        id: 926232757371,
        instance_id: 1,
        metric: 'agent_work_time',
        ticket_id: 155,
        time: '2020-10-26T12:53:12Z',
        type: 'activate',
      },
      {
        id: 926232927415,
        instance_id: 0,
        metric: 'pausable_update_time',
        ticket_id: 155,
        time: '2020-10-26T12:53:12Z',
        type: 'measure',
      },
    ],
  },
} as const

export const TicketMetricResponseExampleExample = {
  value: {
    ticket_metric: {
      agent_wait_time_in_minutes: { business: 0, calendar: 0 },
      assigned_at: '2020-07-20T06:21:26Z',
      assignee_stations: 0,
      assignee_updated_at: '2020-07-20T06:21:26Z',
      created_at: '2020-07-21T01:01:42Z',
      first_resolution_time_in_minutes: { business: 0, calendar: 0 },
      full_resolution_time_in_minutes: { business: 0, calendar: 0 },
      group_stations: 0,
      id: 33,
      initially_assigned_at: '2020-07-20T06:21:26Z',
      latest_comment_added_at: '2020-07-21T01:17:16Z',
      on_hold_time_in_minutes: { business: 0, calendar: 0 },
      reopens: 0,
      replies: 1,
      reply_time_in_minutes: { business: 16, calendar: 16 },
      reply_time_in_seconds: { calendar: 960 },
      requester_updated_at: '2020-07-21T01:17:16Z',
      requester_wait_time_in_minutes: { business: 0, calendar: 0 },
      solved_at: '2020-07-20T06:21:26Z',
      status_updated_at: '2020-07-21T01:01:41Z',
      ticket_id: 1517,
      updated_at: '2020-07-21T01:17:16Z',
      url: 'https://example.zendesk.com/api/v2/ticket_metrics/33',
    },
  },
} as const

export const TicketMetricsResponseExampleExample = {
  value: {
    ticket_metrics: [
      {
        agent_wait_time_in_minutes: { business: 0, calendar: 0 },
        assigned_at: '2020-07-20T06:21:26Z',
        assignee_stations: 0,
        assignee_updated_at: '2020-07-20T06:21:26Z',
        created_at: '2020-07-21T01:01:42Z',
        first_resolution_time_in_minutes: { business: 0, calendar: 0 },
        full_resolution_time_in_minutes: { business: 0, calendar: 0 },
        group_stations: 0,
        id: 33,
        initially_assigned_at: '2020-07-20T06:21:26Z',
        latest_comment_added_at: '2020-07-21T01:17:16Z',
        on_hold_time_in_minutes: { business: 0, calendar: 0 },
        reopens: 0,
        replies: 1,
        reply_time_in_minutes: { business: 16, calendar: 16 },
        reply_time_in_seconds: { calendar: 960 },
        requester_updated_at: '2020-07-21T01:17:16Z',
        requester_wait_time_in_minutes: { business: 0, calendar: 0 },
        solved_at: '2020-07-20T06:21:26Z',
        status_updated_at: '2020-07-21T01:01:41Z',
        ticket_id: 1517,
        updated_at: '2020-07-21T01:17:16Z',
        url: 'https://example.zendesk.com/api/v2/ticket_metrics/33',
      },
      {
        agent_wait_time_in_minutes: { business: 0, calendar: 0 },
        assigned_at: '2020-07-20T06:21:26Z',
        assignee_stations: 0,
        assignee_updated_at: '2020-07-20T06:21:26Z',
        created_at: '2020-07-20T06:21:27Z',
        first_resolution_time_in_minutes: { business: 0, calendar: 0 },
        full_resolution_time_in_minutes: { business: 0, calendar: 0 },
        group_stations: 0,
        id: 34,
        initially_assigned_at: '2020-07-20T06:21:26Z',
        latest_comment_added_at: '2020-07-20T06:21:26Z',
        on_hold_time_in_minutes: { business: 0, calendar: 0 },
        reopens: 0,
        replies: 0,
        reply_time_in_minutes: { business: 0, calendar: 0 },
        reply_time_in_seconds: { calendar: 0 },
        requester_updated_at: '2020-07-20T06:21:26Z',
        requester_wait_time_in_minutes: { business: 0, calendar: 0 },
        solved_at: '2020-07-20T06:21:26Z',
        status_updated_at: '2020-07-20T06:21:26Z',
        ticket_id: 1511,
        updated_at: '2020-07-20T06:21:27Z',
        url: 'https://example.zendesk.com/api/v2/ticket_metrics/34',
      },
    ],
  },
} as const

export const TicketRedactionConflictErrorExampleExample = {
  value: {
    description: 'A redaction is already in progress for this ticket. Please retry in 15 seconds.',
    error: 'ConflictError',
  },
} as const

export const TicketRelatedInformationExampleExample = {
  value: {
    followup_source_ids: [],
    from_archive: false,
    incidents: 7,
    jira_issue_ids: [],
    topic_id: null,
  },
} as const

export const TicketResponseExampleExample = {
  value: {
    ticket: {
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
  },
} as const

export const TicketSkipCreateInputExampleExample = {
  value: { skip: { reason: 'I have no idea.', ticket_id: 123 } },
} as const

export const TicketSkipCreationExampleExample = {
  value: {
    skip: {
      created_at: '2015-09-30T21:44:03Z',
      id: 1,
      reason: 'I have no idea.',
      ticket: {
        assignee_id: 235323,
        collaborator_ids: [35334, 234],
        created_at: '2009-07-20T22:55:29Z',
        custom_fields: [
          { id: 27642, value: '745' },
          { id: 27648, value: 'yes' },
        ],
        description: 'The fire is very colorful.',
        due_at: null,
        external_id: 'ahg35h3jh',
        follower_ids: [35334, 234],
        from_messaging_channel: false,
        generated_timestamp: 1443575048,
        group_id: 98738,
        has_incidents: false,
        id: 123,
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
      ticket_id: 123,
      updated_at: '2015-09-30T21:44:03Z',
      user_id: 456,
    },
  },
} as const

export const TicketSkipResponseExampleExample = {
  value: {
    skips: [
      {
        created_at: '2015-09-30T21:44:03Z',
        id: 1,
        reason: 'I have no idea.',
        ticket: {
          assignee_id: 235323,
          collaborator_ids: [35334, 234],
          created_at: '2009-07-20T22:55:29Z',
          custom_fields: [
            { id: 27642, value: '745' },
            { id: 27648, value: 'yes' },
          ],
          description: 'The fire is very colorful.',
          due_at: null,
          external_id: 'ahg35h3jh',
          follower_ids: [35334, 234],
          from_messaging_channel: false,
          generated_timestamp: 1304553600,
          group_id: 98738,
          has_incidents: false,
          id: 123,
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
        ticket_id: 123,
        updated_at: '2015-09-30T21:44:03Z',
        user_id: 456,
      },
      {
        created_at: '2015-10-01T21:44:03Z',
        id: 2,
        reason: 'I am lost.',
        ticket: {
          assignee_id: 235323,
          collaborator_ids: [35334, 234],
          created_at: '2009-07-20T22:55:29Z',
          custom_fields: [
            { id: 27642, value: '745' },
            { id: 27648, value: 'yes' },
          ],
          description: 'The fire is very colorful.',
          due_at: null,
          external_id: 'ahg35h3jh',
          follower_ids: [35334, 234],
          from_messaging_channel: false,
          generated_timestamp: 1304553600,
          group_id: 98738,
          has_incidents: false,
          id: 321,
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
        ticket_id: 321,
        updated_at: '2015-10-01T21:44:03Z',
        user_id: 654,
      },
    ],
  },
} as const

export const TicketUpdateRequestExampleExample = {
  value: {
    ticket: {
      comment: { body: 'Thanks for choosing Acme Jet Motors.', public: true },
      custom_status_id: 321,
      status: 'solved',
    },
  },
} as const

export const TicketUpdateResponseExampleExample = {
  value: {
    audit: {
      events: [
        {
          field_name: 'subject',
          id: 206091192546,
          type: 'Create',
          value: 'My printer is on fire!',
        },
        { body: 'The smoke is very colorful.', id: 206091192547, type: 'Comment' },
        { field_name: 'status', id: 206091192548, type: 'Create', value: 'open' },
        { field_name: 'custom_status_id', id: 206091192549, type: 'Create', value: 123 },
      ],
    },
    ticket: {
      custom_status_id: 123,
      id: 35436,
      requester_id: 123453,
      status: 'open',
      subject: 'My printer is on fire!',
    },
  },
} as const

export const TicketsCreateRequestExampleExample = {
  value: {
    tickets: [
      {
        comment: { body: 'The smoke is very colorful.' },
        priority: 'urgent',
        subject: 'My printer is on fire!',
      },
      { comment: { body: 'This is a comment' }, priority: 'normal', subject: 'Help' },
    ],
  },
} as const

export const TicketsResponseExampleExample = {
  value: {
    tickets: [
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
} as const

export const TicketsUpdateRequestBatchUpdateExampleExample = {
  summary: 'Batch update - different changes to different tickets',
  description: 'Updates each ticket with its own set of changes',
  value: {
    tickets: [
      { id: 1, priority: 'low', status: 'solved' },
      { assignee_id: 12345, id: 2, status: 'pending' },
    ],
  },
} as const

export const TicketsUpdateRequestBulkUpdateTagsExampleExample = {
  summary: 'Bulk update with tag management',
  description: 'Add or remove tags without overwriting existing ones',
  value: { ticket: { additional_tags: ['urgent', 'escalated'], remove_tags: ['pending_review'] } },
} as const

export const TicketsUpdateRequestDefaultExampleExample = {
  summary: 'Bulk update - same change to multiple tickets',
  description: 'Updates all tickets specified in the ids query parameter with the same values',
  value: { ticket: { comment: { body: 'This issue has been resolved' }, status: 'solved' } },
} as const

export const TimeBasedExportIncrementalTicketsResponseExampleExample = {
  value: {
    count: 2,
    end_of_stream: true,
    end_time: 1390362485,
    next_page:
      'https://{subdomain}.zendesk.com/api/v2/incremental/tickets?per_page=3&start_time=1390362485',
    tickets: [
      {
        assignee_id: 235323,
        collaborator_ids: [35334, 234],
        created_at: '2009-07-20T22:55:29Z',
        custom_fields: [
          { id: 27642, value: '745' },
          { id: 27648, value: 'yes' },
        ],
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
} as const

export const TimeBasedExportIncrementalUsersResponseExampleExample = {
  value: {
    count: 1,
    end_of_stream: true,
    end_time: 1601357503,
    next_page: 'https://example.zendesk.com/api/v2/incremental/ticket_events?start_time=1601357503',
    users: [
      {
        active: true,
        alias: 'Mr. Johnny',
        created_at: '2009-07-20T22:55:29Z',
        custom_role_id: 9373643,
        details: '',
        email: 'johnny@example.com',
        external_id: 'sai989sur98w9',
        id: 35436,
        last_login_at: '2011-05-05T10:38:52Z',
        locale: 'en-US',
        locale_id: 1,
        moderator: true,
        name: 'Johnny Agent',
        notes: 'Johnny is a nice guy!',
        only_private_comments: false,
        organization_id: 57542,
        phone: '+15551234567',
        photo: {
          content_type: 'image/png',
          content_url: 'https://company.zendesk.com/photos/my_funny_profile_pic.png',
          id: 928374,
          name: 'my_funny_profile_pic.png',
          size: 166144,
          thumbnails: [
            {
              content_type: 'image/png',
              content_url: 'https://company.zendesk.com/photos/my_funny_profile_pic_thumb.png',
              id: 928375,
              name: 'my_funny_profile_pic_thumb.png',
              size: 58298,
            },
          ],
        },
        restricted_agent: true,
        role: 'agent',
        role_type: 0,
        shared: false,
        shared_agent: false,
        signature: 'Have a nice day, Johnny',
        suspended: true,
        tags: ['enterprise', 'other_tag'],
        ticket_restriction: 'assigned',
        time_zone: 'Copenhagen',
        updated_at: '2011-05-05T10:38:52Z',
        url: 'https://company.zendesk.com/api/v2/users/35436',
        user_fields: {
          user_date: '2012-07-23T00:00:00Z',
          user_decimal: 5.1,
          user_dropdown: 'option_1',
        },
        verified: true,
      },
    ],
  },
} as const

export const TokenRequestExampleExample = {
  value: { auth_origin: 'sso_bypass_form', email: 'admin@example.com' },
} as const

export const TokenResponseExampleExample = { value: { success: true } } as const

export const TrialAccountRequestExampleExample = {
  value: {
    account: {
      help_desk_size: 'Large group',
      name: 'Sample Partner Account',
      remote_authentication: {
        fingerprint: '0123456789ABCDEF0123456789ABCDEF00000000',
        remote_login_url: 'https://saml.example.com/login',
        remote_logout_url: 'https://saml.example.com/logout',
        type: 'saml',
      },
      subdomain: 'partner12345',
    },
    address: { phone: '123-456-7890' },
    owner: { email: 'bob@example.com', name: 'Bob Owner' },
    partner: { name: 'BCSG', url: 'https://partner.example.com' },
  },
} as const

export const TrialAccountResponseExampleExample = {
  value: {
    account: {
      name: 'Sample Partner Account',
      subdomain: 'partner12345',
      url: 'https://partner12345.zendesk.com',
    },
  },
} as const

export const TriggerBulkUpdateRequestExampleExample = {
  value: {
    triggers: [
      { id: 25, position: 5 },
      { active: false, id: 26 },
      { category_id: '10027', id: 27 },
    ],
  },
} as const

export const TriggerDefinitionResponseExampleExample = {
  value: {
    definitions: {
      actions: [
        {
          group: 'ticket',
          nullable: false,
          repeatable: false,
          subject: 'status',
          title: 'Status',
          type: 'list',
          values: [
            { enabled: true, title: 'Open', value: 'open' },
            { enabled: true, title: 'Pending', value: 'pending' },
            { enabled: true, title: 'Solved', value: 'solved' },
            { enabled: true, title: 'Closed', value: 'closed' },
          ],
        },
      ],
      conditions_all: [
        {
          group: 'ticket',
          nullable: false,
          operators: [
            { terminal: false, title: 'Is', value: 'is' },
            { terminal: false, title: 'Is not', value: 'is_not' },
            { terminal: false, title: 'Less than', value: 'less_than' },
            { terminal: false, title: 'Greater than', value: 'greater_than' },
            { terminal: true, title: 'Changed', value: 'changed' },
            { terminal: false, title: 'Changed to', value: 'value' },
            { terminal: false, title: 'Changed from', value: 'value_previous' },
            { terminal: true, title: 'Not changed', value: 'not_changed' },
            { terminal: false, title: 'Not changed to', value: 'not_value' },
            { terminal: false, title: 'Not changed from', value: 'not_value_previous' },
          ],
          repeatable: false,
          subject: 'status',
          title: 'Status',
          type: 'list',
          values: [
            { enabled: true, title: 'New', value: 'new' },
            { enabled: true, title: 'Open', value: 'open' },
            { enabled: true, title: 'Pending', value: 'pending' },
            { enabled: true, title: 'Solved', value: 'solved' },
            { enabled: true, title: 'Closed', value: 'closed' },
          ],
        },
      ],
      conditions_any: [
        {
          group: 'ticket',
          nullable: true,
          operators: [
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
          ],
          repeatable: false,
          subject: 'custom_fields_20513432',
          title: 'Happy Gilmore',
          type: 'list',
        },
        {
          group: 'ticket',
          nullable: true,
          operators: [
            { terminal: true, title: 'Present', value: 'present' },
            { terminal: true, title: 'Not present', value: 'not_present' },
          ],
          repeatable: false,
          subject: 'custom_fields_86492341',
          title: 'total_time_field',
          type: 'list',
        },
      ],
    },
  },
} as const

export const TriggerReorderRequestExampleExample = {
  value: { trigger_ids: [324376, 564937, 164318] },
} as const

export const TriggerResponseExampleExample = {
  value: {
    trigger: {
      actions: [],
      active: true,
      category_id: '10026',
      conditions: {},
      created_at: '2012-09-25T22:50:26Z',
      description: 'Close and save a ticket',
      id: 25,
      position: 8,
      raw_title: 'Close and Save',
      title: 'Close and Save',
      updated_at: '2012-09-25T22:50:26Z',
      url: 'http://{subdomain}.zendesk.com/api/v2/triggers/25',
    },
  },
} as const

export const TriggerRevisionForbiddenErrorExampleExample = {
  value: {
    error: {
      message:
        'You do not have access to this page. Please contact the account owner of this help desk for further help.',
      title: 'Forbidden',
    },
  },
} as const

export const TriggerRevisionNotFoundErrorExampleExample = {
  value: {
    error: {
      message:
        "You've reached this page because what you were looking for does not exist or there's been an error.",
      title: 'Not Found',
    },
  },
} as const

export const TriggerRevisionResponseExampleExample = {
  value: {
    trigger_revision: {
      author_id: 3343,
      created_at: '2020-05-28T06:41:43Z',
      id: 1,
      snapshot: {
        actions: [{ field: 'notification_target', value: ['510312', '{}'] }],
        active: true,
        category_name: 'Notifications',
        conditions: {
          all: [],
          any: [{ field: 'current_tags', operator: 'includes', value: 'fire_bulk_1' }],
        },
        description: null,
        title: 'bulk_test_trigger_1',
      },
      url: 'https://example.zendesk.com/api/v2/triggers/261303831/revisions/1.json',
    },
  },
} as const

export const TriggerRevisionUnauthorizedErrorExampleExample = {
  value: {
    error: {
      message: 'You must supply credentials to complete this request',
      title: 'Unauthorized',
    },
  },
} as const

export const TriggerRevisionsResponseExampleExample = {
  value: {
    after_cursor: 'MTUwMTYwNzUyMi4wfHwxMzQ3NTMxNjcxfA==',
    after_url:
      'https://{subdomain}.zendesk.com/api/v2/triggers/{trigger_id}/revisions?cursor=MTUwMTYwNzUyMi4wfHwxMzQ3NTMxNjcxfA%3D%3D&limit=20',
    before_cursor: 'fDE1MDE1NzUxMjIuMHx8MTM0NzM0MzAxMQ==',
    before_url:
      'https://{subdomain}.zendesk.com/api/v2/triggers/{trigger_id}/revisions?cursor=fDE1MDE1NzUxMjIuMHx8MTM0NzM0MzAxMQ%3D%3D&limit=20',
    count: 1,
    trigger_revisions: [
      {
        author_id: 2,
        created_at: '2016-08-15T16:04:06Z',
        diff: {
          actions: [
            {
              field: [{ change: '=', content: 'notification_target' }],
              value: [{ change: '=', content: '510312' }],
            },
          ],
          active: [{ change: '=', content: true }],
          category_name: [],
          conditions: {
            all: [],
            any: [
              {
                field: [{ change: '=', content: 'current_tags' }],
                operator: [{ change: '=', content: 'includes' }],
                value: [{ change: '+', content: 'fire_bulk_1' }],
              },
            ],
          },
          description: [],
          source_id: 1,
          target_id: 2,
          title: [{ change: '=', content: 'Notify requester of comment update' }],
        },
        id: 100,
        snapshot: {
          actions: [{ field: 'notification_target', value: ['510312', '{}'] }],
          active: true,
          category_name: 'Notifications',
          conditions: {
            all: [],
            any: [{ field: 'current_tags', operator: 'includes', value: 'fire_bulk_1' }],
          },
          description: 'Notifies requester that a comment was updated',
          title: 'Notify requester of comment update',
        },
        url: 'https://{subdomain}.zendesk.com/api/v2/triggers/123/revisions/100.json',
      },
    ],
  },
} as const

export const TriggerUpdateRequestExampleExample = {
  value: { trigger: { category_id: '10026', title: 'Roger Wilco II' } },
} as const

export const TriggerWithCategoryRequestExampleExample = {
  value: {
    trigger: {
      actions: [{ field: 'group_id', value: '20455932' }],
      category_id: '10026',
      conditions: {
        all: [
          { field: 'status', operator: 'is', value: 'open' },
          { field: 'priority', operator: 'less_than', value: 'high' },
        ],
      },
      title: 'Roger Wilco',
    },
  },
} as const

export const TriggersActiveResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    triggers: [
      {
        actions: [],
        active: true,
        conditions: {},
        created_at: '2012-09-25T22:50:26Z',
        description: 'Close and save a ticket',
        id: 25,
        position: 8,
        raw_title: 'Close and Save',
        title: 'Close and Save',
        updated_at: '2012-09-25T22:50:26Z',
        url: 'http://{subdomain}.zendesk.com/api/v2/triggers/25',
      },
      {
        actions: [],
        active: true,
        conditions: {
          all: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'assignee_id', operator: 'is', value: '296220096' },
          ],
          any: [{ field: 'status', operator: 'less_than', value: 'solved' }],
        },
        created_at: '2012-09-25T22:50:26Z',
        description: 'Assign a ticket with a priority tag',
        id: 26,
        position: 9,
        raw_title: '{{dc.assign_priority_tag}}',
        title: 'Assign priority tag',
        updated_at: '2012-09-25T22:50:26Z',
        url: 'http://{subdomain}.zendesk.com/api/v2/triggers/26',
      },
    ],
  },
} as const

export const TriggersResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    triggers: [
      {
        actions: [],
        active: true,
        conditions: {},
        created_at: '2012-09-25T22:50:26Z',
        description: 'Close and save a ticket',
        id: 25,
        position: 8,
        raw_title: 'Close and Save',
        title: 'Close and Save',
        updated_at: '2012-09-25T22:50:26Z',
        url: 'http://{subdomain}.zendesk.com/api/v2/triggers/25',
      },
      {
        actions: [],
        active: false,
        conditions: {
          all: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'assignee_id', operator: 'is', value: '296220096' },
          ],
          any: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'custom_status_id', operator: 'includes', value: ['1', '2'] },
          ],
        },
        created_at: '2012-09-25T22:50:26Z',
        description: 'Assign a ticket with a priority tag',
        id: 26,
        position: 9,
        raw_title: '{{dc.assign_priority_tag}}',
        title: 'Assign priority tag',
        updated_at: '2012-09-25T22:50:26Z',
        url: 'http://{subdomain}.zendesk.com/api/v2/triggers/26',
      },
    ],
  },
} as const

export const TriggersSearchResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    triggers: [
      {
        actions: [],
        active: true,
        conditions: {
          all: [
            { field: 'status', operator: 'less_than', value: 'solved' },
            { field: 'assignee_id', operator: 'is', value: '296220096' },
          ],
          any: [{ field: 'status', operator: 'less_than', value: 'solved' }],
        },
        created_at: '2012-09-25T22:50:26Z',
        description: 'Close and save a ticket',
        id: 25,
        position: 9,
        raw_title: 'Close and Save',
        title: 'Close and Save',
        updated_at: '2012-09-25T22:50:26Z',
      },
      {
        actions: [],
        active: true,
        conditions: {},
        created_at: '2012-09-25T22:50:26Z',
        id: 28,
        position: 9,
        raw_title: '{{dc.close_and_redirect}}',
        title: 'Close and redirect to topics',
        updated_at: '2012-09-25T22:50:26Z',
      },
    ],
  },
} as const

export const TwitterChannelResponseExampleExample = {
  value: {
    monitored_twitter_handle: {
      created_at: '2010-05-13T22:07:08Z',
      id: 431,
      screen_name: '@zendeskops',
      twitter_user_id: 67923318930,
      updated_at: '2011-07-22T00:15:19Z',
    },
  },
} as const

export const TwitterChannelTwicketStatusResponseExampleExample = {
  value: { statuses: [{ favorited: true, id: 834, retweeted: false, user_followed: true }] },
} as const

export const TwitterChannelsResponseExampleExample = {
  value: {
    monitored_twitter_handles: [
      {
        created_at: '2009-05-13T00:07:08Z',
        id: 211,
        screen_name: '@zendesk',
        twitter_user_id: 67462376832,
        updated_at: '2011-07-22T00:11:12Z',
      },
      {
        created_at: '2010-05-13T22:07:08Z',
        id: 431,
        screen_name: '@zendeskops',
        twitter_user_id: 67923318930,
        updated_at: '2011-07-22T00:15:19Z',
      },
    ],
  },
} as const

export const UpdateApiTokenRequestExampleExample = {
  value: { api_token: { active: false } },
} as const

export const UpdateDeletionScheduleRequestExampleExample = {
  value: {
    deletion_schedule: {
      active: true,
      conditions: {
        all: [{ field: 'duration_since_last_update', operator: 'greater_than', value: 'P1Y' }],
        any: [],
      },
      description: 'Delete tickets older than 1 year',
      title: 'some schedule',
    },
  },
} as const

export const UpdateDeletionScheduleResponseExampleExample = {
  value: {
    deletion_schedule: {
      active: true,
      conditions: {
        all: [{ field: 'duration_since_last_update', operator: 'greater_than', value: 'P1Y' }],
        any: [],
      },
      default: false,
      description: 'Delete tickets older than 1 year',
      id: 7772196094461,
      title: 'some schedule',
      url: 'https://{some domain}.zendesk.com/api/v2/deletion_schedules/7772196094461',
    },
  },
} as const

export const UpdateGroupRequestExampleExample = {
  value: {
    group: { description: 'This group handles all support tickets', name: 'Updated Group Name' },
  },
} as const

export const UpdateMacroResponseExampleExample = {
  value: {
    macro: {
      actions: [{ field: 'status', value: 'solved' }],
      active: true,
      description: 'Sets the ticket status to `solved`',
      id: 25,
      position: 42,
      restriction: {},
      title: 'Close and Save',
    },
  },
} as const

export const UpdateManyUsersRequestExampleExample = {
  value: { user: { organization_id: 1 } },
} as const

export const UpdateOrganizationRequestExampleExample = {
  value: { organization: { notes: 'Something interesting' } },
} as const

export const UpdateOrganizationResponseExampleExample = {
  value: {
    organization: {
      created_at: '2018-11-14T00:14:52Z',
      details: 'caterpillar =)',
      domain_names: ['remain.com'],
      external_id: null,
      group_id: 1835962,
      id: 4112492,
      name: 'Groablet Enterprises',
      notes: 'Something Interesting',
      organization_fields: {
        datepudding: '2018-11-04T00:00:00+00:00',
        org_field_1: 'happy happy',
        org_field_2: 'teapot_kettle',
      },
      shared_comments: false,
      shared_tickets: false,
      tags: ['smiley', 'teapot_kettle'],
      updated_at: '2018-11-14T00:54:22Z',
      url: 'https://example.zendesk.com/api/v2/organizations/4112492',
    },
  },
} as const

export const UpdateUserRequestExampleExample = {
  value: { user: { name: 'Roger Wilco II' } },
} as const

export const UpdateUserResponseExampleExample = {
  value: { user: { id: 9873843, name: 'Roger Wilco II' } },
} as const

export const UpdateUserSeparationRequestExampleExample = {
  value: { user: { separation: { brand_id: 1001, scope: 'brand' } } },
} as const

export const UpdateUserSeparationResponseExampleExample = {
  value: {
    user: {
      email: 'alex@example.com',
      id: 101,
      name: 'Alex Example',
      separation: { brand_id: 1001, scope: 'brand' },
    },
  },
} as const

export const UserCloneRequestExampleExample = {
  value: { user: { separation: { brand_id: 1001, scope: 'brand' } } },
} as const

export const UserCloneResponseExampleExample = {
  summary: 'Normal Clone acceptance with a selected-field user excerpt',
  value: {
    brand_user_migration: {
      id: '01J8X4Q3Z9K7M2N5P8R6T0V1WY',
      job_status: {
        id: 'V3-clone-example',
        job_type: 'Brand User Migration',
        message: null,
        progress: null,
        results: null,
        status: 'queued',
        total: null,
        url: 'https://example.zendesk.com/api/v2/job_statuses/V3-clone-example.json',
      },
      migration_action: 'clone',
      migration_id: null,
      source_user: {
        created_at: '2026-11-01T10:00:00Z',
        default_group_id: null,
        email: 'alex@example.com',
        id: 101,
        last_login_at: null,
        name: 'Alex Example',
        organization_id: null,
        photo: null,
        signature: null,
        updated_at: '2026-11-19T10:00:00Z',
      },
      status: 'in_progress',
    },
  },
} as const

export const UserCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 102 } },
} as const

export const UserCreateResponseExampleExample = {
  value: {
    user: {
      custom_role_id: 123456,
      email: 'roge@example.org',
      id: 9873843,
      name: 'Roger Wilco',
      organization_id: 57542,
      role: 'agent',
      role_type: 0,
    },
  },
} as const

export const UserEntitlementsFullResponseExampleExample = {
  value: {
    entitlements: {
      chat: { is_active: true, name: 'admin' },
      explore: { is_active: true, name: 'admin' },
      guide: { is_active: true, name: 'admin' },
      talk: { is_active: true, name: 'lead' },
    },
  },
} as const

export const UserFieldCreateResponseExampleExample = {
  value: {
    user_field: {
      active: true,
      created_at: '2013-02-27T20:35:55Z',
      description: 'This field describes the support plan this user has',
      id: 75,
      key: 'support_description',
      position: 0,
      raw_description: 'This field describes the support plan this user has',
      raw_title: 'Support description',
      regexp_for_validation: null,
      title: 'Support description',
      type: 'text',
      updated_at: '2013-02-27T20:35:55Z',
      url: 'https://company.zendesk.com/api/v2/user_fields/75',
    },
  },
} as const

export const UserFieldOptionRequestExampleExample = {
  value: { custom_field_option: { name: 'Grapes', position: 2, value: 'grape' } },
} as const

export const UserFieldRequestExampleExample = {
  value: {
    user_field: {
      active: true,
      description: 'This field describes the support plan this user has',
      key: 'support_description',
      position: 0,
      title: 'Support description',
      type: 'text',
    },
  },
} as const

export const UserFieldResponseExampleExample = {
  value: {
    user_field: {
      active: true,
      created_at: '2012-10-16T16:04:06Z',
      description: 'Description of Custom Field',
      id: 7,
      key: 'custom_field_1',
      position: 9999,
      raw_description: '{{dc.my_description}}',
      raw_title: 'Custom Field 1',
      regexp_for_validation: null,
      title: 'Custom Field 1',
      type: 'text',
      updated_at: '2012-10-16T16:04:06Z',
      url: 'https://company.zendesk.com/api/v2/user_fields/7',
    },
  },
} as const

export const UserFieldUpdateRequestExampleExample = {
  value: { user_field: { title: 'Support description' } },
} as const

export const UserFieldUpdateResponseExampleExample = {
  value: {
    user_field: {
      active: true,
      created_at: '2013-02-27T20:35:55Z',
      description: 'This field describes the support plan this user has',
      id: 75,
      key: 'support_description',
      position: 0,
      raw_description: 'This field describes the support plan this user has',
      raw_title: 'Support description',
      regexp_for_validation: null,
      title: 'Support description',
      type: 'text',
      updated_at: '2013-02-27T20:35:55Z',
      url: 'https://company.zendesk.com/api/v2/user_fields/75',
    },
  },
} as const

export const UserFieldsReorderRequestExampleExample = { value: { user_field_ids: [3, 4] } } as const

export const UserFieldsResponseExampleExample = {
  value: {
    count: 1,
    next_page: null,
    previous_page: null,
    user_fields: [
      {
        active: true,
        created_at: '2012-10-16T16:04:06Z',
        description: 'Description of Custom Field',
        id: 7,
        key: 'custom_field_1',
        position: 9999,
        raw_description: '{{dc.my_description}}',
        raw_title: 'Custom Field 1',
        regexp_for_validation: null,
        title: 'Custom Field 1',
        type: 'text',
        updated_at: '2012-10-16T16:04:06Z',
        url: 'https://company.zendesk.com/api/v2/user_fields/7',
      },
    ],
  },
} as const

export const UserIdentitiesResponseExampleExample = {
  value: {
    identities: [
      {
        created_at: '2011-07-20T22:55:29Z',
        id: 35436,
        primary: true,
        type: 'email',
        updated_at: '2011-07-20T22:55:29Z',
        user_id: 135,
        value: 'someone@example.com',
        verification_method: 'low',
        verified: true,
      },
      {
        created_at: '2012-02-12T14:25:21Z',
        id: 77136,
        primary: false,
        type: 'twitter',
        updated_at: '2012-02-12T14:25:21Z',
        user_id: 135,
        value: 'didgeridooboy',
        verification_method: 'low',
        verified: true,
      },
      {
        created_at: '2012-02-12T14:25:21Z',
        id: 88136,
        primary: true,
        type: 'phone_number',
        updated_at: '2012-02-12T14:25:21Z',
        user_id: 135,
        value: '+1 555-123-4567',
        verification_method: 'low',
        verified: true,
      },
    ],
  },
} as const

export const UserIdentityCreateRequestExampleExample = {
  value: { identity: { type: 'email', value: 'foo@bar.com' } },
} as const

export const UserIdentityCreateResponseExampleExample = {
  value: {
    identity: {
      created_at: '2012-02-12T14:25:21Z',
      id: 77938,
      primary: false,
      type: 'twitter',
      updated_at: '2012-02-12T14:25:21Z',
      user_id: 13531,
      value: 'cabanaboy',
      verification_method: 'none',
      verified: false,
    },
  },
} as const

export const UserIdentityResponseExampleExample = {
  value: {
    identity: {
      created_at: '2012-02-12T14:25:21Z',
      id: 77938,
      primary: false,
      type: 'twitter',
      updated_at: '2012-02-12T14:25:21Z',
      user_id: 13531,
      value: 'cabanaboy',
      verified: false,
    },
  },
} as const

export const UserIdentityUpdateRequestExampleExample = {
  value: { identity: { value: 'foo@bar.com' } },
} as const

export const UserIdentityUpdateResponseExampleExample = {
  value: {
    identity: {
      created_at: '2011-07-20T22:55:29Z',
      deliverable_state: 'deliverable',
      id: 35436,
      primary: true,
      type: 'email',
      updated_at: '2011-07-20T22:55:29Z',
      user_id: 135,
      value: 'someone@example.com',
      verification_method: 'low',
      verified: true,
    },
  },
} as const

export const UserMigrationEligibilityResponseExampleExample = {
  value: { clone: true, merge: false, move_references: false, update: true },
} as const

export const UserMigrationEnqueueFailedExampleExample = {
  value: {
    description: 'An error occurred while enqueuing UserMigratorJob. Try again later.',
    error: 'EnqueueFailed',
  },
} as const

export const UserMigrationForbiddenExampleExample = {
  value: {
    error: {
      message:
        'You do not have access to this page. Please contact the account owner of this help desk for further help.',
      title: 'Forbidden',
    },
  },
} as const

export const UserMigrationInProgressExampleExample = {
  value: {
    error: {
      message: 'A migration for this user is already in progress. Try again later.',
      title: 'Migration in progress',
    },
  },
} as const

export const UserMigrationInactiveExampleExample = {
  value: {
    error: {
      message: 'The migration is not active or the migration ID is invalid.',
      title: 'Inactive migration',
    },
  },
} as const

export const UserMigrationNotFoundExampleExample = {
  value: { description: 'Not found', error: 'RecordNotFound' },
} as const

export const UserMigrationOAuthForbiddenExampleExample = {
  value: { description: 'You are missing the following required scopes: read', error: 'Forbidden' },
} as const

export const UserMigrationTooManyJobsExampleExample = {
  value: {
    current_job_ids: ['V3-existing-example'],
    description: 'Too many UserMigratorJob jobs are currently queued or running. Try again later.',
    error: 'TooManyJobs',
  },
} as const

export const UserMigrationUnauthorizedExampleExample = {
  value: {
    error: {
      message: 'You must supply credentials to complete this request',
      title: 'Unauthorized',
    },
  },
} as const

export const UserMigrationUnavailableExampleExample = {
  value: {
    error: {
      message:
        "The user's interactions could not be checked because a service is temporarily unavailable. Try again in a moment.",
      title: 'User interactions unavailable',
    },
  },
} as const

export const UserMoveReferencesRequestExampleExample = {
  value: { brand: { id: 1001 }, user: { id: 202 } },
} as const

export const UserMoveReferencesResponseExampleExample = {
  summary: 'Normal reference-move acceptance with a selected-field user excerpt',
  value: {
    brand_user_migration: {
      id: '01J8X4Q7H2F5D8C6B9A4E3R1TY',
      job_status: {
        id: 'V3-move-references-example',
        job_type: 'Brand User Migration',
        message: null,
        progress: null,
        results: null,
        status: 'queued',
        total: null,
        url: 'https://example.zendesk.com/api/v2/job_statuses/V3-move-references-example.json',
      },
      migration_action: 'move_references',
      migration_id: null,
      source_user: { email: 'alex@example.com', id: 101, name: 'Alex Example' },
      status: 'in_progress',
    },
  },
} as const

export const UserOrganizationMembershipCreateRequestExampleExample = {
  value: { organization_membership: { organization_id: 88 } },
} as const

export const UserPasswordRequirementsResponseExampleExample = {
  value: {
    requirements: ['must be at least 5 characters', 'must be different from email address'],
  },
} as const

export const UserRelatedResponseExampleExample = {
  value: {
    user_related: {
      assigned_tickets: 5,
      ccd_tickets: 3,
      organization_subscriptions: 1,
      requested_tickets: 10,
    },
  },
} as const

export const UserRequestExampleExample = {
  value: {
    user: {
      agent_brand_ids: [8119246973690, 8119246973691, 8119246973692],
      custom_role_id: 123456,
      email: 'roge@example.org',
      identities: [
        { type: 'email', value: 'test@user.com' },
        { type: 'twitter', value: 'tester84' },
      ],
      name: 'Roger Wilco',
      organization: { name: 'VIP Customers' },
      role: 'agent',
    },
  },
} as const

export const UserResponseExampleExample = {
  value: { user: { id: 35436, name: 'Johnny Agent' } },
} as const

export const UserSeatsResponseExampleExample = {
  value: { user_seats: [{ role: 1, seat_type: 'voice', user_id: 35436 }] },
} as const

export const UserSettingsResponseExampleExample = {
  value: {
    settings: {
      admin_center: { has_admin_center_side_nav_open: true },
      lotus: {
        agent_workspace_theme_preference: '0',
        agent_workspace_theme_preference_for_conversation_panel: '0',
        keyboard_shortcuts_enabled: false,
        macro_shortcuts_enabled: false,
        show_onboarding_tooltips: true,
        show_reporting_video_tutorial: true,
        show_welcome_dialog: true,
        two_factor_authentication: false,
      },
    },
  },
} as const

export const UserSuspensionsListResponseExampleExample = {
  value: {
    links: {
      next: 'https://example.zendesk.com/api/v2/user_suspensions?page[size]=25&page[after]=xxx',
      prev: null,
    },
    meta: { after_cursor: 'xxx', before_cursor: null, has_more: true },
    user_suspensions: [
      {
        additional_comments: 'User was impersonating other users',
        id: '01J4JXETB5Q4RZHHG0KYZE1W4V',
        reason: 'impersonating_others',
        suspended_at: '2024-08-06T03:59:19Z',
        suspended_by: { id: 6815177267197, name: 'Agent BBB' },
        suspended_by_actor: { id: '6815177267197', zrn_type: 'agent' },
        suspended_user: { email: 'userAAA@test.com', id: 4398314947583, name: 'User AAA' },
      },
    ],
  },
} as const

export const UsersCreateManyRequestExampleExample = {
  value: {
    users: [
      {
        agent_brand_ids: [8119246973690, 8119246973691, 8119246973692],
        email: 'roge@example.org',
        name: 'Roger Wilco',
        organization_id: 567812345,
        role: 'agent',
      },
      { email: 'woge@example.org', name: 'Woger Rilco', role: 'admin' },
    ],
  },
} as const

export const UsersRequestExampleExample = {
  value: {
    users: [
      {
        agent_brand_ids: [8119246973690, 8119246973691, 8119246973692],
        custom_role_id: 123456,
        email: 'roge@example.org',
        identities: [
          { type: 'email', value: 'test@user.com' },
          { type: 'twitter', value: 'tester84' },
        ],
        name: 'Roger Wilco',
        organization: { name: 'VIP Customers' },
        role: 'agent',
      },
      {
        email: 'woge@example.org',
        external_id: 'account_54321',
        name: 'Woger Rilco',
        role: 'admin',
      },
    ],
  },
} as const

export const UsersResponseExampleExample = {
  value: {
    users: [
      { id: 223443, name: 'Johnny Agent' },
      { id: 8678530, name: 'James A. Rosen' },
    ],
  },
} as const

export const ViewCategoriesBadRequestResponseExampleYamlExample = {
  value: { errors: [{ code: 'InvalidViewCategory', title: 'Name cannot be blank' }] },
} as const

export const ViewCategoriesForbiddenResponseExampleExample = {
  value: {
    errors: [
      {
        code: 'ViewCategoriesNotEnabled',
        title: 'View categories are not enabled for your account.',
      },
    ],
  },
} as const

export const ViewCategoriesResponseExampleExample = {
  value: {
    view_categories: [
      {
        created_at: '2024-09-12T07:04:15Z',
        id: '10001',
        name: 'Your unsolved tickets Updated',
        parent_id: null,
        position: 1,
        updated_at: '2024-09-12T07:04:15Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/view_categories/10001',
      },
      {
        created_at: '2024-09-12T07:05:21Z',
        id: '10002',
        name: 'All unsolved tickets',
        parent_id: null,
        position: 2,
        updated_at: '2024-09-12T07:05:21Z',
        url: 'https://{subdomain}.zendesk.com/api/v2/view_categories/10002',
      },
    ],
  },
} as const

export const ViewCountResponseExampleExample = {
  value: {
    view_count: {
      fresh: true,
      pretty: '~700',
      url: 'https://company.zendesk.com/api/v2/views/25/count',
      value: 719,
      view_id: 25,
    },
  },
} as const

export const ViewCountsResponseExampleExample = {
  value: {
    view_counts: [
      {
        fresh: true,
        pretty: '~700',
        url: 'https://company.zendesk.com/api/v2/views/25/count',
        value: 719,
        view_id: 25,
      },
      {
        fresh: false,
        pretty: '...',
        url: 'https://company.zendesk.com/api/v2/views/78/count',
        value: null,
        view_id: 78,
      },
    ],
  },
} as const

export const ViewCreateRequestExampleExample = {
  value: {
    view: {
      all: [
        { field: 'status', operator: 'is', value: 'open' },
        { field: 'priority', operator: 'less_than', value: 'high' },
      ],
      any: [{ field: 'current_tags', operator: 'includes', value: 'hello' }],
      title: 'Roger Wilco',
    },
  },
} as const

export const ViewCreateResponseExampleExample = {
  value: {
    view: {
      active: true,
      conditions: {
        all: [
          { field: 'status', operator: 'is', value: 'open' },
          { field: 'priority', operator: 'less_than', value: 'high' },
        ],
        any: [{ field: 'current_tags', operator: 'includes', value: 'hello' }],
      },
      id: 9873843,
      title: 'Roger Wilco',
    },
  },
} as const

export const ViewExecuteResponseExampleExample = {
  value: {
    columns: [
      { id: 'locale', title: 'Locale' },
      { id: 5, title: 'Account' },
    ],
    groups: [],
    rows: [{ group: 1, locale: 'en-US', ticket: {} }],
    view: { id: 25 },
  },
} as const

export const ViewExportResponseExampleExample = {
  value: { export: { status: 'starting', view_id: 25 } },
} as const

export const ViewListTicketsResponseEXampleExample = {
  value: {
    tickets: [
      { id: 35436, requester_id: 20978392, subject: 'Help I need somebody!' },
      { id: 20057623, requester_id: 20978392, subject: 'Not just anybody!' },
    ],
  },
} as const

export const ViewPreviewCountRequestExampleExample = {
  value: { view: { all: [{ field: 'status', operator: 'is', value: 'open' }] } },
} as const

export const ViewPreviewRequestExampleExample = {
  value: {
    view: {
      all: [{ field: 'status', operator: 'is', value: 'open' }],
      output: { columns: ['subject'] },
    },
  },
} as const

export const ViewPreviewResponseExampleExample = {
  value: {
    columns: [{ id: 'subject', title: 'Subject' }],
    rows: [{ subject: 'en-US', ticket: {} }],
  },
} as const

export const ViewResponseExampleExample = {
  value: {
    view: {
      active: true,
      conditions: {},
      description: 'View for recent tickets',
      execution: {},
      id: 25,
      position: 3,
      restriction: {},
      title: 'Tickets updated less than 12 Hours',
    },
  },
} as const

export const ViewUpdateRequestExampleExample = {
  value: { view: { title: 'Roger Wilco II' } },
} as const

export const ViewUpdateResponseExampleExample = {
  value: {
    view: {
      active: true,
      conditions: {},
      description: 'View for recent tickets',
      execution: {},
      id: 25,
      position: 3,
      restriction: {},
      title: 'Roger Wilco II',
    },
  },
} as const

export const ViewsActiveResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    views: [
      {
        active: true,
        conditions: {},
        description: 'View for recent tickets',
        execution: {},
        id: 25,
        position: 3,
        restriction: {},
        title: 'Tickets updated less than 12 Hours',
      },
      {
        active: true,
        conditions: {},
        description: 'View for tickets that are not assigned',
        execution: {},
        id: 23,
        position: 7,
        restriction: {},
        title: 'Unassigned tickets',
      },
    ],
  },
} as const

export const ViewsCountResponseExampleExample = {
  value: { count: { refreshed_at: '2020-04-06T02:18:17Z', value: 16 } },
} as const

export const ViewsResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    views: [
      {
        active: true,
        conditions: {},
        description: 'View for recent tickets',
        execution: {},
        id: 25,
        position: 3,
        restriction: {},
        title: 'Tickets updated less than 12 Hours',
      },
      {
        active: false,
        conditions: {},
        description: 'View for tickets that are not assigned',
        execution: {},
        id: 23,
        position: 7,
        restriction: {},
        title: 'Unassigned tickets',
      },
    ],
  },
} as const

export const ViewsUpdateManyResponseExampleExample = {
  value: {
    views: [
      {
        active: true,
        conditions: {},
        description: 'View for recent tickets',
        execution: {},
        id: 123,
        position: 8,
        restriction: {},
        title: 'Tickets updated less than 12 Hours',
      },
    ],
  },
} as const

export const WhatsappTemplateLanguagesResponseExampleExample = {
  value: {
    integration_id: '5f3a1b2c4d5e6f7a8b9c0d1e',
    whatsapp_template_languages: [
      { code: 'en_US', label: 'English (United States)' },
      { code: 'es_ES', label: 'Spanish (Spain)' },
      { code: 'pt_BR', label: 'Portuguese (Brazil)' },
    ],
  },
} as const

export const WhatsappTemplatesResponseExampleExample = {
  value: {
    count: 2,
    next_page: null,
    previous_page: null,
    syncing: false,
    whatsapp_templates: [
      {
        category: 'UTILITY',
        components: [{ text: 'Hi {{1}}, your order {{2}} has shipped.', type: 'BODY' }],
        created_at: '2026-09-14T14:32:27Z',
        id: '01JBQ8Z5K7N3M9P2R4T6V8X0YA',
        integrations: [{ id: '5f3a1b2c4d5e6f7a8b9c0d1e', name: 'WhatsApp Support' }],
        is_active: true,
        language: 'en_US',
        name: 'order_confirmation',
        status: 'approved',
        template_id: '1234567890',
        updated_at: '2026-09-17T17:24:25Z',
      },
      {
        category: 'UTILITY',
        components: [{ text: 'Reminder: your appointment is on {{1}}.', type: 'BODY' }],
        created_at: '2026-09-14T14:32:27Z',
        id: '01JBQ8Z5K7N3M9P2R4T6V8X0YB',
        integrations: [],
        is_active: false,
        language: 'en_US',
        name: 'appointment_reminder',
        status: 'approved',
        template_id: '1234567891',
        updated_at: '2026-09-17T17:24:25Z',
      },
    ],
  },
} as const
