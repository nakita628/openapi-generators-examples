import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DocumentSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'The content of the input in string format. Cloud audit logging exempt since it is based on user data.',
      })
      .exactOptional(),
    gcsContentUri: z
      .string()
      .meta({
        description:
          'The Google Cloud Storage URI where the file content is located. This URI must be of the form: gs://bucket_name/object_name. For more details, see https://cloud.google.com/storage/docs/reference-uris. NOTE: Cloud Storage object versioning is not supported.',
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language of the document (if not specified, the language is automatically detected). Both ISO and BCP-47 language codes are accepted. [Language Support](https://cloud.google.com/natural-language/docs/languages) lists currently supported languages for each API method. If the language (either specified by the caller or automatically detected) is not supported by the called API method, an `INVALID_ARGUMENT` error is returned.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'PLAIN_TEXT', 'HTML'])
      .meta({
        description:
          'Required. If the type is not set or is `TYPE_UNSPECIFIED`, returns an `INVALID_ARGUMENT` error.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to API methods.' })

export type Document = z.infer<typeof DocumentSchema>

export const AnalyzeEntitiesRequestSchema = z
  .object({
    document: DocumentSchema.meta({ description: 'Input document.' }).exactOptional(),
    encodingType: z
      .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
      .meta({ description: 'The encoding type used by the API to calculate offsets.' })
      .exactOptional(),
  })
  .meta({ description: 'The entity analysis request message.' })

export type AnalyzeEntitiesRequest = z.infer<typeof AnalyzeEntitiesRequestSchema>

export const TextSpanSchema = z
  .object({
    beginOffset: z
      .int32()
      .meta({
        description:
          'The API calculates the beginning offset of the content in the original document according to the EncodingType specified in the API request.',
      })
      .exactOptional(),
    content: z.string().meta({ description: 'The content of the output text.' }).exactOptional(),
  })
  .meta({ description: 'Represents an output piece of text.' })

export type TextSpan = z.infer<typeof TextSpanSchema>

export const EntityMentionSchema = z
  .object({
    text: TextSpanSchema.meta({ description: 'The mention text.' }).exactOptional(),
    type: z
      .enum(['TYPE_UNKNOWN', 'PROPER', 'COMMON'])
      .meta({ description: 'The type of the entity mention.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a mention for an entity in the text. Currently, proper noun mentions are supported.',
  })

export type EntityMention = z.infer<typeof EntityMentionSchema>

export const EntitySchema = z
  .object({
    mentions: z
      .array(EntityMentionSchema)
      .meta({
        description:
          'The mentions of this entity in the input document. The API currently supports proper noun mentions.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata associated with the entity. Currently, Wikipedia URLs and Knowledge Graph MIDs are provided, if available. The associated keys are "wikipedia_url" and "mid", respectively.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The representative name for the entity.' })
      .exactOptional(),
    salience: z
      .float32()
      .meta({
        description:
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
      })
      .exactOptional(),
    type: z
      .enum([
        'UNKNOWN',
        'PERSON',
        'LOCATION',
        'ORGANIZATION',
        'EVENT',
        'WORK_OF_ART',
        'CONSUMER_GOOD',
        'OTHER',
      ])
      .meta({ description: 'The entity type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a phrase in the text that is a known entity, such as a person, an organization, or location. The API associates information, such as salience and mentions, with entities.',
  })

export type Entity = z.infer<typeof EntitySchema>

export const AnalyzeEntitiesResponseSchema = z
  .object({
    entities: z
      .array(EntitySchema)
      .meta({ description: 'The recognized entities in the input document.' })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The entity analysis response message.' })

export type AnalyzeEntitiesResponse = z.infer<typeof AnalyzeEntitiesResponseSchema>

export const AnalyzeSentimentRequestSchema = z
  .object({
    document: DocumentSchema.meta({ description: 'Input document.' }).exactOptional(),
    encodingType: z
      .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
      .meta({
        description:
          'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The sentiment analysis request message.' })

export type AnalyzeSentimentRequest = z.infer<typeof AnalyzeSentimentRequestSchema>

export const SentimentSchema = z
  .object({
    magnitude: z
      .float32()
      .meta({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment regardless of score (positive or negative).',
      })
      .exactOptional(),
    polarity: z
      .float32()
      .meta({
        description:
          'DEPRECATED FIELD - This field is being deprecated in favor of score. Please refer to our documentation at https://cloud.google.com/natural-language/docs for more information.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents the feeling associated with the entire text or entities in the text.',
  })

export type Sentiment = z.infer<typeof SentimentSchema>

export const SentenceSchema = z
  .object({
    sentiment: SentimentSchema.meta({
      description:
        'For calls to AnalyzeSentiment or if AnnotateTextRequest.Features.extract_document_sentiment is set to true, this field will contain the sentiment for the sentence.',
    }).exactOptional(),
    text: TextSpanSchema.meta({ description: 'The sentence text.' }).exactOptional(),
  })
  .meta({ description: 'Represents a sentence in the input document.' })

export type Sentence = z.infer<typeof SentenceSchema>

export const AnalyzeSentimentResponseSchema = z
  .object({
    documentSentiment: SentimentSchema.meta({
      description: 'The overall sentiment of the input document.',
    }).exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      })
      .exactOptional(),
    sentences: z
      .array(SentenceSchema)
      .meta({ description: 'The sentiment for all the sentences in the document.' })
      .exactOptional(),
  })
  .meta({ description: 'The sentiment analysis response message.' })

export type AnalyzeSentimentResponse = z.infer<typeof AnalyzeSentimentResponseSchema>

export const AnalyzeSyntaxRequestSchema = z
  .object({
    document: DocumentSchema.meta({ description: 'Input document.' }).exactOptional(),
    encodingType: z
      .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
      .meta({ description: 'The encoding type used by the API to calculate offsets.' })
      .exactOptional(),
  })
  .meta({ description: 'The syntax analysis request message.' })

export type AnalyzeSyntaxRequest = z.infer<typeof AnalyzeSyntaxRequestSchema>

export const DependencyEdgeSchema = z
  .object({
    headTokenIndex: z
      .int32()
      .meta({
        description:
          'Represents the head of this token in the dependency tree. This is the index of the token which has an arc going to this token. The index is the position of the token in the array of tokens returned by the API method. If this token is a root token, then the `head_token_index` is its own index.',
      })
      .exactOptional(),
    label: z
      .enum([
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
      ])
      .meta({ description: 'The parse label for the token.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents dependency parse tree information for a token.' })

export type DependencyEdge = z.infer<typeof DependencyEdgeSchema>

export const PartOfSpeechSchema = z
  .object({
    aspect: z
      .enum(['ASPECT_UNKNOWN', 'PERFECTIVE', 'IMPERFECTIVE', 'PROGRESSIVE'])
      .meta({ description: 'The grammatical aspect.' })
      .exactOptional(),
    case: z
      .enum([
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
      ])
      .meta({ description: 'The grammatical case.' })
      .exactOptional(),
    form: z
      .enum([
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
      ])
      .meta({ description: 'The grammatical form.' })
      .exactOptional(),
    gender: z
      .enum(['GENDER_UNKNOWN', 'FEMININE', 'MASCULINE', 'NEUTER'])
      .meta({ description: 'The grammatical gender.' })
      .exactOptional(),
    mood: z
      .enum([
        'MOOD_UNKNOWN',
        'CONDITIONAL_MOOD',
        'IMPERATIVE',
        'INDICATIVE',
        'INTERROGATIVE',
        'JUSSIVE',
        'SUBJUNCTIVE',
      ])
      .meta({ description: 'The grammatical mood.' })
      .exactOptional(),
    number: z
      .enum(['NUMBER_UNKNOWN', 'SINGULAR', 'PLURAL', 'DUAL'])
      .meta({ description: 'The grammatical number.' })
      .exactOptional(),
    person: z
      .enum(['PERSON_UNKNOWN', 'FIRST', 'SECOND', 'THIRD', 'REFLEXIVE_PERSON'])
      .meta({ description: 'The grammatical person.' })
      .exactOptional(),
    proper: z
      .enum(['PROPER_UNKNOWN', 'PROPER', 'NOT_PROPER'])
      .meta({ description: 'The grammatical properness.' })
      .exactOptional(),
    reciprocity: z
      .enum(['RECIPROCITY_UNKNOWN', 'RECIPROCAL', 'NON_RECIPROCAL'])
      .meta({ description: 'The grammatical reciprocity.' })
      .exactOptional(),
    tag: z
      .enum([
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
      ])
      .meta({ description: 'The part of speech tag.' })
      .exactOptional(),
    tense: z
      .enum([
        'TENSE_UNKNOWN',
        'CONDITIONAL_TENSE',
        'FUTURE',
        'PAST',
        'PRESENT',
        'IMPERFECT',
        'PLUPERFECT',
      ])
      .meta({ description: 'The grammatical tense.' })
      .exactOptional(),
    voice: z
      .enum(['VOICE_UNKNOWN', 'ACTIVE', 'CAUSATIVE', 'PASSIVE'])
      .meta({ description: 'The grammatical voice.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents part of speech information for a token.' })

export type PartOfSpeech = z.infer<typeof PartOfSpeechSchema>

export const TokenSchema = z
  .object({
    dependencyEdge: DependencyEdgeSchema.meta({
      description: 'Dependency tree parse for this token.',
    }).exactOptional(),
    lemma: z
      .string()
      .meta({
        description: '[Lemma](https://en.wikipedia.org/wiki/Lemma_%28morphology%29) of the token.',
      })
      .exactOptional(),
    partOfSpeech: PartOfSpeechSchema.meta({
      description: 'Parts of speech tag for this token.',
    }).exactOptional(),
    text: TextSpanSchema.meta({ description: 'The token text.' }).exactOptional(),
  })
  .meta({ description: 'Represents the smallest syntactic building block of the text.' })

export type Token = z.infer<typeof TokenSchema>

export const AnalyzeSyntaxResponseSchema = z
  .object({
    language: z
      .string()
      .meta({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      })
      .exactOptional(),
    sentences: z
      .array(SentenceSchema)
      .meta({ description: 'Sentences in the input document.' })
      .exactOptional(),
    tokens: z
      .array(TokenSchema)
      .meta({
        description: 'Tokens, along with their syntactic information, in the input document.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The syntax analysis response message.' })

export type AnalyzeSyntaxResponse = z.infer<typeof AnalyzeSyntaxResponseSchema>

export const FeaturesSchema = z
  .object({
    extractDocumentSentiment: z
      .boolean()
      .meta({ description: 'Extract document-level sentiment.' })
      .exactOptional(),
    extractEntities: z.boolean().meta({ description: 'Extract entities.' }).exactOptional(),
    extractSyntax: z.boolean().meta({ description: 'Extract syntax information.' }).exactOptional(),
  })
  .meta({
    description:
      'All available features for sentiment, syntax, and semantic analysis. Setting each one to true will enable that specific analysis for the input.',
  })

export type Features = z.infer<typeof FeaturesSchema>

export const AnnotateTextRequestSchema = z
  .object({
    document: DocumentSchema.meta({ description: 'Input document.' }).exactOptional(),
    encodingType: z
      .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
      .meta({ description: 'The encoding type used by the API to calculate offsets.' })
      .exactOptional(),
    features: FeaturesSchema.meta({ description: 'The enabled features.' }).exactOptional(),
  })
  .meta({
    description:
      'The request message for the text annotation API, which can perform multiple analysis types (sentiment, entities, and syntax) in one call.',
  })

export type AnnotateTextRequest = z.infer<typeof AnnotateTextRequestSchema>

export const AnnotateTextResponseSchema = z
  .object({
    documentSentiment: SentimentSchema.meta({
      description:
        'The overall sentiment for the document. Populated if the user enables AnnotateTextRequest.Features.extract_document_sentiment.',
    }).exactOptional(),
    entities: z
      .array(EntitySchema)
      .meta({
        description:
          'Entities, along with their semantic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_entities.',
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      })
      .exactOptional(),
    sentences: z
      .array(SentenceSchema)
      .meta({
        description:
          'Sentences in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
      })
      .exactOptional(),
    tokens: z
      .array(TokenSchema)
      .meta({
        description:
          'Tokens, along with their syntactic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The text annotations response message.' })

export type AnnotateTextResponse = z.infer<typeof AnnotateTextResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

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
  json: AnalyzeEntitiesRequestSchema,
  response: AnalyzeEntitiesResponseSchema,
})

export const postV1beta1DocumentsAnalyzeSentimentHandler = defineHandler({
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
  json: AnalyzeSentimentRequestSchema,
  response: AnalyzeSentimentResponseSchema,
})

export const postV1beta1DocumentsAnalyzeSyntaxHandler = defineHandler({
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
  json: AnalyzeSyntaxRequestSchema,
  response: AnalyzeSyntaxResponseSchema,
})

export const postV1beta1DocumentsAnnotateTextHandler = defineHandler({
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
  json: AnnotateTextRequestSchema,
  response: AnnotateTextResponseSchema,
})
