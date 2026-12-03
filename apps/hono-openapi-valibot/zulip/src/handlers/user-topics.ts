import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SimpleSuccessResponse } from '../components'

export const userTopicsHandler = new Hono().post(
  '/user_topics',
  describeRoute({
    operationId: 'update-user-topic',
    summary: 'Update personal preferences for a topic',
    tags: ['channels'],
    description:
      "This endpoint is used to update the personal preferences for a topic,\nsuch as the topic's visibility policy, which is used to implement\n[mute a topic](/help/mute-a-topic) and related features.\n\nThis endpoint can be used to update the visibility policy for the single\nchannel and topic pair indicated by the parameters for a user.\n\n**Changes**: New in Zulip 7.0 (feature level 170). Previously,\ntoggling whether a topic was muted or unmuted was managed by the\n[PATCH /users/me/subscriptions/muted_topics](/api/mute-topic) endpoint.\n",
    responses: { '200': SimpleSuccessResponse },
  }),
  validator(
    'form',
    v.object({
      stream_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The ID of the channel to access.\n'),
        v.metadata({ examples: [1] }),
      ),
      topic: v.pipe(
        v.string(),
        v.description(
          'The topic for which the personal preferences needs to be updated.\nNote that the request will succeed regardless of whether\nany messages have been sent to the specified topic.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
        ),
        v.metadata({ examples: ['dinner'] }),
      ),
      visibility_policy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description(
          'Controls which visibility policy to set.\n\n- 0 = None. Removes the visibility policy previously set for the topic.\n- 1 = Muted. [Mutes the topic](/help/mute-a-topic) in a channel.\n- 2 = Unmuted. [Unmutes the topic](/help/mute-a-topic) in a muted channel.\n- 3 = Followed. [Follows the topic](/help/follow-a-topic).\n\nIn an unmuted channel, a topic visibility policy of unmuted will have the\nsame effect as the "None" visibility policy.\n\n**Changes**: In Zulip 7.0 (feature level 219), added followed as\na visibility policy option.\n',
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
