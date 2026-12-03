import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const DocumentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content of the input in string format. Cloud audit logging exempt since it is based on user data.',
    }),
  ),
  gcsContentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Cloud Storage URI where the file content is located. This URI must be of the form: gs://bucket_name/object_name. For more details, see https://cloud.google.com/storage/docs/reference-uris. NOTE: Cloud Storage object versioning is not supported.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language of the document (if not specified, the language is automatically detected). Both ISO and BCP-47 language codes are accepted. [Language Support](https://cloud.google.com/natural-language/docs/languages) lists currently supported languages for each API method. If the language (either specified by the caller or automatically detected) is not supported by the called API method, an `INVALID_ARGUMENT` error is returned.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'PLAIN_TEXT', 'HTML']).annotate({
      description:
        'Required. If the type is not set or is `TYPE_UNSPECIFIED`, returns an `INVALID_ARGUMENT` error.',
    }),
  ),
}).annotate({ description: 'Represents the input to API methods.' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const AnalyzeEntitiesRequestSchema = Schema.Struct({
  document: Schema.optionalKey(DocumentSchema.annotate({ description: 'Input document.' })),
  encodingType: Schema.optionalKey(
    Schema.Literals(['NONE', 'UTF8', 'UTF16', 'UTF32']).annotate({
      description: 'The encoding type used by the API to calculate offsets.',
    }),
  ),
}).annotate({ description: 'The entity analysis request message.' })

export type AnalyzeEntitiesRequest = Schema.Schema.Type<typeof AnalyzeEntitiesRequestSchema>

export const TextSpanSchema = Schema.Struct({
  beginOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The API calculates the beginning offset of the content in the original document according to the EncodingType specified in the API request.',
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of the output text.' }),
  ),
}).annotate({ description: 'Represents an output piece of text.' })

export type TextSpan = Schema.Schema.Type<typeof TextSpanSchema>

export const EntityMentionSchema = Schema.Struct({
  text: Schema.optionalKey(TextSpanSchema.annotate({ description: 'The mention text.' })),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNKNOWN', 'PROPER', 'COMMON']).annotate({
      description: 'The type of the entity mention.',
    }),
  ),
}).annotate({
  description:
    'Represents a mention for an entity in the text. Currently, proper noun mentions are supported.',
})

export type EntityMention = Schema.Schema.Type<typeof EntityMentionSchema>

export const EntitySchema = Schema.Struct({
  mentions: Schema.optionalKey(
    Schema.Array(EntityMentionSchema).annotate({
      description:
        'The mentions of this entity in the input document. The API currently supports proper noun mentions.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Metadata associated with the entity. Currently, Wikipedia URLs and Knowledge Graph MIDs are provided, if available. The associated keys are "wikipedia_url" and "mid", respectively.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The representative name for the entity.' }),
  ),
  salience: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'PERSON',
      'LOCATION',
      'ORGANIZATION',
      'EVENT',
      'WORK_OF_ART',
      'CONSUMER_GOOD',
      'OTHER',
    ]).annotate({ description: 'The entity type.' }),
  ),
}).annotate({
  description:
    'Represents a phrase in the text that is a known entity, such as a person, an organization, or location. The API associates information, such as salience and mentions, with entities.',
})

export type Entity = Schema.Schema.Type<typeof EntitySchema>

export const AnalyzeEntitiesResponseSchema = Schema.Struct({
  entities: Schema.optionalKey(
    Schema.Array(EntitySchema).annotate({
      description: 'The recognized entities in the input document.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
    }),
  ),
}).annotate({ description: 'The entity analysis response message.' })

export type AnalyzeEntitiesResponse = Schema.Schema.Type<typeof AnalyzeEntitiesResponseSchema>

export const AnalyzeSentimentRequestSchema = Schema.Struct({
  document: Schema.optionalKey(DocumentSchema.annotate({ description: 'Input document.' })),
  encodingType: Schema.optionalKey(
    Schema.Literals(['NONE', 'UTF8', 'UTF16', 'UTF32']).annotate({
      description:
        'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
    }),
  ),
}).annotate({ description: 'The sentiment analysis request message.' })

export type AnalyzeSentimentRequest = Schema.Schema.Type<typeof AnalyzeSentimentRequestSchema>

