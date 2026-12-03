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

export const DocumentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'The content of the input in string format. Cloud audit logging exempt since it is based on user data.',
      }),
    ),
    gcsContentUri: Type.Optional(
      Type.String({
        description:
          'The Google Cloud Storage URI where the file content is located. This URI must be of the form: gs://bucket_name/object_name. For more details, see https://cloud.google.com/storage/docs/reference-uris. NOTE: Cloud Storage object versioning is not supported.',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The language of the document (if not specified, the language is automatically detected). Both ISO and BCP-47 language codes are accepted. [Language Support](https://cloud.google.com/natural-language/docs/languages) lists currently supported languages for each API method. If the language (either specified by the caller or automatically detected) is not supported by the called API method, an `INVALID_ARGUMENT` error is returned.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('PLAIN_TEXT'), Type.Literal('HTML')],
        {
          description:
            'Required. If the type is not set or is `TYPE_UNSPECIFIED`, returns an `INVALID_ARGUMENT` error.',
        },
      ),
    ),
  },
  { ref: 'Document', description: 'Represents the input to API methods.' },
)

export type Document = Static<typeof DocumentSchema>

export const AnalyzeEntitiesRequestSchema = Type.Object(
  {
    document: Type.Optional(DocumentSchema),
    encodingType: Type.Optional(
      Type.Union(
        [Type.Literal('NONE'), Type.Literal('UTF8'), Type.Literal('UTF16'), Type.Literal('UTF32')],
        { description: 'The encoding type used by the API to calculate offsets.' },
      ),
    ),
  },
  { ref: 'AnalyzeEntitiesRequest', description: 'The entity analysis request message.' },
)

export type AnalyzeEntitiesRequest = Static<typeof AnalyzeEntitiesRequestSchema>

export const TextSpanSchema = Type.Object(
  {
    beginOffset: Type.Optional(
      Type.Integer({
        description:
          'The API calculates the beginning offset of the content in the original document according to the EncodingType specified in the API request.',
      }),
    ),
    content: Type.Optional(Type.String({ description: 'The content of the output text.' })),
  },
  { ref: 'TextSpan', description: 'Represents an output piece of text.' },
)

export type TextSpan = Static<typeof TextSpanSchema>

export const EntityMentionSchema = Type.Object(
  {
    text: Type.Optional(TextSpanSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNKNOWN'), Type.Literal('PROPER'), Type.Literal('COMMON')], {
        description: 'The type of the entity mention.',
      }),
    ),
  },
  {
    ref: 'EntityMention',
    description:
      'Represents a mention for an entity in the text. Currently, proper noun mentions are supported.',
  },
)

export type EntityMention = Static<typeof EntityMentionSchema>

export const EntitySchema = Type.Object(
  {
    mentions: Type.Optional(
      Type.Array(EntityMentionSchema, {
        description:
          'The mentions of this entity in the input document. The API currently supports proper noun mentions.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata associated with the entity. Currently, Wikipedia URLs and Knowledge Graph MIDs are provided, if available. The associated keys are "wikipedia_url" and "mid", respectively.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The representative name for the entity.' })),
    salience: Type.Optional(
      Type.Number({
        description:
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('PERSON'),
          Type.Literal('LOCATION'),
          Type.Literal('ORGANIZATION'),
          Type.Literal('EVENT'),
          Type.Literal('WORK_OF_ART'),
          Type.Literal('CONSUMER_GOOD'),
          Type.Literal('OTHER'),
        ],
        { description: 'The entity type.' },
      ),
    ),
  },
  {
    ref: 'Entity',
    description:
      'Represents a phrase in the text that is a known entity, such as a person, an organization, or location. The API associates information, such as salience and mentions, with entities.',
  },
)

export type Entity = Static<typeof EntitySchema>

export const AnalyzeEntitiesResponseSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Array(EntitySchema, { description: 'The recognized entities in the input document.' }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      }),
    ),
  },
  { ref: 'AnalyzeEntitiesResponse', description: 'The entity analysis response message.' },
)

export type AnalyzeEntitiesResponse = Static<typeof AnalyzeEntitiesResponseSchema>

export const AnalyzeSentimentRequestSchema = Type.Object(
  {
    document: Type.Optional(DocumentSchema),
    encodingType: Type.Optional(
      Type.Union(
        [Type.Literal('NONE'), Type.Literal('UTF8'), Type.Literal('UTF16'), Type.Literal('UTF32')],
        {
          description:
            'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
        },
      ),
    ),
  },
  { ref: 'AnalyzeSentimentRequest', description: 'The sentiment analysis request message.' },
)

export type AnalyzeSentimentRequest = Static<typeof AnalyzeSentimentRequestSchema>

