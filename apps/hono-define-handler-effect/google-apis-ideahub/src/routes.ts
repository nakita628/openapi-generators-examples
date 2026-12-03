import { defineHandler } from 'hono/factory'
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
}).annotate({ description: 'Represents locales that are available for a web property.' })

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
}).annotate({
  description:
    'Represents a Topic umbrella for a list of questions that a Creator may want to respond to.',
})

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
}).annotate({ description: 'A single Idea that we want to show the end user.' })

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
}).annotate({ description: 'An idea activity entry.' })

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
}).annotate({ description: 'Represents idea state specific to a web property.' })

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
}).annotate({
  description:
    'Response for whether ideas are available for a given web property on a platform, for the currently logged-in user.',
})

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
})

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
}).annotate({ description: 'Represents topic state specific to a web property.' })

export type GoogleSearchIdeahubV1alphaTopicState = Schema.Schema.Type<
  typeof GoogleSearchIdeahubV1alphaTopicStateSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV1alphaIdeasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleSearchIdeahubV1alphaListIdeasResponseSchema),
})

export const patchV1alphaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleSearchIdeahubV1alphaTopicStateSchema),
  response: Schema.toStandardSchemaV1(GoogleSearchIdeahubV1alphaTopicStateSchema),
})

export const postV1alphaParentIdeaActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleSearchIdeahubV1alphaIdeaActivitySchema),
  response: Schema.toStandardSchemaV1(GoogleSearchIdeahubV1alphaIdeaActivitySchema),
})

export const getV1alphaParentIdeasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleSearchIdeahubV1alphaListIdeasResponseSchema),
})

export const getV1alphaParentLocalesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema),
})
