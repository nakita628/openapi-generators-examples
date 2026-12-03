import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GoogleSearchIdeahubV1alphaAvailableLocaleSchema = type({
  'locale?': type('string').describe('A string in BCP 47 format, without a resource prefix.'),
  'name?': type('string').describe(
    'A string in BCP 47 format, prefixed with the platform and property name, and "locales/". Format: platforms/{platform}/properties/{property}/locales/{locale}',
  ),
})
  .describe('Represents locales that are available for a web property.')
  .configure({ ref: 'GoogleSearchIdeahubV1alphaAvailableLocale' })

export type GoogleSearchIdeahubV1alphaAvailableLocale =
  typeof GoogleSearchIdeahubV1alphaAvailableLocaleSchema.infer

export const GoogleSearchIdeahubV1alphaTopicSchema = type({
  'displayName?': type('string').describe(
    'String displayed to the creator indicating the name of the Topic.',
  ),
  'mid?': type('string').describe('The mID of the topic.'),
  'name?': type('string').describe('Unique identifier for the topic. Format: topics/{topic}'),
})
  .describe(
    'Represents a Topic umbrella for a list of questions that a Creator may want to respond to.',
  )
  .configure({ ref: 'GoogleSearchIdeahubV1alphaTopic' })

export type GoogleSearchIdeahubV1alphaTopic = typeof GoogleSearchIdeahubV1alphaTopicSchema.infer

export const GoogleSearchIdeahubV1alphaIdeaSchema = type({
  'name?': type('string').describe('Unique identifier for the idea. Format: ideas/{ideaId}'),
  'text?': type('string').describe('The idea’s text.'),
  'topics?': type(GoogleSearchIdeahubV1alphaTopicSchema)
    .array()
    .describe('The Topics that match the idea.'),
})
  .describe('A single Idea that we want to show the end user.')
  .configure({ ref: 'GoogleSearchIdeahubV1alphaIdea' })

export type GoogleSearchIdeahubV1alphaIdea = typeof GoogleSearchIdeahubV1alphaIdeaSchema.infer

export const GoogleSearchIdeahubV1alphaIdeaActivitySchema = type({
  'ideas?': type('string[]').describe(
    'The Idea IDs for this entry. If empty, topics should be set.',
  ),
  'name?': type('string').describe(
    'Unique identifier for the idea activity. The name is ignored when creating an idea activity. Format: platforms/{platform}/properties/{property}/ideaActivities/{idea_activity}',
  ),
  'topics?': type('string[]').describe(
    'The Topic IDs for this entry. If empty, ideas should be set.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'POST_DRAFTED' | 'POST_PUBLISHED' | 'POST_DELETED' | 'POST_UNPUBLISHED'",
  ).describe('The type of activity performed.'),
  'uri?': type('string').describe('The uri the activity relates to.'),
})
  .describe('An idea activity entry.')
  .configure({ ref: 'GoogleSearchIdeahubV1alphaIdeaActivity' })

export type GoogleSearchIdeahubV1alphaIdeaActivity =
  typeof GoogleSearchIdeahubV1alphaIdeaActivitySchema.infer

export const GoogleSearchIdeahubV1alphaIdeaStateSchema = type({
  'dismissed?': type('boolean').describe('Whether the idea is dismissed.'),
  'name?': type('string').describe(
    'Unique identifier for the idea state. Format: platforms/{platform}/properties/{property}/ideaStates/{idea_state}',
  ),
  'saved?': type('boolean').describe('Whether the idea is saved.'),
})
  .describe('Represents idea state specific to a web property.')
  .configure({ ref: 'GoogleSearchIdeahubV1alphaIdeaState' })

export type GoogleSearchIdeahubV1alphaIdeaState =
  typeof GoogleSearchIdeahubV1alphaIdeaStateSchema.infer

export const GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema = type({
  'availableLocales?': type(GoogleSearchIdeahubV1alphaAvailableLocaleSchema)
    .array()
    .describe('Locales for which ideas are available for the given Creator.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe(
    'Response for whether ideas are available for a given web property on a platform, for the currently logged-in user.',
  )
  .configure({ ref: 'GoogleSearchIdeahubV1alphaListAvailableLocalesResponse' })

export type GoogleSearchIdeahubV1alphaListAvailableLocalesResponse =
  typeof GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema.infer

export const GoogleSearchIdeahubV1alphaListIdeasResponseSchema = type({
  'ideas?': type(GoogleSearchIdeahubV1alphaIdeaSchema)
    .array()
    .describe('Results for the ListIdeasRequest.'),
  'nextPageToken?': type('string').describe('Used to fetch the next page in a subsequent request.'),
}).configure({ ref: 'GoogleSearchIdeahubV1alphaListIdeasResponse' })

export type GoogleSearchIdeahubV1alphaListIdeasResponse =
  typeof GoogleSearchIdeahubV1alphaListIdeasResponseSchema.infer

export const GoogleSearchIdeahubV1alphaTopicStateSchema = type({
  'dismissed?': type('boolean').describe('Whether the topic is dismissed.'),
  'name?': type('string').describe(
    'Unique identifier for the topic state. Format: platforms/{platform}/properties/{property}/topicStates/{topic_state}',
  ),
  'saved?': type('boolean').describe('Whether the topic is saved.'),
})
  .describe('Represents topic state specific to a web property.')
  .configure({ ref: 'GoogleSearchIdeahubV1alphaTopicState' })

export type GoogleSearchIdeahubV1alphaTopicState =
  typeof GoogleSearchIdeahubV1alphaTopicStateSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))
