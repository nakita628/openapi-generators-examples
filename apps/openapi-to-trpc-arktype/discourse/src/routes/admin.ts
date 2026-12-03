import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminBackupsJson: t.procedure
    .output(
      type(
        type(type({ filename: 'string', size: 'number.integer', last_modified: 'string' })).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminBackupsJson: t.procedure
    .input(type({ with_uploads: 'boolean', '+': 'reject' }))
    .output(type({ success: 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminBackupsFilename: t.procedure
    .input(type({ filename: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminBackupsFilename: t.procedure.input(type({ filename: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminBadgesJson: t.procedure
    .output(
      type({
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
          type({
            id: 'number.integer',
            name: 'string',
            sort_order: 'number.integer',
            '+': 'reject',
          }),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminBadgesJson: t.procedure
    .input(
      type({
        name: type('string').describe('The name for the new badge.'),
        badge_type_id: type('number.integer').describe(
          'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        ),
        '+': 'reject',
      }),
    )
    .output(
      type({
        badge_types: type(
          type({
            id: 'number.integer',
            name: 'string',
            sort_order: 'number.integer',
            '+': 'reject',
          }),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminBadgesIdJson: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').describe('The name for the new badge.'),
        badge_type_id: type('number.integer').describe(
          'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        ),
      }),
    )
    .output(
      type({
        badge_types: type(
          type({
            id: 'number.integer',
            name: 'string',
            sort_order: 'number.integer',
            '+': 'reject',
          }),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminBadgesIdJson: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminGroupsJson: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminGroupsIdJson: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ success: 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdJson: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersIdJson: t.procedure
    .input(
      type({
        id: 'number.integer',
        'delete_posts?': 'boolean',
        'block_email?': 'boolean',
        'block_urls?': 'boolean',
        'block_ip?': 'boolean',
      }),
    )
    .output(type({ deleted: 'boolean', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdActivateJson: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ success: 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdDeactivateJson: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ success: 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdSuspendJson: t.procedure
    .input(
      type({
        id: 'number.integer',
        suspend_until: 'string',
        reason: 'string',
        'message?': type('string').describe('Will send an email with this message when present'),
        'post_action?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdSilenceJson: t.procedure
    .input(
      type({
        id: 'number.integer',
        silenced_till: 'string',
        reason: 'string',
        'message?': type('string').describe('Will send an email with this message when present'),
        'post_action?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdAnonymizeJson: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ success: 'string', username: 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersIdMergeJson: t.procedure
    .input(
      type({
        id: 'number.integer',
        target_username: type('string').describe('Username of the user to merge into'),
      }),
    )
    .output(type({ success: 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersIdLogOutJson: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ success: 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersJson: t.procedure
    .input(
      type({
        'order?':
          "'created' | 'last_emailed' | 'seen' | 'username' | 'email' | 'trust_level' | 'days_visited' | 'posts_read' | 'topics_viewed' | 'posts' | 'read_time'",
        'asc?': "'true'",
        'page?': 'number.integer',
        'show_emails?': 'boolean',
        'stats?': 'boolean',
        'email?': 'string',
        'ip?': 'string',
      }),
    )
    .output(
      type(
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
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersListFlagJson: t.procedure
    .input(
      type({
        flag: "'active' | 'new' | 'staff' | 'suspended' | 'blocked' | 'suspect'",
        'order?':
          "'created' | 'last_emailed' | 'seen' | 'username' | 'email' | 'trust_level' | 'days_visited' | 'posts_read' | 'topics_viewed' | 'posts' | 'read_time'",
        'asc?': "'true'",
        'page?': 'number.integer',
        'show_emails?': 'boolean',
        'stats?': 'boolean',
        'email?': 'string',
        'ip?': 'string',
      }),
    )
    .output(
      type(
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
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
