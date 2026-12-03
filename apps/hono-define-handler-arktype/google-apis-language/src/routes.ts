import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DocumentSchema = type({
  'content?': type('string').describe(
    'The content of the input in string format. Cloud audit logging exempt since it is based on user data.',
  ),
  'gcsContentUri?': type('string').describe(
    'The Google Cloud Storage URI where the file content is located. This URI must be of the form: gs://bucket_name/object_name. For more details, see https://cloud.google.com/storage/docs/reference-uris. NOTE: Cloud Storage object versioning is not supported.',
  ),
  'language?': type('string').describe(
    'The language of the document (if not specified, the language is automatically detected). Both ISO and BCP-47 language codes are accepted. [Language Support](https://cloud.google.com/natural-language/docs/languages) lists currently supported languages for each API method. If the language (either specified by the caller or automatically detected) is not supported by the called API method, an `INVALID_ARGUMENT` error is returned.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'PLAIN_TEXT' | 'HTML'").describe(
    'Required. If the type is not set or is `TYPE_UNSPECIFIED`, returns an `INVALID_ARGUMENT` error.',
  ),
}).describe('Represents the input to API methods.')

export type Document = typeof DocumentSchema.infer

export const AnalyzeEntitiesRequestSchema = type({
  'document?': DocumentSchema.describe('Input document.'),
  'encodingType?': type("'NONE' | 'UTF8' | 'UTF16' | 'UTF32'").describe(
    'The encoding type used by the API to calculate offsets.',
  ),
}).describe('The entity analysis request message.')

export type AnalyzeEntitiesRequest = typeof AnalyzeEntitiesRequestSchema.infer

export const TextSpanSchema = type({
  'beginOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The API calculates the beginning offset of the content in the original document according to the EncodingType specified in the API request.',
  ),
  'content?': type('string').describe('The content of the output text.'),
}).describe('Represents an output piece of text.')

export type TextSpan = typeof TextSpanSchema.infer

export const EntityMentionSchema = type({
  'text?': TextSpanSchema.describe('The mention text.'),
  'type?': type("'TYPE_UNKNOWN' | 'PROPER' | 'COMMON'").describe('The type of the entity mention.'),
}).describe(
  'Represents a mention for an entity in the text. Currently, proper noun mentions are supported.',
)

export type EntityMention = typeof EntityMentionSchema.infer

export const EntitySchema = type({
  'mentions?': type(EntityMentionSchema)
    .array()
    .describe(
      'The mentions of this entity in the input document. The API currently supports proper noun mentions.',
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata associated with the entity. Currently, Wikipedia URLs and Knowledge Graph MIDs are provided, if available. The associated keys are "wikipedia_url" and "mid", respectively.',
  ),
  'name?': type('string').describe('The representative name for the entity.'),
  'salience?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
    ),
  'type?': type(
    "'UNKNOWN' | 'PERSON' | 'LOCATION' | 'ORGANIZATION' | 'EVENT' | 'WORK_OF_ART' | 'CONSUMER_GOOD' | 'OTHER'",
  ).describe('The entity type.'),
}).describe(
  'Represents a phrase in the text that is a known entity, such as a person, an organization, or location. The API associates information, such as salience and mentions, with entities.',
)

export type Entity = typeof EntitySchema.infer

export const AnalyzeEntitiesResponseSchema = type({
  'entities?': type(EntitySchema)
    .array()
    .describe('The recognized entities in the input document.'),
  'language?': type('string').describe(
    'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
  ),
}).describe('The entity analysis response message.')

export type AnalyzeEntitiesResponse = typeof AnalyzeEntitiesResponseSchema.infer

export const AnalyzeSentimentRequestSchema = type({
  'document?': DocumentSchema.describe('Input document.'),
  'encodingType?': type("'NONE' | 'UTF8' | 'UTF16' | 'UTF32'").describe(
    'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
  ),
}).describe('The sentiment analysis request message.')

export type AnalyzeSentimentRequest = typeof AnalyzeSentimentRequestSchema.infer

export const SentimentSchema = type({
  'magnitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment regardless of score (positive or negative).',
    ),
  'polarity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'DEPRECATED FIELD - This field is being deprecated in favor of score. Please refer to our documentation at https://cloud.google.com/natural-language/docs for more information.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).'),
}).describe('Represents the feeling associated with the entire text or entities in the text.')

