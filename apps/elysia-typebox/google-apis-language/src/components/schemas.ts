import { t } from 'elysia'

export const DocumentSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        description:
          'The content of the input in string format. Cloud audit logging exempt since it is based on user data.',
      }),
    ),
    gcsContentUri: t.Optional(
      t.String({
        description:
          'The Google Cloud Storage URI where the file content is located. This URI must be of the form: gs://bucket_name/object_name. For more details, see https://cloud.google.com/storage/docs/reference-uris. NOTE: Cloud Storage object versioning is not supported.',
      }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The language of the document (if not specified, the language is automatically detected). Both ISO and BCP-47 language codes are accepted. [Language Support](https://cloud.google.com/natural-language/docs/languages) lists currently supported languages for each API method. If the language (either specified by the caller or automatically detected) is not supported by the called API method, an `INVALID_ARGUMENT` error is returned.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'PLAIN_TEXT', 'HTML'], {
        description:
          'Required. If the type is not set or is `TYPE_UNSPECIFIED`, returns an `INVALID_ARGUMENT` error.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents the input to API methods.' },
)

export const AnalyzeEntitiesRequestSchema = t.Object(
  {
    document: t.Optional(DocumentSchema),
    encodingType: t.Optional(
      t.UnionEnum(['NONE', 'UTF8', 'UTF16', 'UTF32'], {
        description: 'The encoding type used by the API to calculate offsets.',
        default: undefined,
      }),
    ),
  },
  { description: 'The entity analysis request message.' },
)

export const TextSpanSchema = t.Object(
  {
    beginOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The API calculates the beginning offset of the content in the original document according to the EncodingType specified in the API request.',
      }),
    ),
    content: t.Optional(t.String({ description: 'The content of the output text.' })),
  },
  { description: 'Represents an output piece of text.' },
)

export const EntityMentionSchema = t.Object(
  {
    text: t.Optional(TextSpanSchema),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNKNOWN', 'PROPER', 'COMMON'], {
        description: 'The type of the entity mention.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a mention for an entity in the text. Currently, proper noun mentions are supported.',
  },
)

export const EntitySchema = t.Object(
  {
    mentions: t.Optional(
      t.Array(EntityMentionSchema, {
        description:
          'The mentions of this entity in the input document. The API currently supports proper noun mentions.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata associated with the entity. Currently, Wikipedia URLs and Knowledge Graph MIDs are provided, if available. The associated keys are "wikipedia_url" and "mid", respectively.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The representative name for the entity.' })),
    salience: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN',
          'PERSON',
          'LOCATION',
          'ORGANIZATION',
          'EVENT',
          'WORK_OF_ART',
          'CONSUMER_GOOD',
          'OTHER',
        ],
        { description: 'The entity type.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a phrase in the text that is a known entity, such as a person, an organization, or location. The API associates information, such as salience and mentions, with entities.',
  },
)

export const AnalyzeEntitiesResponseSchema = t.Object(
  {
    entities: t.Optional(
      t.Array(EntitySchema, { description: 'The recognized entities in the input document.' }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      }),
    ),
  },
  { description: 'The entity analysis response message.' },
)

export const AnalyzeSentimentRequestSchema = t.Object(
  {
    document: t.Optional(DocumentSchema),
    encodingType: t.Optional(
      t.UnionEnum(['NONE', 'UTF8', 'UTF16', 'UTF32'], {
        description:
          'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
        default: undefined,
      }),
    ),
  },
  { description: 'The sentiment analysis request message.' },
)

export const SentimentSchema = t.Object(
  {
    magnitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment regardless of score (positive or negative).',
      }),
    ),
    polarity: t.Optional(
      t.Number({
        format: 'float',
        description:
          'DEPRECATED FIELD - This field is being deprecated in favor of score. Please refer to our documentation at https://cloud.google.com/natural-language/docs for more information.',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  {
    description: 'Represents the feeling associated with the entire text or entities in the text.',
  },
)

export const SentenceSchema = t.Object(
  { sentiment: t.Optional(SentimentSchema), text: t.Optional(TextSpanSchema) },
  { description: 'Represents a sentence in the input document.' },
)

export const AnalyzeSentimentResponseSchema = t.Object(
  {
    documentSentiment: t.Optional(SentimentSchema),
    language: t.Optional(
      t.String({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      }),
    ),
    sentences: t.Optional(
      t.Array(SentenceSchema, {
        description: 'The sentiment for all the sentences in the document.',
      }),
    ),
  },
  { description: 'The sentiment analysis response message.' },
)

export const AnalyzeSyntaxRequestSchema = t.Object(
  {
    document: t.Optional(DocumentSchema),
    encodingType: t.Optional(
      t.UnionEnum(['NONE', 'UTF8', 'UTF16', 'UTF32'], {
        description: 'The encoding type used by the API to calculate offsets.',
        default: undefined,
      }),
    ),
  },
  { description: 'The syntax analysis request message.' },
)

export const DependencyEdgeSchema = t.Object(
  {
    headTokenIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Represents the head of this token in the dependency tree. This is the index of the token which has an arc going to this token. The index is the position of the token in the array of tokens returned by the API method. If this token is a root token, then the `head_token_index` is its own index.',
      }),
    ),
    label: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The parse label for the token.', default: undefined },
      ),
    ),
  },
  { description: 'Represents dependency parse tree information for a token.' },
)