export const SentimentSchema = Type.Object(
  {
    magnitude: Type.Optional(
      Type.Number({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment regardless of score (positive or negative).',
      }),
    ),
    polarity: Type.Optional(
      Type.Number({
        description:
          'DEPRECATED FIELD - This field is being deprecated in favor of score. Please refer to our documentation at https://cloud.google.com/natural-language/docs for more information.',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  {
    ref: 'Sentiment',
    description: 'Represents the feeling associated with the entire text or entities in the text.',
  },
)

export type Sentiment = Static<typeof SentimentSchema>

export const SentenceSchema = Type.Object(
  { sentiment: Type.Optional(SentimentSchema), text: Type.Optional(TextSpanSchema) },
  { ref: 'Sentence', description: 'Represents a sentence in the input document.' },
)

export type Sentence = Static<typeof SentenceSchema>

export const AnalyzeSentimentResponseSchema = Type.Object(
  {
    documentSentiment: Type.Optional(SentimentSchema),
    language: Type.Optional(
      Type.String({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      }),
    ),
    sentences: Type.Optional(
      Type.Array(SentenceSchema, {
        description: 'The sentiment for all the sentences in the document.',
      }),
    ),
  },
  { ref: 'AnalyzeSentimentResponse', description: 'The sentiment analysis response message.' },
)

export type AnalyzeSentimentResponse = Static<typeof AnalyzeSentimentResponseSchema>

export const AnalyzeSyntaxRequestSchema = Type.Object(
  {
    document: Type.Optional(DocumentSchema),
    encodingType: Type.Optional(
      Type.Union(
        [Type.Literal('NONE'), Type.Literal('UTF8'), Type.Literal('UTF16'), Type.Literal('UTF32')],
        { description: 'The encoding type used by the API to calculate offsets.' },
      ),
    ),
  },
  { ref: 'AnalyzeSyntaxRequest', description: 'The syntax analysis request message.' },
)

export type AnalyzeSyntaxRequest = Static<typeof AnalyzeSyntaxRequestSchema>

export const DependencyEdgeSchema = Type.Object(
  {
    headTokenIndex: Type.Optional(
      Type.Integer({
        description:
          'Represents the head of this token in the dependency tree. This is the index of the token which has an arc going to this token. The index is the position of the token in the array of tokens returned by the API method. If this token is a root token, then the `head_token_index` is its own index.',
      }),
    ),
    label: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('ABBREV'),
          Type.Literal('ACOMP'),
          Type.Literal('ADVCL'),
          Type.Literal('ADVMOD'),
          Type.Literal('AMOD'),
          Type.Literal('APPOS'),
          Type.Literal('ATTR'),
          Type.Literal('AUX'),
          Type.Literal('AUXPASS'),
          Type.Literal('CC'),
          Type.Literal('CCOMP'),
          Type.Literal('CONJ'),
          Type.Literal('CSUBJ'),
          Type.Literal('CSUBJPASS'),
          Type.Literal('DEP'),
          Type.Literal('DET'),
          Type.Literal('DISCOURSE'),
          Type.Literal('DOBJ'),
          Type.Literal('EXPL'),
          Type.Literal('GOESWITH'),
          Type.Literal('IOBJ'),
          Type.Literal('MARK'),
          Type.Literal('MWE'),
          Type.Literal('MWV'),
          Type.Literal('NEG'),
          Type.Literal('NN'),
          Type.Literal('NPADVMOD'),
          Type.Literal('NSUBJ'),
          Type.Literal('NSUBJPASS'),
          Type.Literal('NUM'),
          Type.Literal('NUMBER'),
          Type.Literal('P'),
          Type.Literal('PARATAXIS'),
          Type.Literal('PARTMOD'),
          Type.Literal('PCOMP'),
          Type.Literal('POBJ'),
          Type.Literal('POSS'),
          Type.Literal('POSTNEG'),
          Type.Literal('PRECOMP'),
          Type.Literal('PRECONJ'),
          Type.Literal('PREDET'),
          Type.Literal('PREF'),
          Type.Literal('PREP'),
          Type.Literal('PRONL'),
          Type.Literal('PRT'),
          Type.Literal('PS'),
          Type.Literal('QUANTMOD'),
          Type.Literal('RCMOD'),
          Type.Literal('RCMODREL'),
          Type.Literal('RDROP'),
          Type.Literal('REF'),
          Type.Literal('REMNANT'),
          Type.Literal('REPARANDUM'),
          Type.Literal('ROOT'),
          Type.Literal('SNUM'),
          Type.Literal('SUFF'),
          Type.Literal('TMOD'),
          Type.Literal('TOPIC'),
          Type.Literal('VMOD'),
          Type.Literal('VOCATIVE'),
          Type.Literal('XCOMP'),
          Type.Literal('SUFFIX'),
          Type.Literal('TITLE'),
          Type.Literal('ADVPHMOD'),
          Type.Literal('AUXCAUS'),
          Type.Literal('AUXVV'),
          Type.Literal('DTMOD'),
          Type.Literal('FOREIGN'),
          Type.Literal('KW'),
          Type.Literal('LIST'),
          Type.Literal('NOMC'),
          Type.Literal('NOMCSUBJ'),
          Type.Literal('NOMCSUBJPASS'),
          Type.Literal('NUMC'),
          Type.Literal('COP'),
          Type.Literal('DISLOCATED'),
          Type.Literal('ASP'),
          Type.Literal('GMOD'),
          Type.Literal('GOBJ'),
          Type.Literal('INFMOD'),
          Type.Literal('MES'),
          Type.Literal('NCOMP'),
        ],
        { description: 'The parse label for the token.' },
      ),
    ),
  },
  {
    ref: 'DependencyEdge',
    description: 'Represents dependency parse tree information for a token.',
  },
)

export type DependencyEdge = Static<typeof DependencyEdgeSchema>

export const PartOfSpeechSchema = Type.Object(
  {
    aspect: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASPECT_UNKNOWN'),
          Type.Literal('PERFECTIVE'),
          Type.Literal('IMPERFECTIVE'),
          Type.Literal('PROGRESSIVE'),
        ],
        { description: 'The grammatical aspect.' },
      ),
    ),
    case: Type.Optional(
      Type.Union(
        [
          Type.Literal('CASE_UNKNOWN'),
          Type.Literal('ACCUSATIVE'),
          Type.Literal('ADVERBIAL'),
          Type.Literal('COMPLEMENTIVE'),
          Type.Literal('DATIVE'),
          Type.Literal('GENITIVE'),
          Type.Literal('INSTRUMENTAL'),
          Type.Literal('LOCATIVE'),
          Type.Literal('NOMINATIVE'),
          Type.Literal('OBLIQUE'),
          Type.Literal('PARTITIVE'),
          Type.Literal('PREPOSITIONAL'),
          Type.Literal('REFLEXIVE_CASE'),
          Type.Literal('RELATIVE_CASE'),
          Type.Literal('VOCATIVE'),
        ],
        { description: 'The grammatical case.' },
      ),
    ),
    form: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORM_UNKNOWN'),
          Type.Literal('ADNOMIAL'),
          Type.Literal('AUXILIARY'),
          Type.Literal('COMPLEMENTIZER'),
          Type.Literal('FINAL_ENDING'),
          Type.Literal('GERUND'),
          Type.Literal('REALIS'),
          Type.Literal('IRREALIS'),
          Type.Literal('SHORT'),
          Type.Literal('LONG'),
          Type.Literal('ORDER'),
          Type.Literal('SPECIFIC'),
        ],
        { description: 'The grammatical form.' },
      ),
    ),
    gender: Type.Optional(
      Type.Union(
        [
          Type.Literal('GENDER_UNKNOWN'),
          Type.Literal('FEMININE'),
          Type.Literal('MASCULINE'),
          Type.Literal('NEUTER'),
        ],
        { description: 'The grammatical gender.' },
      ),
    ),
    mood: Type.Optional(
      Type.Union(
        [
          Type.Literal('MOOD_UNKNOWN'),
          Type.Literal('CONDITIONAL_MOOD'),
          Type.Literal('IMPERATIVE'),
          Type.Literal('INDICATIVE'),
          Type.Literal('INTERROGATIVE'),
          Type.Literal('JUSSIVE'),
          Type.Literal('SUBJUNCTIVE'),
        ],
        { description: 'The grammatical mood.' },
      ),
    ),
    number: Type.Optional(
      Type.Union(
        [
          Type.Literal('NUMBER_UNKNOWN'),
          Type.Literal('SINGULAR'),
          Type.Literal('PLURAL'),
          Type.Literal('DUAL'),
        ],
        { description: 'The grammatical number.' },
      ),
    ),
    person: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERSON_UNKNOWN'),
          Type.Literal('FIRST'),
          Type.Literal('SECOND'),
          Type.Literal('THIRD'),
          Type.Literal('REFLEXIVE_PERSON'),
        ],
        { description: 'The grammatical person.' },
      ),
    ),
    proper: Type.Optional(
      Type.Union(
        [Type.Literal('PROPER_UNKNOWN'), Type.Literal('PROPER'), Type.Literal('NOT_PROPER')],
        { description: 'The grammatical properness.' },
      ),
    ),
    reciprocity: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECIPROCITY_UNKNOWN'),
          Type.Literal('RECIPROCAL'),
          Type.Literal('NON_RECIPROCAL'),
        ],
        { description: 'The grammatical reciprocity.' },
      ),
    ),
    tag: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('ADJ'),
          Type.Literal('ADP'),
          Type.Literal('ADV'),
          Type.Literal('CONJ'),
          Type.Literal('DET'),
          Type.Literal('NOUN'),
          Type.Literal('NUM'),
          Type.Literal('PRON'),
          Type.Literal('PRT'),
          Type.Literal('PUNCT'),
          Type.Literal('VERB'),
          Type.Literal('X'),
          Type.Literal('AFFIX'),
        ],
        { description: 'The part of speech tag.' },
      ),
    ),
    tense: Type.Optional(
      Type.Union(
        [
          Type.Literal('TENSE_UNKNOWN'),
          Type.Literal('CONDITIONAL_TENSE'),
          Type.Literal('FUTURE'),
          Type.Literal('PAST'),
          Type.Literal('PRESENT'),
          Type.Literal('IMPERFECT'),
          Type.Literal('PLUPERFECT'),
        ],
        { description: 'The grammatical tense.' },
      ),
    ),
    voice: Type.Optional(
      Type.Union(
        [
          Type.Literal('VOICE_UNKNOWN'),
          Type.Literal('ACTIVE'),
          Type.Literal('CAUSATIVE'),
          Type.Literal('PASSIVE'),
        ],
        { description: 'The grammatical voice.' },
      ),
    ),
  },
  { ref: 'PartOfSpeech', description: 'Represents part of speech information for a token.' },
)

