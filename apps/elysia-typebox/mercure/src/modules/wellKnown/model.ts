import { t, type UnwrapSchema } from 'elysia'

export const WellKnownModel = {
  getWellKnownMercureQuery: t.Object({
    match: t.Optional(t.Array(t.String())),
    match_urlpattern: t.Optional(t.Array(t.String())),
    last_event_id: t.Optional(t.String()),
  }),
  getWellKnownMercureHeaders: t.Object({ 'last-event-id': t.Optional(t.String()) }),
  postWellKnownMercureBody: t.Object({
    topic: t.String({
      description: 'The IRI of the updated topic. Exactly one topic field is allowed.',
    }),
    data: t.String({ description: 'The content of the new version of this topic.' }),
    private: t.Optional(
      t.BooleanString({
        description: 'To mark an update as private. If not provided, this update will be public.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: "The topic's revision identifier: it will be used as the SSE's `id` property.",
      }),
    ),
    type: t.Optional(
      t.String({ description: "The SSE's `event` property (a specific event type)." }),
    ),
    retry: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "The SSE's `retry` property (the reconnection time).",
      }),
    ),
  }),
  getWellKnownMercureSubscriptionsByMatchTypeByMatchParams: t.Object({
    match_type: t.String(),
    match: t.String(),
  }),
  getWellKnownMercureSubscriptionsByMatchTypeByMatchBySubscriberParams: t.Object({
    match_type: t.String(),
    match: t.String(),
    subscriber: t.String(),
  }),
} as const

export type WellKnownModel = {
  [k in keyof typeof WellKnownModel]: UnwrapSchema<(typeof WellKnownModel)[k]>
}
