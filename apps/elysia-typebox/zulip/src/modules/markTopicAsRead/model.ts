import { t, type UnwrapSchema } from 'elysia'

export const MarkTopicAsReadModel = {
  markTopicAsReadBody: t.Object({
    stream_id: t.Integer({
      maximum: 9007199254740991,
      example: 43,
      description: 'The ID of the channel to access.\n',
    }),
    topic_name: t.String({
      example: 'new coffee machine',
      description:
        'The name of the topic whose messages should be marked as read.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
    }),
  }),
} as const

export type MarkTopicAsReadModel = {
  [k in keyof typeof MarkTopicAsReadModel]: UnwrapSchema<(typeof MarkTopicAsReadModel)[k]>
}
