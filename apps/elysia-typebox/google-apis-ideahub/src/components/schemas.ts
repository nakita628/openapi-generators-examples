import { t } from 'elysia'

export const GoogleSearchIdeahubV1alphaAvailableLocaleSchema = t.Object(
  {
    locale: t.Optional(
      t.String({ description: 'A string in BCP 47 format, without a resource prefix.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A string in BCP 47 format, prefixed with the platform and property name, and "locales/". Format: platforms/{platform}/properties/{property}/locales/{locale}',
      }),
    ),
  },
  { description: 'Represents locales that are available for a web property.' },
)

export const GoogleSearchIdeahubV1alphaTopicSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description: 'String displayed to the creator indicating the name of the Topic.',
      }),
    ),
    mid: t.Optional(t.String({ description: 'The mID of the topic.' })),
    name: t.Optional(
      t.String({ description: 'Unique identifier for the topic. Format: topics/{topic}' }),
    ),
  },
  {
    description:
      'Represents a Topic umbrella for a list of questions that a Creator may want to respond to.',
  },
)

export const GoogleSearchIdeahubV1alphaIdeaSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'Unique identifier for the idea. Format: ideas/{ideaId}' }),
    ),
    text: t.Optional(t.String({ description: 'The idea’s text.' })),
    topics: t.Optional(
      t.Array(GoogleSearchIdeahubV1alphaTopicSchema, {
        description: 'The Topics that match the idea.',
      }),
    ),
  },
  { description: 'A single Idea that we want to show the end user.' },
)

export const GoogleSearchIdeahubV1alphaIdeaActivitySchema = t.Object(
  {
    ideas: t.Optional(
      t.Array(t.String(), {
        description: 'The Idea IDs for this entry. If empty, topics should be set.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Unique identifier for the idea activity. The name is ignored when creating an idea activity. Format: platforms/{platform}/properties/{property}/ideaActivities/{idea_activity}',
      }),
    ),
    topics: t.Optional(
      t.Array(t.String(), {
        description: 'The Topic IDs for this entry. If empty, ideas should be set.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['TYPE_UNSPECIFIED', 'POST_DRAFTED', 'POST_PUBLISHED', 'POST_DELETED', 'POST_UNPUBLISHED'],
        { description: 'The type of activity performed.', default: undefined },
      ),
    ),
    uri: t.Optional(t.String({ description: 'The uri the activity relates to.' })),
  },
  { description: 'An idea activity entry.' },
)

export const GoogleSearchIdeahubV1alphaIdeaStateSchema = t.Object(
  {
    dismissed: t.Optional(t.Boolean({ description: 'Whether the idea is dismissed.' })),
    name: t.Optional(
      t.String({
        description:
          'Unique identifier for the idea state. Format: platforms/{platform}/properties/{property}/ideaStates/{idea_state}',
      }),
    ),
    saved: t.Optional(t.Boolean({ description: 'Whether the idea is saved.' })),
  },
  { description: 'Represents idea state specific to a web property.' },
)

export const GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema = t.Object(
  {
    availableLocales: t.Optional(
      t.Array(GoogleSearchIdeahubV1alphaAvailableLocaleSchema, {
        description: 'Locales for which ideas are available for the given Creator.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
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

export const GoogleSearchIdeahubV1alphaListIdeasResponseSchema = t.Object({
  ideas: t.Optional(
    t.Array(GoogleSearchIdeahubV1alphaIdeaSchema, {
      description: 'Results for the ListIdeasRequest.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Used to fetch the next page in a subsequent request.' }),
  ),
})

export const GoogleSearchIdeahubV1alphaTopicStateSchema = t.Object(
  {
    dismissed: t.Optional(t.Boolean({ description: 'Whether the topic is dismissed.' })),
    name: t.Optional(
      t.String({
        description:
          'Unique identifier for the topic state. Format: platforms/{platform}/properties/{property}/topicStates/{topic_state}',
      }),
    ),
    saved: t.Optional(t.Boolean({ description: 'Whether the topic is saved.' })),
  },
  { description: 'Represents topic state specific to a web property.' },
)
