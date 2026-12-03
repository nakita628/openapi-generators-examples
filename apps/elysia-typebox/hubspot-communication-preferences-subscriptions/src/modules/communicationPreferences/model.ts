import { t, type UnwrapSchema } from 'elysia'

export const CommunicationPreferencesModel = {
  getCommunicationPreferences202609DefinitionsQuery: t.Object({
    businessUnitId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    includeTranslations: t.Optional(t.Boolean({ example: null })),
  }),
  postCommunicationPreferences202609StatusesBatchReadQuery: t.Object({
    channel: t.Literal('EMAIL', { example: null }),
    businessUnitId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
  }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAllQuery: t.Object({
    channel: t.Literal('EMAIL', { example: null }),
    businessUnitId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    verbose: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAllReadQuery: t.Object({
    channel: t.Literal('EMAIL', { example: null }),
    businessUnitId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
  }),
  getCommunicationPreferences202609StatusesSubscriberIdStringParams: t.Object({
    subscriberIdString: t.String({ example: null }),
  }),
  getCommunicationPreferences202609StatusesSubscriberIdStringQuery: t.Object({
    channel: t.Literal('EMAIL', { example: null }),
    businessUnitId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
  }),
  postCommunicationPreferences202609StatusesSubscriberIdStringParams: t.Object({
    subscriberIdString: t.String({ example: null }),
  }),
  getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllParams: t.Object({
    subscriberIdString: t.String({ example: null }),
  }),
  getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQuery: t.Object({
    channel: t.Literal('EMAIL', { example: null }),
    businessUnitId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    verbose: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllParams: t.Object({
    subscriberIdString: t.String({ example: null }),
  }),
  postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQuery: t.Object({
    channel: t.Literal('EMAIL', { example: null }),
    businessUnitId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    verbose: t.Optional(t.Boolean({ example: null, default: false })),
  }),
} as const

export type CommunicationPreferencesModel = {
  [k in keyof typeof CommunicationPreferencesModel]: UnwrapSchema<
    (typeof CommunicationPreferencesModel)[k]
  >
}