export type Sentiment = typeof SentimentSchema.infer

export const SentenceSchema = type({
  'sentiment?': SentimentSchema.describe(
    'For calls to AnalyzeSentiment or if AnnotateTextRequest.Features.extract_document_sentiment is set to true, this field will contain the sentiment for the sentence.',
  ),
  'text?': TextSpanSchema.describe('The sentence text.'),
}).describe('Represents a sentence in the input document.')

export type Sentence = typeof SentenceSchema.infer

export const AnalyzeSentimentResponseSchema = type({
  'documentSentiment?': SentimentSchema.describe('The overall sentiment of the input document.'),
  'language?': type('string').describe(
    'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
  ),
  'sentences?': type(SentenceSchema)
    .array()
    .describe('The sentiment for all the sentences in the document.'),
}).describe('The sentiment analysis response message.')

export type AnalyzeSentimentResponse = typeof AnalyzeSentimentResponseSchema.infer

export const AnalyzeSyntaxRequestSchema = type({
  'document?': DocumentSchema.describe('Input document.'),
  'encodingType?': type("'NONE' | 'UTF8' | 'UTF16' | 'UTF32'").describe(
    'The encoding type used by the API to calculate offsets.',
  ),
}).describe('The syntax analysis request message.')

export type AnalyzeSyntaxRequest = typeof AnalyzeSyntaxRequestSchema.infer

export const DependencyEdgeSchema = type({
  'headTokenIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Represents the head of this token in the dependency tree. This is the index of the token which has an arc going to this token. The index is the position of the token in the array of tokens returned by the API method. If this token is a root token, then the `head_token_index` is its own index.',
  ),
  'label?': type
    .enumerated(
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
    )
    .describe('The parse label for the token.'),
}).describe('Represents dependency parse tree information for a token.')

export type DependencyEdge = typeof DependencyEdgeSchema.infer

export const PartOfSpeechSchema = type({
  'aspect?': type("'ASPECT_UNKNOWN' | 'PERFECTIVE' | 'IMPERFECTIVE' | 'PROGRESSIVE'").describe(
    'The grammatical aspect.',
  ),
  'case?': type(
    "'CASE_UNKNOWN' | 'ACCUSATIVE' | 'ADVERBIAL' | 'COMPLEMENTIVE' | 'DATIVE' | 'GENITIVE' | 'INSTRUMENTAL' | 'LOCATIVE' | 'NOMINATIVE' | 'OBLIQUE' | 'PARTITIVE' | 'PREPOSITIONAL' | 'REFLEXIVE_CASE' | 'RELATIVE_CASE' | 'VOCATIVE'",
  ).describe('The grammatical case.'),
  'form?': type(
    "'FORM_UNKNOWN' | 'ADNOMIAL' | 'AUXILIARY' | 'COMPLEMENTIZER' | 'FINAL_ENDING' | 'GERUND' | 'REALIS' | 'IRREALIS' | 'SHORT' | 'LONG' | 'ORDER' | 'SPECIFIC'",
  ).describe('The grammatical form.'),
  'gender?': type("'GENDER_UNKNOWN' | 'FEMININE' | 'MASCULINE' | 'NEUTER'").describe(
    'The grammatical gender.',
  ),
  'mood?': type(
    "'MOOD_UNKNOWN' | 'CONDITIONAL_MOOD' | 'IMPERATIVE' | 'INDICATIVE' | 'INTERROGATIVE' | 'JUSSIVE' | 'SUBJUNCTIVE'",
  ).describe('The grammatical mood.'),
  'number?': type("'NUMBER_UNKNOWN' | 'SINGULAR' | 'PLURAL' | 'DUAL'").describe(
    'The grammatical number.',
  ),
  'person?': type("'PERSON_UNKNOWN' | 'FIRST' | 'SECOND' | 'THIRD' | 'REFLEXIVE_PERSON'").describe(
    'The grammatical person.',
  ),
  'proper?': type("'PROPER_UNKNOWN' | 'PROPER' | 'NOT_PROPER'").describe(
    'The grammatical properness.',
  ),
  'reciprocity?': type("'RECIPROCITY_UNKNOWN' | 'RECIPROCAL' | 'NON_RECIPROCAL'").describe(
    'The grammatical reciprocity.',
  ),
  'tag?': type(
    "'UNKNOWN' | 'ADJ' | 'ADP' | 'ADV' | 'CONJ' | 'DET' | 'NOUN' | 'NUM' | 'PRON' | 'PRT' | 'PUNCT' | 'VERB' | 'X' | 'AFFIX'",
  ).describe('The part of speech tag.'),
  'tense?': type(
    "'TENSE_UNKNOWN' | 'CONDITIONAL_TENSE' | 'FUTURE' | 'PAST' | 'PRESENT' | 'IMPERFECT' | 'PLUPERFECT'",
  ).describe('The grammatical tense.'),
  'voice?': type("'VOICE_UNKNOWN' | 'ACTIVE' | 'CAUSATIVE' | 'PASSIVE'").describe(
    'The grammatical voice.',
  ),
}).describe('Represents part of speech information for a token.')