export type PartOfSpeech = Static<typeof PartOfSpeechSchema>

export const TokenSchema = Type.Object(
  {
    dependencyEdge: Type.Optional(DependencyEdgeSchema),
    lemma: Type.Optional(
      Type.String({
        description: '[Lemma](https://en.wikipedia.org/wiki/Lemma_%28morphology%29) of the token.',
      }),
    ),
    partOfSpeech: Type.Optional(PartOfSpeechSchema),
    text: Type.Optional(TextSpanSchema),
  },
  { ref: 'Token', description: 'Represents the smallest syntactic building block of the text.' },
)

export type Token = Static<typeof TokenSchema>

export const AnalyzeSyntaxResponseSchema = Type.Object(
  {
    language: Type.Optional(
      Type.String({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      }),
    ),
    sentences: Type.Optional(
      Type.Array(SentenceSchema, { description: 'Sentences in the input document.' }),
    ),
    tokens: Type.Optional(
      Type.Array(TokenSchema, {
        description: 'Tokens, along with their syntactic information, in the input document.',
      }),
    ),
  },
  { ref: 'AnalyzeSyntaxResponse', description: 'The syntax analysis response message.' },
)

export type AnalyzeSyntaxResponse = Static<typeof AnalyzeSyntaxResponseSchema>

