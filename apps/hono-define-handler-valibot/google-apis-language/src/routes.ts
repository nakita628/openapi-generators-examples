import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DocumentSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description(
          'The content of the input in string format. Cloud audit logging exempt since it is based on user data.',
        ),
      ),
      gcsContentUri: v.pipe(
        v.string(),
        v.description(
          'The Google Cloud Storage URI where the file content is located. This URI must be of the form: gs://bucket_name/object_name. For more details, see https://cloud.google.com/storage/docs/reference-uris. NOTE: Cloud Storage object versioning is not supported.',
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The language of the document (if not specified, the language is automatically detected). Both ISO and BCP-47 language codes are accepted. [Language Support](https://cloud.google.com/natural-language/docs/languages) lists currently supported languages for each API method. If the language (either specified by the caller or automatically detected) is not supported by the called API method, an `INVALID_ARGUMENT` error is returned.',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'PLAIN_TEXT', 'HTML']),
        v.description(
          'Required. If the type is not set or is `TYPE_UNSPECIFIED`, returns an `INVALID_ARGUMENT` error.',
        ),
      ),
    }),
  ),
  v.description('Represents the input to API methods.'),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const AnalyzeEntitiesRequestSchema = v.pipe(
  v.partial(
    v.object({
      document: v.pipe(DocumentSchema, v.description('Input document.')),
      encodingType: v.pipe(
        v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
        v.description('The encoding type used by the API to calculate offsets.'),
      ),
    }),
  ),
  v.description('The entity analysis request message.'),
)

export type AnalyzeEntitiesRequest = v.InferOutput<typeof AnalyzeEntitiesRequestSchema>

export const TextSpanSchema = v.pipe(
  v.partial(
    v.object({
      beginOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The API calculates the beginning offset of the content in the original document according to the EncodingType specified in the API request.',
        ),
      ),
      content: v.pipe(v.string(), v.description('The content of the output text.')),
    }),
  ),
  v.description('Represents an output piece of text.'),
)

export type TextSpan = v.InferOutput<typeof TextSpanSchema>

export const EntityMentionSchema = v.pipe(
  v.partial(
    v.object({
      text: v.pipe(TextSpanSchema, v.description('The mention text.')),
      type: v.pipe(
        v.picklist(['TYPE_UNKNOWN', 'PROPER', 'COMMON']),
        v.description('The type of the entity mention.'),
      ),
    }),
  ),
  v.description(
    'Represents a mention for an entity in the text. Currently, proper noun mentions are supported.',
  ),
)

export type EntityMention = v.InferOutput<typeof EntityMentionSchema>

export const EntitySchema = v.pipe(
  v.partial(
    v.object({
      mentions: v.pipe(
        v.array(EntityMentionSchema),
        v.description(
          'The mentions of this entity in the input document. The API currently supports proper noun mentions.',
        ),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Metadata associated with the entity. Currently, Wikipedia URLs and Knowledge Graph MIDs are provided, if available. The associated keys are "wikipedia_url" and "mid", respectively.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The representative name for the entity.')),
      salience: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'UNKNOWN',
          'PERSON',
          'LOCATION',
          'ORGANIZATION',
          'EVENT',
          'WORK_OF_ART',
          'CONSUMER_GOOD',
          'OTHER',
        ]),
        v.description('The entity type.'),
      ),
    }),
  ),
  v.description(
    'Represents a phrase in the text that is a known entity, such as a person, an organization, or location. The API associates information, such as salience and mentions, with entities.',
  ),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const AnalyzeEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      entities: v.pipe(
        v.array(EntitySchema),
        v.description('The recognized entities in the input document.'),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
        ),
      ),
    }),
  ),
  v.description('The entity analysis response message.'),
)

export type AnalyzeEntitiesResponse = v.InferOutput<typeof AnalyzeEntitiesResponseSchema>

export const AnalyzeSentimentRequestSchema = v.pipe(
  v.partial(
    v.object({
      document: v.pipe(DocumentSchema, v.description('Input document.')),
      encodingType: v.pipe(
        v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
        v.description(
          'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
        ),
      ),
    }),
  ),
  v.description('The sentiment analysis request message.'),
)

export type AnalyzeSentimentRequest = v.InferOutput<typeof AnalyzeSentimentRequestSchema>

export const SentimentSchema = v.pipe(
  v.partial(
    v.object({
      magnitude: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment regardless of score (positive or negative).',
        ),
      ),
      polarity: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'DEPRECATED FIELD - This field is being deprecated in favor of score. Please refer to our documentation at https://cloud.google.com/natural-language/docs for more information.',
        ),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
        ),
      ),
    }),
  ),
  v.description('Represents the feeling associated with the entire text or entities in the text.'),
)

