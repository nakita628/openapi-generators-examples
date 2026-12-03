import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SimpleSuccessResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    toStandardSchemaV1(
      Type.Object({
        stream_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        topic: Type.String({
          description:
            'The topic for which the personal preferences needs to be updated.\nNote that the request will succeed regardless of whether\nany messages have been sent to the specified topic.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
          examples: ['dinner'],
        }),
        visibility_policy: Type.Union(
          [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
          {
            description:
              'Controls which visibility policy to set.\n\n- 0 = None. Removes the visibility policy previously set for the topic.\n- 1 = Muted. [Mutes the topic](/help/mute-a-topic) in a channel.\n- 2 = Unmuted. [Unmutes the topic](/help/mute-a-topic) in a muted channel.\n- 3 = Followed. [Follows the topic](/help/follow-a-topic).\n\nIn an unmuted channel, a topic visibility policy of unmuted will have the\nsame effect as the "None" visibility policy.\n\n**Changes**: In Zulip 7.0 (feature level 219), added followed as\na visibility policy option.\n',
            examples: [1],
          },
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