export const SentimentSchema = Schema.Struct({
  magnitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment regardless of score (positive or negative).',
    }),
  ),
  polarity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'DEPRECATED FIELD - This field is being deprecated in favor of score. Please refer to our documentation at https://cloud.google.com/natural-language/docs for more information.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
    }),
  ),
}).annotate({
  description: 'Represents the feeling associated with the entire text or entities in the text.',
})

export type Sentiment = Schema.Schema.Type<typeof SentimentSchema>

export const SentenceSchema = Schema.Struct({
  sentiment: Schema.optionalKey(
    SentimentSchema.annotate({
      description:
        'For calls to AnalyzeSentiment or if AnnotateTextRequest.Features.extract_document_sentiment is set to true, this field will contain the sentiment for the sentence.',
    }),
  ),
  text: Schema.optionalKey(TextSpanSchema.annotate({ description: 'The sentence text.' })),
}).annotate({ description: 'Represents a sentence in the input document.' })

export type Sentence = Schema.Schema.Type<typeof SentenceSchema>

export const AnalyzeSentimentResponseSchema = Schema.Struct({
  documentSentiment: Schema.optionalKey(
    SentimentSchema.annotate({ description: 'The overall sentiment of the input document.' }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
    }),
  ),
  sentences: Schema.optionalKey(
    Schema.Array(SentenceSchema).annotate({
      description: 'The sentiment for all the sentences in the document.',
    }),
  ),
}).annotate({ description: 'The sentiment analysis response message.' })

export type AnalyzeSentimentResponse = Schema.Schema.Type<typeof AnalyzeSentimentResponseSchema>

export const AnalyzeSyntaxRequestSchema = Schema.Struct({
  document: Schema.optionalKey(DocumentSchema.annotate({ description: 'Input document.' })),
  encodingType: Schema.optionalKey(
    Schema.Literals(['NONE', 'UTF8', 'UTF16', 'UTF32']).annotate({
      description: 'The encoding type used by the API to calculate offsets.',
    }),
  ),
}).annotate({ description: 'The syntax analysis request message.' })

export type AnalyzeSyntaxRequest = Schema.Schema.Type<typeof AnalyzeSyntaxRequestSchema>

export const DependencyEdgeSchema = Schema.Struct({
  headTokenIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Represents the head of this token in the dependency tree. This is the index of the token which has an arc going to this token. The index is the position of the token in the array of tokens returned by the API method. If this token is a root token, then the `head_token_index` is its own index.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'ABBREV',
      'ACOMP',
      'ADVCL',
      'ADVMOD',
      'AMOD',
      'APPOS',
      'ATTR',
      'AUX',
      'AUXPASS',
      'CC',
      'CCOMP',
      'CONJ',
      'CSUBJ',
      'CSUBJPASS',
      'DEP',
      'DET',
      'DISCOURSE',
      'DOBJ',
      'EXPL',
      'GOESWITH',
      'IOBJ',
      'MARK',
      'MWE',
      'MWV',
      'NEG',
      'NN',
      'NPADVMOD',
      'NSUBJ',
      'NSUBJPASS',
      'NUM',
      'NUMBER',
      'P',
      'PARATAXIS',
      'PARTMOD',
      'PCOMP',
      'POBJ',
      'POSS',
      'POSTNEG',
      'PRECOMP',
      'PRECONJ',
      'PREDET',
      'PREF',
      'PREP',
      'PRONL',
      'PRT',
      'PS',
      'QUANTMOD',
      'RCMOD',
      'RCMODREL',
      'RDROP',
      'REF',
      'REMNANT',
      'REPARANDUM',
      'ROOT',
      'SNUM',
      'SUFF',
      'TMOD',
      'TOPIC',
      'VMOD',
      'VOCATIVE',
      'XCOMP',
      'SUFFIX',
      'TITLE',
      'ADVPHMOD',
      'AUXCAUS',
      'AUXVV',
      'DTMOD',
      'FOREIGN',
      'KW',
      'LIST',
      'NOMC',
      'NOMCSUBJ',
      'NOMCSUBJPASS',
      'NUMC',
      'COP',
      'DISLOCATED',
      'ASP',
      'GMOD',
      'GOBJ',
      'INFMOD',
      'MES',
      'NCOMP',
    ]).annotate({ description: 'The parse label for the token.' }),
  ),
}).annotate({ description: 'Represents dependency parse tree information for a token.' })

