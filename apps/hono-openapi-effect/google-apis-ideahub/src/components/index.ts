import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleSearchIdeahubV1alphaAvailableLocaleSchema = Schema.Struct({
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string in BCP 47 format, without a resource prefix.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string in BCP 47 format, prefixed with the platform and property name, and "locales/". Format: platforms/{platform}/properties/{property}/locales/{locale}',
    }),
  ),
})
  .annotate({ description: 'Represents locales that are available for a web property.' })
  .annotate({ identifier: 'GoogleSearchIdeahubV1alphaAvailableLocale' })

export type GoogleSearchIdeahubV1alphaAvailableLocale = Schema.Schema.Type<
  typeof GoogleSearchIdeahubV1alphaAvailableLocaleSchema
>

export const GoogleSearchIdeahubV1alphaTopicSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String displayed to the creator indicating the name of the Topic.',
    }),
  ),
  mid: Schema.optionalKey(Schema.String.annotate({ description: 'The mID of the topic.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the topic. Format: topics/{topic}',
    }),
  ),
})
  .annotate({
    description:
      'Represents a Topic umbrella for a list of questions that a Creator may want to respond to.',
  })
  .annotate({ identifier: 'GoogleSearchIdeahubV1alphaTopic' })

export type GoogleSearchIdeahubV1alphaTopic = Schema.Schema.Type<
  typeof GoogleSearchIdeahubV1alphaTopicSchema
>

export const GoogleSearchIdeahubV1alphaIdeaSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the idea. Format: ideas/{ideaId}',
    }),
  ),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The idea’s text.' })),
  topics: Schema.optionalKey(
    Schema.Array(GoogleSearchIdeahubV1alphaTopicSchema).annotate({
      description: 'The Topics that match the idea.',
    }),
  ),
})
  .annotate({ description: 'A single Idea that we want to show the end user.' })
  .annotate({ identifier: 'GoogleSearchIdeahubV1alphaIdea' })

export type GoogleSearchIdeahubV1alphaIdea = Schema.Schema.Type<
  typeof GoogleSearchIdeahubV1alphaIdeaSchema
>

export const GoogleSearchIdeahubV1alphaIdeaActivitySchema = Schema.Struct({
  ideas: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The Idea IDs for this entry. If empty, topics should be set.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the idea activity. The name is ignored when creating an idea activity. Format: platforms/{platform}/properties/{property}/ideaActivities/{idea_activity}',
    }),
  ),
  topics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The Topic IDs for this entry. If empty, ideas should be set.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'POST_DRAFTED',
      'POST_PUBLISHED',
      'POST_DELETED',
      'POST_UNPUBLISHED',
    ]).annotate({ description: 'The type of activity performed.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The uri the activity relates to.' }),
  ),
})
  .annotate({ description: 'An idea activity entry.' })
  .annotate({ identifier: 'GoogleSearchIdeahubV1alphaIdeaActivity' })

export type GoogleSearchIdeahubV1alphaIdeaActivity = Schema.Schema.Type<
  typeof GoogleSearchIdeahubV1alphaIdeaActivitySchema
>

export const GoogleSearchIdeahubV1alphaIdeaStateSchema = Schema.Struct({
  dismissed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the idea is dismissed.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the idea state. Format: platforms/{platform}/properties/{property}/ideaStates/{idea_state}',
    }),
  ),
  saved: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Whether the idea is saved.' })),
})
  .annotate({ description: 'Represents idea state specific to a web property.' })
  .annotate({ identifier: 'GoogleSearchIdeahubV1alphaIdeaState' })

export type GoogleSearchIdeahubV1alphaIdeaState = Schema.Schema.Type<
  typeof GoogleSearchIdeahubV1alphaIdeaStateSchema
>

export const GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema = Schema.Struct({
  availableLocales: Schema.optionalKey(
    Schema.Array(GoogleSearchIdeahubV1alphaAvailableLocaleSchema).annotate({
      description: 'Locales for which ideas are available for the given Creator.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({
    description:
      'Response for whether ideas are available for a given web property on a platform, for the currently logged-in user.',
  })
  .annotate({ identifier: 'GoogleSearchIdeahubV1alphaListAvailableLocalesResponse' })

export type GoogleSearchIdeahubV1alphaListAvailableLocalesResponse = Schema.Schema.Type<
  typeof GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema
>

export const GoogleSearchIdeahubV1alphaListIdeasResponseSchema = Schema.Struct({
  ideas: Schema.optionalKey(
    Schema.Array(GoogleSearchIdeahubV1alphaIdeaSchema).annotate({
      description: 'Results for the ListIdeasRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to fetch the next page in a subsequent request.' }),
  ),
}).annotate({ identifier: 'GoogleSearchIdeahubV1alphaListIdeasResponse' })

export type GoogleSearchIdeahubV1alphaListIdeasResponse = Schema.Schema.Type<
  typeof GoogleSearchIdeahubV1alphaListIdeasResponseSchema
>

export const GoogleSearchIdeahubV1alphaTopicStateSchema = Schema.Struct({
  dismissed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the topic is dismissed.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the topic state. Format: platforms/{platform}/properties/{property}/topicStates/{topic_state}',
    }),
  ),
  saved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the topic is saved.' }),
  ),
})
  .annotate({ description: 'Represents topic state specific to a web property.' })
  .annotate({ identifier: 'GoogleSearchIdeahubV1alphaTopicState' })

export type GoogleSearchIdeahubV1alphaTopicState = Schema.Schema.Type<
  typeof GoogleSearchIdeahubV1alphaTopicStateSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
