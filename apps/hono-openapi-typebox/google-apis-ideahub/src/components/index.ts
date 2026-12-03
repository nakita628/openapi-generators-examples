import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
  {
    ref: 'GoogleSearchIdeahubV1alphaAvailableLocale',
    description: 'Represents locales that are available for a web property.',
  },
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
    ref: 'GoogleSearchIdeahubV1alphaTopic',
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
  {
    ref: 'GoogleSearchIdeahubV1alphaIdea',
    description: 'A single Idea that we want to show the end user.',
  },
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
  { ref: 'GoogleSearchIdeahubV1alphaIdeaActivity', description: 'An idea activity entry.' },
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
  {
    ref: 'GoogleSearchIdeahubV1alphaIdeaState',
    description: 'Represents idea state specific to a web property.',
  },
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
    ref: 'GoogleSearchIdeahubV1alphaListAvailableLocalesResponse',
    description:
      'Response for whether ideas are available for a given web property on a platform, for the currently logged-in user.',
  },
)

export type GoogleSearchIdeahubV1alphaListAvailableLocalesResponse = Static<
  typeof GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema
>

export const GoogleSearchIdeahubV1alphaListIdeasResponseSchema = Type.Object(
  {
    ideas: Type.Optional(
      Type.Array(GoogleSearchIdeahubV1alphaIdeaSchema, {
        description: 'Results for the ListIdeasRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Used to fetch the next page in a subsequent request.' }),
    ),
  },
  { ref: 'GoogleSearchIdeahubV1alphaListIdeasResponse' },
)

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
  {
    ref: 'GoogleSearchIdeahubV1alphaTopicState',
    description: 'Represents topic state specific to a web property.',
  },
)

export type GoogleSearchIdeahubV1alphaTopicState = Static<
  typeof GoogleSearchIdeahubV1alphaTopicStateSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
