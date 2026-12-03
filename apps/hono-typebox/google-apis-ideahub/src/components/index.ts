import { Type, Codec, type Static } from 'typebox'

export const GoogleSearchIdeahubV1alphaAvailableLocaleSchema = Type.Object(
  {
    locale: Type.Optional(
      Type.String({ description: 'A string in BCP 47 format, without a resource prefix.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A string in BCP 47 format, prefixed with the platform and property name, and "locales/". Format: platforms/{platform}/properties/{property}/locales/{locale}',
      }),
    ),
  },
  { description: 'Represents locales that are available for a web property.' },
)

export type GoogleSearchIdeahubV1alphaAvailableLocale = Static<
  typeof GoogleSearchIdeahubV1alphaAvailableLocaleSchema
>

export const GoogleSearchIdeahubV1alphaTopicSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'String displayed to the creator indicating the name of the Topic.',
      }),
    ),
    mid: Type.Optional(Type.String({ description: 'The mID of the topic.' })),
    name: Type.Optional(
      Type.String({ description: 'Unique identifier for the topic. Format: topics/{topic}' }),
    ),
  },
  {
    description:
      'Represents a Topic umbrella for a list of questions that a Creator may want to respond to.',
  },
)

export type GoogleSearchIdeahubV1alphaTopic = Static<typeof GoogleSearchIdeahubV1alphaTopicSchema>

export const GoogleSearchIdeahubV1alphaIdeaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Unique identifier for the idea. Format: ideas/{ideaId}' }),
    ),
    text: Type.Optional(Type.String({ description: 'The idea’s text.' })),
    topics: Type.Optional(
      Type.Array(GoogleSearchIdeahubV1alphaTopicSchema, {
        description: 'The Topics that match the idea.',
      }),
    ),
  },
  { description: 'A single Idea that we want to show the end user.' },
)

export type GoogleSearchIdeahubV1alphaIdea = Static<typeof GoogleSearchIdeahubV1alphaIdeaSchema>

export const GoogleSearchIdeahubV1alphaIdeaActivitySchema = Type.Object(
  {
    ideas: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The Idea IDs for this entry. If empty, topics should be set.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the idea activity. The name is ignored when creating an idea activity. Format: platforms/{platform}/properties/{property}/ideaActivities/{idea_activity}',
      }),
    ),
    topics: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The Topic IDs for this entry. If empty, ideas should be set.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('POST_DRAFTED'),
          Type.Literal('POST_PUBLISHED'),
          Type.Literal('POST_DELETED'),
          Type.Literal('POST_UNPUBLISHED'),
        ],
        { description: 'The type of activity performed.' },
      ),
    ),
    uri: Type.Optional(Type.String({ description: 'The uri the activity relates to.' })),
  },
  { description: 'An idea activity entry.' },
)

export type GoogleSearchIdeahubV1alphaIdeaActivity = Static<
  typeof GoogleSearchIdeahubV1alphaIdeaActivitySchema
>

export const GoogleSearchIdeahubV1alphaIdeaStateSchema = Type.Object(
  {
    dismissed: Type.Optional(Type.Boolean({ description: 'Whether the idea is dismissed.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the idea state. Format: platforms/{platform}/properties/{property}/ideaStates/{idea_state}',
      }),
    ),
    saved: Type.Optional(Type.Boolean({ description: 'Whether the idea is saved.' })),
  },
  { description: 'Represents idea state specific to a web property.' },
)

export type GoogleSearchIdeahubV1alphaIdeaState = Static<
  typeof GoogleSearchIdeahubV1alphaIdeaStateSchema
>

export const GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema = Type.Object(
  {
    availableLocales: Type.Optional(
      Type.Array(GoogleSearchIdeahubV1alphaAvailableLocaleSchema, {
        description: 'Locales for which ideas are available for the given Creator.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    description:
      'Response for whether ideas are available for a given web property on a platform, for the currently logged-in user.',
  },
)

export type GoogleSearchIdeahubV1alphaListAvailableLocalesResponse = Static<
  typeof GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema
>

export const GoogleSearchIdeahubV1alphaListIdeasResponseSchema = Type.Object({
  ideas: Type.Optional(
    Type.Array(GoogleSearchIdeahubV1alphaIdeaSchema, {
      description: 'Results for the ListIdeasRequest.',
    }),
  ),
  nextPageToken: Type.Optional(
    Type.String({ description: 'Used to fetch the next page in a subsequent request.' }),
  ),
})

export type GoogleSearchIdeahubV1alphaListIdeasResponse = Static<
  typeof GoogleSearchIdeahubV1alphaListIdeasResponseSchema
>

export const GoogleSearchIdeahubV1alphaTopicStateSchema = Type.Object(
  {
    dismissed: Type.Optional(Type.Boolean({ description: 'Whether the topic is dismissed.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the topic state. Format: platforms/{platform}/properties/{property}/topicStates/{topic_state}',
      }),
    ),
    saved: Type.Optional(Type.Boolean({ description: 'Whether the topic is saved.' })),
  },
  { description: 'Represents topic state specific to a web property.' },
)

export type GoogleSearchIdeahubV1alphaTopicState = Static<
  typeof GoogleSearchIdeahubV1alphaTopicStateSchema
>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()
