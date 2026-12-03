import { t, type UnwrapSchema } from 'elysia'

export const AdminModel = {
  getBackupsResponse200: t.Array(
    t.Object({
      filename: t.String(),
      last_modified: t.String(),
      size: t.Integer({ maximum: 9007199254740991 }),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  createBackupBody: t.Object({ with_uploads: t.Boolean() }, { additionalProperties: false }),
  createBackupResponse200: t.Object(
    { success: t.String({ examples: ['OK'] }) },
    { additionalProperties: false },
  ),
  downloadBackupParams: t.Object({ filename: t.String() }),
  downloadBackupQuery: t.Object({ token: t.String() }),
  sendDownloadBackupEmailParams: t.Object({ filename: t.String() }),
  adminListBadgesResponse200: t.Object(
    {
      admin_badges: t.Object(
        {
          badge_grouping_ids: t.Array(t.Unknown()),
          badge_ids: t.Array(t.Unknown()),
          badge_type_ids: t.Array(t.Unknown()),
          protected_system_fields: t.Array(t.Unknown()),
          triggers: t.Object(
            {
              none: t.Integer({ maximum: 9007199254740991 }),
              post_action: t.Integer({ maximum: 9007199254740991 }),
              post_revision: t.Integer({ maximum: 9007199254740991 }),
              trust_level_change: t.Integer({ maximum: 9007199254740991 }),
              user_change: t.Integer({ maximum: 9007199254740991 }),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      badge_groupings: t.Array(
        t.Object(
          {
            description: t.Union([t.String(), t.Null()]),
            id: t.Integer({ maximum: 9007199254740991 }),
            name: t.String(),
            position: t.Integer({ maximum: 9007199254740991 }),
            system: t.Boolean(),
          },
          { additionalProperties: false },
        ),
      ),
      badge_types: t.Array(
        t.Object(
          {
            id: t.Integer({ maximum: 9007199254740991 }),
            name: t.String(),
            sort_order: t.Integer({ maximum: 9007199254740991 }),
          },
          { additionalProperties: false },
        ),
      ),
      badges: t.Array(
        t.Object(
          {
            allow_title: t.Boolean(),
            auto_revoke: t.Boolean(),
            badge_grouping_id: t.Integer({ maximum: 9007199254740991 }),
            badge_type_id: t.Integer({ maximum: 9007199254740991 }),
            description: t.String(),
            enabled: t.Boolean(),
            grant_count: t.Integer({ maximum: 9007199254740991 }),
            i18n_name: t.Optional(t.Union([t.String(), t.Null()])),
            icon: t.String(),
            id: t.Integer({ maximum: 9007199254740991 }),
            image_url: t.Union([t.String(), t.Null()]),
            listable: t.Boolean(),
            long_description: t.String(),
            manually_grantable: t.Boolean(),
            multiple_grant: t.Boolean(),
            name: t.String(),
            query: t.Union([t.String(), t.Null()]),
            show_posts: t.Boolean(),
            slug: t.String(),
            system: t.Boolean(),
            target_posts: t.Boolean(),
            trigger: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  createBadgeBody: t.Object(
    {
      badge_type_id: t.Integer({
        maximum: 9007199254740991,
        description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
      }),
      name: t.String({ description: 'The name for the new badge.' }),
    },
    { additionalProperties: false },
  ),
  createBadgeResponse200: t.Object(
    {
      badge: t.Object(
        {
          allow_title: t.Boolean(),
          auto_revoke: t.Boolean(),
          badge_grouping_id: t.Integer({ maximum: 9007199254740991 }),
          badge_type_id: t.Integer({ maximum: 9007199254740991 }),
          description: t.String(),
          enabled: t.Boolean(),
          grant_count: t.Integer({ maximum: 9007199254740991 }),
          icon: t.String(),
          id: t.Integer({ maximum: 9007199254740991 }),
          image_url: t.Union([t.String(), t.Null()]),
          listable: t.Boolean(),
          long_description: t.String(),
          manually_grantable: t.Boolean(),
          multiple_grant: t.Boolean(),
          name: t.String(),
          query: t.Union([t.String(), t.Null()]),
          show_posts: t.Boolean(),
          slug: t.String(),
          system: t.Boolean(),
          target_posts: t.Boolean(),
          trigger: t.Union([t.String(), t.Null()]),
        },
        { additionalProperties: false },
      ),
      badge_types: t.Array(
        t.Object(
          {
            id: t.Integer({ maximum: 9007199254740991 }),
            name: t.String(),
            sort_order: t.Integer({ maximum: 9007199254740991 }),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  createGroupBody: t.Object(
    {
      group: t.Object(
        {
          automatic_membership_email_domains: t.Optional(
            t.String({ description: 'pipe|separated' }),
          ),
          bio_raw: t.Optional(t.String({ description: 'About Group' })),
          default_notification_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          flair_bg_color: t.Optional(t.String()),
          flair_icon: t.Optional(t.String()),
          flair_upload_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          full_name: t.Optional(t.String()),
          muted_category_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
          name: t.String(),
          owner_usernames: t.Optional(t.String({ description: 'comma,separated' })),
          primary_group: t.Optional(t.Boolean()),
          public_admission: t.Optional(t.Boolean()),
          public_exit: t.Optional(t.Boolean()),
          regular_category_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
          tracking_category_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
          usernames: t.Optional(t.String({ description: 'comma,separated' })),
          visibility_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          watching_category_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
          watching_first_post_category_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991 })),
          ),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
  createGroupResponse200: t.Object(
    {
      basic_group: t.Object(
        {
          allow_membership_requests: t.Boolean(),
          automatic: t.Boolean(),
          bio_cooked: t.Union([t.String(), t.Null()]),
          bio_excerpt: t.Union([t.String(), t.Null()]),
          bio_raw: t.Union([t.String(), t.Null()]),
          can_admin_group: t.Boolean(),
          can_edit_group: t.Optional(t.Boolean()),
          can_see_members: t.Boolean(),
          default_notification_level: t.Integer({ maximum: 9007199254740991 }),
          flair_bg_color: t.Union([t.String(), t.Null()]),
          flair_color: t.Union([t.String(), t.Null()]),
          flair_url: t.Union([t.String(), t.Null()]),
          full_name: t.Union([t.String(), t.Null()]),
          grant_trust_level: t.Union([t.String(), t.Null()]),
          has_messages: t.Boolean(),
          id: t.Integer({ maximum: 9007199254740991 }),
          incoming_email: t.Union([t.String(), t.Null()]),
          members_visibility_level: t.Integer({ maximum: 9007199254740991 }),
          membership_request_template: t.Union([t.String(), t.Null()]),
          mentionable_level: t.Integer({ maximum: 9007199254740991 }),
          messageable_level: t.Integer({ maximum: 9007199254740991 }),
          name: t.String(),
          primary_group: t.Boolean(),
          public_admission: t.Boolean(),
          public_exit: t.Boolean(),
          publish_read_state: t.Boolean(),
          title: t.Union([t.String(), t.Null()]),
          user_count: t.Integer({ maximum: 9007199254740991 }),
          visibility_level: t.Integer({ maximum: 9007199254740991 }),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
  anonymizeUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  anonymizeUserResponse200: t.Object(
    { success: t.String(), username: t.String() },
    { additionalProperties: false },
  ),
  logOutUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  logOutUserResponse200: t.Object(
    { success: t.String({ examples: ['OK'] }) },
    { additionalProperties: false },
  ),
  silenceUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  silenceUserBody: t.Object(
    {
      message: t.Optional(
        t.String({ description: 'Will send an email with this message when present' }),
      ),
      post_action: t.Optional(t.String({ examples: ['delete'] })),
      reason: t.Optional(t.String()),
      silenced_till: t.Optional(t.String({ examples: ['2022-06-01T08:00:00.000Z'] })),
    },
    { additionalProperties: false },
  ),
  silenceUserResponse200: t.Object(
    {
      silence: t.Object(
        {
          silence_reason: t.String(),
          silenced: t.Boolean(),
          silenced_at: t.String(),
          silenced_by: t.Object(
            {
              avatar_template: t.String(),
              id: t.Integer({ maximum: 9007199254740991 }),
              name: t.String(),
              username: t.String(),
            },
            { additionalProperties: false },
          ),
          silenced_till: t.String(),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
  suspendUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  suspendUserBody: t.Object(
    {
      message: t.Optional(
        t.String({ description: 'Will send an email with this message when present' }),
      ),
      post_action: t.Optional(t.String({ examples: ['delete'] })),
      reason: t.String(),
      suspend_until: t.String({ examples: ['2121-02-22'] }),
    },
    { additionalProperties: false },
  ),
  suspendUserResponse200: t.Object(
    {
      suspension: t.Object(
        {
          full_suspend_reason: t.String(),
          suspend_reason: t.String(),
          suspended_at: t.String(),
          suspended_by: t.Object(
            {
              avatar_template: t.String(),
              id: t.Integer({ maximum: 9007199254740991 }),
              name: t.String(),
              username: t.String(),
            },
            { additionalProperties: false },
          ),
          suspended_till: t.String(),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
