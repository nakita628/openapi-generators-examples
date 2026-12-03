import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getAdminBackupsJsonHandler = defineHandler({
  response: {
    '~standard': type(
      type(type({ filename: 'string', last_modified: 'string', size: 'number.integer' })).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
})

export const postAdminBackupsJsonHandler = defineHandler({
  json: { '~standard': type({ with_uploads: 'boolean', '+': 'reject' })['~standard'] },
  response: { '~standard': type({ success: 'string', '+': 'reject' })['~standard'] },
})

export const getAdminBackupsFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
})

export const putAdminBackupsFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const getAdminBadgesJsonHandler = defineHandler({
  response: {
    '~standard': type({
      admin_badges: type({
        badge_grouping_ids: 'unknown[]',
        badge_ids: 'unknown[]',
        badge_type_ids: 'unknown[]',
        protected_system_fields: 'unknown[]',
        triggers: type({
          none: 'number.integer',
          post_action: 'number.integer',
          post_revision: 'number.integer',
          trust_level_change: 'number.integer',
          user_change: 'number.integer',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      badge_groupings: type(
        type({
          description: 'string | null',
          id: 'number.integer',
          name: 'string',
          position: 'number.integer',
          system: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      badge_types: type(
        type({ id: 'number.integer', name: 'string', sort_order: 'number.integer', '+': 'reject' }),
      ).array(),
      badges: type(
        type({
          allow_title: 'boolean',
          auto_revoke: 'boolean',
          badge_grouping_id: 'number.integer',
          badge_type_id: 'number.integer',
          description: 'string',
          enabled: 'boolean',
          grant_count: 'number.integer',
          'i18n_name?': 'string | null',
          icon: 'string',
          id: 'number.integer',
          image_url: 'string | null',
          listable: 'boolean',
          long_description: 'string',
          manually_grantable: 'boolean',
          multiple_grant: 'boolean',
          name: 'string',
          query: 'string | null',
          show_posts: 'boolean',
          slug: 'string',
          system: 'boolean',
          target_posts: 'boolean',
          trigger: 'number.integer | null',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const postAdminBadgesJsonHandler = defineHandler({
  json: {
    '~standard': type({
      badge_type_id: type('number.integer').describe(
        'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
      ),
      name: type('string').describe('The name for the new badge.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      badge: type({
        allow_title: 'boolean',
        auto_revoke: 'boolean',
        badge_grouping_id: 'number.integer',
        badge_type_id: 'number.integer',
        description: 'string',
        enabled: 'boolean',
        grant_count: 'number.integer',
        icon: 'string',
        id: 'number.integer',
        image_url: 'string | null',
        listable: 'boolean',
        long_description: 'string',
        manually_grantable: 'boolean',
        multiple_grant: 'boolean',
        name: 'string',
        query: 'string | null',
        show_posts: 'boolean',
        slug: 'string',
        system: 'boolean',
        target_posts: 'boolean',
        trigger: 'string | null',
        '+': 'reject',
      }),
      badge_types: type(
        type({ id: 'number.integer', name: 'string', sort_order: 'number.integer', '+': 'reject' }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const putAdminBadgesIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      badge_type_id: type('number.integer').describe(
        'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
      ),
      name: type('string').describe('The name for the new badge.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      badge: type({
        allow_title: 'boolean',
        auto_revoke: 'boolean',
        badge_grouping_id: 'number.integer',
        badge_type_id: 'number.integer',
        description: 'string',
        enabled: 'boolean',
        grant_count: 'number.integer',
        icon: 'string',
        id: 'number.integer',
        image_url: 'string | null',
        listable: 'boolean',
        long_description: 'string',
        manually_grantable: 'boolean',
        multiple_grant: 'boolean',
        name: 'string',
        query: 'string | null',
        show_posts: 'boolean',
        slug: 'string',
        system: 'boolean',
        target_posts: 'boolean',
        trigger: 'string | null',
        '+': 'reject',
      }),
      badge_types: type(
        type({ id: 'number.integer', name: 'string', sort_order: 'number.integer', '+': 'reject' }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteAdminBadgesIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postAdminGroupsJsonHandler = defineHandler({
  json: {
    '~standard': type({
      group: type({
        'automatic_membership_email_domains?': type('string').describe('pipe|separated'),
        'bio_raw?': type('string').describe('About Group'),
        'default_notification_level?': 'number.integer',
        'flair_bg_color?': 'string',
        'flair_icon?': 'string',
        'flair_upload_id?': 'number.integer',
        'full_name?': 'string',
        'muted_category_ids?': 'number.integer[]',
        name: 'string',
        'owner_usernames?': type('string').describe('comma,separated'),
        'primary_group?': 'boolean',
        'public_admission?': 'boolean',
        'public_exit?': 'boolean',
        'regular_category_ids?': 'number.integer[]',
        'tracking_category_ids?': 'number.integer[]',
        'usernames?': type('string').describe('comma,separated'),
        'visibility_level?': 'number.integer',
        'watching_category_ids?': 'number.integer[]',
        'watching_first_post_category_ids?': 'number.integer[]',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      basic_group: type({
        allow_membership_requests: 'boolean',
        automatic: 'boolean',
        bio_cooked: 'string | null',
        bio_excerpt: 'string | null',
        bio_raw: 'string | null',
        can_admin_group: 'boolean',
        'can_edit_group?': 'boolean',
        can_see_members: 'boolean',
        default_notification_level: 'number.integer',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        flair_url: 'string | null',
        full_name: 'string | null',
        grant_trust_level: 'string | null',
        has_messages: 'boolean',
        id: 'number.integer',
        incoming_email: 'string | null',
        members_visibility_level: 'number.integer',
        membership_request_template: 'string | null',
        mentionable_level: 'number.integer',
        messageable_level: 'number.integer',
        name: 'string',
        primary_group: 'boolean',
        public_admission: 'boolean',
        public_exit: 'boolean',
        publish_read_state: 'boolean',
        title: 'string | null',
        user_count: 'number.integer',
        visibility_level: 'number.integer',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteAdminGroupsIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ success: 'string', '+': 'reject' })['~standard'] },
})

export const getAdminUsersListFlagJsonHandler = defineHandler({
  param: {
    '~standard': type({ flag: "'active' | 'new' | 'staff' | 'suspended' | 'blocked' | 'suspect'" })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'order?':
        "'created' | 'last_emailed' | 'seen' | 'username' | 'email' | 'trust_level' | 'days_visited' | 'posts_read' | 'topics_viewed' | 'posts' | 'read_time'",
      'asc?': "'true'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'show_emails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          active: 'boolean',
          admin: 'boolean',
          avatar_template: 'string',
          created_at: 'string',
          created_at_age: 'number | null',
          days_visited: 'number.integer',
          'email?': 'string',
          flag_level: 'number.integer',
          id: 'number.integer',
          last_emailed_age: 'number | null',
          last_emailed_at: 'string | null',
          last_seen_age: 'number | null',
          last_seen_at: 'string | null',
          manual_locked_trust_level: 'string | null',
          moderator: 'boolean',
          name: 'string | null',
          post_count: 'number.integer',
          posts_read_count: 'number.integer',
          'secondary_emails?': 'unknown[]',
          staged: 'boolean',
          time_read: 'number.integer',
          title: 'string | null',
          topics_entered: 'number.integer',
          trust_level: 'number.integer',
          username: 'string',
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
})

export const getAdminUsersIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      active: 'boolean',
      admin: 'boolean',
      api_key_count: 'number.integer',
      approved_by: type(
        type({
          avatar_template: 'string',
          id: 'number.integer',
          name: 'string',
          username: 'string',
          '+': 'reject',
        }),
      ).or('null'),
      'associated_accounts?': 'unknown[]',
      avatar_template: 'string',
      badge_count: 'number.integer',
      bounce_score: 'number.integer | null',
      can_activate: 'boolean',
      can_be_anonymized: 'boolean',
      can_be_deleted: 'boolean',
      can_be_merged: 'boolean',
      can_deactivate: 'boolean',
      can_delete_all_posts: 'boolean',
      can_delete_sso_record: 'boolean',
      can_disable_second_factor: 'boolean',
      can_grant_admin: 'boolean',
      can_grant_moderation: 'boolean',
      can_impersonate: 'boolean',
      can_revoke_admin: 'boolean',
      can_revoke_moderation: 'boolean',
      can_send_activation_email: 'boolean',
      can_view_action_logs: 'boolean',
      created_at: 'string',
      created_at_age: 'number | null',
      days_visited: 'number.integer',
      external_ids: type({}),
      flag_level: 'number.integer',
      flags_given_count: 'number.integer',
      flags_received_count: 'number.integer',
      full_suspend_reason: 'string | null',
      groups: type(
        type({
          allow_membership_requests: 'boolean',
          automatic: 'boolean',
          bio_cooked: 'string | null',
          bio_excerpt: 'string | null',
          bio_raw: 'string | null',
          can_admin_group: 'boolean',
          can_see_members: 'boolean',
          default_notification_level: 'number.integer',
          display_name: 'string',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          flair_url: 'string | null',
          full_name: 'string | null',
          grant_trust_level: 'string | null',
          has_messages: 'boolean',
          id: 'number.integer',
          incoming_email: 'string | null',
          members_visibility_level: 'number.integer',
          membership_request_template: 'string | null',
          mentionable_level: 'number.integer',
          messageable_level: 'number.integer',
          name: 'string',
          primary_group: 'boolean',
          public_admission: 'boolean',
          public_exit: 'boolean',
          publish_read_state: 'boolean',
          title: 'string | null',
          user_count: 'number.integer',
          visibility_level: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      id: 'number.integer',
      ip_address: 'string',
      last_emailed_age: 'number | null',
      last_emailed_at: 'string | null',
      last_seen_age: 'number | null',
      last_seen_at: 'string | null',
      like_count: 'number.integer',
      like_given_count: 'number.integer',
      manual_locked_trust_level: 'string | null',
      moderator: 'boolean',
      name: 'string | null',
      'next_penalty?': 'string',
      'penalty_counts?': type({
        silenced: 'number.integer',
        suspended: 'number.integer',
        '+': 'reject',
      }),
      post_count: 'number.integer',
      'post_edits_count?': 'number.integer | null',
      posts_read_count: 'number.integer',
      primary_group_id: 'string | null',
      private_topics_count: 'number.integer',
      registration_ip_address: 'string | null',
      reset_bounce_score_after: 'string | null',
      silence_reason: 'string | null',
      silenced_by: 'string | null',
      single_sign_on_record: 'string | null',
      staged: 'boolean',
      suspended_by: 'string | null',
      time_read: 'number.integer',
      title: 'string | null',
      'tl3_requirements?': type({
        days_visited: 'number.integer',
        max_flagged_by_users: 'number.integer',
        max_flagged_posts: 'number.integer',
        min_days_visited: 'number.integer',
        min_likes_given: 'number.integer',
        min_likes_received: 'number.integer',
        min_likes_received_days: 'number.integer',
        min_likes_received_users: 'number.integer',
        min_posts_read: 'number.integer',
        min_posts_read_all_time: 'number.integer',
        min_topics_replied_to: 'number.integer',
        min_topics_viewed: 'number.integer',
        min_topics_viewed_all_time: 'number.integer',
        num_flagged_by_users: 'number.integer',
        num_flagged_posts: 'number.integer',
        num_likes_given: 'number.integer',
        num_likes_received: 'number.integer',
        num_likes_received_days: 'number.integer',
        num_likes_received_users: 'number.integer',
        num_topics_replied_to: 'number.integer',
        on_grace_period: 'boolean',
        penalty_counts: type({
          silenced: 'number.integer',
          suspended: 'number.integer',
          total: 'number.integer',
          '+': 'reject',
        }),
        posts_read: 'number.integer',
        posts_read_all_time: 'number.integer',
        requirements_lost: 'boolean',
        requirements_met: 'boolean',
        time_period: 'number.integer',
        topics_viewed: 'number.integer',
        topics_viewed_all_time: 'number.integer',
        trust_level_locked: 'boolean',
        '+': 'reject',
      }),
      topic_count: 'number.integer',
      topics_entered: 'number.integer',
      trust_level: 'number.integer',
      username: 'string',
      warnings_received_count: 'number.integer',
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteAdminUsersIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'block_email?': 'boolean',
      'block_ip?': 'boolean',
      'block_urls?': 'boolean',
      'delete_posts?': 'boolean',
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ deleted: 'boolean', '+': 'reject' })['~standard'] },
})

export const putAdminUsersIdAnonymizeJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ success: 'string', username: 'string', '+': 'reject' })['~standard'],
  },
})

export const postAdminUsersIdLogOutJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ success: 'string', '+': 'reject' })['~standard'] },
})

export const putAdminUsersIdSilenceJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'message?': type('string').describe('Will send an email with this message when present'),
      'post_action?': 'string',
      'reason?': 'string',
      'silenced_till?': 'string',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      silence: type({
        silence_reason: 'string',
        silenced: 'boolean',
        silenced_at: 'string',
        silenced_by: type({
          avatar_template: 'string',
          id: 'number.integer',
          name: 'string',
          username: 'string',
          '+': 'reject',
        }),
        silenced_till: 'string',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const putAdminUsersIdSuspendJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'message?': type('string').describe('Will send an email with this message when present'),
      'post_action?': 'string',
      reason: 'string',
      suspend_until: 'string',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      suspension: type({
        full_suspend_reason: 'string',
        suspend_reason: 'string',
        suspended_at: 'string',
        suspended_by: type({
          avatar_template: 'string',
          id: 'number.integer',
          name: 'string',
          username: 'string',
          '+': 'reject',
        }),
        suspended_till: 'string',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getCIdShowJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      category: type({
        all_topics_wiki: 'boolean',
        allow_badges: 'boolean',
        'allow_global_tags?': 'boolean',
        allow_unlimited_owner_edits_on_first_post: 'boolean',
        'allowed_tag_groups?': 'unknown[]',
        'allowed_tags?': 'unknown[]',
        auto_close_based_on_last_post: 'boolean',
        auto_close_hours: 'string | null',
        available_groups: 'unknown[]',
        can_delete: 'boolean',
        can_edit: 'boolean',
        color: 'string',
        custom_fields: type({ '+': 'reject' }),
        default_list_filter: 'string',
        default_slow_mode_seconds: 'string | null',
        default_top_period: 'string',
        default_view: 'string | null',
        description: 'string | null',
        description_excerpt: 'string | null',
        description_text: 'string | null',
        email_in: 'string | null',
        email_in_allow_strangers: 'boolean',
        'form_template_ids?': 'unknown[]',
        group_permissions: type(
          type({ group_name: 'string', permission_type: 'number.integer', '+': 'reject' }),
        ).array(),
        has_children: 'string | null',
        id: 'number.integer',
        mailinglist_mirror: 'boolean',
        minimum_required_tags: 'number.integer',
        name: 'string',
        navigate_to_first_post_after_read: 'boolean',
        notification_level: 'number.integer',
        num_featured_topics: 'number.integer',
        permission: 'number.integer | null',
        position: 'number.integer',
        post_count: 'number.integer',
        read_only_banner: 'string | null',
        read_restricted: 'boolean',
        required_tag_groups: type(
          type({ min_count: 'number.integer', name: 'string', '+': 'reject' }),
        ).array(),
        search_priority: 'number.integer',
        show_subcategory_list: 'boolean',
        slug: 'string',
        sort_ascending: 'string | null',
        sort_order: 'string | null',
        subcategory_list_style: 'string',
        text_color: 'string',
        topic_count: 'number.integer',
        topic_featured_link_allowed: 'boolean',
        topic_template: 'string | null',
        topic_url: 'string | null',
        uploaded_background: 'string | null',
        uploaded_logo: 'string | null',
        uploaded_logo_dark: 'string | null',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getCSlugIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      slug: 'string',
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'primary_groups?': 'unknown[]',
      topic_list: type({
        can_create_topic: 'boolean',
        per_page: 'number.integer',
        'top_tags?': 'unknown[]',
        topics: type(
          type({
            archetype: 'string',
            archived: 'boolean',
            bookmarked: 'string | null',
            bumped: 'boolean',
            bumped_at: 'string',
            category_id: 'number.integer',
            closed: 'boolean',
            created_at: 'string',
            excerpt: 'string',
            fancy_title: 'string',
            featured_link: 'string | null',
            has_summary: 'boolean',
            highest_post_number: 'number.integer',
            id: 'number.integer',
            image_url: 'string | null',
            last_posted_at: 'string',
            last_poster_username: 'string',
            like_count: 'number.integer',
            liked: 'string | null',
            pinned: 'boolean',
            pinned_globally: 'boolean',
            posters: type(
              type({
                description: 'string',
                extras: 'string',
                primary_group_id: 'string | null',
                user_id: 'number.integer',
                '+': 'reject',
              }),
            ).array(),
            posts_count: 'number.integer',
            reply_count: 'number.integer',
            slug: 'string',
            title: 'string',
            unpinned: 'string | null',
            unseen: 'boolean',
            views: 'number.integer',
            visible: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      'users?': type(
        type({
          avatar_template: 'string',
          id: 'number.integer',
          name: 'string',
          username: 'string',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const getCategoriesJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'include_subcategories?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      category_list: type({
        can_create_category: 'boolean',
        can_create_topic: 'boolean',
        categories: type(
          type({
            can_edit: 'boolean',
            color: 'string',
            default_list_filter: 'string',
            default_top_period: 'string',
            default_view: 'string | null',
            description: 'string | null',
            description_excerpt: 'string | null',
            description_text: 'string | null',
            has_children: 'boolean',
            id: 'number.integer',
            'is_uncategorized?': 'boolean',
            minimum_required_tags: 'number.integer',
            name: 'string',
            navigate_to_first_post_after_read: 'boolean',
            notification_level: 'number.integer',
            num_featured_topics: 'number.integer',
            permission: 'number.integer',
            position: 'number.integer',
            post_count: 'number.integer',
            read_restricted: 'boolean',
            show_subcategory_list: 'boolean',
            slug: 'string',
            sort_ascending: 'string | null',
            sort_order: 'string | null',
            subcategory_ids: 'unknown[]',
            'subcategory_list?': 'unknown[] | null',
            subcategory_list_style: 'string',
            text_color: 'string',
            topic_count: 'number.integer',
            topic_template: 'string | null',
            topic_url: 'string | null',
            topics_all_time: 'number.integer',
            topics_day: 'number.integer',
            topics_month: 'number.integer',
            topics_week: 'number.integer',
            topics_year: 'number.integer',
            uploaded_background: 'string | null',
            uploaded_logo: 'string | null',
            uploaded_logo_dark: 'string | null',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const postCategoriesJsonHandler = defineHandler({
  json: {
    '~standard': type({
      'allow_badges?': 'boolean',
      'color?': 'string',
      'form_template_ids?': 'unknown[]',
      name: 'string',
      'parent_category_id?': 'number.integer',
      'permissions?': type({
        'everyone?': 'number.integer',
        'staff?': 'number.integer',
        '+': 'delete',
      }),
      'search_priority?': 'number.integer',
      'slug?': 'string',
      'text_color?': 'string',
      'topic_featured_links_allowed?': 'boolean',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      category: type({
        all_topics_wiki: 'boolean',
        allow_badges: 'boolean',
        'allow_global_tags?': 'boolean',
        allow_unlimited_owner_edits_on_first_post: 'boolean',
        'allowed_tag_groups?': 'unknown[]',
        'allowed_tags?': 'unknown[]',
        auto_close_based_on_last_post: 'boolean',
        auto_close_hours: 'string | null',
        available_groups: 'unknown[]',
        can_delete: 'boolean',
        can_edit: 'boolean',
        color: 'string',
        custom_fields: type({ '+': 'reject' }),
        default_list_filter: 'string',
        default_slow_mode_seconds: 'string | null',
        default_top_period: 'string',
        default_view: 'string | null',
        description: 'string | null',
        description_excerpt: 'string | null',
        description_text: 'string | null',
        email_in: 'string | null',
        email_in_allow_strangers: 'boolean',
        'form_template_ids?': 'unknown[]',
        group_permissions: type(
          type({ group_name: 'string', permission_type: 'number.integer', '+': 'reject' }),
        ).array(),
        has_children: 'string | null',
        id: 'number.integer',
        mailinglist_mirror: 'boolean',
        minimum_required_tags: 'number.integer',
        name: 'string',
        navigate_to_first_post_after_read: 'boolean',
        notification_level: 'number.integer',
        num_featured_topics: 'number.integer',
        permission: 'number.integer | null',
        position: 'number.integer',
        post_count: 'number.integer',
        read_only_banner: 'string | null',
        read_restricted: 'boolean',
        required_tag_groups: type(
          type({ min_count: 'number.integer', name: 'string', '+': 'reject' }),
        ).array(),
        search_priority: 'number.integer',
        show_subcategory_list: 'boolean',
        slug: 'string',
        sort_ascending: 'string | null',
        sort_order: 'string | null',
        subcategory_list_style: 'string',
        text_color: 'string',
        topic_count: 'number.integer',
        topic_featured_link_allowed: 'boolean',
        topic_template: 'string | null',
        topic_url: 'string | null',
        uploaded_background: 'string | null',
        uploaded_logo: 'string | null',
        uploaded_logo_dark: 'string | null',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const putCategoriesIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'allow_badges?': 'boolean',
      'color?': 'string',
      'form_template_ids?': 'unknown[]',
      name: 'string',
      'parent_category_id?': 'number.integer',
      'permissions?': type({
        'everyone?': 'number.integer',
        'staff?': 'number.integer',
        '+': 'delete',
      }),
      'search_priority?': 'number.integer',
      'slug?': 'string',
      'text_color?': 'string',
      'topic_featured_links_allowed?': 'boolean',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      category: type({
        all_topics_wiki: 'boolean',
        allow_badges: 'boolean',
        'allow_global_tags?': 'boolean',
        allow_unlimited_owner_edits_on_first_post: 'boolean',
        'allowed_tag_groups?': 'unknown[]',
        'allowed_tags?': 'unknown[]',
        auto_close_based_on_last_post: 'boolean',
        auto_close_hours: 'string | null',
        available_groups: 'unknown[]',
        can_delete: 'boolean',
        can_edit: 'boolean',
        color: 'string',
        custom_fields: type({ '+': 'reject' }),
        default_list_filter: 'string',
        default_slow_mode_seconds: 'string | null',
        default_top_period: 'string',
        default_view: 'string | null',
        description: 'string | null',
        description_excerpt: 'string | null',
        description_text: 'string | null',
        email_in: 'string | null',
        email_in_allow_strangers: 'boolean',
        form_template_ids: 'unknown[]',
        group_permissions: type(
          type({ group_name: 'string', permission_type: 'number.integer', '+': 'reject' }),
        ).array(),
        has_children: 'string | null',
        id: 'number.integer',
        mailinglist_mirror: 'boolean',
        minimum_required_tags: 'number.integer',
        name: 'string',
        navigate_to_first_post_after_read: 'boolean',
        notification_level: 'number.integer',
        num_featured_topics: 'number.integer',
        permission: 'string | null',
        position: 'number.integer',
        post_count: 'number.integer',
        read_only_banner: 'string | null',
        read_restricted: 'boolean',
        required_tag_groups: type(
          type({ min_count: 'number.integer', name: 'string', '+': 'reject' }),
        ).array(),
        search_priority: 'number.integer',
        show_subcategory_list: 'boolean',
        slug: 'string',
        sort_ascending: 'string | null',
        sort_order: 'string | null',
        subcategory_list_style: 'string',
        text_color: 'string',
        topic_count: 'number.integer',
        topic_featured_link_allowed: 'boolean',
        topic_template: 'string | null',
        topic_url: 'string | null',
        uploaded_background: 'string | null',
        uploaded_logo: 'string | null',
        uploaded_logo_dark: 'string | null',
        '+': 'reject',
      }),
      success: 'string',
      '+': 'reject',
    })['~standard'],
  },
})

export const getDirectoryItemsJsonHandler = defineHandler({
  query: {
    '~standard': type({
      period: "'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'all'",
      order:
        "'likes_received' | 'likes_given' | 'topic_count' | 'post_count' | 'topics_entered' | 'posts_read' | 'days_visited'",
      'asc?': "'true'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      directory_items: type(
        type({
          days_visited: 'number.integer',
          id: 'number.integer',
          likes_given: 'number.integer',
          likes_received: 'number.integer',
          post_count: 'number.integer',
          posts_read: 'number.integer',
          topic_count: 'number.integer',
          topics_entered: 'number.integer',
          user: type({
            avatar_template: 'string',
            id: 'number.integer',
            name: 'string | null',
            title: 'string | null',
            username: 'string',
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
      meta: type({
        last_updated_at: 'string | null',
        load_more_directory_items: 'string',
        total_rows_directory_items: 'number.integer',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getGroupsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      extras: type({ type_filters: 'unknown[]', '+': 'reject' }),
      groups: type(
        type({
          allow_membership_requests: 'boolean',
          automatic: 'boolean',
          bio_cooked: 'string | null',
          bio_excerpt: 'string | null',
          bio_raw: 'string | null',
          can_admin_group: 'boolean',
          'can_edit_group?': 'boolean',
          can_see_members: 'boolean',
          default_notification_level: 'number.integer',
          display_name: 'string',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          flair_url: 'string | null',
          full_name: 'string | null',
          grant_trust_level: 'string | null',
          has_messages: 'boolean',
          id: 'number.integer',
          incoming_email: 'string | null',
          'is_group_owner?': 'boolean',
          'is_group_user?': 'boolean',
          members_visibility_level: 'number.integer',
          membership_request_template: 'string | null',
          mentionable_level: 'number.integer',
          messageable_level: 'number.integer',
          name: 'string',
          primary_group: 'boolean',
          public_admission: 'boolean',
          public_exit: 'boolean',
          publish_read_state: 'boolean',
          title: 'string | null',
          user_count: 'number.integer',
          visibility_level: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      load_more_groups: 'string',
      total_rows_groups: 'number.integer',
      '+': 'reject',
    })['~standard'],
  },
})

export const getGroupsIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      extras: type({ visible_group_names: 'unknown[]', '+': 'reject' }),
      group: type({
        allow_membership_requests: 'boolean',
        allow_unknown_sender_topic_replies: 'boolean',
        'associated_group_ids?': 'unknown[]',
        automatic: 'boolean',
        automatic_membership_email_domains: 'string | null',
        bio_cooked: 'string | null',
        bio_excerpt: 'string | null',
        bio_raw: 'string | null',
        can_admin_group: 'boolean',
        'can_edit_group?': 'boolean',
        can_see_members: 'boolean',
        default_notification_level: 'number.integer',
        'email_from_alias?': 'string | null',
        email_password: 'string | null',
        email_username: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        flair_url: 'string | null',
        full_name: 'string | null',
        grant_trust_level: 'string | null',
        has_messages: 'boolean',
        id: 'number.integer',
        'imap_enabled?': 'boolean',
        imap_last_error: 'string | null',
        imap_mailbox_name: 'string',
        imap_mailboxes: 'unknown[]',
        imap_new_emails: 'string | null',
        imap_old_emails: 'string | null',
        imap_port: 'string | null',
        imap_server: 'string | null',
        imap_ssl: 'string | null',
        'imap_updated_at?': 'string | null',
        'imap_updated_by?': type(type({})).or('null'),
        incoming_email: 'string | null',
        is_group_owner_display: 'boolean',
        is_group_user: 'boolean',
        members_visibility_level: 'number.integer',
        membership_request_template: 'string | null',
        mentionable: 'boolean',
        mentionable_level: 'number.integer',
        message_count: 'number.integer',
        messageable: 'boolean',
        messageable_level: 'number.integer',
        muted_category_ids: 'unknown[]',
        'muted_tags?': 'unknown[]',
        name: 'string',
        primary_group: 'boolean',
        public_admission: 'boolean',
        public_exit: 'boolean',
        publish_read_state: 'boolean',
        regular_category_ids: 'unknown[]',
        'regular_tags?': 'unknown[]',
        'smtp_enabled?': 'boolean',
        smtp_port: 'string | null',
        smtp_server: 'string | null',
        smtp_ssl: 'string | null',
        'smtp_updated_at?': 'string | null',
        'smtp_updated_by?': type(type({})).or('null'),
        title: 'string | null',
        tracking_category_ids: 'unknown[]',
        'tracking_tags?': 'unknown[]',
        user_count: 'number.integer',
        visibility_level: 'number.integer',
        watching_category_ids: 'unknown[]',
        watching_first_post_category_ids: 'unknown[]',
        'watching_first_post_tags?': 'unknown[]',
        'watching_tags?': 'unknown[]',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const putGroupsIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      group: type({
        'automatic_membership_email_domains?': type('string').describe('pipe|separated'),
        'bio_raw?': type('string').describe('About Group'),
        'default_notification_level?': 'number.integer',
        'flair_bg_color?': 'string',
        'flair_icon?': 'string',
        'flair_upload_id?': 'number.integer',
        'full_name?': 'string',
        'muted_category_ids?': 'number.integer[]',
        name: 'string',
        'owner_usernames?': type('string').describe('comma,separated'),
        'primary_group?': 'boolean',
        'public_admission?': 'boolean',
        'public_exit?': 'boolean',
        'regular_category_ids?': 'number.integer[]',
        'tracking_category_ids?': 'number.integer[]',
        'usernames?': type('string').describe('comma,separated'),
        'visibility_level?': 'number.integer',
        'watching_category_ids?': 'number.integer[]',
        'watching_first_post_category_ids?': 'number.integer[]',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const getGroupsIdMembersJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      members: type(
        type({
          added_at: 'string',
          avatar_template: 'string',
          id: 'number.integer',
          last_posted_at: 'string',
          last_seen_at: 'string',
          name: 'string | null',
          timezone: 'string',
          title: 'string | null',
          username: 'string',
          '+': 'reject',
        }),
      ).array(),
      meta: type({
        limit: 'number.integer',
        offset: 'number.integer',
        total: 'number.integer',
        '+': 'reject',
      }),
      owners: type(
        type({
          added_at: 'string',
          avatar_template: 'string',
          id: 'number.integer',
          last_posted_at: 'string',
          last_seen_at: 'string',
          name: 'string | null',
          timezone: 'string',
          title: 'string | null',
          username: 'string',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const putGroupsIdMembersJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'usernames?': type('string').describe('comma separated list'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      emails: 'unknown[]',
      success: 'string',
      usernames: 'unknown[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteGroupsIdMembersJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'usernames?': type('string').describe('comma separated list'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      skipped_usernames: 'unknown[]',
      success: 'string',
      usernames: 'unknown[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const postInvitesJsonHandler = defineHandler({
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'custom_message?': type('string').describe('optional, for email invites'),
      'email?': type('string').describe('required for email invites only'),
      'expires_at?': type('string').describe(
        'optional, if not supplied, the invite_expiry_days site\nsetting is used',
      ),
      'group_id?': type('number.integer').describe('optional, either this or `group_names`'),
      'group_names?': type('string').describe('optional, either this or `group_id`'),
      'max_redemptions_allowed?': type('number.integer').describe('optional, for link invites'),
      'skip_email?': 'boolean',
      'topic_id?': 'number.integer',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'created_at?': 'string',
      'custom_message?': 'string | null',
      'email?': 'string',
      'emailed?': 'boolean',
      'expired?': 'boolean',
      'expires_at?': 'string',
      'groups?': 'unknown[]',
      'id?': 'number.integer',
      'link?': 'string',
      'topics?': 'unknown[]',
      'updated_at?': 'string',
    })['~standard'],
  },
})

export const getLatestJsonHandler = defineHandler({
  query: { '~standard': type({ 'order?': 'string', 'ascending?': 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'per_page?': 'number.integer',
        'topics?': type(
          type({
            'archetype?': 'string',
            'archived?': 'boolean',
            'bookmarked?': 'boolean',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'category_id?': 'number.integer',
            'closed?': 'boolean',
            'created_at?': 'string',
            'fancy_title?': 'string',
            'featured_link?': 'string | null',
            'has_summary?': 'boolean',
            'highest_post_number?': 'number.integer',
            'id?': 'number.integer',
            'image_url?': 'string',
            'last_posted_at?': 'string',
            'last_poster_username?': 'string',
            'last_read_post_number?': 'number.integer',
            'like_count?': 'number.integer',
            'liked?': 'boolean',
            'notification_level?': 'number.integer',
            'op_like_count?': 'number.integer',
            'pinned?': 'boolean',
            'pinned_globally?': 'boolean',
            'posters?': type(
              type({
                'description?': 'string',
                'extras?': 'string',
                'primary_group_id?': 'string | null',
                'user_id?': 'number.integer',
              }),
            ).array(),
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'slug?': 'string',
            'title?': 'string',
            'unpinned?': 'string | null',
            'unread_posts?': 'number.integer',
            'unseen?': 'boolean',
            'views?': 'number.integer',
            'visible?': 'boolean',
          }),
        ).array(),
      }),
      'users?': type(
        type({
          'avatar_template?': 'string',
          'id?': 'number.integer',
          'name?': 'string | null',
          'username?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getNotificationsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'load_more_notifications?': 'string',
      'notifications?': type(
        type({
          'created_at?': 'string',
          'data?': type({
            'badge_id?': 'number.integer',
            'badge_name?': 'string',
            'badge_slug?': 'string',
            'badge_title?': 'boolean',
            'username?': 'string',
          }),
          'id?': 'number.integer',
          'notification_type?': 'number.integer',
          'post_number?': 'string | null',
          'read?': 'boolean',
          'slug?': 'string | null',
          'topic_id?': 'number.integer | null',
          'user_id?': 'number.integer',
        }),
      ).array(),
      'seen_notification_id?': 'number.integer',
      'total_rows_notifications?': 'number.integer',
    })['~standard'],
  },
})

export const putNotificationsMarkReadJsonHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': type('number.integer').describe(
        '(optional) Leave off to mark all notifications as\nread',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const postPostActionsJsonHandler = defineHandler({
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'flag_topic?': 'boolean',
      id: 'number.integer',
      post_action_type_id: 'number.integer',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'actions_summary?': type(
        type({
          'acted?': 'boolean',
          'can_undo?': 'boolean',
          'count?': 'number.integer',
          'id?': 'number.integer',
        }),
      ).array(),
      'admin?': 'boolean',
      'avatar_template?': 'string',
      'can_delete?': 'boolean',
      'can_edit?': 'boolean',
      'can_recover?': 'boolean',
      'can_view_edit_history?': 'boolean',
      'can_wiki?': 'boolean',
      'cooked?': 'string',
      'created_at?': 'string',
      'deleted_at?': 'string | null',
      'display_username?': 'string',
      'edit_reason?': 'string | null',
      'flair_bg_color?': 'string | null',
      'flair_color?': 'string | null',
      'flair_name?': 'string | null',
      'flair_url?': 'string | null',
      'hidden?': 'boolean',
      'id?': 'number.integer',
      'incoming_link_count?': 'number.integer',
      'moderator?': 'boolean',
      'name?': 'string',
      'notice?': type({}),
      'post_number?': 'number.integer',
      'post_type?': 'number.integer',
      'primary_group_name?': 'string | null',
      'quote_count?': 'number.integer',
      'readers_count?': 'number.integer',
      'reads?': 'number.integer',
      'reply_count?': 'number.integer',
      'reply_to_post_number?': 'string | null',
      'reviewable_id?': 'string | null',
      'reviewable_score_count?': 'number.integer',
      'reviewable_score_pending_count?': 'number.integer',
      'score?': 'number',
      'staff?': 'boolean',
      'topic_id?': 'number.integer',
      'topic_slug?': 'string',
      'trust_level?': 'number.integer',
      'updated_at?': 'string',
      'user_deleted?': 'boolean',
      'user_id?': 'number.integer',
      'user_title?': 'string | null',
      'username?': 'string',
      'version?': 'number.integer',
      'wiki?': 'boolean',
      'yours?': 'boolean',
    })['~standard'],
  },
})

export const getPostsJsonHandler = defineHandler({
  query: { '~standard': type({ 'before?': 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'latest_posts?': type(
        type({
          'actions_summary?': type(
            type({ 'can_act?': 'boolean', 'id?': 'number.integer' }),
          ).array(),
          'admin?': 'boolean',
          'avatar_template?': 'string',
          'can_delete?': 'boolean',
          'can_edit?': 'boolean',
          'can_recover?': 'boolean',
          'can_view_edit_history?': 'boolean',
          'can_wiki?': 'boolean',
          'category_id?': 'number.integer',
          'cooked?': 'string',
          'created_at?': 'string',
          'deleted_at?': 'string | null',
          'display_username?': 'string',
          'edit_reason?': 'string | null',
          'flair_bg_color?': 'string | null',
          'flair_color?': 'string | null',
          'flair_name?': 'string | null',
          'flair_url?': 'string | null',
          'hidden?': 'boolean',
          'id?': 'number.integer',
          'incoming_link_count?': 'number.integer',
          'moderator?': 'boolean',
          'name?': 'string',
          'post_number?': 'number.integer',
          'post_type?': 'number.integer',
          'primary_group_name?': 'string | null',
          'quote_count?': 'number.integer',
          'raw?': 'string',
          'readers_count?': 'number.integer',
          'reads?': 'number.integer',
          'reply_count?': 'number.integer',
          'reply_to_post_number?': 'string | null',
          'reviewable_id?': 'string | null',
          'reviewable_score_count?': 'number.integer',
          'reviewable_score_pending_count?': 'number.integer',
          'score?': 'number',
          'staff?': 'boolean',
          'topic_html_title?': 'string',
          'topic_id?': 'number.integer',
          'topic_slug?': 'string',
          'topic_title?': 'string',
          'trust_level?': 'number.integer',
          'updated_at?': 'string',
          'user_deleted?': 'boolean',
          'user_id?': 'number.integer',
          'user_title?': 'string | null',
          'username?': 'string',
          'version?': 'number.integer',
          'wiki?': 'boolean',
          'yours?': 'boolean',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postPostsJsonHandler = defineHandler({
  json: {
    '~standard': type({
      'archetype?': type('string').describe('Required for new private message.'),
      'category?': type('number.integer').describe(
        'Optional if creating a new topic, and ignored if creating\na new post.',
      ),
      'created_at?': 'string',
      'embed_url?': type('string').describe(
        'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
      ),
      'external_id?': type('string').describe(
        'Provide an external_id from a remote system to associate\na forum topic with that id.',
      ),
      raw: 'string',
      'target_recipients?': type('string').describe(
        'Required for private message, comma separated.',
      ),
      'target_usernames?': type('string').describe('Deprecated. Use target_recipients instead.'),
      'title?': type('string').describe('Required if creating a new topic or new private message.'),
      'topic_id?': type('number.integer').describe('Required if creating a new post.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      actions_summary: type(
        type({ can_act: 'boolean', id: 'number.integer', '+': 'reject' }),
      ).array(),
      admin: 'boolean',
      avatar_template: 'string',
      bookmarked: 'boolean',
      can_delete: 'boolean',
      can_edit: 'boolean',
      can_recover: 'boolean',
      can_view_edit_history: 'boolean',
      can_wiki: 'boolean',
      cooked: 'string',
      created_at: 'string',
      deleted_at: 'string | null',
      display_username: 'string | null',
      draft_sequence: 'number.integer',
      edit_reason: 'string | null',
      flair_bg_color: 'string | null',
      flair_color: 'string | null',
      flair_name: 'string | null',
      flair_url: 'string | null',
      hidden: 'boolean',
      id: 'number.integer',
      incoming_link_count: 'number.integer',
      'mentioned_users?': 'unknown[]',
      moderator: 'boolean',
      name: 'string | null',
      post_number: 'number.integer',
      post_type: 'number.integer',
      primary_group_name: 'string | null',
      quote_count: 'number.integer',
      'raw?': 'string',
      readers_count: 'number.integer',
      reads: 'number.integer',
      reply_count: 'number.integer',
      reply_to_post_number: 'string | null',
      reviewable_id: 'string | null',
      reviewable_score_count: 'number.integer',
      reviewable_score_pending_count: 'number.integer',
      score: 'number.integer',
      staff: 'boolean',
      topic_id: 'number.integer',
      topic_slug: 'string',
      trust_level: 'number.integer',
      updated_at: 'string',
      user_deleted: 'boolean',
      user_id: 'number.integer',
      user_title: 'string | null',
      username: 'string',
      version: 'number.integer',
      wiki: 'boolean',
      yours: 'boolean',
      '+': 'reject',
    })['~standard'],
  },
})

export const getPostsIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'actions_summary?': type(type({ 'can_act?': 'boolean', 'id?': 'number.integer' })).array(),
      'admin?': 'boolean',
      'avatar_template?': 'string',
      'can_delete?': 'boolean',
      'can_edit?': 'boolean',
      'can_recover?': 'boolean',
      'can_view_edit_history?': 'boolean',
      'can_wiki?': 'boolean',
      'cooked?': 'string',
      'created_at?': 'string',
      'deleted_at?': 'string | null',
      'display_username?': 'string | null',
      'edit_reason?': 'string | null',
      'flair_bg_color?': 'string | null',
      'flair_color?': 'string | null',
      'flair_name?': 'string | null',
      'flair_url?': 'string | null',
      'hidden?': 'boolean',
      'id?': 'number.integer',
      'incoming_link_count?': 'number.integer',
      'moderator?': 'boolean',
      'name?': 'string | null',
      'post_number?': 'number.integer',
      'post_type?': 'number.integer',
      'primary_group_name?': 'string | null',
      'quote_count?': 'number.integer',
      'raw?': 'string',
      'readers_count?': 'number.integer',
      'reads?': 'number.integer',
      'reply_count?': 'number.integer',
      'reply_to_post_number?': 'string | null',
      'reviewable_id?': 'string | null',
      'reviewable_score_count?': 'number.integer',
      'reviewable_score_pending_count?': 'number.integer',
      'score?': 'number.integer',
      'staff?': 'boolean',
      'topic_id?': 'number.integer',
      'topic_slug?': 'string',
      'trust_level?': 'number.integer',
      'updated_at?': 'string',
      'user_deleted?': 'boolean',
      'user_id?': 'number.integer',
      'user_title?': 'string | null',
      'username?': 'string',
      'version?': 'number.integer',
      'wiki?': 'boolean',
      'yours?': 'boolean',
    })['~standard'],
  },
})

export const putPostsIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({ 'post?': type({ 'edit_reason?': 'string', raw: 'string' }) })['~standard'],
  },
  response: {
    '~standard': type({
      'post?': type({
        'actions_summary?': type(type({ 'can_act?': 'boolean', 'id?': 'number.integer' })).array(),
        'admin?': 'boolean',
        'avatar_template?': 'string',
        'can_delete?': 'boolean',
        'can_edit?': 'boolean',
        'can_recover?': 'boolean',
        'can_view_edit_history?': 'boolean',
        'can_wiki?': 'boolean',
        'cooked?': 'string',
        'created_at?': 'string',
        'deleted_at?': 'string | null',
        'display_username?': 'string | null',
        'draft_sequence?': 'number.integer',
        'edit_reason?': 'string | null',
        'flair_bg_color?': 'string | null',
        'flair_color?': 'string | null',
        'flair_url?': 'string | null',
        'hidden?': 'boolean',
        'id?': 'number.integer',
        'incoming_link_count?': 'number.integer',
        'moderator?': 'boolean',
        'name?': 'string | null',
        'post_number?': 'number.integer',
        'post_type?': 'number.integer',
        'primary_group_name?': 'string | null',
        'quote_count?': 'number.integer',
        'readers_count?': 'number.integer',
        'reads?': 'number.integer',
        'reply_count?': 'number.integer',
        'reply_to_post_number?': 'string | null',
        'reviewable_id?': 'string | null',
        'reviewable_score_count?': 'number.integer',
        'reviewable_score_pending_count?': 'number.integer',
        'score?': 'number',
        'staff?': 'boolean',
        'topic_id?': 'number.integer',
        'topic_slug?': 'string',
        'trust_level?': 'number.integer',
        'updated_at?': 'string',
        'user_deleted?': 'boolean',
        'user_id?': 'number.integer',
        'user_title?': 'string | null',
        'username?': 'string',
        'version?': 'number.integer',
        'wiki?': 'boolean',
        'yours?': 'boolean',
      }),
    })['~standard'],
  },
})

export const deletePostsIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'force_destroy?': type('boolean').describe(
        'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const putPostsIdLockedJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: { '~standard': type({ locked: 'string' })['~standard'] },
  response: { '~standard': type({ 'locked?': 'boolean' })['~standard'] },
})

export const getPostsIdRepliesJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type({
          actions_summary: type(
            type({ can_act: 'boolean', id: 'number.integer', '+': 'reject' }),
          ).array(),
          admin: 'boolean',
          avatar_template: 'string',
          bookmarked: 'boolean',
          can_delete: 'boolean',
          can_edit: 'boolean',
          can_recover: 'boolean',
          can_view_edit_history: 'boolean',
          can_wiki: 'boolean',
          cooked: 'string',
          created_at: 'string',
          deleted_at: 'string | null',
          display_username: 'string | null',
          edit_reason: 'string | null',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          flair_name: 'string | null',
          flair_url: 'string | null',
          hidden: 'boolean',
          id: 'number.integer',
          incoming_link_count: 'number.integer',
          moderator: 'boolean',
          name: 'string | null',
          post_number: 'number.integer',
          post_type: 'number.integer',
          primary_group_name: 'string | null',
          quote_count: 'number.integer',
          readers_count: 'number.integer',
          reads: 'number.integer',
          reply_count: 'number.integer',
          reply_to_post_number: 'number.integer',
          reply_to_user: type({
            avatar_template: 'string',
            'name?': 'string',
            username: 'string',
            '+': 'reject',
          }),
          reviewable_id: 'string | null',
          reviewable_score_count: 'number.integer',
          reviewable_score_pending_count: 'number.integer',
          score: 'number.integer',
          staff: 'boolean',
          topic_id: 'number.integer',
          topic_slug: 'string',
          trust_level: 'number.integer',
          updated_at: 'string',
          user_deleted: 'boolean',
          user_id: 'number.integer',
          user_title: 'string | null',
          username: 'string',
          version: 'number.integer',
          wiki: 'boolean',
          yours: 'boolean',
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
})

export const getSearchJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'q?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      categories: 'unknown[]',
      grouped_search_result: type({
        can_create_topic: 'boolean',
        category_ids: 'unknown[]',
        error: 'string | null',
        group_ids: 'unknown[]',
        more_categories: 'string | null',
        more_full_page_results: 'string | null',
        more_posts: 'string | null',
        more_users: 'string | null',
        post_ids: 'unknown[]',
        search_log_id: 'number.integer',
        tag_ids: 'unknown[]',
        term: 'string',
        user_ids: 'unknown[]',
        '+': 'reject',
      }),
      groups: 'unknown[]',
      posts: 'unknown[]',
      tags: 'unknown[]',
      users: 'unknown[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const postSessionForgotPasswordJsonHandler = defineHandler({
  json: { '~standard': type({ login: 'string', '+': 'reject' })['~standard'] },
  response: {
    '~standard': type({ success: 'string', user_found: 'boolean', '+': 'reject' })['~standard'],
  },
})

export const getSiteJsonHandler = defineHandler({
  response: {
    '~standard': type({
      anonymous_top_menu_items: 'unknown[]',
      archetypes: type(
        type({ id: 'string', name: 'string', options: 'unknown[]', '+': 'reject' }),
      ).array(),
      auth_providers: 'unknown[]',
      'can_associate_groups?': 'boolean',
      can_create_tag: 'boolean',
      can_tag_pms: 'boolean',
      can_tag_topics: 'boolean',
      categories: type(
        type({
          allow_global_tags: 'boolean',
          allowed_tag_groups: 'unknown[]',
          allowed_tags: 'unknown[]',
          can_edit: 'boolean',
          color: 'string',
          'custom_fields?': 'unknown | null',
          default_list_filter: 'string',
          default_top_period: 'string',
          default_view: 'string | null',
          'description?': 'string | null',
          'description_excerpt?': 'string | null',
          'description_text?': 'string | null',
          'form_template_ids?': 'unknown[]',
          has_children: 'boolean',
          id: 'number.integer',
          minimum_required_tags: 'number.integer',
          name: 'string',
          navigate_to_first_post_after_read: 'boolean',
          notification_level: 'number.integer',
          num_featured_topics: 'number.integer',
          'parent_category_id?': 'number.integer',
          permission: 'number.integer',
          position: 'number.integer',
          post_count: 'number.integer',
          read_only_banner: 'string | null',
          read_restricted: 'boolean',
          required_tag_groups: type(
            type({ min_count: 'number.integer', name: 'string', '+': 'reject' }),
          ).array(),
          show_subcategory_list: 'boolean',
          slug: 'string',
          sort_ascending: 'string | null',
          sort_order: 'string | null',
          subcategory_list_style: 'string',
          text_color: 'string',
          topic_count: 'number.integer',
          topic_template: 'string | null',
          topic_url: 'string',
          uploaded_background: 'string | null',
          uploaded_logo: 'string | null',
          uploaded_logo_dark: 'string | null',
          '+': 'reject',
        }),
      ).array(),
      censored_regexp: type(type({})).array(),
      custom_emoji_translation: type({ '+': 'reject' }),
      default_archetype: 'string',
      default_dark_color_scheme: type(type({})).or('null'),
      'displayed_about_plugin_stat_groups?': 'unknown[]',
      filters: 'unknown[]',
      groups: type(
        type({
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          flair_url: 'string | null',
          id: 'number.integer',
          name: 'string',
          '+': 'reject',
        }),
      ).array(),
      'hashtag_configurations?': type({}),
      'hashtag_icons?': 'unknown[]',
      'markdown_additional_options?': type({}),
      notification_types: type({
        'assigned?': 'number.integer',
        bookmark_reminder: 'number.integer',
        chat_group_mention: 'number.integer',
        chat_invitation: 'number.integer',
        chat_mention: 'number.integer',
        chat_message: 'number.integer',
        'chat_quoted?': 'number.integer',
        'circles_activity?': 'number.integer',
        code_review_commit_approved: 'number.integer',
        custom: 'number.integer',
        edited: 'number.integer',
        event_invitation: 'number.integer',
        event_reminder: 'number.integer',
        'following?': 'number.integer',
        'following_created_topic?': 'number.integer',
        'following_replied?': 'number.integer',
        granted_badge: 'number.integer',
        group_mentioned: 'number.integer',
        group_message_summary: 'number.integer',
        invited_to_private_message: 'number.integer',
        invited_to_topic: 'number.integer',
        invitee_accepted: 'number.integer',
        liked: 'number.integer',
        liked_consolidated: 'number.integer',
        linked: 'number.integer',
        membership_request_accepted: 'number.integer',
        membership_request_consolidated: 'number.integer',
        mentioned: 'number.integer',
        moved_post: 'number.integer',
        'new_features?': 'number.integer',
        post_approved: 'number.integer',
        posted: 'number.integer',
        private_message: 'number.integer',
        'question_answer_user_commented?': 'number.integer',
        quoted: 'number.integer',
        reaction: 'number.integer',
        replied: 'number.integer',
        topic_reminder: 'number.integer',
        votes_released: 'number.integer',
        watching_category_or_tag: 'number.integer',
        watching_first_post: 'number.integer',
        '+': 'reject',
      }),
      periods: 'unknown[]',
      post_action_types: type(
        type({
          description: 'string',
          id: 'number.integer | null',
          is_custom_flag: 'boolean',
          is_flag: 'boolean',
          name: 'string',
          name_key: 'string | null',
          short_description: 'string',
          '+': 'reject',
        }),
      ).array(),
      post_types: type({
        moderator_action: 'number.integer',
        regular: 'number.integer',
        small_action: 'number.integer',
        whisper: 'number.integer',
        '+': 'reject',
      }),
      'show_welcome_topic_banner?': 'boolean',
      tags_filter_regexp: 'string',
      top_menu_items: 'unknown[]',
      top_tags: 'unknown[]',
      topic_featured_link_allowed_category_ids: 'unknown[]',
      topic_flag_types: type(
        type({
          description: 'string',
          id: 'number.integer | null',
          is_custom_flag: 'boolean',
          is_flag: 'boolean',
          name: 'string',
          name_key: 'string | null',
          short_description: 'string',
          '+': 'reject',
        }),
      ).array(),
      trust_levels: type({
        basic: 'number.integer',
        leader: 'number.integer',
        member: 'number.integer',
        newuser: 'number.integer',
        regular: 'number.integer',
        '+': 'reject',
      }),
      uncategorized_category_id: 'number.integer',
      user_color_schemes: type(
        type({ id: 'number.integer', is_dark: 'boolean', name: 'string', '+': 'reject' }),
      ).array(),
      user_field_max_length: 'number.integer',
      user_fields: 'unknown[]',
      user_themes: type(
        type({
          color_scheme_id: 'number.integer | null',
          default: 'boolean',
          name: 'string',
          theme_id: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      watched_words_link: 'string | null',
      watched_words_replace: 'string | null',
      'whispers_allowed_groups_names?': 'unknown[]',
      'wizard_required?': 'boolean',
      '+': 'reject',
    })['~standard'],
  },
})

export const putTIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({ 'topic?': type({ 'category_id?': 'number.integer', 'title?': 'string' }) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'basic_topic?': type({
        'fancy_title?': 'string',
        'id?': 'number.integer',
        'posts_count?': 'number.integer',
        'slug?': 'string',
        'title?': 'string',
      }),
    })['~standard'],
  },
})

export const getTExternalIdExternalIdJsonHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
})

export const getTIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      actions_summary: type(
        type({
          can_act: 'boolean',
          count: 'number.integer',
          hidden: 'boolean',
          id: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      archetype: 'string',
      archived: 'boolean',
      bookmarked: 'boolean',
      bookmarks: 'unknown[]',
      category_id: 'number.integer',
      chunk_size: 'number.integer',
      closed: 'boolean',
      created_at: 'string',
      'current_post_number?': 'number.integer',
      deleted_at: 'string | null',
      deleted_by: 'string | null',
      details: type({
        can_archive_topic: 'boolean',
        can_close_topic: 'boolean',
        can_convert_topic: 'boolean',
        can_create_post: 'boolean',
        can_delete: 'boolean',
        can_edit: 'boolean',
        can_edit_staff_notes: 'boolean',
        'can_flag_topic?': 'boolean',
        'can_invite_to?': 'boolean',
        'can_invite_via_email?': 'boolean',
        can_moderate_category: 'boolean',
        can_move_posts: 'boolean',
        can_pin_unpin_topic: 'boolean',
        can_remove_allowed_users: 'boolean',
        can_remove_self_id: 'number.integer',
        can_reply_as_new_topic: 'boolean',
        can_review_topic: 'boolean',
        can_split_merge_topic: 'boolean',
        can_toggle_topic_visibility: 'boolean',
        created_by: type({
          avatar_template: 'string',
          id: 'number.integer',
          name: 'string',
          username: 'string',
          '+': 'reject',
        }),
        last_poster: type({
          avatar_template: 'string',
          id: 'number.integer',
          name: 'string',
          username: 'string',
          '+': 'reject',
        }),
        notification_level: 'number.integer',
        'participants?': type(
          type({
            admin: 'boolean',
            avatar_template: 'string',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            flair_name: 'string | null',
            flair_url: 'string | null',
            id: 'number.integer',
            moderator: 'boolean',
            name: 'string',
            post_count: 'number.integer',
            primary_group_name: 'string | null',
            trust_level: 'number.integer',
            username: 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      draft: 'string | null',
      draft_key: 'string',
      draft_sequence: 'number.integer',
      fancy_title: 'string',
      featured_link: 'string | null',
      has_deleted: 'boolean',
      has_summary: 'boolean',
      highest_post_number: 'number.integer | null',
      id: 'number.integer',
      image_url: 'string | null',
      last_posted_at: 'string | null',
      like_count: 'number.integer',
      message_bus_last_id: 'number.integer',
      participant_count: 'number.integer',
      pinned: 'boolean',
      pinned_at: 'string | null',
      pinned_globally: 'boolean',
      pinned_until: 'string | null',
      post_stream: type({
        posts: type(
          type({
            actions_summary: type(
              type({ can_act: 'boolean', id: 'number.integer', '+': 'reject' }),
            ).array(),
            admin: 'boolean',
            avatar_template: 'string',
            bookmarked: 'boolean',
            can_delete: 'boolean',
            can_edit: 'boolean',
            can_recover: 'boolean',
            can_view_edit_history: 'boolean',
            can_wiki: 'boolean',
            cooked: 'string',
            created_at: 'string',
            deleted_at: 'string | null',
            display_username: 'string',
            edit_reason: 'string | null',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            flair_name: 'string | null',
            flair_url: 'string | null',
            hidden: 'boolean',
            id: 'number.integer',
            incoming_link_count: 'number.integer',
            link_counts: type(
              type({
                clicks: 'number.integer',
                internal: 'boolean',
                reflection: 'boolean',
                title: 'string',
                url: 'string',
                '+': 'reject',
              }),
            ).array(),
            moderator: 'boolean',
            name: 'string',
            post_number: 'number.integer',
            post_type: 'number.integer',
            primary_group_name: 'string | null',
            quote_count: 'number.integer',
            read: 'boolean',
            readers_count: 'number.integer',
            reads: 'number.integer',
            reply_count: 'number.integer',
            reply_to_post_number: 'string | null',
            reviewable_id: 'number.integer',
            reviewable_score_count: 'number.integer',
            reviewable_score_pending_count: 'number.integer',
            score: 'number.integer',
            staff: 'boolean',
            topic_id: 'number.integer',
            topic_slug: 'string',
            trust_level: 'number.integer',
            updated_at: 'string',
            user_deleted: 'boolean',
            user_id: 'number.integer',
            user_title: 'string | null',
            username: 'string',
            version: 'number.integer',
            wiki: 'boolean',
            yours: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        stream: 'unknown[]',
        '+': 'reject',
      }),
      posts_count: 'number.integer',
      reply_count: 'number.integer',
      show_read_indicator: 'boolean',
      slow_mode_enabled_until: 'string | null',
      slow_mode_seconds: 'number.integer',
      slug: 'string',
      suggested_topics: type(
        type({
          archetype: 'string',
          archived: 'boolean',
          bookmarked: 'string | null',
          bumped: 'boolean',
          bumped_at: 'string',
          category_id: 'number.integer',
          closed: 'boolean',
          created_at: 'string',
          excerpt: 'string',
          fancy_title: 'string',
          featured_link: 'string | null',
          highest_post_number: 'number.integer',
          id: 'number.integer',
          image_url: 'string | null',
          last_posted_at: 'string | null',
          like_count: 'number.integer',
          liked: 'string | null',
          pinned: 'boolean',
          posters: type(
            type({
              description: 'string',
              extras: 'string',
              user: type({
                avatar_template: 'string',
                id: 'number.integer',
                name: 'string',
                username: 'string',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          posts_count: 'number.integer',
          reply_count: 'number.integer',
          slug: 'string',
          tags: 'unknown[]',
          tags_descriptions: type({ '+': 'reject' }),
          title: 'string',
          unpinned: 'string | null',
          unseen: 'boolean',
          views: 'number.integer',
          visible: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      tags: 'unknown[]',
      tags_descriptions: type({ '+': 'reject' }),
      thumbnails: 'string | null',
      timeline_lookup: 'unknown[]',
      title: 'string',
      topic_timer: 'string | null',
      unpinned: 'string | null',
      user_id: 'number.integer',
      views: 'number.integer',
      visible: 'boolean',
      word_count: 'number.integer | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteTIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
})

export const putTIdBookmarkJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
})

export const putTIdChangeTimestampJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: { '~standard': type({ timestamp: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const postTIdInviteJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: { '~standard': type({ 'email?': 'string', 'user?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'user?': type({
        'avatar_template?': 'string',
        'id?': 'number.integer',
        'name?': 'string',
        'username?': 'string',
      }),
    })['~standard'],
  },
})

export const postTIdNotificationsJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: { '~standard': type({ notification_level: "'0' | '1' | '2' | '3'" })['~standard'] },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const getTIdPostsJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: { '~standard': type({ 'post_ids[]': 'number.integer' })['~standard'] },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'post_stream?': type({
        'posts?': type(
          type({
            'actions_summary?': type(
              type({ 'can_act?': 'boolean', 'id?': 'number.integer' }),
            ).array(),
            'admin?': 'boolean',
            'avatar_template?': 'string',
            'can_delete?': 'boolean',
            'can_edit?': 'boolean',
            'can_recover?': 'boolean',
            'can_view_edit_history?': 'boolean',
            'can_wiki?': 'boolean',
            'cooked?': 'string',
            'created_at?': 'string',
            'deleted_at?': 'string | null',
            'display_username?': 'string | null',
            'edit_reason?': 'string | null',
            'flair_bg_color?': 'string | null',
            'flair_color?': 'string | null',
            'flair_name?': 'string | null',
            'flair_url?': 'string | null',
            'hidden?': 'boolean',
            'id?': 'number.integer',
            'incoming_link_count?': 'number.integer',
            'moderator?': 'boolean',
            'name?': 'string | null',
            'post_number?': 'number.integer',
            'post_type?': 'number.integer',
            'primary_group_name?': 'string | null',
            'quote_count?': 'number.integer',
            'read?': 'boolean',
            'readers_count?': 'number.integer',
            'reads?': 'number.integer',
            'reply_count?': 'number.integer',
            'reply_to_post_number?': 'string | null',
            'reviewable_id?': 'number.integer',
            'reviewable_score_count?': 'number.integer',
            'reviewable_score_pending_count?': 'number.integer',
            'score?': 'number.integer',
            'staff?': 'boolean',
            'topic_id?': 'number.integer',
            'topic_slug?': 'string',
            'trust_level?': 'number.integer',
            'updated_at?': 'string',
            'user_deleted?': 'boolean',
            'user_id?': 'number.integer',
            'user_title?': 'string | null',
            'username?': 'string',
            'version?': 'number.integer',
            'wiki?': 'boolean',
            'yours?': 'boolean',
          }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const putTIdStatusJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      enabled: "'true' | 'false'",
      status: "'closed' | 'pinned' | 'pinned_globally' | 'archived' | 'visible'",
      'until?': type('string').describe('Only required for `pinned` and `pinned_globally`'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'success?': 'string', 'topic_status_update?': 'string | null' })[
      '~standard'
    ],
  },
})

export const postTIdTimerJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'based_on_last_post?': 'boolean',
      'category_id?': 'number.integer',
      'status_type?': 'string',
      'time?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'based_on_last_post?': 'boolean',
      'category_id?': 'string | null',
      'closed?': 'boolean',
      'duration?': 'string | null',
      'execute_at?': 'string',
      'success?': 'string',
    })['~standard'],
  },
})

export const getTagNameJsonHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'per_page?': 'number.integer',
        'tags?': type(
          type({
            'id?': 'number.integer',
            'name?': 'string',
            'staff?': 'boolean',
            'topic_count?': 'number.integer',
          }),
        ).array(),
        'topics?': type(
          type({
            'archetype?': 'string',
            'archived?': 'boolean',
            'bookmarked?': 'boolean',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'category_id?': 'number.integer',
            'closed?': 'boolean',
            'created_at?': 'string',
            'fancy_title?': 'string',
            'featured_link?': 'string | null',
            'has_summary?': 'boolean',
            'highest_post_number?': 'number.integer',
            'id?': 'number.integer',
            'image_url?': 'string | null',
            'last_posted_at?': 'string',
            'last_poster_username?': 'string',
            'last_read_post_number?': 'number.integer',
            'like_count?': 'number.integer',
            'liked?': 'boolean',
            'notification_level?': 'number.integer',
            'pinned?': 'boolean',
            'pinned_globally?': 'boolean',
            'posters?': type(
              type({
                'description?': 'string',
                'extras?': 'string',
                'primary_group_id?': 'string | null',
                'user_id?': 'number.integer',
              }),
            ).array(),
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'slug?': 'string',
            'tags?': 'unknown[]',
            'title?': 'string',
            'unpinned?': 'string | null',
            'unread_posts?': 'number.integer',
            'unseen?': 'boolean',
            'views?': 'number.integer',
            'visible?': 'boolean',
          }),
        ).array(),
      }),
      'users?': type(
        type({
          'avatar_template?': 'string',
          'id?': 'number.integer',
          'name?': 'string | null',
          'username?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getTagGroupsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'tag_groups?': type(
        type({
          'id?': 'number.integer',
          'name?': 'string',
          'one_per_topic?': 'boolean',
          'parent_tag_name?': 'unknown[]',
          'permissions?': type({ 'staff?': 'number.integer' }),
          'tag_names?': 'unknown[]',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postTagGroupsJsonHandler = defineHandler({
  json: { '~standard': type({ name: 'string', '+': 'reject' })['~standard'] },
  response: {
    '~standard': type({
      tag_group: type({
        id: 'number.integer',
        name: 'string',
        one_per_topic: 'boolean',
        parent_tag_name: 'unknown[]',
        permissions: type({}),
        tag_names: 'unknown[]',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getTagGroupsIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'tag_group?': type({
        'id?': 'number.integer',
        'name?': 'string',
        'one_per_topic?': 'boolean',
        'parent_tag_name?': 'unknown[]',
        'permissions?': type({ 'everyone?': 'number.integer' }),
        'tag_names?': 'unknown[]',
      }),
    })['~standard'],
  },
})

export const putTagGroupsIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'success?': 'string',
      'tag_group?': type({
        'id?': 'number.integer',
        'name?': 'string',
        'one_per_topic?': 'boolean',
        'parent_tag_name?': 'unknown[]',
        'permissions?': type({ 'everyone?': 'number.integer' }),
        'tag_names?': 'unknown[]',
      }),
    })['~standard'],
  },
})

export const getTagsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'extras?': type({ 'categories?': 'unknown[]' }),
      'tags?': type(
        type({
          'count?': 'number.integer',
          'id?': 'string',
          'pm_count?': 'number.integer',
          'target_tag?': 'string | null',
          'text?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getTopJsonHandler = defineHandler({
  query: { '~standard': type({ 'period?': 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'for_period?': 'string',
        'per_page?': 'number.integer',
        'topics?': type(
          type({
            'archetype?': 'string',
            'archived?': 'boolean',
            'bookmarked?': 'boolean',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'category_id?': 'number.integer',
            'closed?': 'boolean',
            'created_at?': 'string',
            'fancy_title?': 'string',
            'featured_link?': 'string | null',
            'has_summary?': 'boolean',
            'highest_post_number?': 'number.integer',
            'id?': 'number.integer',
            'image_url?': 'string | null',
            'last_posted_at?': 'string',
            'last_poster_username?': 'string',
            'last_read_post_number?': 'number.integer',
            'like_count?': 'number.integer',
            'liked?': 'boolean',
            'notification_level?': 'number.integer',
            'op_like_count?': 'number.integer',
            'pinned?': 'boolean',
            'pinned_globally?': 'boolean',
            'posters?': type(
              type({
                'description?': 'string',
                'extras?': 'string | null',
                'primary_group_id?': 'string | null',
                'user_id?': 'number.integer',
              }),
            ).array(),
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'slug?': 'string',
            'title?': 'string',
            'unpinned?': 'boolean',
            'unread_posts?': 'number.integer',
            'unseen?': 'boolean',
            'views?': 'number.integer',
            'visible?': 'boolean',
          }),
        ).array(),
      }),
      'users?': type(
        type({
          'avatar_template?': 'string',
          'id?': 'number.integer',
          'name?': 'string',
          'username?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getTopicsPrivateMessagesSentUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'per_page?': 'number.integer',
        'topics?': type(
          type({
            'allowed_user_count?': 'number.integer',
            'archetype?': 'string',
            'archived?': 'boolean',
            'bookmarked?': 'boolean',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'category_id?': 'string | null',
            'closed?': 'boolean',
            'created_at?': 'string',
            'fancy_title?': 'string',
            'featured_link?': 'string | null',
            'has_summary?': 'boolean',
            'highest_post_number?': 'number.integer',
            'id?': 'number.integer',
            'image_url?': 'string | null',
            'last_posted_at?': 'string',
            'last_poster_username?': 'string',
            'last_read_post_number?': 'number.integer',
            'like_count?': 'number.integer',
            'liked?': 'boolean',
            'notification_level?': 'number.integer',
            'participants?': 'unknown[]',
            'pinned?': 'boolean',
            'pinned_globally?': 'boolean',
            'posters?': type(
              type({
                'description?': 'string',
                'extras?': 'string',
                'primary_group_id?': 'string | null',
                'user_id?': 'number.integer',
              }),
            ).array(),
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'slug?': 'string',
            'title?': 'string',
            'unpinned?': 'string | null',
            'unread_posts?': 'number.integer',
            'unseen?': 'boolean',
            'views?': 'number.integer',
            'visible?': 'boolean',
          }),
        ).array(),
      }),
      'users?': type(
        type({
          'avatar_template?': 'string',
          'id?': 'number.integer',
          'name?': 'string | null',
          'username?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getTopicsPrivateMessagesUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'per_page?': 'number.integer',
        'topics?': type(
          type({
            'allowed_user_count?': 'number.integer',
            'archetype?': 'string',
            'archived?': 'boolean',
            'bookmarked?': 'boolean',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'category_id?': 'string | null',
            'closed?': 'boolean',
            'created_at?': 'string',
            'fancy_title?': 'string',
            'featured_link?': 'string | null',
            'has_summary?': 'boolean',
            'highest_post_number?': 'number.integer',
            'id?': 'number.integer',
            'image_url?': 'string | null',
            'last_posted_at?': 'string',
            'last_poster_username?': 'string',
            'last_read_post_number?': 'number.integer',
            'like_count?': 'number.integer',
            'liked?': 'boolean',
            'notification_level?': 'number.integer',
            'participants?': type(
              type({
                'description?': 'string | null',
                'extras?': 'string',
                'primary_group_id?': 'string | null',
                'user_id?': 'number.integer',
              }),
            ).array(),
            'pinned?': 'boolean',
            'pinned_globally?': 'boolean',
            'posters?': type(
              type({
                'description?': 'string',
                'extras?': 'string',
                'primary_group_id?': 'string | null',
                'user_id?': 'number.integer',
              }),
            ).array(),
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'slug?': 'string',
            'title?': 'string',
            'unpinned?': 'string | null',
            'unread_posts?': 'number.integer',
            'unseen?': 'boolean',
            'views?': 'number.integer',
            'visible?': 'boolean',
          }),
        ).array(),
      }),
      'users?': type(
        type({
          'avatar_template?': 'string',
          'id?': 'number.integer',
          'name?': 'string',
          'username?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getUByExternalExternalIdJsonHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      user: type({
        admin: 'boolean',
        allowed_pm_usernames: 'unknown[]',
        avatar_template: 'string',
        badge_count: 'number.integer',
        can_be_deleted: 'boolean',
        can_change_bio: 'boolean',
        can_change_location: 'boolean',
        can_change_tracking_preferences: 'boolean',
        can_change_website: 'boolean',
        can_delete_all_posts: 'boolean',
        can_edit: 'boolean',
        can_edit_email: 'boolean',
        can_edit_name: 'boolean',
        can_edit_username: 'boolean',
        can_ignore_user: 'boolean',
        can_mute_user: 'boolean',
        can_send_private_message_to_user: 'boolean',
        can_send_private_messages: 'boolean',
        can_upload_profile_header: 'boolean',
        can_upload_user_card_background: 'boolean',
        created_at: 'string',
        custom_fields: type({ 'first_name?': 'string | null', '+': 'reject' }),
        featured_topic: 'string | null',
        featured_user_badge_ids: 'unknown[]',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        flair_group_id: 'string | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        group_users: type(
          type({
            group_id: 'number.integer',
            notification_level: 'number.integer',
            'owner?': 'boolean',
            user_id: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        groups: type(
          type({
            allow_membership_requests: 'boolean',
            automatic: 'boolean',
            bio_cooked: 'string | null',
            bio_excerpt: 'string | null',
            bio_raw: 'string | null',
            can_admin_group: 'boolean',
            can_see_members: 'boolean',
            default_notification_level: 'number.integer',
            display_name: 'string',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            flair_url: 'string | null',
            full_name: 'string | null',
            grant_trust_level: 'string | null',
            has_messages: 'boolean',
            id: 'number.integer',
            incoming_email: 'string | null',
            members_visibility_level: 'number.integer',
            membership_request_template: 'string | null',
            mentionable_level: 'number.integer',
            messageable_level: 'number.integer',
            name: 'string',
            primary_group: 'boolean',
            public_admission: 'boolean',
            public_exit: 'boolean',
            publish_read_state: 'boolean',
            title: 'string | null',
            user_count: 'number.integer',
            visibility_level: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        has_title_badges: 'boolean',
        id: 'number.integer',
        ignored: 'boolean',
        ignored_usernames: 'unknown[]',
        invited_by: 'string | null',
        last_posted_at: 'string | null',
        last_seen_at: 'string | null',
        locale: 'string | null',
        mailing_list_posts_per_day: 'number.integer',
        moderator: 'boolean',
        muted: 'boolean',
        muted_category_ids: 'unknown[]',
        muted_tags: 'unknown[]',
        muted_usernames: 'unknown[]',
        name: 'string',
        pending_count: 'number.integer',
        'pending_posts_count?': 'number.integer',
        post_count: 'number.integer',
        primary_group_id: 'string | null',
        primary_group_name: 'string | null',
        profile_view_count: 'number.integer',
        recent_time_read: 'number.integer',
        regular_category_ids: 'unknown[]',
        'second_factor_backup_enabled?': 'boolean',
        second_factor_enabled: 'boolean',
        staged: 'boolean',
        system_avatar_template: 'string',
        system_avatar_upload_id: 'string | null',
        time_read: 'number.integer',
        title: 'string | null',
        tracked_category_ids: 'unknown[]',
        tracked_tags: 'unknown[]',
        trust_level: 'number.integer',
        uploaded_avatar_id: 'string | null',
        use_logo_small_as_avatar: 'boolean',
        user_api_keys: 'string | null',
        user_auth_tokens: type(
          type({
            browser: 'string',
            client_ip: 'string',
            created_at: 'string',
            device: 'string',
            icon: 'string',
            id: 'number.integer',
            is_active: 'boolean',
            location: 'string',
            os: 'string',
            seen_at: 'string',
            '+': 'reject',
          }),
        ).array(),
        'user_fields?': type({ '1': 'string | null', '2': 'string | null', '+': 'reject' }),
        user_notification_schedule: type({
          day_0_end_time: 'number.integer',
          day_0_start_time: 'number.integer',
          day_1_end_time: 'number.integer',
          day_1_start_time: 'number.integer',
          day_2_end_time: 'number.integer',
          day_2_start_time: 'number.integer',
          day_3_end_time: 'number.integer',
          day_3_start_time: 'number.integer',
          day_4_end_time: 'number.integer',
          day_4_start_time: 'number.integer',
          day_5_end_time: 'number.integer',
          day_5_start_time: 'number.integer',
          day_6_end_time: 'number.integer',
          day_6_start_time: 'number.integer',
          enabled: 'boolean',
          '+': 'reject',
        }),
        user_option: type({
          allow_private_messages: 'boolean',
          auto_track_topics_after_msecs: 'number.integer',
          automatically_unpin_topics: 'boolean',
          'bookmark_auto_delete_preference?': 'number.integer',
          color_scheme_id: 'string | null',
          dark_scheme_id: 'string | null',
          'default_calendar?': 'string',
          digest_after_minutes: 'number.integer',
          dynamic_favicon: 'boolean',
          email_digests: 'boolean',
          email_in_reply_to: 'boolean',
          email_level: 'number.integer',
          email_messages_level: 'number.integer',
          email_previous_replies: 'number.integer',
          enable_allowed_pm_users: 'boolean',
          enable_defer: 'boolean',
          enable_quoting: 'boolean',
          external_links_in_new_tab: 'boolean',
          hide_profile_and_presence: 'boolean',
          homepage_id: 'string | null',
          include_tl0_in_digests: 'boolean',
          like_notification_frequency: 'number.integer',
          mailing_list_mode: 'boolean',
          mailing_list_mode_frequency: 'number.integer',
          new_topic_duration_minutes: 'number.integer',
          notification_level_when_replying: 'number.integer',
          'oldest_search_log_date?': 'string | null',
          'seen_popups?': 'unknown[] | null',
          'sidebar_list_destination?': 'string',
          skip_new_user_tips: 'boolean',
          text_size: 'string',
          text_size_seq: 'number.integer',
          theme_ids: 'unknown[]',
          theme_key_seq: 'number.integer',
          timezone: 'string | null',
          title_count_mode: 'string',
          user_id: 'number.integer',
          '+': 'reject',
        }),
        username: 'string',
        watched_category_ids: 'unknown[]',
        watched_first_post_category_ids: 'unknown[]',
        watched_tags: 'unknown[]',
        watching_first_post_tags: 'unknown[]',
        '+': 'reject',
      }),
      user_badges: 'unknown[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const getUByExternalProviderExternalIdJsonHandler = defineHandler({
  param: { '~standard': type({ provider: 'string', external_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      user: type({
        admin: 'boolean',
        allowed_pm_usernames: 'unknown[]',
        avatar_template: 'string',
        badge_count: 'number.integer',
        can_be_deleted: 'boolean',
        can_change_bio: 'boolean',
        can_change_location: 'boolean',
        can_change_tracking_preferences: 'boolean',
        can_change_website: 'boolean',
        can_delete_all_posts: 'boolean',
        can_edit: 'boolean',
        can_edit_email: 'boolean',
        can_edit_name: 'boolean',
        can_edit_username: 'boolean',
        can_ignore_user: 'boolean',
        can_mute_user: 'boolean',
        can_send_private_message_to_user: 'boolean',
        can_send_private_messages: 'boolean',
        can_upload_profile_header: 'boolean',
        can_upload_user_card_background: 'boolean',
        created_at: 'string',
        custom_fields: type({ 'first_name?': 'string | null', '+': 'reject' }),
        featured_topic: 'string | null',
        featured_user_badge_ids: 'unknown[]',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        flair_group_id: 'string | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        group_users: type(
          type({
            group_id: 'number.integer',
            notification_level: 'number.integer',
            'owner?': 'boolean',
            user_id: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        groups: type(
          type({
            allow_membership_requests: 'boolean',
            automatic: 'boolean',
            bio_cooked: 'string | null',
            bio_excerpt: 'string | null',
            bio_raw: 'string | null',
            can_admin_group: 'boolean',
            can_see_members: 'boolean',
            default_notification_level: 'number.integer',
            display_name: 'string',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            flair_url: 'string | null',
            full_name: 'string | null',
            grant_trust_level: 'string | null',
            has_messages: 'boolean',
            id: 'number.integer',
            incoming_email: 'string | null',
            members_visibility_level: 'number.integer',
            membership_request_template: 'string | null',
            mentionable_level: 'number.integer',
            messageable_level: 'number.integer',
            name: 'string',
            primary_group: 'boolean',
            public_admission: 'boolean',
            public_exit: 'boolean',
            publish_read_state: 'boolean',
            title: 'string | null',
            user_count: 'number.integer',
            visibility_level: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        has_title_badges: 'boolean',
        id: 'number.integer',
        ignored: 'boolean',
        ignored_usernames: 'unknown[]',
        invited_by: 'string | null',
        last_posted_at: 'string | null',
        last_seen_at: 'string | null',
        locale: 'string | null',
        mailing_list_posts_per_day: 'number.integer',
        moderator: 'boolean',
        muted: 'boolean',
        muted_category_ids: 'unknown[]',
        muted_tags: 'unknown[]',
        muted_usernames: 'unknown[]',
        name: 'string',
        pending_count: 'number.integer',
        'pending_posts_count?': 'number.integer',
        post_count: 'number.integer',
        primary_group_id: 'string | null',
        primary_group_name: 'string | null',
        profile_view_count: 'number.integer',
        recent_time_read: 'number.integer',
        regular_category_ids: 'unknown[]',
        'second_factor_backup_enabled?': 'boolean',
        second_factor_enabled: 'boolean',
        staged: 'boolean',
        system_avatar_template: 'string',
        system_avatar_upload_id: 'string | null',
        time_read: 'number.integer',
        title: 'string | null',
        tracked_category_ids: 'unknown[]',
        tracked_tags: 'unknown[]',
        trust_level: 'number.integer',
        uploaded_avatar_id: 'string | null',
        use_logo_small_as_avatar: 'boolean',
        user_api_keys: 'string | null',
        user_auth_tokens: type(
          type({
            browser: 'string',
            client_ip: 'string',
            created_at: 'string',
            device: 'string',
            icon: 'string',
            id: 'number.integer',
            is_active: 'boolean',
            location: 'string',
            os: 'string',
            seen_at: 'string',
            '+': 'reject',
          }),
        ).array(),
        'user_fields?': type({ '1': 'string | null', '2': 'string | null', '+': 'reject' }),
        user_notification_schedule: type({
          day_0_end_time: 'number.integer',
          day_0_start_time: 'number.integer',
          day_1_end_time: 'number.integer',
          day_1_start_time: 'number.integer',
          day_2_end_time: 'number.integer',
          day_2_start_time: 'number.integer',
          day_3_end_time: 'number.integer',
          day_3_start_time: 'number.integer',
          day_4_end_time: 'number.integer',
          day_4_start_time: 'number.integer',
          day_5_end_time: 'number.integer',
          day_5_start_time: 'number.integer',
          day_6_end_time: 'number.integer',
          day_6_start_time: 'number.integer',
          enabled: 'boolean',
          '+': 'reject',
        }),
        user_option: type({
          allow_private_messages: 'boolean',
          auto_track_topics_after_msecs: 'number.integer',
          automatically_unpin_topics: 'boolean',
          'bookmark_auto_delete_preference?': 'number.integer',
          color_scheme_id: 'string | null',
          dark_scheme_id: 'string | null',
          'default_calendar?': 'string',
          digest_after_minutes: 'number.integer',
          dynamic_favicon: 'boolean',
          email_digests: 'boolean',
          email_in_reply_to: 'boolean',
          email_level: 'number.integer',
          email_messages_level: 'number.integer',
          email_previous_replies: 'number.integer',
          enable_allowed_pm_users: 'boolean',
          enable_defer: 'boolean',
          enable_quoting: 'boolean',
          external_links_in_new_tab: 'boolean',
          hide_profile_and_presence: 'boolean',
          homepage_id: 'string | null',
          include_tl0_in_digests: 'boolean',
          like_notification_frequency: 'number.integer',
          mailing_list_mode: 'boolean',
          mailing_list_mode_frequency: 'number.integer',
          new_topic_duration_minutes: 'number.integer',
          notification_level_when_replying: 'number.integer',
          'oldest_search_log_date?': 'string | null',
          'seen_popups?': 'unknown[] | null',
          'sidebar_list_destination?': 'string',
          skip_new_user_tips: 'boolean',
          text_size: 'string',
          text_size_seq: 'number.integer',
          theme_ids: 'unknown[]',
          theme_key_seq: 'number.integer',
          timezone: 'string | null',
          title_count_mode: 'string',
          user_id: 'number.integer',
          '+': 'reject',
        }),
        username: 'string',
        watched_category_ids: 'unknown[]',
        watched_first_post_category_ids: 'unknown[]',
        watched_tags: 'unknown[]',
        watching_first_post_tags: 'unknown[]',
        '+': 'reject',
      }),
      user_badges: 'unknown[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const getUUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      user: type({
        admin: 'boolean',
        allowed_pm_usernames: 'unknown[]',
        avatar_template: 'string',
        badge_count: 'number.integer',
        can_be_deleted: 'boolean',
        can_change_bio: 'boolean',
        can_change_location: 'boolean',
        can_change_tracking_preferences: 'boolean',
        can_change_website: 'boolean',
        can_delete_all_posts: 'boolean',
        can_edit: 'boolean',
        can_edit_email: 'boolean',
        can_edit_name: 'boolean',
        can_edit_username: 'boolean',
        can_ignore_user: 'boolean',
        can_mute_user: 'boolean',
        can_send_private_message_to_user: 'boolean',
        can_send_private_messages: 'boolean',
        can_upload_profile_header: 'boolean',
        can_upload_user_card_background: 'boolean',
        created_at: 'string',
        custom_fields: type({ 'first_name?': 'string | null', '+': 'reject' }),
        featured_topic: 'string | null',
        featured_user_badge_ids: 'unknown[]',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        flair_group_id: 'string | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        group_users: type(
          type({
            group_id: 'number.integer',
            notification_level: 'number.integer',
            'owner?': 'boolean',
            user_id: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        groups: type(
          type({
            allow_membership_requests: 'boolean',
            automatic: 'boolean',
            bio_cooked: 'string | null',
            bio_excerpt: 'string | null',
            bio_raw: 'string | null',
            can_admin_group: 'boolean',
            can_see_members: 'boolean',
            default_notification_level: 'number.integer',
            display_name: 'string',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            flair_url: 'string | null',
            full_name: 'string | null',
            grant_trust_level: 'string | null',
            has_messages: 'boolean',
            id: 'number.integer',
            incoming_email: 'string | null',
            members_visibility_level: 'number.integer',
            membership_request_template: 'string | null',
            mentionable_level: 'number.integer',
            messageable_level: 'number.integer',
            name: 'string',
            primary_group: 'boolean',
            public_admission: 'boolean',
            public_exit: 'boolean',
            publish_read_state: 'boolean',
            title: 'string | null',
            user_count: 'number.integer',
            visibility_level: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        has_title_badges: 'boolean',
        id: 'number.integer',
        ignored: 'boolean',
        ignored_usernames: 'unknown[]',
        invited_by: 'string | null',
        last_posted_at: 'string | null',
        last_seen_at: 'string | null',
        locale: 'string | null',
        mailing_list_posts_per_day: 'number.integer',
        moderator: 'boolean',
        muted: 'boolean',
        muted_category_ids: 'unknown[]',
        muted_tags: 'unknown[]',
        muted_usernames: 'unknown[]',
        name: 'string',
        pending_count: 'number.integer',
        'pending_posts_count?': 'number.integer',
        post_count: 'number.integer',
        primary_group_id: 'string | null',
        primary_group_name: 'string | null',
        profile_view_count: 'number.integer',
        recent_time_read: 'number.integer',
        regular_category_ids: 'unknown[]',
        'second_factor_backup_enabled?': 'boolean',
        second_factor_enabled: 'boolean',
        staged: 'boolean',
        system_avatar_template: 'string',
        system_avatar_upload_id: 'string | null',
        time_read: 'number.integer',
        title: 'string | null',
        tracked_category_ids: 'unknown[]',
        tracked_tags: 'unknown[]',
        trust_level: 'number.integer',
        uploaded_avatar_id: 'string | null',
        use_logo_small_as_avatar: 'boolean',
        user_api_keys: 'string | null',
        user_auth_tokens: type(
          type({
            browser: 'string',
            client_ip: 'string',
            created_at: 'string',
            device: 'string',
            icon: 'string',
            id: 'number.integer',
            is_active: 'boolean',
            location: 'string',
            os: 'string',
            seen_at: 'string',
            '+': 'reject',
          }),
        ).array(),
        'user_fields?': type({ '1': 'string | null', '2': 'string | null', '+': 'reject' }),
        user_notification_schedule: type({
          day_0_end_time: 'number.integer',
          day_0_start_time: 'number.integer',
          day_1_end_time: 'number.integer',
          day_1_start_time: 'number.integer',
          day_2_end_time: 'number.integer',
          day_2_start_time: 'number.integer',
          day_3_end_time: 'number.integer',
          day_3_start_time: 'number.integer',
          day_4_end_time: 'number.integer',
          day_4_start_time: 'number.integer',
          day_5_end_time: 'number.integer',
          day_5_start_time: 'number.integer',
          day_6_end_time: 'number.integer',
          day_6_start_time: 'number.integer',
          enabled: 'boolean',
          '+': 'reject',
        }),
        user_option: type({
          allow_private_messages: 'boolean',
          auto_track_topics_after_msecs: 'number.integer',
          automatically_unpin_topics: 'boolean',
          'bookmark_auto_delete_preference?': 'number.integer',
          color_scheme_id: 'string | null',
          dark_scheme_id: 'string | null',
          'default_calendar?': 'string',
          digest_after_minutes: 'number.integer',
          dynamic_favicon: 'boolean',
          email_digests: 'boolean',
          email_in_reply_to: 'boolean',
          email_level: 'number.integer',
          email_messages_level: 'number.integer',
          email_previous_replies: 'number.integer',
          enable_allowed_pm_users: 'boolean',
          enable_defer: 'boolean',
          enable_quoting: 'boolean',
          external_links_in_new_tab: 'boolean',
          hide_profile_and_presence: 'boolean',
          homepage_id: 'string | null',
          include_tl0_in_digests: 'boolean',
          like_notification_frequency: 'number.integer',
          mailing_list_mode: 'boolean',
          mailing_list_mode_frequency: 'number.integer',
          new_topic_duration_minutes: 'number.integer',
          notification_level_when_replying: 'number.integer',
          'oldest_search_log_date?': 'string | null',
          'seen_popups?': 'unknown[] | null',
          'sidebar_list_destination?': 'string',
          skip_new_user_tips: 'boolean',
          text_size: 'string',
          text_size_seq: 'number.integer',
          theme_ids: 'unknown[]',
          theme_key_seq: 'number.integer',
          timezone: 'string | null',
          title_count_mode: 'string',
          user_id: 'number.integer',
          '+': 'reject',
        }),
        username: 'string',
        watched_category_ids: 'unknown[]',
        watched_first_post_category_ids: 'unknown[]',
        watched_tags: 'unknown[]',
        watching_first_post_tags: 'unknown[]',
        '+': 'reject',
      }),
      user_badges: 'unknown[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const putUUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'email?': 'string',
      'external_ids?': type({}),
      'name?': 'string',
      'password?': 'string',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({ success: 'string', user: type({}), '+': 'reject' })['~standard'],
  },
})

export const getUUsernameEmailsJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      associated_accounts: 'unknown[]',
      email: 'string',
      secondary_emails: 'unknown[]',
      unconfirmed_emails: 'unknown[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const putUUsernamePreferencesAvatarPickJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: {
    '~standard': type({
      type: "'uploaded' | 'custom' | 'gravatar' | 'system'",
      upload_id: 'number.integer',
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ success: 'string', '+': 'reject' })['~standard'] },
})

export const putUUsernamePreferencesEmailJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': type({ email: 'string.email', '+': 'reject' })['~standard'] },
})

export const putUUsernamePreferencesUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': type({ new_username: 'string', '+': 'reject' })['~standard'] },
})

export const postUploadsJsonHandler = defineHandler({
  form: {
    '~standard': type({
      'file?': 'unknown',
      'synchronous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Use this flag to return an id and url'),
      type: "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('required if uploading an avatar'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'dominant_color?': 'string | null',
      extension: 'string',
      filesize: 'number.integer',
      height: 'number.integer',
      human_filesize: 'string',
      id: 'number.integer',
      original_filename: 'string',
      retain_hours: 'string | null',
      short_path: 'string',
      short_url: 'string',
      thumbnail_height: 'number.integer',
      thumbnail_width: 'number.integer',
      url: 'string',
      width: 'number.integer',
      '+': 'reject',
    })['~standard'],
  },
})

export const postUploadsAbortMultipartJsonHandler = defineHandler({
  json: {
    '~standard': type({
      external_upload_identifier: type('string').describe(
        'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ success: 'string', '+': 'reject' })['~standard'] },
})

export const postUploadsBatchPresignMultipartPartsJsonHandler = defineHandler({
  json: {
    '~standard': type({
      part_numbers: type('unknown[]').describe(
        'The part numbers to generate the presigned URLs for,\nmust be between 1 and 10000.',
      ),
      unique_identifier: type('string').describe(
        'The unique identifier returned in the original /create-multipart\nrequest.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      presigned_urls: type({}).describe(
        'The presigned URLs for each part number, which has\nthe part numbers as keys.',
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUploadsCompleteExternalUploadJsonHandler = defineHandler({
  json: {
    '~standard': type({
      'for_private_message?': type('string').describe(
        'Optionally set this to true if the upload is for a\nprivate message.',
      ),
      'for_site_setting?': type('string').describe(
        'Optionally set this to true if the upload is for a\nsite setting.',
      ),
      'pasted?': type('string').describe(
        'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
      ),
      unique_identifier: type('string').describe(
        'The unique identifier returned in the original /generate-presigned-put\nrequest.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'dominant_color?': 'string | null',
      extension: 'string',
      filesize: 'number.integer',
      height: 'number.integer',
      human_filesize: 'string',
      id: 'number.integer',
      original_filename: 'string',
      retain_hours: 'string | null',
      short_path: 'string',
      short_url: 'string',
      thumbnail_height: 'number.integer',
      thumbnail_width: 'number.integer',
      url: 'string',
      width: 'number.integer',
      '+': 'reject',
    })['~standard'],
  },
})

export const postUploadsCompleteMultipartJsonHandler = defineHandler({
  json: {
    '~standard': type({
      parts: type('unknown[]').describe(
        'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
      ),
      unique_identifier: type('string').describe(
        'The unique identifier returned in the original /create-multipart\nrequest.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'dominant_color?': 'string | null',
      extension: 'string',
      filesize: 'number.integer',
      height: 'number.integer',
      human_filesize: 'string',
      id: 'number.integer',
      original_filename: 'string',
      retain_hours: 'string | null',
      short_path: 'string',
      short_url: 'string',
      thumbnail_height: 'number.integer',
      thumbnail_width: 'number.integer',
      url: 'string',
      width: 'number.integer',
      '+': 'reject',
    })['~standard'],
  },
})

export const postUploadsCreateMultipartJsonHandler = defineHandler({
  json: {
    '~standard': type({
      file_name: 'string',
      file_size: type('number.integer').describe('File size should be represented in bytes.'),
      'metadata?': type({
        'sha1-checksum?': type('string').describe(
          'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
        ),
        '+': 'reject',
      }),
      upload_type:
        "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      external_upload_identifier: type('string').describe(
        'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
      ),
      key: type('string').describe(
        'The path of the temporary file on the external storage\nservice.',
      ),
      unique_identifier: type('string').describe(
        'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUploadsGeneratePresignedPutJsonHandler = defineHandler({
  json: {
    '~standard': type({
      file_name: 'string',
      file_size: type('number.integer').describe('File size should be represented in bytes.'),
      'metadata?': type({
        'sha1-checksum?': type('string').describe(
          'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
        ),
        '+': 'reject',
      }),
      type: "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'key?': type('string').describe(
        'The path of the temporary file on the external storage\nservice.',
      ),
      'unique_identifier?': type('string').describe(
        'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
      ),
      'url?': type('string').describe(
        'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const getUserBadgesUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'badge_types?': type(
        type({ id: 'number.integer', name: 'string', sort_order: 'number.integer', '+': 'reject' }),
      ).array(),
      'badges?': type(
        type({
          allow_title: 'boolean',
          badge_grouping_id: 'number.integer',
          badge_type_id: 'number.integer',
          description: 'string',
          enabled: 'boolean',
          grant_count: 'number.integer',
          icon: 'string',
          id: 'number.integer',
          image_url: 'string | null',
          listable: 'boolean',
          manually_grantable: 'boolean',
          multiple_grant: 'boolean',
          name: 'string',
          slug: 'string',
          system: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      'granted_bies?': type(
        type({
          admin: 'boolean',
          avatar_template: 'string',
          flair_name: 'string | null',
          id: 'number.integer',
          moderator: 'boolean',
          name: 'string',
          trust_level: 'number.integer',
          username: 'string',
          '+': 'reject',
        }),
      ).array(),
      user_badges: type(
        type({
          badge_id: 'number.integer',
          can_favorite: 'boolean',
          granted_at: 'string',
          granted_by_id: 'number.integer',
          grouping_position: 'number.integer',
          id: 'number.integer',
          is_favorite: 'string | null',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const getUserActionsJsonHandler = defineHandler({
  query: {
    '~standard': type({
      offset: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      username: 'string',
      filter: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      user_actions: type(
        type({
          acting_avatar_template: 'string',
          acting_name: 'string | null',
          acting_user_id: 'number.integer',
          acting_username: 'string',
          action_code: 'string | null',
          action_type: 'number.integer',
          archived: 'boolean',
          avatar_template: 'string',
          category_id: 'number.integer',
          closed: 'boolean',
          created_at: 'string',
          deleted: 'boolean',
          excerpt: 'string',
          hidden: 'string | null',
          name: 'string | null',
          post_id: 'string | null',
          post_number: 'number.integer',
          post_type: 'string | null',
          slug: 'string',
          target_name: 'string | null',
          target_user_id: 'number.integer',
          target_username: 'string',
          title: 'string',
          topic_id: 'number.integer',
          user_id: 'number.integer',
          username: 'string',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUserAvatarUsernameRefreshGravatarJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      gravatar_avatar_template: 'string | null',
      gravatar_upload_id: 'number.integer | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const postUsersJsonHandler = defineHandler({
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'active?': type('boolean').describe(
        'This param requires an api key in the request header\nor it will be ignored',
      ),
      'approved?': 'boolean',
      email: 'string',
      'external_ids?': type({}),
      name: 'string',
      password: 'string',
      'user_fields[1]?': 'boolean',
      username: 'string',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      active: 'boolean',
      message: 'string',
      success: 'boolean',
      'user_id?': 'number.integer',
      '+': 'reject',
    })['~standard'],
  },
})

export const putUsersPasswordResetTokenJsonHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  json: {
    '~standard': type({ password: 'string', username: 'string', '+': 'reject' })['~standard'],
  },
})