export const PartOfSpeechSchema = t.Object(
  {
    aspect: t.Optional(
      t.UnionEnum(['ASPECT_UNKNOWN', 'PERFECTIVE', 'IMPERFECTIVE', 'PROGRESSIVE'], {
        description: 'The grammatical aspect.',
        default: undefined,
      }),
    ),
    case: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The grammatical case.', default: undefined },
      ),
    ),
    form: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The grammatical form.', default: undefined },
      ),
    ),
    gender: t.Optional(
      t.UnionEnum(['GENDER_UNKNOWN', 'FEMININE', 'MASCULINE', 'NEUTER'], {
        description: 'The grammatical gender.',
        default: undefined,
      }),
    ),
    mood: t.Optional(
      t.UnionEnum(
        [
          'MOOD_UNKNOWN',
          'CONDITIONAL_MOOD',
          'IMPERATIVE',
          'INDICATIVE',
          'INTERROGATIVE',
          'JUSSIVE',
          'SUBJUNCTIVE',
        ],
        { description: 'The grammatical mood.', default: undefined },
      ),
    ),
    number: t.Optional(
      t.UnionEnum(['NUMBER_UNKNOWN', 'SINGULAR', 'PLURAL', 'DUAL'], {
        description: 'The grammatical number.',
        default: undefined,
      }),
    ),
    person: t.Optional(
      t.UnionEnum(['PERSON_UNKNOWN', 'FIRST', 'SECOND', 'THIRD', 'REFLEXIVE_PERSON'], {
        description: 'The grammatical person.',
        default: undefined,
      }),
    ),
    proper: t.Optional(
      t.UnionEnum(['PROPER_UNKNOWN', 'PROPER', 'NOT_PROPER'], {
        description: 'The grammatical properness.',
        default: undefined,
      }),
    ),
    reciprocity: t.Optional(
      t.UnionEnum(['RECIPROCITY_UNKNOWN', 'RECIPROCAL', 'NON_RECIPROCAL'], {
        description: 'The grammatical reciprocity.',
        default: undefined,
      }),
    ),
    tag: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The part of speech tag.', default: undefined },
      ),
    ),
    tense: t.Optional(
      t.UnionEnum(
        [
          'TENSE_UNKNOWN',
          'CONDITIONAL_TENSE',
          'FUTURE',
          'PAST',
          'PRESENT',
          'IMPERFECT',
          'PLUPERFECT',
        ],
        { description: 'The grammatical tense.', default: undefined },
      ),
    ),
    voice: t.Optional(
      t.UnionEnum(['VOICE_UNKNOWN', 'ACTIVE', 'CAUSATIVE', 'PASSIVE'], {
        description: 'The grammatical voice.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents part of speech information for a token.' },
)

export const TokenSchema = t.Object(
  {
    dependencyEdge: t.Optional(DependencyEdgeSchema),
    lemma: t.Optional(
      t.String({
        description: '[Lemma](https://en.wikipedia.org/wiki/Lemma_%28morphology%29) of the token.',
      }),
    ),
    partOfSpeech: t.Optional(PartOfSpeechSchema),
    text: t.Optional(TextSpanSchema),
  },
  { description: 'Represents the smallest syntactic building block of the text.' },
)

export const AnalyzeSyntaxResponseSchema = t.Object(
  {
    language: t.Optional(
      t.String({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      }),
    ),
    sentences: t.Optional(
      t.Array(SentenceSchema, { description: 'Sentences in the input document.' }),
    ),
    tokens: t.Optional(
      t.Array(TokenSchema, {
        description: 'Tokens, along with their syntactic information, in the input document.',
      }),
    ),
  },
  { description: 'The syntax analysis response message.' },
)

export const FeaturesSchema = t.Object(
  {
    extractDocumentSentiment: t.Optional(
      t.Boolean({ description: 'Extract document-level sentiment.' }),
    ),
    extractEntities: t.Optional(t.Boolean({ description: 'Extract entities.' })),
    extractSyntax: t.Optional(t.Boolean({ description: 'Extract syntax information.' })),
  },
  {
    description:
      'All available features for sentiment, syntax, and semantic analysis. Setting each one to true will enable that specific analysis for the input.',
  },
)

export const AnnotateTextRequestSchema = t.Object(
  {
    document: t.Optional(DocumentSchema),
    encodingType: t.Optional(
      t.UnionEnum(['NONE', 'UTF8', 'UTF16', 'UTF32'], {
        description: 'The encoding type used by the API to calculate offsets.',
        default: undefined,
      }),
    ),
    features: t.Optional(FeaturesSchema),
  },
  {
    description:
      'The request message for the text annotation API, which can perform multiple analysis types (sentiment, entities, and syntax) in one call.',
  },
)

export const AnnotateTextResponseSchema = t.Object(
  {
    documentSentiment: t.Optional(SentimentSchema),
    entities: t.Optional(
      t.Array(EntitySchema, {
        description:
          'Entities, along with their semantic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_entities.',
      }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The language of the text, which will be the same as the language specified in the request or, if not specified, the automatically-detected language. See Document.language field for more details.',
      }),
    ),
    sentences: t.Optional(
      t.Array(SentenceSchema, {
        description:
          'Sentences in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
      }),
    ),
    tokens: t.Optional(
      t.Array(TokenSchema, {
        description:
          'Tokens, along with their syntactic information, in the input document. Populated if the user enables AnnotateTextRequest.Features.extract_syntax.',
      }),
    ),
  },
  { description: 'The text annotations response message.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)
