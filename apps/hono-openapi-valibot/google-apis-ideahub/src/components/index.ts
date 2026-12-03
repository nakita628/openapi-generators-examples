import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleSearchIdeahubV1alphaAvailableLocaleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        locale: v.pipe(
          v.string(),
          v.description('A string in BCP 47 format, without a resource prefix.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'A string in BCP 47 format, prefixed with the platform and property name, and "locales/". Format: platforms/{platform}/properties/{property}/locales/{locale}',
          ),
        ),
      }),
    ),
    v.description('Represents locales that are available for a web property.'),
  ),
  v.metadata({ ref: 'GoogleSearchIdeahubV1alphaAvailableLocale' }),
)

export type GoogleSearchIdeahubV1alphaAvailableLocale = v.InferOutput<
  typeof GoogleSearchIdeahubV1alphaAvailableLocaleSchema
>

export const GoogleSearchIdeahubV1alphaTopicSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('String displayed to the creator indicating the name of the Topic.'),
        ),
        mid: v.pipe(v.string(), v.description('The mID of the topic.')),
        name: v.pipe(
          v.string(),
          v.description('Unique identifier for the topic. Format: topics/{topic}'),
        ),
      }),
    ),
    v.description(
      'Represents a Topic umbrella for a list of questions that a Creator may want to respond to.',
    ),
  ),
  v.metadata({ ref: 'GoogleSearchIdeahubV1alphaTopic' }),
)

export type GoogleSearchIdeahubV1alphaTopic = v.InferOutput<
  typeof GoogleSearchIdeahubV1alphaTopicSchema
>

export const GoogleSearchIdeahubV1alphaIdeaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Unique identifier for the idea. Format: ideas/{ideaId}'),
        ),
        text: v.pipe(v.string(), v.description('The idea’s text.')),
        topics: v.pipe(
          v.array(GoogleSearchIdeahubV1alphaTopicSchema),
          v.description('The Topics that match the idea.'),
        ),
      }),
    ),
    v.description('A single Idea that we want to show the end user.'),
  ),
  v.metadata({ ref: 'GoogleSearchIdeahubV1alphaIdea' }),
)

export type GoogleSearchIdeahubV1alphaIdea = v.InferOutput<
  typeof GoogleSearchIdeahubV1alphaIdeaSchema
>

export const GoogleSearchIdeahubV1alphaIdeaActivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ideas: v.pipe(
          v.array(v.string()),
          v.description('The Idea IDs for this entry. If empty, topics should be set.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the idea activity. The name is ignored when creating an idea activity. Format: platforms/{platform}/properties/{property}/ideaActivities/{idea_activity}',
          ),
        ),
        topics: v.pipe(
          v.array(v.string()),
          v.description('The Topic IDs for this entry. If empty, ideas should be set.'),
        ),
        type: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'POST_DRAFTED',
            'POST_PUBLISHED',
            'POST_DELETED',
            'POST_UNPUBLISHED',
          ]),
          v.description('The type of activity performed.'),
        ),
        uri: v.pipe(v.string(), v.description('The uri the activity relates to.')),
      }),
    ),
    v.description('An idea activity entry.'),
  ),
  v.metadata({ ref: 'GoogleSearchIdeahubV1alphaIdeaActivity' }),
)

export type GoogleSearchIdeahubV1alphaIdeaActivity = v.InferOutput<
  typeof GoogleSearchIdeahubV1alphaIdeaActivitySchema
>

export const GoogleSearchIdeahubV1alphaIdeaStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dismissed: v.pipe(v.boolean(), v.description('Whether the idea is dismissed.')),
        name: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the idea state. Format: platforms/{platform}/properties/{property}/ideaStates/{idea_state}',
          ),
        ),
        saved: v.pipe(v.boolean(), v.description('Whether the idea is saved.')),
      }),
    ),
    v.description('Represents idea state specific to a web property.'),
  ),
  v.metadata({ ref: 'GoogleSearchIdeahubV1alphaIdeaState' }),
)

export type GoogleSearchIdeahubV1alphaIdeaState = v.InferOutput<
  typeof GoogleSearchIdeahubV1alphaIdeaStateSchema
>

export const GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        availableLocales: v.pipe(
          v.array(GoogleSearchIdeahubV1alphaAvailableLocaleSchema),
          v.description('Locales for which ideas are available for the given Creator.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
      }),
    ),
    v.description(
      'Response for whether ideas are available for a given web property on a platform, for the currently logged-in user.',
    ),
  ),
  v.metadata({ ref: 'GoogleSearchIdeahubV1alphaListAvailableLocalesResponse' }),
)

export type GoogleSearchIdeahubV1alphaListAvailableLocalesResponse = v.InferOutput<
  typeof GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema
>

export const GoogleSearchIdeahubV1alphaListIdeasResponseSchema = v.pipe(
  v.partial(
    v.object({
      ideas: v.pipe(
        v.array(GoogleSearchIdeahubV1alphaIdeaSchema),
        v.description('Results for the ListIdeasRequest.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Used to fetch the next page in a subsequent request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleSearchIdeahubV1alphaListIdeasResponse' }),
)

export type GoogleSearchIdeahubV1alphaListIdeasResponse = v.InferOutput<
  typeof GoogleSearchIdeahubV1alphaListIdeasResponseSchema
>

export const GoogleSearchIdeahubV1alphaTopicStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dismissed: v.pipe(v.boolean(), v.description('Whether the topic is dismissed.')),
        name: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the topic state. Format: platforms/{platform}/properties/{property}/topicStates/{topic_state}',
          ),
        ),
        saved: v.pipe(v.boolean(), v.description('Whether the topic is saved.')),
      }),
    ),
    v.description('Represents topic state specific to a web property.'),
  ),
  v.metadata({ ref: 'GoogleSearchIdeahubV1alphaTopicState' }),
)

export type GoogleSearchIdeahubV1alphaTopicState = v.InferOutput<
  typeof GoogleSearchIdeahubV1alphaTopicStateSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())