export const FeaturesSchema = Type.Object(
  {
    extractDocumentSentiment: Type.Optional(
      Type.Boolean({ description: 'Extract document-level sentiment.' }),
    ),
    extractEntities: Type.Optional(Type.Boolean({ description: 'Extract entities.' })),
    extractSyntax: Type.Optional(Type.Boolean({ description: 'Extract syntax information.' })),
  },
  {
    ref: 'Features',
    description:
      'All available features for sentiment, syntax, and semantic analysis. Setting each one to true will enable that specific analysis for the input.',
  },
)

export type Features = Static<typeof FeaturesSchema>

export const AnnotateTextRequestSchema = Type.Object(
  {
    document: Type.Optional(DocumentSchema),
    encodingType: Type.Optional(
      Type.Union(
        [Type.Literal('NONE'), Type.Literal('UTF8'), Type.Literal('UTF16'), Type.Literal('UTF32')],
        { description: 'The encoding type used by the API to calculate offsets.' },
      ),
    ),
    features: Type.Optional(FeaturesSchema),
  },
  {
    ref: 'AnnotateTextRequest',
    description:
      'The request message for the text annotation API, which can perform multiple analysis types (sentiment, entities, and syntax) in one call.',
  },
)

export type AnnotateTextRequest = Static<typeof AnnotateTextRequestSchema>

export const AnnotateTextResponseSchema = Type.Object(
  {
    documentSentiment: Type.Optional(SentimentSchema),
    entities: Type.Optional(
      Type.Array(EntitySchema, {
        description:
          'Entities, along with their semantic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_entities.',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      }),
    ),
    sentences: Type.Optional(
      Type.Array(SentenceSchema, {
        description:
          'Sentences in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
      }),
    ),
    tokens: Type.Optional(
      Type.Array(TokenSchema, {
        description:
          'Tokens, along with their syntactic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
      }),
    ),
  },
  { ref: 'AnnotateTextResponse', description: 'The text annotations response message.' },
)

export type AnnotateTextResponse = Static<typeof AnnotateTextResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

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
