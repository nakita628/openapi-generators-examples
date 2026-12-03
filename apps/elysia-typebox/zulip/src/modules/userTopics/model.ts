import { t, type UnwrapSchema } from 'elysia'

export const UserTopicsModel = {
  updateUserTopicBody: t.Object({
    stream_id: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The ID of the channel to access.\n',
    }),
    topic: t.String({
      example: 'dinner',
      description:
        'The topic for which the personal preferences needs to be updated.\nNote that the request will succeed regardless of whether\nany messages have been sent to the specified topic.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
    }),
    visibility_policy: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([0, 1, 2, 3], {
            example: 1,
            description:
              'Controls which visibility policy to set.\n\n- 0 = None. Removes the visibility policy previously set for the topic.\n- 1 = Muted. [Mutes the topic](/help/mute-a-topic) in a channel.\n- 2 = Unmuted. [Unmutes the topic](/help/mute-a-topic) in a muted channel.\n- 3 = Followed. [Follows the topic](/help/follow-a-topic).\n\nIn an unmuted channel, a topic visibility policy of unmuted will have the\nsame effect as the "None" visibility policy.\n\n**Changes**: In Zulip 7.0 (feature level 219), added followed as\na visibility policy option.\n',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
} as const

export type UserTopicsModel = {
  [k in keyof typeof UserTopicsModel]: UnwrapSchema<(typeof UserTopicsModel)[k]>
}