export type DependencyEdge = Schema.Schema.Type<typeof DependencyEdgeSchema>

export const PartOfSpeechSchema = Schema.Struct({
  aspect: Schema.optionalKey(
    Schema.Literals(['ASPECT_UNKNOWN', 'PERFECTIVE', 'IMPERFECTIVE', 'PROGRESSIVE']).annotate({
      description: 'The grammatical aspect.',
    }),
  ),
  case: Schema.optionalKey(
    Schema.Literals([
      'CASE_UNKNOWN',
      'ACCUSATIVE',
      'ADVERBIAL',
      'COMPLEMENTIVE',
      'DATIVE',
      'GENITIVE',
      'INSTRUMENTAL',
      'LOCATIVE',
      'NOMINATIVE',
      'OBLIQUE',
      'PARTITIVE',
      'PREPOSITIONAL',
      'REFLEXIVE_CASE',
      'RELATIVE_CASE',
      'VOCATIVE',
    ]).annotate({ description: 'The grammatical case.' }),
  ),
  form: Schema.optionalKey(
    Schema.Literals([
      'FORM_UNKNOWN',
      'ADNOMIAL',
      'AUXILIARY',
      'COMPLEMENTIZER',
      'FINAL_ENDING',
      'GERUND',
      'REALIS',
      'IRREALIS',
      'SHORT',
      'LONG',
      'ORDER',
      'SPECIFIC',
    ]).annotate({ description: 'The grammatical form.' }),
  ),
  gender: Schema.optionalKey(
    Schema.Literals(['GENDER_UNKNOWN', 'FEMININE', 'MASCULINE', 'NEUTER']).annotate({
      description: 'The grammatical gender.',
    }),
  ),
  mood: Schema.optionalKey(
    Schema.Literals([
      'MOOD_UNKNOWN',
      'CONDITIONAL_MOOD',
      'IMPERATIVE',
      'INDICATIVE',
      'INTERROGATIVE',
      'JUSSIVE',
      'SUBJUNCTIVE',
    ]).annotate({ description: 'The grammatical mood.' }),
  ),
  number: Schema.optionalKey(
    Schema.Literals(['NUMBER_UNKNOWN', 'SINGULAR', 'PLURAL', 'DUAL']).annotate({
      description: 'The grammatical number.',
    }),
  ),
  person: Schema.optionalKey(
    Schema.Literals(['PERSON_UNKNOWN', 'FIRST', 'SECOND', 'THIRD', 'REFLEXIVE_PERSON']).annotate({
      description: 'The grammatical person.',
    }),
  ),
  proper: Schema.optionalKey(
    Schema.Literals(['PROPER_UNKNOWN', 'PROPER', 'NOT_PROPER']).annotate({
      description: 'The grammatical properness.',
    }),
  ),
  reciprocity: Schema.optionalKey(
    Schema.Literals(['RECIPROCITY_UNKNOWN', 'RECIPROCAL', 'NON_RECIPROCAL']).annotate({
      description: 'The grammatical reciprocity.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'ADJ',
      'ADP',
      'ADV',
      'CONJ',
      'DET',
      'NOUN',
      'NUM',
      'PRON',
      'PRT',
      'PUNCT',
      'VERB',
      'X',
      'AFFIX',
    ]).annotate({ description: 'The part of speech tag.' }),
  ),
  tense: Schema.optionalKey(
    Schema.Literals([
      'TENSE_UNKNOWN',
      'CONDITIONAL_TENSE',
      'FUTURE',
      'PAST',
      'PRESENT',
      'IMPERFECT',
      'PLUPERFECT',
    ]).annotate({ description: 'The grammatical tense.' }),
  ),
  voice: Schema.optionalKey(
    Schema.Literals(['VOICE_UNKNOWN', 'ACTIVE', 'CAUSATIVE', 'PASSIVE']).annotate({
      description: 'The grammatical voice.',
    }),
  ),
}).annotate({ description: 'Represents part of speech information for a token.' })

