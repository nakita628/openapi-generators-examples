import { t, type UnwrapSchema } from 'elysia'

export const WellKnownModel = {
  getWellKnownMercureQuery: t.Object({
    topic: t.Array(t.String()),
    'Last-Event-ID': t.Optional(t.String()),
  }),
  getWellKnownMercureHeaders: t.Object({ 'last-event-id': t.Optional(t.String()) }),
  postWellKnownMercureBody: t.Object({
    data: t.String({ description: 'The content of the new version of this topic.' }),
    id: t.Optional(
      t.String({
        description: "The topic's revision identifier: it will be used as the SSE's `id` property.",
      }),
    ),
    private: t.Optional(
      t.BooleanString({
        description: 'To mark an update as private. If not provided, this update will be public.',
      }),
    ),
    retry: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "The SSE's `retry` property (the reconnection time).",
      }),
    ),
    topic: t.ArrayQuery(t.String(), {
      description:
        'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
    }),
    type: t.Optional(
      t.String({ description: "The SSE's `event` property (a specific event type)." }),
    ),
  }),
  getWellKnownMercureSubscriptionsByTopicParams: t.Object({ topic: t.String() }),
  getWellKnownMercureSubscriptionsByTopicBySubscriberParams: t.Object({
    topic: t.String(),
    subscriber: t.String(),
  }),
} as const

export type WellKnownModel = {
  [k in keyof typeof WellKnownModel]: UnwrapSchema<(typeof WellKnownModel)[k]>
}
