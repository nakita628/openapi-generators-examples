import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getDiscoursePostEventEventsJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'include_details?': "'true' | 'false'",
      'include_card?': "'true' | 'false'",
      'category_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include_subcategories?': "'true' | 'false'",
      'post_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attending_user?': 'string',
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'status?': "'public' | 'private' | 'standalone'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      events: type(
        type({
          id: 'number.integer',
          category_id: 'number.integer | null',
          'name?': 'string | null',
          'recurrence?': 'string | null',
          'recurrence_until?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          starts_at: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          ends_at: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'rrule?': 'string',
          show_local_time: 'boolean',
          timezone: 'string | null',
          'duration?': type('string').and(/^\d{2}:\d{2}:\d{2}$/),
          'all_day?': 'boolean',
          'custom_fields?': type(type({})).or('null'),
          post: type({
            id: 'number.integer',
            post_number: 'number.integer',
            url: 'string',
            category_slug: 'string',
            topic: type({
              id: 'number.integer',
              title: 'string',
              tags: 'string[]',
              tags_descriptions: type({}),
              slug: 'string',
              '+': 'reject',
            }),
            '+': 'reject',
          }),
          occurrences: type(
            type({ starts_at: 'string | null', ends_at: 'string | null', '+': 'reject' }),
          ).array(),
          can_act_on_discourse_post_event: 'boolean | null',
          can_update_attendance: 'boolean | null',
          'creator?': type({
            id: 'number.integer',
            username: 'string',
            'name?': 'string | null',
            avatar_template: 'string',
            '+': 'reject',
          }),
          'hosts?': type(
            type({
              id: 'number.integer',
              username: 'string',
              'name?': 'string | null',
              avatar_template: 'string',
              'title?': 'string | null',
              '+': 'reject',
            }),
          ).array(),
          is_closed: 'boolean',
          is_expired: 'boolean',
          is_ongoing: 'boolean',
          is_private: 'boolean',
          is_public: 'boolean',
          is_standalone: 'boolean',
          'minimal?': 'boolean | null',
          'raw_invitees?': 'string[] | null',
          'reminders?': type(
            type({
              value: 'number.integer',
              unit: 'string',
              period: "'before' | 'after'",
              type: 'string',
            }),
          ).array(),
          'sample_invitees?': type(type({})).array(),
          should_display_invitees: 'boolean',
          'stats?': type({}),
          status: "'public' | 'private' | 'standalone'",
          'url?': 'string',
          'description?': 'string | null',
          'description_html?': 'string | null',
          'location?': 'string | null',
          'url_restates_location?': 'boolean',
          'watching_invitee?': type(type({})).or('null'),
          'chat_enabled?': 'boolean | null',
          'channel?': type({}),
          'livestream?': 'boolean',
          allow_anonymous_livestream: 'boolean',
          'livestream_onebox?': 'string | null',
          'is_zoom_livestream?': 'boolean',
          'recording_url?': 'string',
          'recording_onebox?': 'string | null',
          'max_attendees?': 'number.integer | null',
          at_capacity: 'boolean',
          'image_upload?': type(type({})).or('null'),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const getDiscoursePostEventEventsIcsHandler = defineHandler({
  query: {
    '~standard': type({
      'category_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include_subcategories?': "'true' | 'false'",
      'attending_user?': 'string',
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getAdminBackupsJsonHandler = defineHandler({
  response: {
    '~standard': type(
      type(type({ filename: 'string', size: 'number.integer', last_modified: 'string' })).array(),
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
      badges: type(
        type({
          id: 'number.integer',
          name: 'string',
          description: 'string',
          grant_count: 'number.integer',
          allow_title: 'boolean',
          multiple_grant: 'boolean',
          icon: 'string',
          image_url: 'string | null',
          listable: 'boolean',
          enabled: 'boolean',
          badge_grouping_id: 'number.integer',
          system: 'boolean',
          long_description: 'string',
          slug: 'string',
          manually_grantable: 'boolean',
          query: 'string | null',
          trigger: 'number.integer | null',
          target_posts: 'boolean',
          auto_revoke: 'boolean',
          show_posts: 'boolean',
          'i18n_name?': 'string | null',
          image_upload_id: 'number.integer | null',
          badge_type_id: 'number.integer',
          show_in_post_header: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      badge_types: type(
        type({ id: 'number.integer', name: 'string', sort_order: 'number.integer', '+': 'reject' }),
      ).array(),
      badge_groupings: type(
        type({
          id: 'number.integer',
          name: 'string',
          description: 'string | null',
          position: 'number.integer',
          system: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      admin_badges: type({
        protected_system_fields: 'unknown[]',
        triggers: type({
          user_change: 'number.integer',
          none: 'number.integer',
          post_revision: 'number.integer',
          trust_level_change: 'number.integer',
          post_action: 'number.integer',
          '+': 'reject',
        }),
        badge_ids: 'unknown[]',
        badge_grouping_ids: 'unknown[]',
        badge_type_ids: 'unknown[]',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const postAdminBadgesJsonHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe('The name for the new badge.'),
      badge_type_id: type('number.integer').describe(
        'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      badge_types: type(
        type({ id: 'number.integer', name: 'string', sort_order: 'number.integer', '+': 'reject' }),
      ).array(),
      badge: type({
        id: 'number.integer',
        name: 'string',
        description: 'string',
        grant_count: 'number.integer',
        allow_title: 'boolean',
        multiple_grant: 'boolean',
        icon: 'string',
        image_url: 'string | null',
        image_upload_id: 'number.integer | null',
        listable: 'boolean',
        enabled: 'boolean',
        badge_grouping_id: 'number.integer',
        system: 'boolean',
        long_description: 'string',
        slug: 'string',
        manually_grantable: 'boolean',
        query: 'string | null',
        trigger: 'string | null',
        target_posts: 'boolean',
        auto_revoke: 'boolean',
        show_posts: 'boolean',
        badge_type_id: 'number.integer',
        show_in_post_header: 'boolean',
        '+': 'reject',
      }),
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
      name: type('string').describe('The name for the new badge.'),
      badge_type_id: type('number.integer').describe(
        'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      badge_types: type(
        type({ id: 'number.integer', name: 'string', sort_order: 'number.integer', '+': 'reject' }),
      ).array(),
      badge: type({
        id: 'number.integer',
        name: 'string',
        description: 'string',
        grant_count: 'number.integer',
        allow_title: 'boolean',
        multiple_grant: 'boolean',
        icon: 'string',
        image_url: 'string | null',
        image_upload_id: 'number.integer | null',
        listable: 'boolean',
        enabled: 'boolean',
        badge_grouping_id: 'number.integer',
        system: 'boolean',
        long_description: 'string',
        slug: 'string',
        manually_grantable: 'boolean',
        query: 'string | null',
        trigger: 'string | null',
        target_posts: 'boolean',
        auto_revoke: 'boolean',
        show_posts: 'boolean',
        badge_type_id: 'number.integer',
        show_in_post_header: 'boolean',
        '+': 'reject',
      }),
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
        name: 'string',
        'full_name?': 'string',
        'bio_raw?': type('string').describe('About Group'),
        'usernames?': type('string').describe('comma,separated'),
        'owner_usernames?': type('string').describe('comma,separated'),
        'automatic_membership_email_domains?': type('string').describe('pipe|separated'),
        'visibility_level?': 'number.integer',
        'primary_group?': 'boolean',
        'flair_icon?': 'string',
        'flair_upload_id?': 'number.integer',
        'flair_bg_color?': 'string',
        'public_admission?': 'boolean',
        'public_exit?': 'boolean',
        'default_notification_level?': 'number.integer',
        'muted_category_ids?': 'number.integer[]',
        'regular_category_ids?': 'number.integer[]',
        'watching_category_ids?': 'number.integer[]',
        'tracking_category_ids?': 'number.integer[]',
        'watching_first_post_category_ids?': 'number.integer[]',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      basic_group: type({
        id: 'number.integer',
        automatic: 'boolean',
        name: 'string',
        user_count: 'number.integer',
        mentionable_level: 'number.integer',
        messageable_level: 'number.integer',
        visibility_level: 'number.integer',
        primary_group: 'boolean',
        title: 'string | null',
        grant_trust_level: 'string | null',
        incoming_email: 'string | null',
        has_messages: 'boolean',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        bio_raw: 'string | null',
        bio_cooked: 'string | null',
        bio_excerpt: 'string | null',
        public_admission: 'boolean',
        public_exit: 'boolean',
        allow_membership_requests: 'boolean',
        full_name: 'string | null',
        default_notification_level: 'number.integer',
        membership_request_template: 'string | null',
        members_visibility_level: 'number.integer',
        can_see_members: 'boolean',
        can_admin_group: 'boolean',
        'can_edit_group?': 'boolean',
        publish_read_state: 'boolean',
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
      id: 'number.integer',
      username: 'string',
      name: 'string | null',
      avatar_template: 'string',
      active: 'boolean',
      admin: 'boolean',
      'interactive_bot?': type('boolean').describe(
        'Whether the bot is interactive. Only present for\nbot users.',
      ),
      moderator: 'boolean',
      last_seen_at: 'string | null',
      last_emailed_at: 'string | null',
      created_at: 'string',
      last_seen_age: 'number | null',
      last_emailed_age: 'number | null',
      created_at_age: 'number | null',
      trust_level: 'number.integer',
      manual_locked_trust_level: 'string | null',
      title: 'string | null',
      time_read: 'number.integer',
      staged: 'boolean',
      days_visited: 'number.integer',
      posts_read_count: 'number.integer',
      topics_entered: 'number.integer',
      post_count: 'number.integer',
      'associated_accounts?': 'unknown[]',
      can_send_activation_email: 'boolean',
      can_activate: 'boolean',
      can_deactivate: 'boolean',
      'can_change_trust_level?': 'boolean',
      ip_address: 'string',
      registration_ip_address: 'string | null',
      can_grant_admin: 'boolean',
      can_revoke_admin: 'boolean',
      can_grant_moderation: 'boolean',
      can_revoke_moderation: 'boolean',
      can_impersonate: 'boolean',
      like_count: 'number.integer',
      like_given_count: 'number.integer',
      topic_count: 'number.integer',
      flags_given_count: 'number.integer',
      flags_received_count: 'number.integer',
      private_topics_count: 'number.integer',
      can_delete_all_posts: 'boolean',
      'can_be_deleted?': 'boolean',
      can_be_anonymized: 'boolean',
      can_be_merged: 'boolean',
      full_suspend_reason: 'string | null',
      'latest_export?': type(type({})).or('null'),
      'full_silence_reason?': 'string | null',
      'silence_reason?': 'string | null',
      'post_edits_count?': 'number.integer | null',
      primary_group_id: 'number.integer | null',
      badge_count: 'number.integer',
      warnings_received_count: 'number.integer',
      bounce_score: 'number.integer | null',
      reset_bounce_score_after: 'string | null',
      can_view_action_logs: 'boolean',
      can_disable_second_factor: 'boolean',
      can_delete_sso_record: 'boolean',
      api_key_count: 'number.integer',
      'similar_users_count?': 'number.integer',
      single_sign_on_record: 'string | null',
      approved_by: type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
      ).or('null'),
      suspended_by: 'string | null',
      silenced_by: 'string | null',
      'penalty_counts?': type({
        silenced: 'number.integer',
        suspended: 'number.integer',
        '+': 'reject',
      }),
      'next_penalty?': 'string',
      'tl3_requirements?': type({
        time_period: 'number.integer',
        requirements_met: 'boolean',
        requirements_lost: 'boolean',
        trust_level_locked: 'boolean',
        on_grace_period: 'boolean',
        days_visited: 'number.integer',
        min_days_visited: 'number.integer',
        num_topics_replied_to: 'number.integer',
        min_topics_replied_to: 'number.integer',
        topics_viewed: 'number.integer',
        min_topics_viewed: 'number.integer',
        posts_read: 'number.integer',
        min_posts_read: 'number.integer',
        topics_viewed_all_time: 'number.integer',
        min_topics_viewed_all_time: 'number.integer',
        posts_read_all_time: 'number.integer',
        min_posts_read_all_time: 'number.integer',
        num_flagged_posts: 'number.integer',
        max_flagged_posts: 'number.integer',
        num_flagged_by_users: 'number.integer',
        max_flagged_by_users: 'number.integer',
        num_likes_given: 'number.integer',
        min_likes_given: 'number.integer',
        num_likes_received: 'number.integer',
        min_likes_received: 'number.integer',
        num_likes_received_days: 'number.integer',
        min_likes_received_days: 'number.integer',
        num_likes_received_users: 'number.integer',
        min_likes_received_users: 'number.integer',
        penalty_counts: type({
          silenced: 'number.integer',
          suspended: 'number.integer',
          total: 'number.integer',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      groups: type(
        type({
          id: 'number.integer',
          automatic: 'boolean',
          name: 'string',
          display_name: 'string',
          user_count: 'number.integer',
          mentionable_level: 'number.integer',
          messageable_level: 'number.integer',
          visibility_level: 'number.integer',
          primary_group: 'boolean',
          title: 'string | null',
          grant_trust_level: 'string | null',
          incoming_email: 'string | null',
          has_messages: 'boolean',
          flair_url: 'string | null',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          'flair_group_id?': 'number.integer | null',
          bio_raw: 'string | null',
          bio_cooked: 'string | null',
          bio_excerpt: 'string | null',
          public_admission: 'boolean',
          public_exit: 'boolean',
          allow_membership_requests: 'boolean',
          full_name: 'string | null',
          default_notification_level: 'number.integer',
          membership_request_template: 'string | null',
          members_visibility_level: 'number.integer',
          can_see_members: 'boolean',
          can_admin_group: 'boolean',
          publish_read_state: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      external_ids: type({}),
      include_ip: 'boolean',
      'upcoming_changes_stats?': type(
        type({
          name: 'string',
          humanized_name: 'string',
          description: 'string',
          enabled: 'boolean',
          specific_groups: 'string[]',
          reason:
            "'enabled_for_everyone' | 'enabled_for_no_one' | 'in_specific_groups' | 'not_in_specific_groups'",
          '+': 'reject',
        }),
      ).array(),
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
      'delete_posts?': 'boolean',
      'block_email?': 'boolean',
      'block_urls?': 'boolean',
      'block_ip?': 'boolean',
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ deleted: 'boolean', '+': 'reject' })['~standard'] },
})

export const putAdminUsersIdActivateJsonHandler = defineHandler({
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

export const putAdminUsersIdDeactivateJsonHandler = defineHandler({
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
      suspend_until: 'string',
      reason: 'string',
      'message?': type('string').describe('Will send an email with this message when present'),
      'post_action?': 'string',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      suspension: type({
        suspend_reason: 'string',
        full_suspend_reason: 'string',
        suspended_till: 'string',
        suspended_at: 'string',
        suspended_by: type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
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
      silenced_till: 'string',
      reason: 'string',
      'message?': type('string').describe('Will send an email with this message when present'),
      'post_action?': 'string',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      silence: type({
        silenced: 'boolean',
        silence_reason: 'string',
        full_silence_reason: 'string',
        silenced_till: 'string',
        silenced_at: 'string',
        silenced_by: type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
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

export const postAdminUsersIdMergeJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      target_username: type('string').describe('Username of the user to merge into'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ success: 'string', '+': 'reject' })['~standard'] },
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

export const getAdminUsersJsonHandler = defineHandler({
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
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'email?': 'string',
      'ip?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string | null',
          avatar_template: 'string',
          'email?': 'string',
          'secondary_emails?': 'unknown[]',
          active: 'boolean',
          admin: 'boolean',
          moderator: 'boolean',
          last_seen_at: 'string | null',
          last_emailed_at: 'string | null',
          created_at: 'string',
          last_seen_age: 'number | null',
          last_emailed_age: 'number | null',
          created_at_age: 'number | null',
          trust_level: 'number.integer',
          manual_locked_trust_level: 'string | null',
          title: 'string | null',
          time_read: 'number.integer',
          staged: 'boolean',
          days_visited: 'number.integer',
          posts_read_count: 'number.integer',
          topics_entered: 'number.integer',
          post_count: 'number.integer',
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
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
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'email?': 'string',
      'ip?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string | null',
          avatar_template: 'string',
          'email?': 'string',
          'secondary_emails?': 'unknown[]',
          active: 'boolean',
          admin: 'boolean',
          moderator: 'boolean',
          last_seen_at: 'string | null',
          last_emailed_at: 'string | null',
          created_at: 'string',
          last_seen_age: 'number | null',
          last_emailed_age: 'number | null',
          created_at_age: 'number | null',
          trust_level: 'number.integer',
          manual_locked_trust_level: 'string | null',
          title: 'string | null',
          time_read: 'number.integer',
          staged: 'boolean',
          days_visited: 'number.integer',
          posts_read_count: 'number.integer',
          topics_entered: 'number.integer',
          post_count: 'number.integer',
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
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
            id: 'number.integer',
            name: 'string',
            color: 'string',
            text_color: 'string',
            style_type: 'string',
            emoji: 'string | null',
            icon: 'string | null',
            slug: 'string',
            topic_count: 'number.integer',
            post_count: 'number.integer',
            position: 'number.integer',
            description: 'string | null',
            description_text: 'string | null',
            description_excerpt: 'string | null',
            topic_url: 'string | null',
            read_restricted: 'boolean',
            permission: 'number.integer',
            notification_level: 'number.integer',
            can_edit: 'boolean',
            topic_template: 'string | null',
            topic_title_placeholder: 'string | null',
            has_children: 'boolean',
            subcategory_count: 'number.integer | null',
            sort_order: 'string | null',
            sort_ascending: 'string | null',
            show_subcategory_list: 'boolean',
            num_featured_topics: 'number.integer',
            default_view: 'string | null',
            subcategory_list_style: 'string',
            default_top_period: 'string',
            default_list_filter: 'string',
            minimum_required_tags: 'number.integer',
            navigate_to_first_post_after_read: 'boolean',
            topics_day: 'number.integer',
            topics_week: 'number.integer',
            topics_month: 'number.integer',
            topics_year: 'number.integer',
            topics_all_time: 'number.integer',
            'is_uncategorized?': 'boolean',
            subcategory_ids: 'unknown[]',
            'subcategory_list?': 'unknown[] | null',
            uploaded_logo: 'string | null',
            uploaded_logo_dark: 'string | null',
            uploaded_background: 'string | null',
            uploaded_background_dark: 'string | null',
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
      name: 'string',
      'color?': 'string',
      'text_color?': 'string',
      'style_type?': 'string',
      'emoji?': 'string',
      'icon?': 'string',
      'parent_category_id?': 'number.integer',
      'allow_badges?': 'boolean',
      'slug?': 'string',
      'topic_featured_links_allowed?': 'boolean',
      'permissions?': type({
        'everyone?': 'number.integer',
        'staff?': 'number.integer',
        '+': 'delete',
      }),
      'search_priority?': 'number.integer',
      'form_template_ids?': 'unknown[]',
      'category_localizations?': type(
        type({
          'id?': type('number.integer').describe(
            'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
          ),
          locale: type('string').describe(
            "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
          ),
          name: type('string').describe('The name of the category in the specified locale.'),
          'description?': type('string').describe(
            'The description excerpt of the category in the\nspecified locale.',
          ),
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      category: type({
        id: 'number.integer',
        name: 'string',
        color: 'string',
        text_color: 'string',
        style_type: 'string',
        emoji: 'string | null',
        icon: 'string | null',
        slug: 'string',
        'locale?': 'string | null',
        topic_count: 'number.integer',
        post_count: 'number.integer',
        position: 'number.integer',
        description: 'string | null',
        description_text: 'string | null',
        description_excerpt: 'string | null',
        topic_url: 'string | null',
        read_restricted: 'boolean',
        permission: 'number.integer | null',
        notification_level: 'number.integer',
        can_edit: 'boolean',
        topic_template: 'string | null',
        topic_title_placeholder: 'string | null',
        'form_template_ids?': 'unknown[]',
        has_children: 'boolean | null',
        subcategory_count: 'number.integer | null',
        sort_order: 'string | null',
        sort_ascending: 'string | null',
        show_subcategory_list: 'boolean',
        num_featured_topics: 'number.integer',
        default_view: 'string | null',
        subcategory_list_style: 'string',
        default_top_period: 'string',
        default_list_filter: 'string',
        minimum_required_tags: 'number.integer',
        navigate_to_first_post_after_read: 'boolean',
        custom_fields: type({ '+': 'reject' }),
        'allowed_tags?': 'unknown[]',
        'allowed_tag_groups?': 'unknown[]',
        'allow_global_tags?': 'boolean',
        required_tag_groups: type(
          type({ name: 'string', min_count: 'number.integer', '+': 'reject' }),
        ).array(),
        'category_setting?': type({
          'auto_bump_cooldown_days?': 'number.integer',
          'num_auto_bump_daily?': 'number.integer | null',
          'require_reply_approval?': 'boolean | null',
          'require_topic_approval?': 'boolean | null',
          'nested_replies_default?': 'boolean | null',
          'topic_posting_review_mode?': 'string',
          'reply_posting_review_mode?': 'string',
          '+': 'reject',
        }),
        'category_localizations?': 'unknown[]',
        read_only_banner: 'string | null',
        'permission_groups?': type(
          type({ id: 'number.integer', name: 'string', '+': 'reject' }),
        ).array(),
        available_groups: 'unknown[]',
        auto_close_hours: 'string | null',
        auto_close_based_on_last_post: 'boolean',
        allow_unlimited_owner_edits_on_first_post: 'boolean',
        default_slow_mode_seconds: 'string | null',
        group_permissions: type(
          type({
            permission_type: 'number.integer',
            group_name: 'string',
            group_id: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        email_in: 'string | null',
        email_in_allow_strangers: 'boolean',
        mailinglist_mirror: 'boolean',
        all_topics_wiki: 'boolean',
        can_delete: 'boolean',
        allow_badges: 'boolean',
        topic_featured_link_allowed: 'boolean',
        search_priority: 'number.integer',
        topic_posting_review_group_ids: 'number.integer[]',
        reply_posting_review_group_ids: 'number.integer[]',
        uploaded_logo: 'string | null',
        uploaded_logo_dark: 'string | null',
        uploaded_background: 'string | null',
        uploaded_background_dark: 'string | null',
        'category_types?': type({}),
        'category_type_settings?': type({}),
        'available_category_types?': type(
          type({
            id: 'string',
            name: 'string',
            title: 'string',
            description: 'string',
            icon: 'string',
            svg_icon: 'string | null',
            available: 'boolean',
            visible: 'boolean',
            configuration_schema: type({}),
            '+': 'reject',
          }),
        ).array(),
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
      name: 'string',
      'color?': 'string',
      'text_color?': 'string',
      'style_type?': 'string',
      'emoji?': 'string',
      'icon?': 'string',
      'parent_category_id?': 'number.integer',
      'allow_badges?': 'boolean',
      'slug?': 'string',
      'topic_featured_links_allowed?': 'boolean',
      'permissions?': type({
        'everyone?': 'number.integer',
        'staff?': 'number.integer',
        '+': 'delete',
      }),
      'search_priority?': 'number.integer',
      'form_template_ids?': 'unknown[]',
      'category_localizations?': type(
        type({
          'id?': type('number.integer').describe(
            'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
          ),
          locale: type('string').describe(
            "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
          ),
          name: type('string').describe('The name of the category in the specified locale.'),
          'description?': type('string').describe(
            'The description excerpt of the category in the\nspecified locale.',
          ),
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      success: 'string',
      category: type({
        id: 'number.integer',
        name: 'string',
        color: 'string',
        text_color: 'string',
        'style_type?': 'string',
        'emoji?': 'string | null',
        'icon?': 'string | null',
        slug: 'string',
        'locale?': 'string | null',
        topic_count: 'number.integer',
        post_count: 'number.integer',
        position: 'number.integer',
        description: 'string | null',
        description_text: 'string | null',
        description_excerpt: 'string | null',
        topic_url: 'string | null',
        read_restricted: 'boolean',
        permission: 'number.integer | null',
        notification_level: 'number.integer',
        can_edit: 'boolean',
        topic_template: 'string | null',
        topic_title_placeholder: 'string | null',
        form_template_ids: 'unknown[]',
        has_children: 'boolean | null',
        subcategory_count: 'number.integer | null',
        sort_order: 'string | null',
        sort_ascending: 'string | null',
        show_subcategory_list: 'boolean',
        num_featured_topics: 'number.integer',
        default_view: 'string | null',
        subcategory_list_style: 'string',
        default_top_period: 'string',
        default_list_filter: 'string',
        minimum_required_tags: 'number.integer',
        navigate_to_first_post_after_read: 'boolean',
        custom_fields: type({ '+': 'reject' }),
        'allowed_tags?': 'unknown[]',
        'allowed_tag_groups?': 'unknown[]',
        'allow_global_tags?': 'boolean',
        required_tag_groups: type(
          type({ name: 'string', min_count: 'number.integer', '+': 'reject' }),
        ).array(),
        'category_setting?': type({
          'auto_bump_cooldown_days?': 'number.integer',
          'num_auto_bump_daily?': 'number.integer | null',
          'require_reply_approval?': 'boolean | null',
          'require_topic_approval?': 'boolean | null',
          'nested_replies_default?': 'boolean | null',
          'topic_posting_review_mode?': 'string',
          'reply_posting_review_mode?': 'string',
          '+': 'reject',
        }),
        'category_localizations?': 'unknown[]',
        read_only_banner: 'string | null',
        'permission_groups?': type(
          type({ id: 'number.integer', name: 'string', '+': 'reject' }),
        ).array(),
        available_groups: 'unknown[]',
        auto_close_hours: 'string | null',
        auto_close_based_on_last_post: 'boolean',
        allow_unlimited_owner_edits_on_first_post: 'boolean',
        default_slow_mode_seconds: 'string | null',
        group_permissions: type(
          type({
            permission_type: 'number.integer',
            group_name: 'string',
            group_id: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        email_in: 'string | null',
        email_in_allow_strangers: 'boolean',
        mailinglist_mirror: 'boolean',
        all_topics_wiki: 'boolean',
        can_delete: 'boolean',
        allow_badges: 'boolean',
        topic_featured_link_allowed: 'boolean',
        search_priority: 'number.integer',
        topic_posting_review_group_ids: 'number.integer[]',
        reply_posting_review_group_ids: 'number.integer[]',
        uploaded_logo: 'string | null',
        uploaded_logo_dark: 'string | null',
        uploaded_background: 'string | null',
        uploaded_background_dark: 'string | null',
        'category_types?': type({}),
        'category_type_settings?': type({}),
        'available_category_types?': type(
          type({
            id: 'string',
            name: 'string',
            title: 'string',
            description: 'string',
            icon: 'string',
            svg_icon: 'string | null',
            available: 'boolean',
            visible: 'boolean',
            configuration_schema: type({}),
            '+': 'reject',
          }),
        ).array(),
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
      'users?': type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
      ).array(),
      'primary_groups?': 'unknown[]',
      topic_list: type({
        'filter?': 'string',
        can_create_topic: 'boolean',
        per_page: 'number.integer',
        'top_tags?': type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
        topics: type(
          type({
            id: 'number.integer',
            title: 'string',
            fancy_title: 'string',
            slug: 'string',
            posts_count: 'number.integer',
            reply_count: 'number.integer',
            highest_post_number: 'number.integer',
            image_url: 'string | null',
            created_at: 'string',
            last_posted_at: 'string',
            bumped: 'boolean',
            bumped_at: 'string',
            archetype: 'string',
            unseen: 'boolean',
            pinned: 'boolean',
            unpinned: 'string | null',
            excerpt: 'string',
            visible: 'boolean',
            closed: 'boolean',
            archived: 'boolean',
            bookmarked: 'string | null',
            liked: 'string | null',
            views: 'number.integer',
            like_count: 'number.integer',
            has_summary: 'boolean',
            last_poster_username: 'string',
            category_id: 'number.integer',
            pinned_globally: 'boolean',
            featured_link: 'string | null',
            posters: type(
              type({
                extras: 'string',
                description: 'string',
                user_id: 'number.integer',
                primary_group_id: 'number.integer | null',
                '+': 'reject',
              }),
            ).array(),
            '+': 'reject',
          }),
        ).array(),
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
        id: 'number.integer',
        name: 'string',
        color: 'string',
        text_color: 'string',
        style_type: 'string',
        emoji: 'string | null',
        icon: 'string | null',
        slug: 'string',
        'locale?': 'string | null',
        topic_count: 'number.integer',
        post_count: 'number.integer',
        position: 'number.integer',
        description: 'string | null',
        description_text: 'string | null',
        description_excerpt: 'string | null',
        topic_url: 'string | null',
        read_restricted: 'boolean',
        permission: 'number.integer | null',
        notification_level: 'number.integer',
        can_edit: 'boolean',
        topic_template: 'string | null',
        topic_title_placeholder: 'string | null',
        'form_template_ids?': 'unknown[]',
        has_children: 'boolean | null',
        subcategory_count: 'number.integer | null',
        sort_order: 'string | null',
        sort_ascending: 'string | null',
        show_subcategory_list: 'boolean',
        num_featured_topics: 'number.integer',
        default_view: 'string | null',
        subcategory_list_style: 'string',
        default_top_period: 'string',
        default_list_filter: 'string',
        minimum_required_tags: 'number.integer',
        navigate_to_first_post_after_read: 'boolean',
        custom_fields: type({ '+': 'reject' }),
        'allowed_tags?': 'unknown[]',
        'allowed_tag_groups?': 'unknown[]',
        'allow_global_tags?': 'boolean',
        required_tag_groups: type(
          type({ name: 'string', min_count: 'number.integer', '+': 'reject' }),
        ).array(),
        'category_setting?': type({
          'auto_bump_cooldown_days?': 'number.integer',
          'num_auto_bump_daily?': 'number.integer | null',
          'require_reply_approval?': 'boolean | null',
          'require_topic_approval?': 'boolean | null',
          'nested_replies_default?': 'boolean | null',
          'topic_posting_review_mode?': 'string',
          'reply_posting_review_mode?': 'string',
          '+': 'reject',
        }),
        'category_localizations?': 'unknown[]',
        read_only_banner: 'string | null',
        'permission_groups?': type(
          type({ id: 'number.integer', name: 'string', '+': 'reject' }),
        ).array(),
        available_groups: 'unknown[]',
        auto_close_hours: 'string | null',
        auto_close_based_on_last_post: 'boolean',
        allow_unlimited_owner_edits_on_first_post: 'boolean',
        default_slow_mode_seconds: 'string | null',
        group_permissions: type(
          type({
            permission_type: 'number.integer',
            group_name: 'string',
            group_id: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        email_in: 'string | null',
        email_in_allow_strangers: 'boolean',
        mailinglist_mirror: 'boolean',
        all_topics_wiki: 'boolean',
        can_delete: 'boolean',
        allow_badges: 'boolean',
        topic_featured_link_allowed: 'boolean',
        search_priority: 'number.integer',
        topic_posting_review_group_ids: 'number.integer[]',
        reply_posting_review_group_ids: 'number.integer[]',
        uploaded_logo: 'string | null',
        uploaded_logo_dark: 'string | null',
        uploaded_background: 'string | null',
        uploaded_background_dark: 'string | null',
        'category_types?': type({}),
        'category_type_settings?': type({}),
        'available_category_types?': type(
          type({
            id: 'string',
            name: 'string',
            title: 'string',
            description: 'string',
            icon: 'string',
            svg_icon: 'string | null',
            available: 'boolean',
            visible: 'boolean',
            configuration_schema: type({}),
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getGroupsNameJsonHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      group: type({
        id: 'number.integer',
        automatic: 'boolean',
        name: 'string',
        'user_count?': 'number.integer',
        mentionable_level: 'number.integer',
        messageable_level: 'number.integer',
        visibility_level: 'number.integer',
        primary_group: 'boolean',
        title: 'string | null',
        grant_trust_level: 'string | null',
        incoming_email: 'string | null',
        has_messages: 'boolean',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        bio_raw: 'string | null',
        bio_cooked: 'string | null',
        bio_excerpt: 'string | null',
        public_admission: 'boolean',
        public_exit: 'boolean',
        allow_membership_requests: 'boolean',
        full_name: 'string | null',
        default_notification_level: 'number.integer',
        membership_request_template: 'string | null',
        is_group_user: 'boolean',
        members_visibility_level: 'number.integer',
        can_see_members: 'boolean',
        can_admin_group: 'boolean',
        'can_edit_group?': 'boolean',
        publish_read_state: 'boolean',
        is_group_owner_display: 'boolean',
        mentionable: 'boolean',
        messageable: 'boolean',
        automatic_membership_email_domains: 'string | null',
        'smtp_updated_at?': 'string | null',
        'smtp_updated_by?': type(type({})).or('null'),
        'smtp_enabled?': 'boolean',
        smtp_server: 'string | null',
        smtp_port: 'string | null',
        smtp_ssl_mode: 'number.integer | null',
        email_username: 'string | null',
        'email_from_alias?': 'string | null',
        email_password: 'string | null',
        message_count: 'number.integer',
        allow_unknown_sender_topic_replies: 'boolean',
        'associated_group_ids?': 'unknown[]',
        watching_category_ids: 'unknown[]',
        tracking_category_ids: 'unknown[]',
        watching_first_post_category_ids: 'unknown[]',
        regular_category_ids: 'unknown[]',
        muted_category_ids: 'unknown[]',
        'watching_tags?': 'unknown[]',
        'watching_first_post_tags?': 'unknown[]',
        'tracking_tags?': 'unknown[]',
        'regular_tags?': 'unknown[]',
        'muted_tags?': 'unknown[]',
        '+': 'reject',
      }),
      extras: type({ visible_group_names: 'unknown[]', '+': 'reject' }),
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
        name: 'string',
        'full_name?': 'string',
        'bio_raw?': type('string').describe('About Group'),
        'usernames?': type('string').describe('comma,separated'),
        'owner_usernames?': type('string').describe('comma,separated'),
        'automatic_membership_email_domains?': type('string').describe('pipe|separated'),
        'visibility_level?': 'number.integer',
        'primary_group?': 'boolean',
        'flair_icon?': 'string',
        'flair_upload_id?': 'number.integer',
        'flair_bg_color?': 'string',
        'public_admission?': 'boolean',
        'public_exit?': 'boolean',
        'default_notification_level?': 'number.integer',
        'muted_category_ids?': 'number.integer[]',
        'regular_category_ids?': 'number.integer[]',
        'watching_category_ids?': 'number.integer[]',
        'tracking_category_ids?': 'number.integer[]',
        'watching_first_post_category_ids?': 'number.integer[]',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ success: 'string', '+': 'reject' })['~standard'] },
})

export const getGroupsByIdIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      group: type({
        id: 'number.integer',
        automatic: 'boolean',
        name: 'string',
        'user_count?': 'number.integer',
        mentionable_level: 'number.integer',
        messageable_level: 'number.integer',
        visibility_level: 'number.integer',
        primary_group: 'boolean',
        title: 'string | null',
        grant_trust_level: 'string | null',
        incoming_email: 'string | null',
        has_messages: 'boolean',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        bio_raw: 'string | null',
        bio_cooked: 'string | null',
        bio_excerpt: 'string | null',
        public_admission: 'boolean',
        public_exit: 'boolean',
        allow_membership_requests: 'boolean',
        full_name: 'string | null',
        default_notification_level: 'number.integer',
        membership_request_template: 'string | null',
        is_group_user: 'boolean',
        members_visibility_level: 'number.integer',
        can_see_members: 'boolean',
        can_admin_group: 'boolean',
        'can_edit_group?': 'boolean',
        publish_read_state: 'boolean',
        is_group_owner_display: 'boolean',
        mentionable: 'boolean',
        messageable: 'boolean',
        automatic_membership_email_domains: 'string | null',
        'smtp_updated_at?': 'string | null',
        'smtp_updated_by?': type(type({})).or('null'),
        'smtp_enabled?': 'boolean',
        smtp_server: 'string | null',
        smtp_port: 'string | null',
        smtp_ssl_mode: 'number.integer | null',
        email_username: 'string | null',
        'email_from_alias?': 'string | null',
        email_password: 'string | null',
        message_count: 'number.integer',
        allow_unknown_sender_topic_replies: 'boolean',
        'associated_group_ids?': 'unknown[]',
        watching_category_ids: 'unknown[]',
        tracking_category_ids: 'unknown[]',
        watching_first_post_category_ids: 'unknown[]',
        regular_category_ids: 'unknown[]',
        muted_category_ids: 'unknown[]',
        'watching_tags?': 'unknown[]',
        'watching_first_post_tags?': 'unknown[]',
        'tracking_tags?': 'unknown[]',
        'regular_tags?': 'unknown[]',
        'muted_tags?': 'unknown[]',
        '+': 'reject',
      }),
      extras: type({ visible_group_names: 'unknown[]', '+': 'reject' }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getGroupsNameMembersJsonHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      members: type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string | null',
          avatar_template: 'string',
          title: 'string | null',
          last_posted_at: 'string',
          last_seen_at: 'string',
          added_at: 'string',
          timezone: 'string',
          '+': 'reject',
        }),
      ).array(),
      owners: type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string | null',
          avatar_template: 'string',
          title: 'string | null',
          last_posted_at: 'string',
          last_seen_at: 'string',
          added_at: 'string',
          timezone: 'string',
          '+': 'reject',
        }),
      ).array(),
      meta: type({
        total: 'number.integer',
        limit: 'number.integer',
        offset: 'number.integer',
        '+': 'reject',
      }),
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
      success: 'string',
      usernames: 'unknown[]',
      emails: 'unknown[]',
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
      success: 'string',
      usernames: 'unknown[]',
      skipped_usernames: 'unknown[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const getGroupsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      groups: type(
        type({
          id: 'number.integer',
          automatic: 'boolean',
          name: 'string',
          display_name: 'string',
          'user_count?': 'number.integer',
          mentionable_level: 'number.integer',
          messageable_level: 'number.integer',
          visibility_level: 'number.integer',
          primary_group: 'boolean',
          title: 'string | null',
          grant_trust_level: 'string | null',
          incoming_email: 'string | null',
          has_messages: 'boolean',
          flair_url: 'string | null',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          bio_raw: 'string | null',
          bio_cooked: 'string | null',
          bio_excerpt: 'string | null',
          public_admission: 'boolean',
          public_exit: 'boolean',
          allow_membership_requests: 'boolean',
          full_name: 'string | null',
          default_notification_level: 'number.integer',
          membership_request_template: 'string | null',
          'is_group_user?': 'boolean',
          'is_group_owner?': 'boolean',
          members_visibility_level: 'number.integer',
          can_see_members: 'boolean',
          can_admin_group: 'boolean',
          'can_edit_group?': 'boolean',
          publish_read_state: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      extras: type({ type_filters: 'unknown[]', '+': 'reject' }),
      total_rows_groups: 'number.integer',
      load_more_groups: 'string',
      '+': 'reject',
    })['~standard'],
  },
})

export const postInvitesJsonHandler = defineHandler({
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'email?': type('string').describe('required for email invites only'),
      'skip_email?': 'boolean',
      'custom_message?': type('string').describe('optional, for email invites'),
      'max_redemptions_allowed?': type('number.integer').describe('optional, for link invites'),
      'topic_id?': 'number.integer',
      'group_ids?': type('string').describe(
        'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
      ),
      'group_names?': type('string').describe(
        'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
      ),
      'expires_at?': type('string').describe(
        'optional, if not supplied, the invite_expiry_days site\nsetting is used',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'number.integer',
      invite_key: 'string',
      link: 'string',
      description: 'string | null',
      email: 'string',
      domain: 'string | null',
      emailed: 'boolean',
      can_delete_invite: 'boolean',
      custom_message: 'string | null',
      created_at: 'string',
      updated_at: 'string',
      expires_at: 'string',
      expired: 'boolean',
      grants_admin: 'boolean',
      grants_moderator: 'boolean',
      topics: type(type({})).array(),
      groups: type(type({})).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const postInvitesCreateMultipleJsonHandler = defineHandler({
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'email?': type('string').describe(
        'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
      ),
      'skip_email?': 'boolean',
      'custom_message?': type('string').describe('optional, for email invites'),
      'max_redemptions_allowed?': type('number.integer').describe('optional, for link invites'),
      'topic_id?': 'number.integer',
      'group_ids?': type('string').describe(
        'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
      ),
      'group_names?': type('string').describe(
        'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
      ),
      'expires_at?': type('string').describe(
        'optional, if not supplied, the invite_expiry_days site\nsetting is used',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'num_successfully_created_invitations?': 'number.integer',
      'num_failed_invitations?': 'number.integer',
      'failed_invitations?': 'unknown[]',
      'successful_invitations?': 'unknown[]',
    })['~standard'],
  },
})

export const getNotificationsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'notifications?': type(
        type({
          'id?': 'number.integer',
          'user_id?': 'number.integer',
          'notification_type?': 'number.integer',
          'read?': 'boolean',
          'created_at?': 'string',
          'post_number?': 'number.integer | null',
          'topic_id?': 'number.integer | null',
          'slug?': 'string | null',
          'data?': type({
            'badge_id?': 'number.integer',
            'badge_name?': 'string',
            'badge_slug?': 'string',
            'badge_title?': 'boolean',
            'username?': 'string',
          }),
        }),
      ).array(),
      'total_rows_notifications?': 'number.integer',
      'seen_notification_id?': 'number.integer',
      'load_more_notifications?': 'string',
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

export const getPostsJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      latest_posts: type(
        type({
          id: 'number.integer',
          name: 'string | null',
          username: 'string',
          avatar_template: 'string',
          created_at: 'string',
          cooked: 'string',
          post_number: 'number.integer',
          post_type: 'number.integer',
          posts_count: 'number.integer',
          updated_at: 'string',
          reply_count: 'number.integer',
          reply_to_post_number: 'string | null',
          quote_count: 'number.integer',
          incoming_link_count: 'number.integer',
          reads: 'number.integer',
          readers_count: 'number.integer',
          score: 'number',
          yours: 'boolean',
          topic_id: 'number.integer',
          topic_slug: 'string',
          topic_title: 'string',
          topic_html_title: 'string',
          category_id: 'number.integer',
          display_username: 'string | null',
          primary_group_name: 'string | null',
          flair_name: 'string | null',
          flair_url: 'string | null',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          flair_group_id: 'string | null',
          badges_granted: 'unknown[]',
          version: 'number.integer',
          can_edit: 'boolean',
          can_delete: 'boolean',
          can_recover: 'boolean',
          can_see_hidden_post: 'boolean',
          can_wiki: 'boolean',
          user_title: 'string | null',
          bookmarked: 'boolean',
          raw: 'string',
          actions_summary: type(
            type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
          ).array(),
          moderator: 'boolean',
          admin: 'boolean',
          staff: 'boolean',
          user_id: 'number.integer',
          hidden: 'boolean',
          trust_level: 'number.integer',
          deleted_at: 'string | null',
          user_deleted: 'boolean',
          edit_reason: 'string | null',
          can_view_edit_history: 'boolean',
          wiki: 'boolean',
          excerpt: 'string',
          truncated: 'boolean',
          reviewable_id: 'string | null',
          reviewable_score_count: 'number.integer',
          reviewable_score_pending_count: 'number.integer',
          post_url: 'string',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const postPostsJsonHandler = defineHandler({
  json: {
    '~standard': type({
      'title?': type('string').describe('Required if creating a new topic or new private message.'),
      raw: 'string',
      'topic_id?': type('number.integer').describe('Required if creating a new post.'),
      'category?': type('number.integer').describe(
        'Optional if creating a new topic, and ignored if creating\na new post.',
      ),
      'target_recipients?': type('string').describe(
        'Required for private message, comma separated.',
      ),
      'target_usernames?': type('string').describe('Deprecated. Use target_recipients instead.'),
      'archetype?': type('string').describe('Required for new private message.'),
      'created_at?': 'string',
      'reply_to_post_number?': type('number.integer').describe(
        'Optional, the post number to reply to inside a topic.',
      ),
      'embed_url?': type('string').describe(
        'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
      ),
      'external_id?': type('string').describe(
        'Provide an external_id from a remote system to associate\na forum topic with that id.',
      ),
      'auto_track?': type('boolean').describe(
        'If false, the user will not track the topic. By default,\nthe user will track the topic.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'number.integer',
      name: 'string | null',
      username: 'string',
      avatar_template: 'string',
      created_at: 'string',
      'raw?': 'string',
      cooked: 'string',
      post_number: 'number.integer',
      post_type: 'number.integer',
      posts_count: 'number.integer',
      updated_at: 'string',
      reply_count: 'number.integer',
      reply_to_post_number: 'string | null',
      quote_count: 'number.integer',
      incoming_link_count: 'number.integer',
      reads: 'number.integer',
      readers_count: 'number.integer',
      score: 'number',
      yours: 'boolean',
      topic_id: 'number.integer',
      topic_slug: 'string',
      display_username: 'string | null',
      primary_group_name: 'string | null',
      flair_name: 'string | null',
      flair_url: 'string | null',
      flair_bg_color: 'string | null',
      flair_color: 'string | null',
      'flair_group_id?': 'number.integer | null',
      'badges_granted?': 'unknown[]',
      version: 'number.integer',
      can_edit: 'boolean',
      can_delete: 'boolean',
      can_recover: 'boolean',
      'can_see_hidden_post?': 'boolean',
      can_wiki: 'boolean',
      user_title: 'string | null',
      bookmarked: 'boolean',
      actions_summary: type(
        type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
      ).array(),
      moderator: 'boolean',
      admin: 'boolean',
      staff: 'boolean',
      user_id: 'number.integer',
      draft_sequence: 'number.integer',
      hidden: 'boolean',
      trust_level: 'number.integer',
      deleted_at: 'string | null',
      user_deleted: 'boolean',
      edit_reason: 'string | null',
      can_view_edit_history: 'boolean',
      wiki: 'boolean',
      reviewable_id: 'number.integer | null',
      reviewable_score_count: 'number.integer',
      reviewable_score_pending_count: 'number.integer',
      post_url: 'string',
      'post_localizations?': 'unknown[]',
      'mentioned_users?': 'unknown[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const getPostsIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'number.integer',
      username: 'string',
      avatar_template: 'string',
      created_at: 'string',
      cooked: 'string',
      post_number: 'number.integer',
      post_type: 'number.integer',
      posts_count: 'number.integer',
      updated_at: 'string',
      reply_count: 'number.integer',
      reply_to_post_number: 'string | null',
      quote_count: 'number.integer',
      incoming_link_count: 'number.integer',
      reads: 'number.integer',
      readers_count: 'number.integer',
      score: 'number',
      yours: 'boolean',
      topic_id: 'number.integer',
      topic_slug: 'string',
      primary_group_name: 'string | null',
      flair_name: 'string | null',
      flair_url: 'string | null',
      flair_bg_color: 'string | null',
      flair_color: 'string | null',
      'flair_group_id?': 'number.integer | null',
      version: 'number.integer',
      can_edit: 'boolean',
      can_delete: 'boolean',
      can_recover: 'boolean',
      'can_see_hidden_post?': 'boolean',
      can_wiki: 'boolean',
      user_title: 'string | null',
      bookmarked: 'boolean',
      raw: 'string',
      actions_summary: type(
        type({
          id: type('number.integer').describe('`2`: like, `3`, `4`, `6`, `7`, `8`: flag'),
          'count?': 'number.integer',
          'acted?': 'boolean',
          'can_undo?': 'boolean',
          'can_act?': 'boolean',
          '+': 'reject',
        }),
      ).array(),
      moderator: 'boolean',
      admin: 'boolean',
      staff: 'boolean',
      user_id: 'number.integer',
      hidden: 'boolean',
      trust_level: 'number.integer',
      deleted_at: 'string | null',
      user_deleted: 'boolean',
      edit_reason: 'string | null',
      can_view_edit_history: 'boolean',
      wiki: 'boolean',
      reviewable_id: 'number.integer | null',
      reviewable_score_count: 'number.integer',
      reviewable_score_pending_count: 'number.integer',
      post_url: 'string',
      'mentioned_users?': 'unknown[]',
      'name?': 'string | null',
      'display_username?': 'string | null',
      '+': 'delete',
    })['~standard'],
  },
})

export const putPostsIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'post?': type({ raw: 'string', 'edit_reason?': 'string', '+': 'reject' }),
      'bypass_bump?': type('boolean').describe(
        'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      post: type({
        id: 'number.integer',
        username: 'string',
        avatar_template: 'string',
        created_at: 'string',
        cooked: 'string',
        post_number: 'number.integer',
        post_type: 'number.integer',
        posts_count: 'number.integer',
        updated_at: 'string',
        reply_count: 'number.integer',
        reply_to_post_number: 'string | null',
        quote_count: 'number.integer',
        incoming_link_count: 'number.integer',
        reads: 'number.integer',
        readers_count: 'number.integer',
        score: 'number',
        yours: 'boolean',
        topic_id: 'number.integer',
        topic_slug: 'string',
        primary_group_name: 'string | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        'flair_group_id?': 'number.integer | null',
        'badges_granted?': 'unknown[]',
        version: 'number.integer',
        can_edit: 'boolean',
        can_delete: 'boolean',
        can_recover: 'boolean',
        'can_see_hidden_post?': 'boolean',
        can_wiki: 'boolean',
        user_title: 'string | null',
        bookmarked: 'boolean',
        raw: 'string',
        actions_summary: type(
          type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
        ).array(),
        moderator: 'boolean',
        admin: 'boolean',
        staff: 'boolean',
        user_id: 'number.integer',
        draft_sequence: 'number.integer',
        hidden: 'boolean',
        trust_level: 'number.integer',
        deleted_at: 'string | null',
        user_deleted: 'boolean',
        edit_reason: 'string | null',
        can_view_edit_history: 'boolean',
        wiki: 'boolean',
        reviewable_id: 'number.integer | null',
        reviewable_score_count: 'number.integer',
        reviewable_score_pending_count: 'number.integer',
        post_url: 'string',
        'post_localizations?': 'unknown[]',
        'mentioned_users?': 'unknown[]',
        'name?': 'string | null',
        'display_username?': 'string | null',
        '+': 'reject',
      }),
      '+': 'reject',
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

export const getPostsIdRepliesJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        id: 'number.integer',
        name: 'string | null',
        username: 'string',
        avatar_template: 'string',
        created_at: 'string',
        cooked: 'string',
        post_number: 'number.integer',
        post_type: 'number.integer',
        posts_count: 'number.integer',
        updated_at: 'string',
        reply_count: 'number.integer',
        reply_to_post_number: 'number.integer',
        quote_count: 'number.integer',
        incoming_link_count: 'number.integer',
        reads: 'number.integer',
        readers_count: 'number.integer',
        score: 'number',
        yours: 'boolean',
        topic_id: 'number.integer',
        topic_slug: 'string',
        display_username: 'string | null',
        primary_group_name: 'string | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        'flair_group_id?': 'number.integer | null',
        version: 'number.integer',
        can_edit: 'boolean',
        can_delete: 'boolean',
        can_recover: 'boolean',
        can_see_hidden_post: 'boolean',
        can_wiki: 'boolean',
        user_title: 'string | null',
        reply_to_user: type({
          'id?': 'number.integer',
          username: 'string',
          'name?': 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
        bookmarked: 'boolean',
        actions_summary: type(
          type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
        ).array(),
        moderator: 'boolean',
        admin: 'boolean',
        staff: 'boolean',
        user_id: 'number.integer',
        hidden: 'boolean',
        trust_level: 'number.integer',
        deleted_at: 'string | null',
        user_deleted: 'boolean',
        edit_reason: 'string | null',
        can_view_edit_history: 'boolean',
        wiki: 'boolean',
        reviewable_id: 'number.integer | null',
        reviewable_score_count: 'number.integer',
        reviewable_score_pending_count: 'number.integer',
        post_url: 'string',
      }),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
})

export const putPostsIdLockedJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({ locked: type('string').describe('Whether to lock the post (true/false)') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ locked: type('boolean').describe('Whether the post is locked') })[
      '~standard'
    ],
  },
})

export const postPostActionsJsonHandler = defineHandler({
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      id: type('number.integer').describe('The ID of the post to perform the action on'),
      post_action_type_id: type('number.integer').describe(
        'The ID of the post action type (e.g., 2 for like)',
      ),
      'flag_topic?': type('boolean').describe('Whether to flag the entire topic'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('number.integer').describe('The ID of the post'),
      name: type('string').describe('The name of the post author'),
      username: type('string').describe('The username of the post author'),
      avatar_template: type('string').describe("Template for the author's avatar URL"),
      created_at: type('string').describe('When the post was created'),
      cooked: type('string').describe('The HTML content of the post'),
      post_number: type('number.integer').describe('The post number within the topic'),
      post_type: type('number.integer').describe('The type of post'),
      posts_count: type('number.integer').describe('Total posts count for the user'),
      updated_at: type('string').describe('When the post was last updated'),
      reply_count: type('number.integer').describe('Number of replies to this post'),
      reply_to_post_number: type('string | null').describe('Post number this post is replying to'),
      quote_count: type('number.integer').describe('Number of times this post has been quoted'),
      incoming_link_count: type('number.integer').describe('Number of incoming links to this post'),
      reads: type('number.integer').describe('Number of reads'),
      readers_count: type('number.integer').describe('Number of readers'),
      score: type('number').describe('Post score'),
      yours: type('boolean').describe('Whether this post belongs to the current user'),
      topic_id: type('number.integer').describe('ID of the topic this post belongs to'),
      topic_slug: type('string').describe('Slug of the topic this post belongs to'),
      display_username: type('string').describe('Display username of the post author'),
      primary_group_name: type('string | null').describe('Primary group name of the author'),
      flair_name: type('string | null').describe('Flair name of the author'),
      flair_url: type('string | null').describe('Flair URL of the author'),
      flair_bg_color: type('string | null').describe('Flair background color of the author'),
      flair_color: type('string | null').describe('Flair color of the author'),
      flair_group_id: type('number.integer | null').describe('Flair group ID of the author'),
      badges_granted: type('unknown[]').describe('Badges granted to the user'),
      version: type('number.integer').describe('Version number of the post'),
      can_edit: type('boolean').describe('Whether the current user can edit this post'),
      can_delete: type('boolean').describe('Whether the current user can delete this post'),
      can_recover: type('boolean').describe('Whether the current user can recover this post'),
      can_see_hidden_post: type('boolean').describe(
        'Whether the current user can see hidden posts',
      ),
      can_wiki: type('boolean').describe('Whether the current user can wiki this post'),
      user_title: type('string | null').describe('Title of the post author'),
      bookmarked: type('boolean').describe('Whether the post is bookmarked by the current user'),
      actions_summary: type(
        type({
          'id?': type('number.integer').describe('ID of the action type (e.g., 2 for like)'),
          'count?': type('number.integer').describe(
            'Number of times this action has been performed',
          ),
          'acted?': type('boolean').describe('Whether the current user has performed this\naction'),
          'can_undo?': type('boolean').describe('Whether the current user can undo this action'),
          'can_act?': type('boolean').describe('Whether the current user can perform this action'),
          '+': 'delete',
        }),
      )
        .array()
        .describe('Summary of actions performed on this post'),
      moderator: type('boolean').describe('Whether the post author is a moderator'),
      admin: type('boolean').describe('Whether the post author is an admin'),
      staff: type('boolean').describe('Whether the post author is staff'),
      user_id: type('number.integer').describe('ID of the post author'),
      hidden: type('boolean').describe('Whether the post is hidden'),
      trust_level: type('number.integer').describe('Trust level of the post author'),
      deleted_at: type('string | null').describe('When the post was deleted'),
      user_deleted: type('boolean').describe('Whether the post was deleted by the user'),
      edit_reason: type('string | null').describe('Reason for the last edit'),
      can_view_edit_history: type('boolean').describe(
        'Whether the current user can view edit history',
      ),
      wiki: type('boolean').describe('Whether this is a wiki post'),
      reviewable_id: type('number.integer | null').describe(
        'ID of the reviewable if this post is under review',
      ),
      reviewable_score_count: type('number.integer').describe('Number of reviewable scores'),
      reviewable_score_pending_count: type('number.integer').describe(
        'Number of pending reviewable scores',
      ),
      post_url: type('string').describe('URL of the post'),
      '+': 'delete',
    })['~standard'],
  },
})

export const getTopicsPrivateMessagesUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          'id?': 'number.integer',
          'username?': 'string',
          'name?': 'string',
          'avatar_template?': 'string',
        }),
      ).array(),
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'per_page?': 'number.integer',
        'topics?': type(
          type({
            'id?': 'number.integer',
            'title?': 'string',
            'fancy_title?': 'string',
            'slug?': 'string',
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'highest_post_number?': 'number.integer',
            'image_url?': 'string | null',
            'created_at?': 'string',
            'last_posted_at?': 'string',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'archetype?': 'string',
            'unseen?': 'boolean',
            'last_read_post_number?': 'number.integer',
            'unread_posts?': 'number.integer',
            'pinned?': 'boolean',
            'unpinned?': 'string | null',
            'visible?': 'boolean',
            'closed?': 'boolean',
            'archived?': 'boolean',
            'notification_level?': 'number.integer',
            'bookmarked?': 'boolean',
            'liked?': 'boolean',
            'views?': 'number.integer',
            'like_count?': 'number.integer',
            'has_summary?': 'boolean',
            'last_poster_username?': 'string',
            'category_id?': 'string | null',
            'pinned_globally?': 'boolean',
            'featured_link?': 'string | null',
            'allowed_user_count?': 'number.integer',
            'posters?': type(
              type({
                'extras?': 'string',
                'description?': 'string',
                'user_id?': 'number.integer',
                'primary_group_id?': 'number.integer | null',
              }),
            ).array(),
            'participants?': type(
              type({
                'extras?': 'string',
                'description?': 'string | null',
                'user_id?': 'number.integer',
                'primary_group_id?': 'number.integer | null',
              }),
            ).array(),
          }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const getTopicsPrivateMessagesSentUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          'id?': 'number.integer',
          'username?': 'string',
          'name?': 'string | null',
          'avatar_template?': 'string',
        }),
      ).array(),
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'per_page?': 'number.integer',
        'topics?': type(
          type({
            'id?': 'number.integer',
            'title?': 'string',
            'fancy_title?': 'string',
            'slug?': 'string',
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'highest_post_number?': 'number.integer',
            'image_url?': 'string | null',
            'created_at?': 'string',
            'last_posted_at?': 'string',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'archetype?': 'string',
            'unseen?': 'boolean',
            'last_read_post_number?': 'number.integer',
            'unread_posts?': 'number.integer',
            'pinned?': 'boolean',
            'unpinned?': 'string | null',
            'visible?': 'boolean',
            'closed?': 'boolean',
            'archived?': 'boolean',
            'notification_level?': 'number.integer',
            'bookmarked?': 'boolean',
            'liked?': 'boolean',
            'views?': 'number.integer',
            'like_count?': 'number.integer',
            'has_summary?': 'boolean',
            'last_poster_username?': 'string',
            'category_id?': 'string | null',
            'pinned_globally?': 'boolean',
            'featured_link?': 'string | null',
            'allowed_user_count?': 'number.integer',
            'posters?': type(
              type({
                'extras?': 'string',
                'description?': 'string',
                'user_id?': 'number.integer',
                'primary_group_id?': 'number.integer | null',
              }),
            ).array(),
            'participants?': 'unknown[]',
          }),
        ).array(),
      }),
    })['~standard'],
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
      posts: 'unknown[]',
      users: 'unknown[]',
      categories: 'unknown[]',
      tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
      groups: 'unknown[]',
      grouped_search_result: type({
        more_posts: 'string | null',
        more_users: 'string | null',
        more_categories: 'string | null',
        term: 'string',
        search_log_id: 'number.integer',
        more_full_page_results: 'string | null',
        can_create_topic: 'boolean',
        error: 'string | null',
        'extra?': type({ 'categories?': 'unknown[] | null' }),
        post_ids: 'unknown[]',
        user_ids: 'unknown[]',
        category_ids: 'unknown[]',
        tag_ids: 'unknown[]',
        group_ids: 'unknown[]',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getSiteJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'tos_url?': 'string',
      'privacy_policy_url?': 'string',
      default_archetype: 'string',
      notification_types: type({
        mentioned: 'number.integer',
        replied: 'number.integer',
        quoted: 'number.integer',
        edited: 'number.integer',
        liked: 'number.integer',
        private_message: 'number.integer',
        invited_to_private_message: 'number.integer',
        invitee_accepted: 'number.integer',
        posted: 'number.integer',
        watching_category_or_tag: 'number.integer',
        'new_features?': 'number.integer',
        'admin_problems?': 'number.integer',
        moved_post: 'number.integer',
        linked: 'number.integer',
        granted_badge: 'number.integer',
        invited_to_topic: 'number.integer',
        custom: 'number.integer',
        group_mentioned: 'number.integer',
        group_message_summary: 'number.integer',
        watching_first_post: 'number.integer',
        topic_reminder: 'number.integer',
        liked_consolidated: 'number.integer',
        linked_consolidated: 'number.integer',
        post_approved: 'number.integer',
        code_review_commit_approved: 'number.integer',
        membership_request_accepted: 'number.integer',
        membership_request_consolidated: 'number.integer',
        bookmark_reminder: 'number.integer',
        reaction: 'number.integer',
        votes_released: 'number.integer',
        event_reminder: 'number.integer',
        event_invitation: 'number.integer',
        chat_mention: 'number.integer',
        chat_message: 'number.integer',
        chat_invitation: 'number.integer',
        chat_group_mention: 'number.integer',
        'chat_quoted?': 'number.integer',
        'chat_watched_thread?': 'number.integer',
        'upcoming_change_available?': 'number.integer',
        'upcoming_change_automatically_promoted?': 'number.integer',
        'assigned?': 'number.integer',
        'question_answer_user_commented?': 'number.integer',
        'following?': 'number.integer',
        'following_created_topic?': 'number.integer',
        'following_replied?': 'number.integer',
        'circles_activity?': 'number.integer',
        'boost?': 'number.integer',
        'suggested_edit_created?': 'number.integer',
        'suggested_edit_accepted?': 'number.integer',
        'live_invitation?': 'number.integer',
        '+': 'reject',
      }),
      post_types: type({
        regular: 'number.integer',
        moderator_action: 'number.integer',
        small_action: 'number.integer',
        whisper: 'number.integer',
        '+': 'reject',
      }),
      trust_levels: type({
        newuser: 'number.integer',
        basic: 'number.integer',
        member: 'number.integer',
        regular: 'number.integer',
        leader: 'number.integer',
        '+': 'reject',
      }),
      'user_tips?': type({
        first_notification: 'number.integer',
        topic_timeline: 'number.integer',
        post_menu: 'number.integer',
        topic_notification_levels: 'number.integer',
        suggested_topics: 'number.integer',
        '+': 'reject',
      }),
      groups: type(
        type({
          id: 'number.integer',
          name: 'string',
          'full_name?': 'string',
          'display_name?': 'string',
          flair_url: 'string | null',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          automatic: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      filters: 'unknown[]',
      anonymous_list_filters: 'unknown[]',
      homepage_choices: 'unknown[]',
      homepage_options: type(
        type({ id: 'string', path: 'string', server_side: 'boolean' }),
      ).array(),
      periods: 'unknown[]',
      top_menu_items: 'unknown[]',
      anonymous_top_menu_items: 'unknown[]',
      uncategorized_category_id: 'number.integer',
      user_field_max_length: 'number.integer',
      post_action_types: type(
        type({
          id: 'number.integer | null',
          name_key: 'string | null',
          name: 'string',
          description: 'string',
          short_description: 'string',
          is_flag: 'boolean',
          require_message: 'boolean',
          enabled: 'boolean',
          applies_to: 'unknown[]',
          is_used: 'boolean',
          'position?': 'number.integer',
          auto_action_type: 'boolean',
          'system?': 'boolean',
          '+': 'reject',
        }),
      ).array(),
      topic_flag_types: type(
        type({
          id: 'number.integer | null',
          name_key: 'string | null',
          name: 'string',
          description: 'string',
          short_description: 'string',
          is_flag: 'boolean',
          require_message: 'boolean',
          enabled: 'boolean',
          applies_to: 'unknown[]',
          is_used: 'boolean',
          'position?': 'number.integer',
          auto_action_type: 'boolean',
          'system?': 'boolean',
          '+': 'reject',
        }),
      ).array(),
      can_create_tag: 'boolean',
      can_search: 'boolean',
      can_tag_topics: 'boolean',
      can_tag_pms: 'boolean',
      tags_filter_regexp: 'string',
      top_tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
      'wizard_required?': 'boolean',
      'can_associate_groups?': 'boolean',
      email_configured: 'boolean',
      'upcoming_changes_with_css?': 'string[]',
      topic_featured_link_allowed_category_ids: 'unknown[]',
      user_themes: type(
        type({
          theme_id: 'number.integer',
          name: 'string',
          default: 'boolean',
          color_scheme_id: 'number.integer | null',
          'dark_color_scheme_id?': 'number.integer | null',
          'only_theme_color_schemes?': 'boolean',
          '+': 'reject',
        }),
      ).array(),
      user_color_schemes: type(
        type({
          id: 'number.integer',
          name: 'string',
          is_dark: 'boolean',
          'theme_id?': 'number.integer | null',
          colors: 'unknown[]',
          '+': 'reject',
        }),
      ).array(),
      default_light_color_scheme: type(type({})).or('null'),
      default_dark_color_scheme: type(type({})).or('null'),
      censored_regexp: type(type({})).array(),
      custom_emoji_translation: type({ '+': 'reject' }),
      watched_words_replace: 'string | null',
      watched_words_link: 'string | null',
      'markdown_additional_options?': type({}),
      'hashtag_configurations?': type({}),
      'hashtag_icons?': type({}),
      'displayed_about_plugin_stat_groups?': 'unknown[]',
      categories: type(
        type({
          id: 'number.integer',
          name: 'string',
          color: 'string',
          text_color: 'string',
          'style_type?': 'string',
          'emoji?': 'string | null',
          'icon?': 'string | null',
          slug: 'string',
          topic_count: 'number.integer',
          post_count: 'number.integer',
          position: 'number.integer',
          'description?': 'string | null',
          'description_text?': 'string | null',
          'description_excerpt?': 'string | null',
          topic_url: 'string',
          read_restricted: 'boolean',
          permission: 'number.integer',
          notification_level: 'number.integer',
          topic_template: 'string | null',
          topic_title_placeholder: 'string | null',
          has_children: 'boolean',
          subcategory_count: 'number.integer | null',
          sort_order: 'string | null',
          sort_ascending: 'string | null',
          show_subcategory_list: 'boolean',
          num_featured_topics: 'number.integer',
          default_view: 'string | null',
          subcategory_list_style: 'string',
          default_top_period: 'string',
          default_list_filter: 'string',
          minimum_required_tags: 'number.integer',
          navigate_to_first_post_after_read: 'boolean',
          allow_global_tags: 'boolean',
          required_tag_groups: type(type({ min_count: 'number.integer', '+': 'reject' })).array(),
          read_only_banner: 'string | null',
          uploaded_logo: 'string | null',
          uploaded_logo_dark: 'string | null',
          uploaded_background: 'string | null',
          uploaded_background_dark: 'string | null',
          can_edit: 'boolean',
          'custom_fields?': 'unknown | null',
          'parent_category_id?': 'number.integer',
          'form_template_ids?': 'unknown[]',
          'category_types?': 'unknown',
          '+': 'reject',
        }),
      ).array(),
      archetypes: type(
        type({ id: 'string', name: 'string', options: 'unknown[]', '+': 'reject' }),
      ).array(),
      user_fields: 'unknown[]',
      auth_providers: 'unknown[]',
      'whispers_allowed_groups_names?': 'unknown[]',
      'denied_emojis?': 'unknown[]',
      'valid_flag_applies_to_types?': 'unknown[]',
      'navigation_menu_site_top_tags?': 'unknown[]',
      full_name_required_for_signup: 'boolean',
      full_name_visible_in_signup: 'boolean',
      'admin_config_login_routes?': 'unknown[]',
      'access_control?': type({ mandatory_acl: 'unknown', banned_acl: 'unknown', '+': 'reject' }),
      'permanent_upcoming_change_names?': 'string[]',
      'category_types?': type(
        type({
          id: 'string',
          name: 'string',
          title: 'string',
          description: 'string',
          icon: 'string',
          svg_icon: 'string | null',
          available: 'boolean',
          visible: 'boolean',
          configuration_schema: 'unknown',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const getSiteBasicInfoJsonHandler = defineHandler({
  response: {
    '~standard': type({
      logo_url: 'string',
      logo_small_url: 'string',
      apple_touch_icon_url: 'string',
      favicon_url: 'string',
      title: 'string',
      description: 'string',
      header_primary_color: 'string',
      header_background_color: 'string',
      login_required: 'boolean',
      locale: 'string',
      include_in_discourse_discover: 'boolean',
      mobile_logo_url: 'string',
      '+': 'reject',
    })['~standard'],
  },
})

export const getTagGroupsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      tag_groups: type(
        type({
          id: 'number.integer',
          name: 'string',
          tags: type(
            type({ id: 'number.integer', name: 'string', slug: 'string', '+': 'reject' }),
          ).array(),
          parent_tag: type(
            type({ id: 'number.integer', name: 'string', slug: 'string', '+': 'reject' }),
          ).array(),
          one_per_topic: 'boolean',
          permissions: type({ '[string]': 'number.integer' }),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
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
        tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
        parent_tag: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
        one_per_topic: 'boolean',
        permissions: type({}),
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
        'tag_names?': 'unknown[]',
        'parent_tag_name?': 'unknown[]',
        'one_per_topic?': 'boolean',
        'permissions?': type({ 'everyone?': 'number.integer' }),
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
        'tag_names?': 'unknown[]',
        'parent_tag_name?': 'unknown[]',
        'one_per_topic?': 'boolean',
        'permissions?': type({ 'everyone?': 'number.integer' }),
      }),
    })['~standard'],
  },
})

export const getTagsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'tags?': type(
        type({
          'id?': 'number.integer',
          'text?': 'string',
          'name?': 'string',
          'count?': 'number.integer',
          'pm_count?': 'number.integer',
          'target_tag?': 'string | null',
        }),
      ).array(),
      'extras?': type({ 'categories?': 'unknown[]' }),
    })['~standard'],
  },
})

export const getTagNameJsonHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          'id?': 'number.integer',
          'username?': 'string',
          'name?': 'string | null',
          'avatar_template?': 'string',
        }),
      ).array(),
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
            'topic_count?': 'number.integer',
            'staff?': 'boolean',
          }),
        ).array(),
        'topics?': type(
          type({
            'id?': 'number.integer',
            'title?': 'string',
            'fancy_title?': 'string',
            'slug?': 'string',
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'highest_post_number?': 'number.integer',
            'image_url?': 'string | null',
            'created_at?': 'string',
            'last_posted_at?': 'string',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'archetype?': 'string',
            'unseen?': 'boolean',
            'last_read_post_number?': 'number.integer',
            'unread_posts?': 'number.integer',
            'pinned?': 'boolean',
            'unpinned?': 'string | null',
            'visible?': 'boolean',
            'closed?': 'boolean',
            'archived?': 'boolean',
            'notification_level?': 'number.integer',
            'bookmarked?': 'boolean',
            'liked?': 'boolean',
            'tags?': 'unknown[]',
            'views?': 'number.integer',
            'like_count?': 'number.integer',
            'has_summary?': 'boolean',
            'last_poster_username?': 'string',
            'category_id?': 'number.integer',
            'pinned_globally?': 'boolean',
            'featured_link?': 'string | null',
            'posters?': type(
              type({
                'extras?': 'string',
                'description?': 'string',
                'user_id?': 'number.integer',
                'primary_group_id?': 'number.integer | null',
              }),
            ).array(),
          }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const getTIdPostsJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: { '~standard': type({ 'post_ids[]': 'number.integer' })['~standard'] },
  response: {
    '~standard': type({
      'post_stream?': type({
        'posts?': type(
          type({
            'id?': 'number.integer',
            'name?': 'string | null',
            'username?': 'string',
            'avatar_template?': 'string',
            'created_at?': 'string',
            'cooked?': 'string',
            'post_number?': 'number.integer',
            'post_type?': 'number.integer',
            'updated_at?': 'string',
            'reply_count?': 'number.integer',
            'reply_to_post_number?': 'string | null',
            'quote_count?': 'number.integer',
            'incoming_link_count?': 'number.integer',
            'reads?': 'number.integer',
            'readers_count?': 'number.integer',
            'score?': 'number',
            'yours?': 'boolean',
            'topic_id?': 'number.integer',
            'topic_slug?': 'string',
            'display_username?': 'string | null',
            'primary_group_name?': 'string | null',
            'flair_name?': 'string | null',
            'flair_url?': 'string | null',
            'flair_bg_color?': 'string | null',
            'flair_color?': 'string | null',
            'version?': 'number.integer',
            'can_edit?': 'boolean',
            'can_delete?': 'boolean',
            'can_recover?': 'boolean',
            'can_wiki?': 'boolean',
            'read?': 'boolean',
            'user_title?': 'string | null',
            'actions_summary?': type(
              type({ 'id?': 'number.integer', 'can_act?': 'boolean' }),
            ).array(),
            'moderator?': 'boolean',
            'admin?': 'boolean',
            'staff?': 'boolean',
            'user_id?': 'number.integer',
            'hidden?': 'boolean',
            'trust_level?': 'number.integer',
            'deleted_at?': 'string | null',
            'user_deleted?': 'boolean',
            'edit_reason?': 'string | null',
            'can_view_edit_history?': 'boolean',
            'wiki?': 'boolean',
            'reviewable_id?': 'number.integer',
            'reviewable_score_count?': 'number.integer',
            'reviewable_score_pending_count?': 'number.integer',
          }),
        ).array(),
      }),
      'id?': 'number.integer',
    })['~standard'],
  },
})

export const getTIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      post_stream: type({
        posts: type(
          type({
            id: 'number.integer',
            name: 'string',
            username: 'string',
            avatar_template: 'string',
            created_at: 'string',
            cooked: 'string',
            post_number: 'number.integer',
            post_type: 'number.integer',
            updated_at: 'string',
            reply_count: 'number.integer',
            reply_to_post_number: 'string | null',
            quote_count: 'number.integer',
            incoming_link_count: 'number.integer',
            reads: 'number.integer',
            readers_count: 'number.integer',
            score: 'number',
            yours: 'boolean',
            topic_id: 'number.integer',
            topic_slug: 'string',
            display_username: 'string',
            primary_group_name: 'string | null',
            flair_name: 'string | null',
            flair_url: 'string | null',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            version: 'number.integer',
            can_edit: 'boolean',
            can_delete: 'boolean',
            can_recover: 'boolean',
            'can_see_hidden_post?': 'boolean',
            can_wiki: 'boolean',
            link_counts: type(
              type({
                url: 'string',
                internal: 'boolean',
                reflection: 'boolean',
                title: 'string',
                clicks: 'number.integer',
                '+': 'reject',
              }),
            ).array(),
            read: 'boolean',
            user_title: 'string | null',
            bookmarked: 'boolean',
            actions_summary: type(
              type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
            ).array(),
            moderator: 'boolean',
            admin: 'boolean',
            staff: 'boolean',
            user_id: 'number.integer',
            hidden: 'boolean',
            trust_level: 'number.integer',
            deleted_at: 'string | null',
            user_deleted: 'boolean',
            edit_reason: 'string | null',
            can_view_edit_history: 'boolean',
            wiki: 'boolean',
            reviewable_id: 'number.integer',
            reviewable_score_count: 'number.integer',
            reviewable_score_pending_count: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        stream: 'unknown[]',
        '+': 'reject',
      }),
      timeline_lookup: 'unknown[]',
      suggested_topics: type(
        type({
          id: 'number.integer',
          title: 'string',
          fancy_title: 'string',
          slug: 'string',
          posts_count: 'number.integer',
          reply_count: 'number.integer',
          highest_post_number: 'number.integer',
          image_url: 'string | null',
          created_at: 'string',
          last_posted_at: 'string | null',
          bumped: 'boolean',
          bumped_at: 'string',
          archetype: 'string',
          unseen: 'boolean',
          pinned: 'boolean',
          unpinned: 'string | null',
          excerpt: 'string',
          visible: 'boolean',
          closed: 'boolean',
          archived: 'boolean',
          bookmarked: 'string | null',
          liked: 'string | null',
          tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
          tags_descriptions: type({ '+': 'reject' }),
          like_count: 'number.integer',
          views: 'number.integer',
          category_id: 'number.integer',
          featured_link: 'string | null',
          posters: type(
            type({
              extras: 'string',
              description: 'string',
              user: type({
                id: 'number.integer',
                username: 'string',
                name: 'string',
                avatar_template: 'string',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
      tags_descriptions: type({ '+': 'reject' }),
      id: 'number.integer',
      title: 'string',
      fancy_title: 'string',
      posts_count: 'number.integer',
      created_at: 'string',
      views: 'number.integer',
      reply_count: 'number.integer',
      like_count: 'number.integer',
      last_posted_at: 'string | null',
      visible: 'boolean',
      closed: 'boolean',
      archived: 'boolean',
      has_summary: 'boolean',
      archetype: 'string',
      slug: 'string',
      category_id: 'number.integer',
      word_count: 'number.integer | null',
      deleted_at: 'string | null',
      user_id: 'number.integer',
      featured_link: 'string | null',
      pinned_globally: 'boolean',
      pinned_at: 'string | null',
      pinned_until: 'string | null',
      image_url: 'string | null',
      slow_mode_seconds: 'number.integer',
      draft: 'string | null',
      draft_key: 'string',
      draft_sequence: 'number.integer',
      unpinned: 'string | null',
      pinned: 'boolean',
      'current_post_number?': 'number.integer',
      highest_post_number: 'number.integer | null',
      deleted_by: 'string | null',
      has_deleted: 'boolean',
      actions_summary: type(
        type({
          id: 'number.integer',
          count: 'number.integer',
          hidden: 'boolean',
          can_act: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      chunk_size: 'number.integer',
      bookmarked: 'boolean',
      bookmarks: 'unknown[]',
      topic_timer: 'string | null',
      message_bus_last_id: 'number.integer',
      participant_count: 'number.integer',
      show_read_indicator: 'boolean',
      thumbnails: 'string | null',
      slow_mode_enabled_until: 'string | null',
      details: type({
        can_edit: 'boolean',
        notification_level: 'number.integer',
        can_move_posts: 'boolean',
        can_delete: 'boolean',
        can_remove_allowed_users: 'boolean',
        can_create_post: 'boolean',
        can_reply_as_new_topic: 'boolean',
        'can_invite_to?': 'boolean',
        'can_invite_via_email?': 'boolean',
        'can_flag_topic?': 'boolean',
        can_convert_topic: 'boolean',
        can_review_topic: 'boolean',
        can_close_topic: 'boolean',
        can_archive_topic: 'boolean',
        can_split_merge_topic: 'boolean',
        can_edit_staff_notes: 'boolean',
        can_toggle_topic_visibility: 'boolean',
        can_pin_unpin_topic: 'boolean',
        'can_banner_topic?': 'boolean',
        can_moderate_category: 'boolean',
        can_remove_self_id: 'number.integer',
        'participants?': type(
          type({
            id: 'number.integer',
            username: 'string',
            name: 'string',
            avatar_template: 'string',
            post_count: 'number.integer',
            primary_group_name: 'string | null',
            flair_name: 'string | null',
            flair_url: 'string | null',
            flair_color: 'string | null',
            flair_bg_color: 'string | null',
            'flair_group_id?': 'number.integer | null',
            admin: 'boolean',
            moderator: 'boolean',
            trust_level: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        created_by: type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
        last_poster: type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteTIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
})

export const putTIdJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({ 'topic?': type({ 'title?': 'string', 'category_id?': 'number.integer' }) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'basic_topic?': type({
        'id?': 'number.integer',
        'title?': 'string',
        'fancy_title?': 'string',
        'slug?': 'string',
        'posts_count?': 'number.integer',
      }),
    })['~standard'],
  },
})

export const postTIdInviteJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: { '~standard': type({ 'user?': 'string', 'email?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'user?': type({
        'id?': 'number.integer',
        'username?': 'string',
        'name?': 'string',
        'avatar_template?': 'string',
      }),
    })['~standard'],
  },
})

export const postTIdInviteGroupJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'group?': type('string').describe('The name of the group to invite'),
      'should_notify?': type('boolean').describe(
        'Whether to notify the group, it defaults to true',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'group?': type({ 'id?': 'number.integer', 'name?': 'string' }) })[
      '~standard'
    ],
  },
})

export const putTIdBookmarkJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
})

export const putTIdStatusJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      status: "'closed' | 'pinned' | 'pinned_globally' | 'archived' | 'visible'",
      enabled: "'true' | 'false'",
      'until?': type('string').describe('Only required for `pinned` and `pinned_globally`'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'success?': 'string', 'topic_status_update?': 'string | null' })[
      '~standard'
    ],
  },
})

export const postTIdNotificationsJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: { '~standard': type({ notification_level: "'0' | '1' | '2' | '3'" })['~standard'] },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const putTIdChangeTimestampJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: { '~standard': type({ timestamp: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'string' })['~standard'] },
})

export const postTIdTimerJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'time?': 'string',
      'status_type?': 'string',
      'based_on_last_post?': 'boolean',
      'category_id?': 'number.integer',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'success?': 'string',
      'execute_at?': 'string',
      'duration?': 'string | null',
      'based_on_last_post?': 'boolean',
      'closed?': 'boolean',
      'category_id?': 'number.integer | null',
    })['~standard'],
  },
})

export const getTExternalIdExternalIdJsonHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
})

export const getLatestJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': 'string',
      'ascending?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          'id?': 'number.integer',
          'username?': 'string',
          'name?': 'string | null',
          'avatar_template?': 'string',
        }),
      ).array(),
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'per_page?': 'number.integer',
        'topics?': type(
          type({
            'id?': 'number.integer',
            'title?': 'string',
            'fancy_title?': 'string',
            'slug?': 'string',
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'highest_post_number?': 'number.integer',
            'image_url?': 'string',
            'created_at?': 'string',
            'last_posted_at?': 'string',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'archetype?': 'string',
            'unseen?': 'boolean',
            'last_read_post_number?': 'number.integer',
            'unread_posts?': 'number.integer',
            'pinned?': 'boolean',
            'unpinned?': 'string | null',
            'visible?': 'boolean',
            'closed?': 'boolean',
            'archived?': 'boolean',
            'notification_level?': 'number.integer',
            'bookmarked?': 'boolean',
            'liked?': 'boolean',
            'views?': 'number.integer',
            'like_count?': 'number.integer',
            'has_summary?': 'boolean',
            'last_poster_username?': 'string',
            'category_id?': 'number.integer',
            'op_like_count?': 'number.integer',
            'pinned_globally?': 'boolean',
            'featured_link?': 'string | null',
            'posters?': type(
              type({
                'extras?': 'string',
                'description?': 'string',
                'user_id?': 'number.integer',
                'primary_group_id?': 'number.integer | null',
              }),
            ).array(),
          }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const getTopJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'period?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          'id?': 'number.integer',
          'username?': 'string',
          'name?': 'string',
          'avatar_template?': 'string',
        }),
      ).array(),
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
            'id?': 'number.integer',
            'title?': 'string',
            'fancy_title?': 'string',
            'slug?': 'string',
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'highest_post_number?': 'number.integer',
            'image_url?': 'string | null',
            'created_at?': 'string',
            'last_posted_at?': 'string',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'archetype?': 'string',
            'unseen?': 'boolean',
            'last_read_post_number?': 'number.integer',
            'unread_posts?': 'number.integer',
            'pinned?': 'boolean',
            'unpinned?': 'boolean',
            'visible?': 'boolean',
            'closed?': 'boolean',
            'archived?': 'boolean',
            'notification_level?': 'number.integer',
            'bookmarked?': 'boolean',
            'liked?': 'boolean',
            'views?': 'number.integer',
            'like_count?': 'number.integer',
            'has_summary?': 'boolean',
            'last_poster_username?': 'string',
            'category_id?': 'number.integer',
            'op_like_count?': 'number.integer',
            'pinned_globally?': 'boolean',
            'featured_link?': 'string | null',
            'posters?': type(
              type({
                'extras?': 'string | null',
                'description?': 'string',
                'user_id?': 'number.integer',
                'primary_group_id?': 'number.integer | null',
              }),
            ).array(),
          }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const postUploadsJsonHandler = defineHandler({
  form: {
    '~standard': type({
      upload_type:
        "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('required if uploading an avatar'),
      'synchronous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Use this flag to return an id and url'),
      'file?': 'File',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'number.integer',
      url: 'string',
      original_filename: 'string',
      filesize: 'number.integer',
      width: 'number.integer',
      height: 'number.integer',
      thumbnail_width: 'number.integer',
      thumbnail_height: 'number.integer',
      extension: 'string',
      short_url: 'string',
      short_path: 'string',
      retain_hours: 'string | null',
      human_filesize: 'string',
      'dominant_color?': 'string | null',
      'thumbnail?': type(
        type({
          'id?': 'number.integer',
          'upload_id?': 'number.integer',
          'url?': 'string',
          'extension?': 'string',
          'width?': 'number.integer',
          'height?': 'number.integer',
          'filesize?': 'number.integer',
          '+': 'reject',
        }),
      ).or('null'),
      'optimized_video?': type(
        type({
          'id?': 'number.integer',
          'upload_id?': 'number.integer',
          'url?': 'string',
          'extension?': 'string',
          'filesize?': 'number.integer',
          'sha1?': 'string',
          'original_filename?': 'string',
          '+': 'reject',
        }),
      ).or('null'),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUploadsGeneratePresignedPutJsonHandler = defineHandler({
  json: {
    '~standard': type({
      type: "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
      file_name: 'string',
      file_size: type('number.integer').describe('File size should be represented in bytes.'),
      'metadata?': type({
        'sha1-checksum?': type('string').describe(
          'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
        ),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'key?': type('string').describe(
        'The path of the temporary file on the external storage\nservice.',
      ),
      'url?': type('string').describe(
        'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
      ),
      'signed_headers?': type({}).describe(
        'A map of headers that must be sent with the PUT request.',
      ),
      'unique_identifier?': type('string').describe(
        'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUploadsCompleteExternalUploadJsonHandler = defineHandler({
  json: {
    '~standard': type({
      unique_identifier: type('string').describe(
        'The unique identifier returned in the original /generate-presigned-put\nrequest.',
      ),
      'for_private_message?': type('string').describe(
        'Optionally set this to true if the upload is for a\nprivate message.',
      ),
      'for_site_setting?': type('string').describe(
        'Optionally set this to true if the upload is for a\nsite setting.',
      ),
      'pasted?': type('string').describe(
        'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'number.integer',
      url: 'string',
      original_filename: 'string',
      filesize: 'number.integer',
      width: 'number.integer',
      height: 'number.integer',
      thumbnail_width: 'number.integer',
      thumbnail_height: 'number.integer',
      extension: 'string',
      short_url: 'string',
      short_path: 'string',
      retain_hours: 'string | null',
      human_filesize: 'string',
      'dominant_color?': 'string | null',
      'thumbnail?': type(
        type({
          'id?': 'number.integer',
          'upload_id?': 'number.integer',
          'url?': 'string',
          'extension?': 'string',
          'width?': 'number.integer',
          'height?': 'number.integer',
          'filesize?': 'number.integer',
          '+': 'reject',
        }),
      ).or('null'),
      'optimized_video?': type(
        type({
          'id?': 'number.integer',
          'upload_id?': 'number.integer',
          'url?': 'string',
          'extension?': 'string',
          'filesize?': 'number.integer',
          'sha1?': 'string',
          'original_filename?': 'string',
          '+': 'reject',
        }),
      ).or('null'),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUploadsCreateMultipartJsonHandler = defineHandler({
  json: {
    '~standard': type({
      upload_type:
        "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
      file_name: 'string',
      file_size: type('number.integer').describe('File size should be represented in bytes.'),
      'metadata?': type({
        'sha1-checksum?': type('string').describe(
          'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
        ),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      key: type('string').describe(
        'The path of the temporary file on the external storage\nservice.',
      ),
      external_upload_identifier: type('string').describe(
        'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
      ),
      unique_identifier: type('string').describe(
        'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUploadsBatchPresignMultipartPartsJsonHandler = defineHandler({
  json: {
    '~standard': type({
      part_numbers: type('unknown[]')
        .and(type('unknown[] <= 100'))
        .describe(
          'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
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

export const postUploadsCompleteMultipartJsonHandler = defineHandler({
  json: {
    '~standard': type({
      unique_identifier: type('string').describe(
        'The unique identifier returned in the original /create-multipart\nrequest.',
      ),
      parts: type('unknown[]').describe(
        'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'number.integer',
      url: 'string',
      original_filename: 'string',
      filesize: 'number.integer',
      width: 'number.integer',
      height: 'number.integer',
      thumbnail_width: 'number.integer',
      thumbnail_height: 'number.integer',
      extension: 'string',
      short_url: 'string',
      short_path: 'string',
      retain_hours: 'string | null',
      human_filesize: 'string',
      'dominant_color?': 'string | null',
      'thumbnail?': type(
        type({
          'id?': 'number.integer',
          'upload_id?': 'number.integer',
          'url?': 'string',
          'extension?': 'string',
          'width?': 'number.integer',
          'height?': 'number.integer',
          'filesize?': 'number.integer',
          '+': 'reject',
        }),
      ).or('null'),
      'optimized_video?': type(
        type({
          'id?': 'number.integer',
          'upload_id?': 'number.integer',
          'url?': 'string',
          'extension?': 'string',
          'filesize?': 'number.integer',
          'sha1?': 'string',
          'original_filename?': 'string',
          '+': 'reject',
        }),
      ).or('null'),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUserBadgesJsonHandler = defineHandler({
  json: { '~standard': type('unknown | unknown')['~standard'] },
})

export const getUserBadgesUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'badges?': type(
        type({
          id: 'number.integer',
          name: 'string',
          description: 'string',
          grant_count: 'number.integer',
          allow_title: 'boolean',
          multiple_grant: 'boolean',
          icon: 'string',
          image_url: 'string | null',
          listable: 'boolean',
          enabled: 'boolean',
          badge_grouping_id: 'number.integer',
          system: 'boolean',
          slug: 'string',
          manually_grantable: 'boolean',
          badge_type_id: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      'badge_types?': type(
        type({ id: 'number.integer', name: 'string', sort_order: 'number.integer', '+': 'reject' }),
      ).array(),
      'granted_bies?': type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          flair_name: 'string | null',
          admin: 'boolean',
          moderator: 'boolean',
          trust_level: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      user_badges: type(
        type({
          id: 'number.integer',
          granted_at: 'string',
          grouping_position: 'number.integer',
          is_favorite: 'string | null',
          can_favorite: 'boolean',
          badge_id: 'number.integer',
          granted_by_id: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUsersJsonHandler = defineHandler({
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: 'string',
      email: 'string',
      password: 'string',
      username: 'string',
      'active?': type('boolean').describe(
        'This param requires an admin api key in the request\nheader or it will be ignored',
      ),
      'approved?': 'boolean',
      'user_fields?': type({ '1?': 'boolean', '+': 'delete' }),
      'external_ids?': type({}),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      success: 'boolean',
      active: 'boolean',
      message: 'string',
      'user_id?': 'number.integer',
      '+': 'reject',
    })['~standard'],
  },
})

export const getUUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      user_badges: 'unknown[]',
      user: type({
        id: 'number.integer',
        username: 'string',
        name: 'string',
        avatar_template: 'string',
        last_posted_at: 'string | null',
        last_seen_at: 'string | null',
        created_at: 'string',
        ignored: 'boolean',
        muted: 'boolean',
        'available_profile_flag_ids?': 'number.integer[]',
        'pending_profile_flag_id?': 'number.integer',
        'pending_profile_report_id?': 'number.integer',
        'pending_profile_report_flag_count?': 'number.integer',
        'can_report_profile_by_email?': 'boolean',
        'can_submit_profile_dsa_notice?': 'boolean',
        can_ignore_user: 'boolean',
        'can_ignore_users?': 'boolean',
        can_mute_user: 'boolean',
        'can_mute_users?': 'boolean',
        can_send_private_messages: 'boolean',
        can_send_private_message_to_user: 'boolean',
        trust_level: 'number.integer',
        moderator: 'boolean',
        admin: 'boolean',
        title: 'string | null',
        badge_count: 'number.integer',
        'second_factor_backup_enabled?': 'boolean',
        'user_fields?': type({ '1': 'string | null', '2': 'string | null', '+': 'reject' }),
        custom_fields: type({ 'first_name?': 'string | null', '+': 'reject' }),
        time_read: 'number.integer',
        recent_time_read: 'number.integer',
        primary_group_id: 'number.integer | null',
        primary_group_name: 'string | null',
        flair_group_id: 'number.integer | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        featured_topic: type({
          id: 'number.integer',
          title: 'string',
          fancy_title: 'string',
          slug: 'string',
          posts_count: 'number.integer',
          '+': 'reject',
        }),
        staged: 'boolean',
        can_edit: 'boolean',
        can_edit_avatar: 'boolean',
        can_upload_avatar: 'boolean',
        can_edit_username: 'boolean',
        can_edit_email: 'boolean',
        can_edit_name: 'boolean',
        uploaded_avatar_id: 'number.integer | null',
        has_title_badges: 'boolean',
        pending_count: 'number.integer',
        'pending_posts_count?': 'number.integer',
        profile_view_count: 'number.integer',
        second_factor_enabled: 'boolean',
        can_upload_profile_header: 'boolean',
        can_upload_user_card_background: 'boolean',
        post_count: 'number.integer',
        topic_count: 'number.integer',
        can_be_deleted: 'boolean',
        can_delete_all_posts: 'boolean',
        'staff_only_settings?': 'string[]',
        locale: 'string | null',
        muted_category_ids: 'unknown[]',
        regular_category_ids: 'unknown[]',
        watched_tags: 'unknown[]',
        watching_first_post_tags: 'unknown[]',
        tracked_tags: 'unknown[]',
        muted_tags: 'unknown[]',
        tracked_category_ids: 'unknown[]',
        watched_category_ids: 'unknown[]',
        watched_first_post_category_ids: 'unknown[]',
        system_avatar_upload_id: 'string | null',
        system_avatar_template: 'string',
        associated_account_avatars: type(
          type({
            id: 'number.integer',
            name: 'string',
            upload_id: 'number.integer',
            avatar_template: 'string',
            '+': 'reject',
          }),
        ).array(),
        selected_user_associated_account_id: 'number.integer | null',
        muted_usernames: 'unknown[]',
        ignored_usernames: 'unknown[]',
        allowed_pm_usernames: 'unknown[]',
        mailing_list_posts_per_day: 'number.integer',
        can_change_bio: 'boolean',
        can_change_location: 'boolean',
        can_change_website: 'boolean',
        can_change_tracking_preferences: 'boolean',
        user_api_keys: 'string | null',
        'user_passkeys?': 'unknown[]',
        'sidebar_tags?': 'unknown[]',
        'sidebar_category_ids?': 'unknown[]',
        'display_sidebar_tags?': 'boolean',
        'can_pick_theme_with_custom_homepage?': 'boolean',
        user_auth_tokens: type(
          type({
            id: 'number.integer',
            client_ip: 'string',
            location: 'string',
            browser: 'string',
            device: 'string',
            os: 'string',
            icon: 'string',
            created_at: 'string',
            seen_at: 'string',
            is_active: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        user_notification_schedule: type({
          enabled: 'boolean',
          day_0_start_time: 'number.integer',
          day_0_end_time: 'number.integer',
          day_1_start_time: 'number.integer',
          day_1_end_time: 'number.integer',
          day_2_start_time: 'number.integer',
          day_2_end_time: 'number.integer',
          day_3_start_time: 'number.integer',
          day_3_end_time: 'number.integer',
          day_4_start_time: 'number.integer',
          day_4_end_time: 'number.integer',
          day_5_start_time: 'number.integer',
          day_5_end_time: 'number.integer',
          day_6_start_time: 'number.integer',
          day_6_end_time: 'number.integer',
          '+': 'reject',
        }),
        use_logo_small_as_avatar: 'boolean',
        featured_user_badge_ids: 'unknown[]',
        invited_by: 'string | null',
        groups: type(
          type({
            id: 'number.integer',
            automatic: 'boolean',
            name: 'string',
            display_name: 'string',
            user_count: 'number.integer',
            mentionable_level: 'number.integer',
            messageable_level: 'number.integer',
            visibility_level: 'number.integer',
            primary_group: 'boolean',
            title: 'string | null',
            grant_trust_level: 'string | null',
            incoming_email: 'string | null',
            has_messages: 'boolean',
            flair_url: 'string | null',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            bio_raw: 'string | null',
            bio_cooked: 'string | null',
            bio_excerpt: 'string | null',
            public_admission: 'boolean',
            public_exit: 'boolean',
            allow_membership_requests: 'boolean',
            full_name: 'string | null',
            default_notification_level: 'number.integer',
            membership_request_template: 'string | null',
            members_visibility_level: 'number.integer',
            can_see_members: 'boolean',
            can_admin_group: 'boolean',
            publish_read_state: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        group_users: type(
          type({
            group_id: 'number.integer',
            user_id: 'number.integer',
            notification_level: 'number.integer',
            'owner?': 'boolean',
            '+': 'reject',
          }),
        ).array(),
        user_option: type({
          user_id: 'number.integer',
          mailing_list_mode: 'boolean',
          mailing_list_mode_frequency: 'number.integer',
          email_digests: 'boolean',
          email_level: 'number.integer',
          email_messages_level: 'number.integer',
          external_links_in_new_tab: 'boolean',
          'bookmark_auto_delete_preference?': 'number.integer',
          color_scheme_id: 'string | null',
          dark_scheme_id: 'string | null',
          dynamic_favicon: 'boolean',
          enable_quoting: 'boolean',
          enable_smart_lists: 'boolean',
          enable_markdown_monospace_font: 'boolean',
          digest_after_minutes: 'number.integer',
          automatically_unpin_topics: 'boolean',
          auto_track_topics_after_msecs: 'number.integer',
          notification_level_when_replying: 'number.integer',
          new_topic_duration_minutes: 'number.integer',
          email_previous_replies: 'number.integer',
          email_in_reply_to: 'boolean',
          like_notification_frequency: 'number.integer',
          notify_on_linked_posts: 'boolean',
          push_notification_level: 'string',
          enable_upcoming_change_available_notifications: 'boolean',
          include_tl0_in_digests: 'boolean',
          theme_ids: 'unknown[]',
          theme_key_seq: 'number.integer',
          allow_private_messages: 'boolean',
          enable_allowed_pm_users: 'boolean',
          homepage_id: 'string | null',
          hide_profile_and_presence: 'boolean',
          hide_profile: 'boolean',
          hide_presence: 'boolean',
          text_size: 'string',
          text_size_seq: 'number.integer',
          title_count_mode: 'string',
          timezone: 'string | null',
          skip_new_user_tips: 'boolean',
          'default_calendar?': 'string',
          'oldest_search_log_date?': 'string | null',
          'sidebar_link_to_filtered_list?': 'boolean',
          'sidebar_show_count_of_new_items?': 'boolean',
          'watched_precedence_over_muted?': 'boolean',
          'seen_popups?': 'unknown[] | null',
          'composition_mode?': 'number.integer',
          interface_color_mode: 'number.integer',
          automatically_translate: 'boolean',
          understood_languages: 'string[]',
          hidden_composer_toolbar_buttons: 'string[]',
          show_original_content: 'boolean',
          send_shortcut: 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const putUUsernameJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  json: {
    '~standard': type({ 'name?': 'string', 'external_ids?': type({}), '+': 'reject' })['~standard'],
  },
  response: {
    '~standard': type({ success: 'string', user: type({}), '+': 'reject' })['~standard'],
  },
})

export const getUByExternalExternalIdJsonHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      user_badges: 'unknown[]',
      user: type({
        id: 'number.integer',
        username: 'string',
        name: 'string',
        avatar_template: 'string',
        last_posted_at: 'string | null',
        last_seen_at: 'string | null',
        created_at: 'string',
        ignored: 'boolean',
        muted: 'boolean',
        'available_profile_flag_ids?': 'number.integer[]',
        'pending_profile_flag_id?': 'number.integer',
        'pending_profile_report_id?': 'number.integer',
        'pending_profile_report_flag_count?': 'number.integer',
        'can_report_profile_by_email?': 'boolean',
        'can_submit_profile_dsa_notice?': 'boolean',
        can_ignore_user: 'boolean',
        'can_ignore_users?': 'boolean',
        can_mute_user: 'boolean',
        'can_mute_users?': 'boolean',
        can_send_private_messages: 'boolean',
        can_send_private_message_to_user: 'boolean',
        trust_level: 'number.integer',
        moderator: 'boolean',
        admin: 'boolean',
        title: 'string | null',
        badge_count: 'number.integer',
        'second_factor_backup_enabled?': 'boolean',
        'user_fields?': type({ '1': 'string | null', '2': 'string | null', '+': 'reject' }),
        custom_fields: type({ 'first_name?': 'string | null', '+': 'reject' }),
        time_read: 'number.integer',
        recent_time_read: 'number.integer',
        primary_group_id: 'number.integer | null',
        primary_group_name: 'string | null',
        flair_group_id: 'number.integer | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        featured_topic: type({
          id: 'number.integer',
          title: 'string',
          fancy_title: 'string',
          slug: 'string',
          posts_count: 'number.integer',
          '+': 'reject',
        }),
        staged: 'boolean',
        can_edit: 'boolean',
        can_edit_avatar: 'boolean',
        can_upload_avatar: 'boolean',
        can_edit_username: 'boolean',
        can_edit_email: 'boolean',
        can_edit_name: 'boolean',
        uploaded_avatar_id: 'number.integer | null',
        has_title_badges: 'boolean',
        pending_count: 'number.integer',
        'pending_posts_count?': 'number.integer',
        profile_view_count: 'number.integer',
        second_factor_enabled: 'boolean',
        can_upload_profile_header: 'boolean',
        can_upload_user_card_background: 'boolean',
        post_count: 'number.integer',
        topic_count: 'number.integer',
        can_be_deleted: 'boolean',
        can_delete_all_posts: 'boolean',
        'staff_only_settings?': 'string[]',
        locale: 'string | null',
        muted_category_ids: 'unknown[]',
        regular_category_ids: 'unknown[]',
        watched_tags: 'unknown[]',
        watching_first_post_tags: 'unknown[]',
        tracked_tags: 'unknown[]',
        muted_tags: 'unknown[]',
        tracked_category_ids: 'unknown[]',
        watched_category_ids: 'unknown[]',
        watched_first_post_category_ids: 'unknown[]',
        system_avatar_upload_id: 'string | null',
        system_avatar_template: 'string',
        associated_account_avatars: type(
          type({
            id: 'number.integer',
            name: 'string',
            upload_id: 'number.integer',
            avatar_template: 'string',
            '+': 'reject',
          }),
        ).array(),
        selected_user_associated_account_id: 'number.integer | null',
        muted_usernames: 'unknown[]',
        ignored_usernames: 'unknown[]',
        allowed_pm_usernames: 'unknown[]',
        mailing_list_posts_per_day: 'number.integer',
        can_change_bio: 'boolean',
        can_change_location: 'boolean',
        can_change_website: 'boolean',
        can_change_tracking_preferences: 'boolean',
        user_api_keys: 'string | null',
        'user_passkeys?': 'unknown[]',
        'sidebar_tags?': 'unknown[]',
        'sidebar_category_ids?': 'unknown[]',
        'display_sidebar_tags?': 'boolean',
        'can_pick_theme_with_custom_homepage?': 'boolean',
        user_auth_tokens: type(
          type({
            id: 'number.integer',
            client_ip: 'string',
            location: 'string',
            browser: 'string',
            device: 'string',
            os: 'string',
            icon: 'string',
            created_at: 'string',
            seen_at: 'string',
            is_active: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        user_notification_schedule: type({
          enabled: 'boolean',
          day_0_start_time: 'number.integer',
          day_0_end_time: 'number.integer',
          day_1_start_time: 'number.integer',
          day_1_end_time: 'number.integer',
          day_2_start_time: 'number.integer',
          day_2_end_time: 'number.integer',
          day_3_start_time: 'number.integer',
          day_3_end_time: 'number.integer',
          day_4_start_time: 'number.integer',
          day_4_end_time: 'number.integer',
          day_5_start_time: 'number.integer',
          day_5_end_time: 'number.integer',
          day_6_start_time: 'number.integer',
          day_6_end_time: 'number.integer',
          '+': 'reject',
        }),
        use_logo_small_as_avatar: 'boolean',
        featured_user_badge_ids: 'unknown[]',
        invited_by: 'string | null',
        groups: type(
          type({
            id: 'number.integer',
            automatic: 'boolean',
            name: 'string',
            display_name: 'string',
            user_count: 'number.integer',
            mentionable_level: 'number.integer',
            messageable_level: 'number.integer',
            visibility_level: 'number.integer',
            primary_group: 'boolean',
            title: 'string | null',
            grant_trust_level: 'string | null',
            incoming_email: 'string | null',
            has_messages: 'boolean',
            flair_url: 'string | null',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            bio_raw: 'string | null',
            bio_cooked: 'string | null',
            bio_excerpt: 'string | null',
            public_admission: 'boolean',
            public_exit: 'boolean',
            allow_membership_requests: 'boolean',
            full_name: 'string | null',
            default_notification_level: 'number.integer',
            membership_request_template: 'string | null',
            members_visibility_level: 'number.integer',
            can_see_members: 'boolean',
            can_admin_group: 'boolean',
            publish_read_state: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        group_users: type(
          type({
            group_id: 'number.integer',
            user_id: 'number.integer',
            notification_level: 'number.integer',
            'owner?': 'boolean',
            '+': 'reject',
          }),
        ).array(),
        user_option: type({
          user_id: 'number.integer',
          mailing_list_mode: 'boolean',
          mailing_list_mode_frequency: 'number.integer',
          email_digests: 'boolean',
          email_level: 'number.integer',
          email_messages_level: 'number.integer',
          external_links_in_new_tab: 'boolean',
          'bookmark_auto_delete_preference?': 'number.integer',
          color_scheme_id: 'string | null',
          dark_scheme_id: 'string | null',
          dynamic_favicon: 'boolean',
          enable_quoting: 'boolean',
          enable_smart_lists: 'boolean',
          enable_markdown_monospace_font: 'boolean',
          digest_after_minutes: 'number.integer',
          automatically_unpin_topics: 'boolean',
          auto_track_topics_after_msecs: 'number.integer',
          notification_level_when_replying: 'number.integer',
          new_topic_duration_minutes: 'number.integer',
          email_previous_replies: 'number.integer',
          email_in_reply_to: 'boolean',
          like_notification_frequency: 'number.integer',
          notify_on_linked_posts: 'boolean',
          push_notification_level: 'string',
          enable_upcoming_change_available_notifications: 'boolean',
          include_tl0_in_digests: 'boolean',
          theme_ids: 'unknown[]',
          theme_key_seq: 'number.integer',
          allow_private_messages: 'boolean',
          enable_allowed_pm_users: 'boolean',
          homepage_id: 'string | null',
          hide_profile_and_presence: 'boolean',
          hide_profile: 'boolean',
          hide_presence: 'boolean',
          text_size: 'string',
          text_size_seq: 'number.integer',
          title_count_mode: 'string',
          timezone: 'string | null',
          skip_new_user_tips: 'boolean',
          'default_calendar?': 'string',
          'oldest_search_log_date?': 'string | null',
          'sidebar_link_to_filtered_list?': 'boolean',
          'sidebar_show_count_of_new_items?': 'boolean',
          'watched_precedence_over_muted?': 'boolean',
          'seen_popups?': 'unknown[] | null',
          'composition_mode?': 'number.integer',
          interface_color_mode: 'number.integer',
          automatically_translate: 'boolean',
          understood_languages: 'string[]',
          hidden_composer_toolbar_buttons: 'string[]',
          show_original_content: 'boolean',
          send_shortcut: 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getUByExternalProviderExternalIdJsonHandler = defineHandler({
  param: { '~standard': type({ provider: 'string', external_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'api-key': 'string', 'api-username': 'string' })['~standard'] },
  response: {
    '~standard': type({
      user_badges: 'unknown[]',
      user: type({
        id: 'number.integer',
        username: 'string',
        name: 'string',
        avatar_template: 'string',
        last_posted_at: 'string | null',
        last_seen_at: 'string | null',
        created_at: 'string',
        ignored: 'boolean',
        muted: 'boolean',
        'available_profile_flag_ids?': 'number.integer[]',
        'pending_profile_flag_id?': 'number.integer',
        'pending_profile_report_id?': 'number.integer',
        'pending_profile_report_flag_count?': 'number.integer',
        'can_report_profile_by_email?': 'boolean',
        'can_submit_profile_dsa_notice?': 'boolean',
        can_ignore_user: 'boolean',
        'can_ignore_users?': 'boolean',
        can_mute_user: 'boolean',
        'can_mute_users?': 'boolean',
        can_send_private_messages: 'boolean',
        can_send_private_message_to_user: 'boolean',
        trust_level: 'number.integer',
        moderator: 'boolean',
        admin: 'boolean',
        title: 'string | null',
        badge_count: 'number.integer',
        'second_factor_backup_enabled?': 'boolean',
        'user_fields?': type({ '1': 'string | null', '2': 'string | null', '+': 'reject' }),
        custom_fields: type({ 'first_name?': 'string | null', '+': 'reject' }),
        time_read: 'number.integer',
        recent_time_read: 'number.integer',
        primary_group_id: 'number.integer | null',
        primary_group_name: 'string | null',
        flair_group_id: 'number.integer | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        featured_topic: type({
          id: 'number.integer',
          title: 'string',
          fancy_title: 'string',
          slug: 'string',
          posts_count: 'number.integer',
          '+': 'reject',
        }),
        staged: 'boolean',
        can_edit: 'boolean',
        can_edit_avatar: 'boolean',
        can_upload_avatar: 'boolean',
        can_edit_username: 'boolean',
        can_edit_email: 'boolean',
        can_edit_name: 'boolean',
        uploaded_avatar_id: 'number.integer | null',
        has_title_badges: 'boolean',
        pending_count: 'number.integer',
        'pending_posts_count?': 'number.integer',
        profile_view_count: 'number.integer',
        second_factor_enabled: 'boolean',
        can_upload_profile_header: 'boolean',
        can_upload_user_card_background: 'boolean',
        post_count: 'number.integer',
        topic_count: 'number.integer',
        can_be_deleted: 'boolean',
        can_delete_all_posts: 'boolean',
        'staff_only_settings?': 'string[]',
        locale: 'string | null',
        muted_category_ids: 'unknown[]',
        regular_category_ids: 'unknown[]',
        watched_tags: 'unknown[]',
        watching_first_post_tags: 'unknown[]',
        tracked_tags: 'unknown[]',
        muted_tags: 'unknown[]',
        tracked_category_ids: 'unknown[]',
        watched_category_ids: 'unknown[]',
        watched_first_post_category_ids: 'unknown[]',
        system_avatar_upload_id: 'string | null',
        system_avatar_template: 'string',
        associated_account_avatars: type(
          type({
            id: 'number.integer',
            name: 'string',
            upload_id: 'number.integer',
            avatar_template: 'string',
            '+': 'reject',
          }),
        ).array(),
        selected_user_associated_account_id: 'number.integer | null',
        muted_usernames: 'unknown[]',
        ignored_usernames: 'unknown[]',
        allowed_pm_usernames: 'unknown[]',
        mailing_list_posts_per_day: 'number.integer',
        can_change_bio: 'boolean',
        can_change_location: 'boolean',
        can_change_website: 'boolean',
        can_change_tracking_preferences: 'boolean',
        user_api_keys: 'string | null',
        'user_passkeys?': 'unknown[]',
        'sidebar_tags?': 'unknown[]',
        'sidebar_category_ids?': 'unknown[]',
        'display_sidebar_tags?': 'boolean',
        'can_pick_theme_with_custom_homepage?': 'boolean',
        user_auth_tokens: type(
          type({
            id: 'number.integer',
            client_ip: 'string',
            location: 'string',
            browser: 'string',
            device: 'string',
            os: 'string',
            icon: 'string',
            created_at: 'string',
            seen_at: 'string',
            is_active: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        user_notification_schedule: type({
          enabled: 'boolean',
          day_0_start_time: 'number.integer',
          day_0_end_time: 'number.integer',
          day_1_start_time: 'number.integer',
          day_1_end_time: 'number.integer',
          day_2_start_time: 'number.integer',
          day_2_end_time: 'number.integer',
          day_3_start_time: 'number.integer',
          day_3_end_time: 'number.integer',
          day_4_start_time: 'number.integer',
          day_4_end_time: 'number.integer',
          day_5_start_time: 'number.integer',
          day_5_end_time: 'number.integer',
          day_6_start_time: 'number.integer',
          day_6_end_time: 'number.integer',
          '+': 'reject',
        }),
        use_logo_small_as_avatar: 'boolean',
        featured_user_badge_ids: 'unknown[]',
        invited_by: 'string | null',
        groups: type(
          type({
            id: 'number.integer',
            automatic: 'boolean',
            name: 'string',
            display_name: 'string',
            user_count: 'number.integer',
            mentionable_level: 'number.integer',
            messageable_level: 'number.integer',
            visibility_level: 'number.integer',
            primary_group: 'boolean',
            title: 'string | null',
            grant_trust_level: 'string | null',
            incoming_email: 'string | null',
            has_messages: 'boolean',
            flair_url: 'string | null',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            bio_raw: 'string | null',
            bio_cooked: 'string | null',
            bio_excerpt: 'string | null',
            public_admission: 'boolean',
            public_exit: 'boolean',
            allow_membership_requests: 'boolean',
            full_name: 'string | null',
            default_notification_level: 'number.integer',
            membership_request_template: 'string | null',
            members_visibility_level: 'number.integer',
            can_see_members: 'boolean',
            can_admin_group: 'boolean',
            publish_read_state: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        group_users: type(
          type({
            group_id: 'number.integer',
            user_id: 'number.integer',
            notification_level: 'number.integer',
            'owner?': 'boolean',
            '+': 'reject',
          }),
        ).array(),
        user_option: type({
          user_id: 'number.integer',
          mailing_list_mode: 'boolean',
          mailing_list_mode_frequency: 'number.integer',
          email_digests: 'boolean',
          email_level: 'number.integer',
          email_messages_level: 'number.integer',
          external_links_in_new_tab: 'boolean',
          'bookmark_auto_delete_preference?': 'number.integer',
          color_scheme_id: 'string | null',
          dark_scheme_id: 'string | null',
          dynamic_favicon: 'boolean',
          enable_quoting: 'boolean',
          enable_smart_lists: 'boolean',
          enable_markdown_monospace_font: 'boolean',
          digest_after_minutes: 'number.integer',
          automatically_unpin_topics: 'boolean',
          auto_track_topics_after_msecs: 'number.integer',
          notification_level_when_replying: 'number.integer',
          new_topic_duration_minutes: 'number.integer',
          email_previous_replies: 'number.integer',
          email_in_reply_to: 'boolean',
          like_notification_frequency: 'number.integer',
          notify_on_linked_posts: 'boolean',
          push_notification_level: 'string',
          enable_upcoming_change_available_notifications: 'boolean',
          include_tl0_in_digests: 'boolean',
          theme_ids: 'unknown[]',
          theme_key_seq: 'number.integer',
          allow_private_messages: 'boolean',
          enable_allowed_pm_users: 'boolean',
          homepage_id: 'string | null',
          hide_profile_and_presence: 'boolean',
          hide_profile: 'boolean',
          hide_presence: 'boolean',
          text_size: 'string',
          text_size_seq: 'number.integer',
          title_count_mode: 'string',
          timezone: 'string | null',
          skip_new_user_tips: 'boolean',
          'default_calendar?': 'string',
          'oldest_search_log_date?': 'string | null',
          'sidebar_link_to_filtered_list?': 'boolean',
          'sidebar_show_count_of_new_items?': 'boolean',
          'watched_precedence_over_muted?': 'boolean',
          'seen_popups?': 'unknown[] | null',
          'composition_mode?': 'number.integer',
          interface_color_mode: 'number.integer',
          automatically_translate: 'boolean',
          understood_languages: 'string[]',
          hidden_composer_toolbar_buttons: 'string[]',
          show_original_content: 'boolean',
          send_shortcut: 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const putUUsernamePreferencesAvatarPickJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type(
        type({ 'type?': "'uploaded' | 'custom' | 'gravatar' | 'current'", upload_id: 'unknown' }),
      ).or(type({ 'type?': "'associated_account'", associated_account_id: 'unknown' })),
    ).or(type({ 'type?': "'system'" }))['~standard'],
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

export const getUUsernameEmailsJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      email: 'string',
      secondary_emails: 'unknown[]',
      unconfirmed_emails: 'unknown[]',
      associated_accounts: 'unknown[]',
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
          id: 'number.integer',
          likes_received: 'number.integer',
          likes_given: 'number.integer',
          topics_entered: 'number.integer',
          topic_count: 'number.integer',
          post_count: 'number.integer',
          posts_read: 'number.integer',
          days_visited: 'number.integer',
          user: type({
            id: 'number.integer',
            username: 'string',
            name: 'string | null',
            avatar_template: 'string',
            title: 'string | null',
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
      meta: type({
        last_updated_at: 'string | null',
        total_rows_directory_items: 'number.integer',
        load_more_directory_items: 'string',
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const postUserAvatarUsernameRefreshGravatarJsonHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      gravatar_upload_id: 'number.integer | null',
      gravatar_avatar_template: 'string | null',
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
          excerpt: 'string',
          action_type: 'number.integer',
          created_at: 'string',
          avatar_template: 'string',
          acting_avatar_template: 'string',
          slug: 'string',
          topic_id: 'number.integer',
          target_user_id: 'number.integer',
          target_name: 'string | null',
          target_username: 'string',
          post_number: 'number.integer',
          post_id: 'string | null',
          username: 'string',
          name: 'string | null',
          user_id: 'number.integer',
          acting_username: 'string',
          acting_name: 'string | null',
          acting_user_id: 'number.integer',
          title: 'string',
          deleted: 'boolean',
          hidden: 'string | null',
          post_type: 'string | null',
          action_code: 'string | null',
          category_id: 'number.integer',
          closed: 'boolean',
          archived: 'boolean',
          '+': 'reject',
        }),
      ).array(),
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

export const putUsersPasswordResetTokenJsonHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  json: {
    '~standard': type({ username: 'string', password: 'string', '+': 'reject' })['~standard'],
  },
})