export type Sentiment = v.InferOutput<typeof SentimentSchema>

export const SentenceSchema = v.pipe(
  v.partial(
    v.object({
      sentiment: v.pipe(
        SentimentSchema,
        v.description(
          'For calls to AnalyzeSentiment or if AnnotateTextRequest.Features.extract_document_sentiment is set to true, this field will contain the sentiment for the sentence.',
        ),
      ),
      text: v.pipe(TextSpanSchema, v.description('The sentence text.')),
    }),
  ),
  v.description('Represents a sentence in the input document.'),
)

export type Sentence = v.InferOutput<typeof SentenceSchema>

export const AnalyzeSentimentResponseSchema = v.pipe(
  v.partial(
    v.object({
      documentSentiment: v.pipe(
        SentimentSchema,
        v.description('The overall sentiment of the input document.'),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
        ),
      ),
      sentences: v.pipe(
        v.array(SentenceSchema),
        v.description('The sentiment for all the sentences in the document.'),
      ),
    }),
  ),
  v.description('The sentiment analysis response message.'),
)

export type AnalyzeSentimentResponse = v.InferOutput<typeof AnalyzeSentimentResponseSchema>

export const AnalyzeSyntaxRequestSchema = v.pipe(
  v.partial(
    v.object({
      document: v.pipe(DocumentSchema, v.description('Input document.')),
      encodingType: v.pipe(
        v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
        v.description('The encoding type used by the API to calculate offsets.'),
      ),
    }),
  ),
  v.description('The syntax analysis request message.'),
)

export type AnalyzeSyntaxRequest = v.InferOutput<typeof AnalyzeSyntaxRequestSchema>

export const DependencyEdgeSchema = v.pipe(
  v.partial(
    v.object({
      headTokenIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Represents the head of this token in the dependency tree. This is the index of the token which has an arc going to this token. The index is the position of the token in the array of tokens returned by the API method. If this token is a root token, then the `head_token_index` is its own index.',
        ),
      ),
      label: v.pipe(
        v.picklist([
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
        ]),
        v.description('The parse label for the token.'),
      ),
    }),
  ),
  v.description('Represents dependency parse tree information for a token.'),
)

export type DependencyEdge = v.InferOutput<typeof DependencyEdgeSchema>

export const PartOfSpeechSchema = v.pipe(
  v.partial(
    v.object({
      aspect: v.pipe(
        v.picklist(['ASPECT_UNKNOWN', 'PERFECTIVE', 'IMPERFECTIVE', 'PROGRESSIVE']),
        v.description('The grammatical aspect.'),
      ),
      case: v.pipe(
        v.picklist([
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
        ]),
        v.description('The grammatical case.'),
      ),
      form: v.pipe(
        v.picklist([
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
        ]),
        v.description('The grammatical form.'),
      ),
      gender: v.pipe(
        v.picklist(['GENDER_UNKNOWN', 'FEMININE', 'MASCULINE', 'NEUTER']),
        v.description('The grammatical gender.'),
      ),
      mood: v.pipe(
        v.picklist([
          'MOOD_UNKNOWN',
          'CONDITIONAL_MOOD',
          'IMPERATIVE',
          'INDICATIVE',
          'INTERROGATIVE',
          'JUSSIVE',
          'SUBJUNCTIVE',
        ]),
        v.description('The grammatical mood.'),
      ),
      number: v.pipe(
        v.picklist(['NUMBER_UNKNOWN', 'SINGULAR', 'PLURAL', 'DUAL']),
        v.description('The grammatical number.'),
      ),
      person: v.pipe(
        v.picklist(['PERSON_UNKNOWN', 'FIRST', 'SECOND', 'THIRD', 'REFLEXIVE_PERSON']),
        v.description('The grammatical person.'),
      ),
      proper: v.pipe(
        v.picklist(['PROPER_UNKNOWN', 'PROPER', 'NOT_PROPER']),
        v.description('The grammatical properness.'),
      ),
      reciprocity: v.pipe(
        v.picklist(['RECIPROCITY_UNKNOWN', 'RECIPROCAL', 'NON_RECIPROCAL']),
        v.description('The grammatical reciprocity.'),
      ),
      tag: v.pipe(
        v.picklist([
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
        ]),
        v.description('The part of speech tag.'),
      ),
      tense: v.pipe(
        v.picklist([
          'TENSE_UNKNOWN',
          'CONDITIONAL_TENSE',
          'FUTURE',
          'PAST',
          'PRESENT',
          'IMPERFECT',
          'PLUPERFECT',
        ]),
        v.description('The grammatical tense.'),
      ),
      voice: v.pipe(
        v.picklist(['VOICE_UNKNOWN', 'ACTIVE', 'CAUSATIVE', 'PASSIVE']),
        v.description('The grammatical voice.'),
      ),
    }),
  ),
  v.description('Represents part of speech information for a token.'),
)