export type PartOfSpeech = typeof PartOfSpeechSchema.infer

export const TokenSchema = type({
  'dependencyEdge?': DependencyEdgeSchema.describe('Dependency tree parse for this token.'),
  'lemma?': type('string').describe(
    '[Lemma](https://en.wikipedia.org/wiki/Lemma_%28morphology%29) of the token.',
  ),
  'partOfSpeech?': PartOfSpeechSchema.describe('Parts of speech tag for this token.'),
  'text?': TextSpanSchema.describe('The token text.'),
}).describe('Represents the smallest syntactic building block of the text.')

export type Token = typeof TokenSchema.infer

export const AnalyzeSyntaxResponseSchema = type({
  'language?': type('string').describe(
    'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
  ),
  'sentences?': type(SentenceSchema).array().describe('Sentences in the input document.'),
  'tokens?': type(TokenSchema)
    .array()
    .describe('Tokens, along with their syntactic information, in the input document.'),
}).describe('The syntax analysis response message.')

export type AnalyzeSyntaxResponse = typeof AnalyzeSyntaxResponseSchema.infer

export const FeaturesSchema = type({
  'extractDocumentSentiment?': type('boolean').describe('Extract document-level sentiment.'),
  'extractEntities?': type('boolean').describe('Extract entities.'),
  'extractSyntax?': type('boolean').describe('Extract syntax information.'),
}).describe(
  'All available features for sentiment, syntax, and semantic analysis. Setting each one to true will enable that specific analysis for the input.',
)

export type Features = typeof FeaturesSchema.infer

export const AnnotateTextRequestSchema = type({
  'document?': DocumentSchema.describe('Input document.'),
  'encodingType?': type("'NONE' | 'UTF8' | 'UTF16' | 'UTF32'").describe(
    'The encoding type used by the API to calculate offsets.',
  ),
  'features?': FeaturesSchema.describe('The enabled features.'),
}).describe(
  'The request message for the text annotation API, which can perform multiple analysis types (sentiment, entities, and syntax) in one call.',
)

export type AnnotateTextRequest = typeof AnnotateTextRequestSchema.infer

export const AnnotateTextResponseSchema = type({
  'documentSentiment?': SentimentSchema.describe(
    'The overall sentiment for the document. Populated if the user enables AnnotateTextRequest.Features.extract_document_sentiment.',
  ),
  'entities?': type(EntitySchema)
    .array()
    .describe(
      'Entities, along with their semantic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_entities.',
    ),
  'language?': type('string').describe(
    'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
  ),
  'sentences?': type(SentenceSchema)
    .array()
    .describe(
      'Sentences in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
    ),
  'tokens?': type(TokenSchema)
    .array()
    .describe(
      'Tokens, along with their syntactic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
    ),
}).describe('The text annotations response message.')

export type AnnotateTextResponse = typeof AnnotateTextResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyzeEntitiesRequestSchema['~standard'] },
  response: { '~standard': AnalyzeEntitiesResponseSchema['~standard'] },
})

export const postV1beta1DocumentsAnalyzeSentimentHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyzeSentimentRequestSchema['~standard'] },
  response: { '~standard': AnalyzeSentimentResponseSchema['~standard'] },
})

export const postV1beta1DocumentsAnalyzeSyntaxHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyzeSyntaxRequestSchema['~standard'] },
  response: { '~standard': AnalyzeSyntaxResponseSchema['~standard'] },
})

export const postV1beta1DocumentsAnnotateTextHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnnotateTextRequestSchema['~standard'] },
  response: { '~standard': AnnotateTextResponseSchema['~standard'] },
})