export type PartOfSpeech = Schema.Schema.Type<typeof PartOfSpeechSchema>

export const TokenSchema = Schema.Struct({
  dependencyEdge: Schema.optionalKey(
    DependencyEdgeSchema.annotate({ description: 'Dependency tree parse for this token.' }),
  ),
  lemma: Schema.optionalKey(
    Schema.String.annotate({
      description: '[Lemma](https://en.wikipedia.org/wiki/Lemma_%28morphology%29) of the token.',
    }),
  ),
  partOfSpeech: Schema.optionalKey(
    PartOfSpeechSchema.annotate({ description: 'Parts of speech tag for this token.' }),
  ),
  text: Schema.optionalKey(TextSpanSchema.annotate({ description: 'The token text.' })),
}).annotate({ description: 'Represents the smallest syntactic building block of the text.' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const AnalyzeSyntaxResponseSchema = Schema.Struct({
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
    }),
  ),
  sentences: Schema.optionalKey(
    Schema.Array(SentenceSchema).annotate({ description: 'Sentences in the input document.' }),
  ),
  tokens: Schema.optionalKey(
    Schema.Array(TokenSchema).annotate({
      description: 'Tokens, along with their syntactic information, in the input document.',
    }),
  ),
}).annotate({ description: 'The syntax analysis response message.' })

export type AnalyzeSyntaxResponse = Schema.Schema.Type<typeof AnalyzeSyntaxResponseSchema>

export const FeaturesSchema = Schema.Struct({
  extractDocumentSentiment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Extract document-level sentiment.' }),
  ),
  extractEntities: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Extract entities.' }),
  ),
  extractSyntax: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Extract syntax information.' }),
  ),
}).annotate({
  description:
    'All available features for sentiment, syntax, and semantic analysis. Setting each one to true will enable that specific analysis for the input.',
})

export type Features = Schema.Schema.Type<typeof FeaturesSchema>

export const AnnotateTextRequestSchema = Schema.Struct({
  document: Schema.optionalKey(DocumentSchema.annotate({ description: 'Input document.' })),
  encodingType: Schema.optionalKey(
    Schema.Literals(['NONE', 'UTF8', 'UTF16', 'UTF32']).annotate({
      description: 'The encoding type used by the API to calculate offsets.',
    }),
  ),
  features: Schema.optionalKey(FeaturesSchema.annotate({ description: 'The enabled features.' })),
}).annotate({
  description:
    'The request message for the text annotation API, which can perform multiple analysis types (sentiment, entities, and syntax) in one call.',
})

export type AnnotateTextRequest = Schema.Schema.Type<typeof AnnotateTextRequestSchema>

export const AnnotateTextResponseSchema = Schema.Struct({
  documentSentiment: Schema.optionalKey(
    SentimentSchema.annotate({
      description:
        'The overall sentiment for the document. Populated if the user enables AnnotateTextRequest.Features.extract_document_sentiment.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(EntitySchema).annotate({
      description:
        'Entities, along with their semantic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_entities.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
    }),
  ),
  sentences: Schema.optionalKey(
    Schema.Array(SentenceSchema).annotate({
      description:
        'Sentences in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
    }),
  ),
  tokens: Schema.optionalKey(
    Schema.Array(TokenSchema).annotate({
      description:
        'Tokens, along with their syntactic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
    }),
  ),
}).annotate({ description: 'The text annotations response message.' })

export type AnnotateTextResponse = Schema.Schema.Type<typeof AnnotateTextResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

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

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-language':
          'Apply machine learning models to reveal the structure and meaning of text',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-language':
          'Apply machine learning models to reveal the structure and meaning of text',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1beta1DocumentsAnalyzeEntitiesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(AnalyzeEntitiesRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyzeEntitiesResponseSchema),
})

export const postV1beta1DocumentsAnalyzeSentimentHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(AnalyzeSentimentRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyzeSentimentResponseSchema),
})

export const postV1beta1DocumentsAnalyzeSyntaxHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(AnalyzeSyntaxRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyzeSyntaxResponseSchema),
})

export const postV1beta1DocumentsAnnotateTextHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(AnnotateTextRequestSchema),
  response: Schema.toStandardSchemaV1(AnnotateTextResponseSchema),
})
