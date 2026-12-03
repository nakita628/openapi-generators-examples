import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleSearchIdeahubV1alphaAvailableLocaleSchema = z
  .object({
    locale: z
      .string()
      .meta({ description: 'A string in BCP 47 format, without a resource prefix.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A string in BCP 47 format, prefixed with the platform and property name, and "locales/". Format: platforms/{platform}/properties/{property}/locales/{locale}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents locales that are available for a web property.' })

export type GoogleSearchIdeahubV1alphaAvailableLocale = z.infer<
  typeof GoogleSearchIdeahubV1alphaAvailableLocaleSchema
>

export const GoogleSearchIdeahubV1alphaTopicSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'String displayed to the creator indicating the name of the Topic.' })
      .exactOptional(),
    mid: z.string().meta({ description: 'The mID of the topic.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Unique identifier for the topic. Format: topics/{topic}' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Topic umbrella for a list of questions that a Creator may want to respond to.',
  })

export type GoogleSearchIdeahubV1alphaTopic = z.infer<typeof GoogleSearchIdeahubV1alphaTopicSchema>

export const GoogleSearchIdeahubV1alphaIdeaSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Unique identifier for the idea. Format: ideas/{ideaId}' })
      .exactOptional(),
    text: z.string().meta({ description: 'The idea’s text.' }).exactOptional(),
    topics: z
      .array(GoogleSearchIdeahubV1alphaTopicSchema)
      .meta({ description: 'The Topics that match the idea.' })
      .exactOptional(),
  })
  .meta({ description: 'A single Idea that we want to show the end user.' })

export type GoogleSearchIdeahubV1alphaIdea = z.infer<typeof GoogleSearchIdeahubV1alphaIdeaSchema>

export const GoogleSearchIdeahubV1alphaIdeaActivitySchema = z
  .object({
    ideas: z
      .array(z.string())
      .meta({ description: 'The Idea IDs for this entry. If empty, topics should be set.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Unique identifier for the idea activity. The name is ignored when creating an idea activity. Format: platforms/{platform}/properties/{property}/ideaActivities/{idea_activity}',
      })
      .exactOptional(),
    topics: z
      .array(z.string())
      .meta({ description: 'The Topic IDs for this entry. If empty, ideas should be set.' })
      .exactOptional(),
    type: z
      .enum([
        'TYPE_UNSPECIFIED',
        'POST_DRAFTED',
        'POST_PUBLISHED',
        'POST_DELETED',
        'POST_UNPUBLISHED',
      ])
      .meta({ description: 'The type of activity performed.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'The uri the activity relates to.' }).exactOptional(),
  })
  .meta({ description: 'An idea activity entry.' })

export type GoogleSearchIdeahubV1alphaIdeaActivity = z.infer<
  typeof GoogleSearchIdeahubV1alphaIdeaActivitySchema
>

export const GoogleSearchIdeahubV1alphaIdeaStateSchema = z
  .object({
    dismissed: z.boolean().meta({ description: 'Whether the idea is dismissed.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Unique identifier for the idea state. Format: platforms/{platform}/properties/{property}/ideaStates/{idea_state}',
      })
      .exactOptional(),
    saved: z.boolean().meta({ description: 'Whether the idea is saved.' }).exactOptional(),
  })
  .meta({ description: 'Represents idea state specific to a web property.' })

export type GoogleSearchIdeahubV1alphaIdeaState = z.infer<
  typeof GoogleSearchIdeahubV1alphaIdeaStateSchema
>

export const GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema = z
  .object({
    availableLocales: z
      .array(GoogleSearchIdeahubV1alphaAvailableLocaleSchema)
      .meta({ description: 'Locales for which ideas are available for the given Creator.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response for whether ideas are available for a given web property on a platform, for the currently logged-in user.',
  })

export type GoogleSearchIdeahubV1alphaListAvailableLocalesResponse = z.infer<
  typeof GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema
>

export const GoogleSearchIdeahubV1alphaListIdeasResponseSchema = z.object({
  ideas: z
    .array(GoogleSearchIdeahubV1alphaIdeaSchema)
    .meta({ description: 'Results for the ListIdeasRequest.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Used to fetch the next page in a subsequent request.' })
    .exactOptional(),
})

export type GoogleSearchIdeahubV1alphaListIdeasResponse = z.infer<
  typeof GoogleSearchIdeahubV1alphaListIdeasResponseSchema
>

export const GoogleSearchIdeahubV1alphaTopicStateSchema = z
  .object({
    dismissed: z.boolean().meta({ description: 'Whether the topic is dismissed.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Unique identifier for the topic state. Format: platforms/{platform}/properties/{property}/topicStates/{topic_state}',
      })
      .exactOptional(),
    saved: z.boolean().meta({ description: 'Whether the topic is saved.' }).exactOptional(),
  })
  .meta({ description: 'Represents topic state specific to a web property.' })

export type GoogleSearchIdeahubV1alphaTopicState = z.infer<
  typeof GoogleSearchIdeahubV1alphaTopicStateSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV1alphaIdeasHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    parent: z.string().exactOptional(),
  }),
  response: GoogleSearchIdeahubV1alphaListIdeasResponseSchema,
})

export const patchV1alphaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleSearchIdeahubV1alphaTopicStateSchema,
  response: GoogleSearchIdeahubV1alphaTopicStateSchema,
})

export const postV1alphaParentIdeaActivitiesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleSearchIdeahubV1alphaIdeaActivitySchema,
  response: GoogleSearchIdeahubV1alphaIdeaActivitySchema,
})

export const getV1alphaParentIdeasHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleSearchIdeahubV1alphaListIdeasResponseSchema,
})

export const getV1alphaParentLocalesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema,
})
