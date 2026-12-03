import { t, type UnwrapSchema } from 'elysia'
import { JsonSuccessBaseSchema } from '../../components/schemas'

export const CallsModel = {
  createBigBlueButtonVideoCallQuery: t.Object({
    meeting_name: t.String(),
    voice_only: t.Optional(t.Boolean()),
  }),
  createBigBlueButtonVideoCallResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        url: t.Optional(
          t.String({
            example:
              '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&name=%22your_meeting_name%22&checksum=%22somechecksum%22',
            description: 'The URL for the BigBlueButton video call.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          url: '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&checksum=%22somechecksum%22',
        },
      },
    ),
  ]),
  createNextcloudTalkVideoCallBody: t.Object({
    room_name: t.String({
      example: '#Test > team check-in',
      description: 'Room name for the Nextcloud Talk conversation.\n',
    }),
  }),
  createNextcloudTalkVideoCallResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        url: t.Optional(
          t.String({
            example: 'https://nextcloud.example.com/index.php/call/abc123xyz',
            description: 'The URL for the Nextcloud Talk conversation.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          url: 'https://nextcloud.example.com/index.php/call/abc123xyz',
        },
      },
    ),
  ]),
  createWebexVideoCallResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        url: t.Optional(
          t.String({
            example:
              'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
            description: 'The URL for the Webex meeting.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          url: 'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
        },
      },
    ),
  ]),
  createGoogleMeetVideoCallResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        url: t.Optional(
          t.String({
            example: 'https://meet.google.com/abc-mnop-xyz',
            description: 'The URL for the Google Meet video call.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: { msg: '', result: 'success', url: 'https://meet.google.com/abc-mnop-xyz' },
      },
    ),
  ]),
  createConstructorGroupsVideoCallResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        url: t.Optional(
          t.String({
            example: 'https://example.constructor.app/groups/room/room-123',
            description: 'The URL for the Constructor Groups video call.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          url: 'https://example.constructor.app/groups/room/room-123',
        },
      },
    ),
  ]),
} as const

export type CallsModel = { [k in keyof typeof CallsModel]: UnwrapSchema<(typeof CallsModel)[k]> }