export type PartOfSpeech = v.InferOutput<typeof PartOfSpeechSchema>

export const TokenSchema = v.pipe(
  v.partial(
    v.object({
      dependencyEdge: v.pipe(
        DependencyEdgeSchema,
        v.description('Dependency tree parse for this token.'),
      ),
      lemma: v.pipe(
        v.string(),
        v.description(
          '[Lemma](https://en.wikipedia.org/wiki/Lemma_%28morphology%29) of the token.',
        ),
      ),
      partOfSpeech: v.pipe(
        PartOfSpeechSchema,
        v.description('Parts of speech tag for this token.'),
      ),
      text: v.pipe(TextSpanSchema, v.description('The token text.')),
    }),
  ),
  v.description('Represents the smallest syntactic building block of the text.'),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const AnalyzeSyntaxResponseSchema = v.pipe(
  v.partial(
    v.object({
      language: v.pipe(
        v.string(),
        v.description(
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
        ),
      ),
      sentences: v.pipe(v.array(SentenceSchema), v.description('Sentences in the input document.')),
      tokens: v.pipe(
        v.array(TokenSchema),
        v.description('Tokens, along with their syntactic information, in the input document.'),
      ),
    }),
  ),
  v.description('The syntax analysis response message.'),
)

export type AnalyzeSyntaxResponse = v.InferOutput<typeof AnalyzeSyntaxResponseSchema>

export const FeaturesSchema = v.pipe(
  v.partial(
    v.object({
      extractDocumentSentiment: v.pipe(
        v.boolean(),
        v.description('Extract document-level sentiment.'),
      ),
      extractEntities: v.pipe(v.boolean(), v.description('Extract entities.')),
      extractSyntax: v.pipe(v.boolean(), v.description('Extract syntax information.')),
    }),
  ),
  v.description(
    'All available features for sentiment, syntax, and semantic analysis. Setting each one to true will enable that specific analysis for the input.',
  ),
)

export type Features = v.InferOutput<typeof FeaturesSchema>

export const AnnotateTextRequestSchema = v.pipe(
  v.partial(
    v.object({
      document: v.pipe(DocumentSchema, v.description('Input document.')),
      encodingType: v.pipe(
        v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
        v.description('The encoding type used by the API to calculate offsets.'),
      ),
      features: v.pipe(FeaturesSchema, v.description('The enabled features.')),
    }),
  ),
  v.description(
    'The request message for the text annotation API, which can perform multiple analysis types (sentiment, entities, and syntax) in one call.',
  ),
)

export type AnnotateTextRequest = v.InferOutput<typeof AnnotateTextRequestSchema>

export const AnnotateTextResponseSchema = v.pipe(
  v.partial(
    v.object({
      documentSentiment: v.pipe(
        SentimentSchema,
        v.description(
          'The overall sentiment for the document. Populated if the user enables AnnotateTextRequest.Features.extract_document_sentiment.',
        ),
      ),
      entities: v.pipe(
        v.array(EntitySchema),
        v.description(
          'Entities, along with their semantic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_entities.',
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
        ),
      ),
      sentences: v.pipe(
        v.array(SentenceSchema),
        v.description(
          'Sentences in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
        ),
      ),
      tokens: v.pipe(
        v.array(TokenSchema),
        v.description(
          'Tokens, along with their syntactic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
        ),
      ),
    }),
  ),
  v.description('The text annotations response message.'),
)

export type AnnotateTextResponse = v.InferOutput<typeof AnnotateTextResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AnalyzeEntitiesRequestSchema,
  response: AnalyzeEntitiesResponseSchema,
})

export const postV1beta1DocumentsAnalyzeSentimentHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AnalyzeSentimentRequestSchema,
  response: AnalyzeSentimentResponseSchema,
})

export const postV1beta1DocumentsAnalyzeSyntaxHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AnalyzeSyntaxRequestSchema,
  response: AnalyzeSyntaxResponseSchema,
})

export const postV1beta1DocumentsAnnotateTextHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AnnotateTextRequestSchema,
  response: AnnotateTextResponseSchema,
})
