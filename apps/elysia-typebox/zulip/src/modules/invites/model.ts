import { t, type UnwrapSchema } from 'elysia'
import {
  CodedErrorSchema,
  InvitationFailedErrorSchema,
  InviteSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'

export const InvitesModel = {
  getInvitesResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        invites: t.Optional(
          t.Array(InviteSchema, {
            description:
              'An array of objects, each representing a single unexpired\n[invitation](/help/invite-new-users).\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          invites: [
            {
              email: 'example@zulip.com',
              expiry_date: null,
              id: 1,
              invited: 1710606654,
              invited_as: 200,
              invited_by_user_id: 9,
              notify_referrer_on_join: true,
              is_multiuse: false,
            },
            {
              expiry_date: 1711463862,
              id: 1,
              invited: 1710599862,
              invited_as: 400,
              invited_by_user_id: 9,
              is_multiuse: true,
              notify_referrer_on_join: true,
              link_url: 'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
            },
          ],
        },
      },
    ),
  ]),
  sendInvitesBody: t.Object({
    invitee_emails: t.String({
      example: 'example@zulip.com, logan@zulip.com',
      description:
        'The string containing the email addresses, separated by commas or\nnewlines, that will be sent an invitation.\n',
    }),
    invite_expires_in_minutes: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 14400,
                description:
                  'The number of minutes before the invitation will expire. If `null`, the\ninvitation will never expire. If unspecified, the server will use a default\nvalue (based on the `INVITATION_LINK_VALIDITY_MINUTES` server setting, which\ndefaults to 14400, i.e. 10 days) for when the invitation will expire.\n\n**Changes**: New in Zulip 6.0 (feature level 126). Previously, there was an\n`invite_expires_in_days` parameter, which specified the duration in days instead\nof minutes.\n',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    invite_as: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('100'),
              t.Literal('200'),
              t.Literal('300'),
              t.Literal('400'),
              t.Literal('600'),
            ]),
            t.UnionEnum([100, 200, 300, 400, 600], {
              example: 600,
              description:
                'The [organization-level role](/api/roles-and-permissions) of the user that is\ncreated when the invitation is accepted.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\nUsers can only create invitation links for\n[roles with equal or stricter restrictions](/api/roles-and-permissions#permission-levels)\nas their own. For example, a moderator cannot invite someone to be an owner\nor administrator, but they can invite them to be a moderator or member.\n\n**Changes**: In Zulip 4.0 (feature level 61), added support for inviting\nusers as moderators.\n',
              default: 400,
            }),
          ]),
        )
        .Decode((v): 100 | 200 | 300 | 400 | 600 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    stream_ids: t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
      example: [1, 10],
      description:
        'A list containing the [IDs of the channels](/api/get-stream-id) that the\nnewly created user will be automatically subscribed to if the invitation\nis accepted, in addition to any default channels that the new user may\nbe subscribed to based on the `include_realm_default_subscriptions`\nparameter.\n\nRequested channels must either be default channels for the\norganization, or ones the acting user has permission to add\nsubscribers to.\n\nThis list must be empty if the current user has the unlikely\nconfiguration of being able to send invitations while lacking\npermission to [subscribe other users to channels][can-subscribe-others].\n\n**Changes**: Prior to Zulip 10.0 (feature level 342), default channels\nthat the acting user did not directly have permission to add\nsubscribers to would be rejected.\n\nBefore Zulip 7.0 (feature level 180), specifying `stream_ids` as an\nempty list resulted in an error.\n\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n',
    }),
    group_ids: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [],
        description:
          'A list containing the [IDs of the user groups](/api/get-user-groups) that\nthe newly created user will be automatically added to if the invitation\nis accepted. If the list is empty, then the new user will not be\nadded to any user groups. The acting user must have permission to add users\nto the groups listed in this request.\n\n**Changes**: New in Zulip 10.0 (feature level 322).\n',
      }),
    ),
    include_realm_default_subscriptions: t.Optional(
      t.BooleanString({
        example: false,
        description:
          "Boolean indicating whether the newly created user should be subscribed\nto the [default channels][default-channels] for the organization.\n\nNote that this parameter can be `true` even if the user creating the\ninvitation does not generally have permission to [subscribe other\nusers to channels][can-subscribe-others].\n\n**Changes**: New in Zulip 9.0 (feature level 261). Previous versions\nof Zulip behaved as though this parameter was always `false`; clients\nneeded to include the organization's default channels in the\n`stream_ids` parameter for a newly created user to be automatically\nsubscribed to them.\n\n[default-channels]: /help/set-default-channels-for-new-users\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n",
        default: false,
      }),
    ),
    notify_referrer_on_join: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'A boolean indicating whether the referrer would like to receive a\ndirect message from [notification\nbot](/help/configure-automated-notices) when a user account is created\nusing this invitation.\n\n**Changes**: New in Zulip 9.0 (feature level 267). Previously,\nreferrers always received such direct messages.\n',
        default: true,
      }),
    ),
    welcome_message_custom_text: t.Optional(
      t.Union([
        t.String({
          example: "Welcome to Zulip! We're excited to have you on board.",
          description:
            "Custom message text, in Zulip Markdown format, to be sent by the\nWelcome Bot to new users that join the organization via this\ninvitation.\n\nMaximum length is 8000 Unicode code points.\n\nOnly organization administrators can use this feature; for other\nusers, the value is always `null`.\n\n- `null`: the organization's default `welcome_message_custom_text` is used.\n- Empty string: no Welcome Bot custom message is sent.\n- Otherwise, the provided string is the custom message.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
        }),
        t.Null(),
      ]),
    ),
  }),
  sendInvitesResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
      },
      { additionalProperties: false, example: { msg: '', result: 'success' } },
    ),
  ]),
  sendInvitesResponse400: t.Union([
    t.Intersect([InvitationFailedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  createInviteLinkBody: t.Object({
    invite_expires_in_minutes: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 14400,
                description:
                  'The number of minutes before the invitation will expire. If `null`, the\ninvitation will never expire. If unspecified, the server will use a default\nvalue (based on the `INVITATION_LINK_VALIDITY_MINUTES` server setting, which\ndefaults to 14400, i.e. 10 days) for when the invitation will expire.\n\n**Changes**: New in Zulip 6.0 (feature level 126). Previously, there was an\n`invite_expires_in_days` parameter, which specified the duration in days instead\nof minutes.\n',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    invite_as: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('100'),
              t.Literal('200'),
              t.Literal('300'),
              t.Literal('400'),
              t.Literal('600'),
            ]),
            t.UnionEnum([100, 200, 300, 400, 600], {
              example: 600,
              description:
                'The [organization-level role](/api/roles-and-permissions) of the user that is\ncreated when the invitation is accepted.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\nUsers can only create invitation links for\n[roles with equal or stricter restrictions](/api/roles-and-permissions#permission-levels)\nas their own. For example, a moderator cannot invite someone to be an owner\nor administrator, but they can invite them to be a moderator or member.\n\n**Changes**: In Zulip 4.0 (feature level 61), added support for inviting\nusers as moderators.\n',
              default: 400,
            }),
          ]),
        )
        .Decode((v): 100 | 200 | 300 | 400 | 600 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    stream_ids: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [1, 10],
        description:
          'A list containing the [IDs of the channels](/api/get-stream-id) that the\nnewly created user will be automatically subscribed to if the invitation\nis accepted, in addition to any default channels that the new user may\nbe subscribed to based on the `include_realm_default_subscriptions`\nparameter.\n\nRequested channels must either be default channels for the\norganization, or ones the acting user has permission to add\nsubscribers to.\n\nThis list must be empty if the current user has the unlikely\nconfiguration of being able to create reusable invitation links while\nlacking permission to [subscribe other users to\nchannels][can-subscribe-others].\n\n**Changes**: Prior to Zulip 10.0 (feature level 342), default channels\nthat the acting user did not directly have permission to add\nsubscribers to would be rejected.\n\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n',
        default: [],
      }),
    ),
    group_ids: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [],
        description:
          'A list containing the [IDs of the user groups](/api/get-user-groups) that\nthe newly created user will be automatically added to if the invitation\nis accepted. If the list is empty, then the new user will not be\nadded to any user groups. The acting user must have permission to add users\nto the groups listed in this request.\n\n**Changes**: New in Zulip 10.0 (feature level 322).\n',
        default: [],
      }),
    ),
    include_realm_default_subscriptions: t.Optional(
      t.BooleanString({
        example: false,
        description:
          "Boolean indicating whether the newly created user should be subscribed\nto the [default channels][default-channels] for the organization.\n\nNote that this parameter can be `true` even if the current user does\nnot generally have permission to [subscribe other users to\nchannels][can-subscribe-others].\n\n**Changes**: New in Zulip 9.0 (feature level 261). Previous versions\nof Zulip behaved as though this parameter was always `false`; clients\nneeded to include the organization's default channels in the\n`stream_ids` parameter for a newly created user to be automatically\nsubscribed to them.\n\n[default-channels]: /help/set-default-channels-for-new-users\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n",
        default: false,
      }),
    ),
    welcome_message_custom_text: t.Optional(
      t.Union([
        t.String({
          example: "Welcome to Zulip! We're excited to have you on board.",
          description:
            "Custom message text, in Zulip Markdown format, to be sent by the\nWelcome Bot to new users that join the organization via this\ninvitation.\n\nMaximum length is 8000 Unicode code points.\n\nOnly organization administrators can use this feature; for other\nusers, the value is always `null`.\n\n- `null`: the organization's default `welcome_message_custom_text` is used.\n- Empty string: no Welcome Bot custom message is sent.\n- Otherwise, the provided string is the custom message.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
        }),
        t.Null(),
      ]),
    ),
  }),
  createInviteLinkResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        invite_link: t.Optional(
          t.String({
            description:
              'The URL of the [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nthat was created by this request.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          invite_link: 'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
        },
      },
    ),
  ]),
  createInviteLinkResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  revokeEmailInviteParams: t.Object({ invite_id: t.Integer({ maximum: 9007199254740991 }) }),
  revokeEmailInviteResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  revokeInviteLinkParams: t.Object({ invite_id: t.Integer({ maximum: 9007199254740991 }) }),
  revokeInviteLinkResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  resendEmailInviteParams: t.Object({ invite_id: t.Integer({ maximum: 9007199254740991 }) }),
  resendEmailInviteResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type InvitesModel = {
  [k in keyof typeof InvitesModel]: UnwrapSchema<(typeof InvitesModel)[k]>
}
