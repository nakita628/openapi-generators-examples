import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const StringSchema = Type.String({ ref: 'String', minLength: 1 })

export type String = Static<typeof StringSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const DominantLanguageSchema = Type.Object(
  {
    LanguageCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The RFC 5646 language code for the dominant language. For more information about RFC 5646, see <a href="https://tools.ietf.org/html/rfc5646">Tags for Identifying Languages</a> on the <i>IETF Tools</i> web site.',
        }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
        }),
      ]),
    ),
  },
  {
    ref: 'DominantLanguage',
    description:
      'Returns the code for the dominant language in the input text and the level of confidence that Amazon Comprehend has in the accuracy of the detection.',
  },
)

export type DominantLanguage = Static<typeof DominantLanguageSchema>

export const ListOfDominantLanguagesSchema = Type.Array(DominantLanguageSchema, {
  ref: 'ListOfDominantLanguages',
})

export type ListOfDominantLanguages = Static<typeof ListOfDominantLanguagesSchema>

export const BatchDetectDominantLanguageItemResultSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The zero-based index of the document in the input list.' }),
      ]),
    ),
    Languages: Type.Optional(
      Type.Intersect([
        ListOfDominantLanguagesSchema,
        Type.Any({
          description:
            'One or more <a>DominantLanguage</a> objects describing the dominant languages in the document.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDetectDominantLanguageItemResult',
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  },
)

export type BatchDetectDominantLanguageItemResult = Static<
  typeof BatchDetectDominantLanguageItemResultSchema
>

export const ListOfDetectDominantLanguageResultSchema = Type.Array(
  BatchDetectDominantLanguageItemResultSchema,
  { ref: 'ListOfDetectDominantLanguageResult' },
)

export type ListOfDetectDominantLanguageResult = Static<
  typeof ListOfDetectDominantLanguageResultSchema
>

export const BatchItemErrorSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The zero-based index of the document in the input list.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The numeric error code of the error.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A text description of the error.' })]),
    ),
  },
  {
    ref: 'BatchItemError',
    description:
      'Describes an error that occurred while processing a document in a batch. The operation returns on <code>BatchItemError</code> object for each document that contained an error.',
  },
)

export type BatchItemError = Static<typeof BatchItemErrorSchema>

export const BatchItemErrorListSchema = Type.Array(BatchItemErrorSchema, {
  ref: 'BatchItemErrorList',
})

export type BatchItemErrorList = Static<typeof BatchItemErrorListSchema>

export const BatchDetectDominantLanguageResponseSchema = Type.Object(
  {
    ResultList: Type.Intersect([
      ListOfDetectDominantLanguageResultSchema,
      Type.Any({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
    ]),
    ErrorList: Type.Intersect([
      BatchItemErrorListSchema,
      Type.Any({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
    ]),
  },
  { ref: 'BatchDetectDominantLanguageResponse' },
)

export type BatchDetectDominantLanguageResponse = Static<
  typeof BatchDetectDominantLanguageResponseSchema
>

export const CustomerInputStringSchema = Type.String({ ref: 'CustomerInputString', minLength: 1 })

export type CustomerInputString = Static<typeof CustomerInputStringSchema>

export const CustomerInputStringListSchema = Type.Array(CustomerInputStringSchema, {
  ref: 'CustomerInputStringList',
  minItems: 1,
})

export type CustomerInputStringList = Static<typeof CustomerInputStringListSchema>

export const BatchDetectDominantLanguageRequestSchema = Type.Object(
  {
    TextList: Type.Intersect([
      CustomerInputStringListSchema,
      Type.Any({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. Each document should contain at least 20 characters. The maximum size of each document is 5 KB.',
      }),
    ]),
  },
  { ref: 'BatchDetectDominantLanguageRequest' },
)

export type BatchDetectDominantLanguageRequest = Static<
  typeof BatchDetectDominantLanguageRequestSchema
>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const TextSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'TextSizeLimitExceededException',
})

export type TextSizeLimitExceededException = Static<typeof TextSizeLimitExceededExceptionSchema>

export const BatchSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'BatchSizeLimitExceededException',
})

export type BatchSizeLimitExceededException = Static<typeof BatchSizeLimitExceededExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const EntityTypeSchema = Type.Union(
  [
    Type.Literal('PERSON'),
    Type.Literal('LOCATION'),
    Type.Literal('ORGANIZATION'),
    Type.Literal('COMMERCIAL_ITEM'),
    Type.Literal('EVENT'),
    Type.Literal('DATE'),
    Type.Literal('QUANTITY'),
    Type.Literal('TITLE'),
    Type.Literal('OTHER'),
  ],
  { ref: 'EntityType' },
)

export type EntityType = Static<typeof EntityTypeSchema>

export const ChildBlockSchema = Type.Object(
  {
    ChildBlockId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Unique identifier for the child block.' }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Offset of the start of the child block within its parent block.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Offset of the end of the child block within its parent block.' }),
      ]),
    ),
  },
  { ref: 'ChildBlock', description: 'Nested block contained within a block.' },
)

export type ChildBlock = Static<typeof ChildBlockSchema>

export const ListOfChildBlocksSchema = Type.Array(ChildBlockSchema, { ref: 'ListOfChildBlocks' })

export type ListOfChildBlocks = Static<typeof ListOfChildBlocksSchema>

export const BlockReferenceSchema = Type.Object(
  {
    BlockId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Unique identifier for the block.' })]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Offset of the start of the block within its parent block.' }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Offset of the end of the block within its parent block.' }),
      ]),
    ),
    ChildBlocks: Type.Optional(
      Type.Intersect([
        ListOfChildBlocksSchema,
        Type.Any({ description: 'List of child blocks within this block.' }),
      ]),
    ),
  },
  { ref: 'BlockReference', description: 'A reference to a block. ' },
)

export type BlockReference = Static<typeof BlockReferenceSchema>

export const ListOfBlockReferencesSchema = Type.Array(BlockReferenceSchema, {
  ref: 'ListOfBlockReferences',
})

export type ListOfBlockReferences = Static<typeof ListOfBlockReferencesSchema>

export const EntitySchema = Type.Object(
  {
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        EntityTypeSchema,
        Type.Any({
          description:
            '<p>The entity type. For entity detection using the built-in model, this field contains one of the standard entity types listed below.</p> <p>For custom entity detection, this field contains one of the entity types that you specified when you trained your custom model.</p>',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The text of the entity.' })]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The zero-based offset from the beginning of the source text to the first character in the entity.</p> <p>This field is empty for non-text input.</p>',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The zero-based offset from the beginning of the source text to the last character in the entity.</p> <p>This field is empty for non-text input.</p>',
        }),
      ]),
    ),
    BlockReferences: Type.Optional(
      Type.Intersect([
        ListOfBlockReferencesSchema,
        Type.Any({
          description:
            'A reference to each block for this entity. This field is empty for plain-text input.',
        }),
      ]),
    ),
  },
  { ref: 'Entity', description: '<p>Provides information about an entity. </p> <p> </p>' },
)

export type Entity = Static<typeof EntitySchema>

export const ListOfEntitiesSchema = Type.Array(EntitySchema, { ref: 'ListOfEntities' })

export type ListOfEntities = Static<typeof ListOfEntitiesSchema>

export const BatchDetectEntitiesItemResultSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The zero-based index of the document in the input list.' }),
      ]),
    ),
    Entities: Type.Optional(
      Type.Intersect([
        ListOfEntitiesSchema,
        Type.Any({
          description:
            'One or more <a>Entity</a> objects, one for each entity detected in the document.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDetectEntitiesItemResult',
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  },
)

export type BatchDetectEntitiesItemResult = Static<typeof BatchDetectEntitiesItemResultSchema>

export const ListOfDetectEntitiesResultSchema = Type.Array(BatchDetectEntitiesItemResultSchema, {
  ref: 'ListOfDetectEntitiesResult',
})

export type ListOfDetectEntitiesResult = Static<typeof ListOfDetectEntitiesResultSchema>

export const BatchDetectEntitiesResponseSchema = Type.Object(
  {
    ResultList: Type.Intersect([
      ListOfDetectEntitiesResultSchema,
      Type.Any({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
    ]),
    ErrorList: Type.Intersect([
      BatchItemErrorListSchema,
      Type.Any({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
    ]),
  },
  { ref: 'BatchDetectEntitiesResponse' },
)

export type BatchDetectEntitiesResponse = Static<typeof BatchDetectEntitiesResponseSchema>

export const LanguageCodeSchema = Type.Union(
  [
    Type.Literal('en'),
    Type.Literal('es'),
    Type.Literal('fr'),
    Type.Literal('de'),
    Type.Literal('it'),
    Type.Literal('pt'),
    Type.Literal('ar'),
    Type.Literal('hi'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('zh'),
    Type.Literal('zh-TW'),
  ],
  { ref: 'LanguageCode' },
)

export type LanguageCode = Static<typeof LanguageCodeSchema>

export const BatchDetectEntitiesRequestSchema = Type.Object(
  {
    TextList: Type.Intersect([
      CustomerInputStringListSchema,
      Type.Any({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
    ]),
  },
  { ref: 'BatchDetectEntitiesRequest' },
)

export type BatchDetectEntitiesRequest = Static<typeof BatchDetectEntitiesRequestSchema>

export const UnsupportedLanguageExceptionSchema = Type.Any({ ref: 'UnsupportedLanguageException' })

export type UnsupportedLanguageException = Static<typeof UnsupportedLanguageExceptionSchema>

export const KeyPhraseSchema = Type.Object(
  {
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The text of a key noun phrase.' })]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The zero-based offset from the beginning of the source text to the first character in the key phrase.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The zero-based offset from the beginning of the source text to the last character in the key phrase.',
        }),
      ]),
    ),
  },
  { ref: 'KeyPhrase', description: 'Describes a key noun phrase.' },
)

export type KeyPhrase = Static<typeof KeyPhraseSchema>

export const ListOfKeyPhrasesSchema = Type.Array(KeyPhraseSchema, { ref: 'ListOfKeyPhrases' })

export type ListOfKeyPhrases = Static<typeof ListOfKeyPhrasesSchema>

export const BatchDetectKeyPhrasesItemResultSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The zero-based index of the document in the input list.' }),
      ]),
    ),
    KeyPhrases: Type.Optional(
      Type.Intersect([
        ListOfKeyPhrasesSchema,
        Type.Any({
          description:
            'One or more <a>KeyPhrase</a> objects, one for each key phrase detected in the document.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDetectKeyPhrasesItemResult',
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  },
)

export type BatchDetectKeyPhrasesItemResult = Static<typeof BatchDetectKeyPhrasesItemResultSchema>

export const ListOfDetectKeyPhrasesResultSchema = Type.Array(
  BatchDetectKeyPhrasesItemResultSchema,
  { ref: 'ListOfDetectKeyPhrasesResult' },
)

export type ListOfDetectKeyPhrasesResult = Static<typeof ListOfDetectKeyPhrasesResultSchema>

export const BatchDetectKeyPhrasesResponseSchema = Type.Object(
  {
    ResultList: Type.Intersect([
      ListOfDetectKeyPhrasesResultSchema,
      Type.Any({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
    ]),
    ErrorList: Type.Intersect([
      BatchItemErrorListSchema,
      Type.Any({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
    ]),
  },
  { ref: 'BatchDetectKeyPhrasesResponse' },
)

export type BatchDetectKeyPhrasesResponse = Static<typeof BatchDetectKeyPhrasesResponseSchema>

export const BatchDetectKeyPhrasesRequestSchema = Type.Object(
  {
    TextList: Type.Intersect([
      CustomerInputStringListSchema,
      Type.Any({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
    ]),
  },
  { ref: 'BatchDetectKeyPhrasesRequest' },
)

export type BatchDetectKeyPhrasesRequest = Static<typeof BatchDetectKeyPhrasesRequestSchema>

export const SentimentTypeSchema = Type.Union(
  [
    Type.Literal('POSITIVE'),
    Type.Literal('NEGATIVE'),
    Type.Literal('NEUTRAL'),
    Type.Literal('MIXED'),
  ],
  { ref: 'SentimentType' },
)

export type SentimentType = Static<typeof SentimentTypeSchema>

export const SentimentScoreSchema = Type.Object(
  {
    Positive: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>POSITIVE</code> sentiment.',
        }),
      ]),
    ),
    Negative: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEGATIVE</code> sentiment.',
        }),
      ]),
    ),
    Neutral: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEUTRAL</code> sentiment.',
        }),
      ]),
    ),
    Mixed: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>MIXED</code> sentiment.',
        }),
      ]),
    ),
  },
  {
    ref: 'SentimentScore',
    description:
      'Describes the level of confidence that Amazon Comprehend has in the accuracy of its detection of sentiments.',
  },
)

export type SentimentScore = Static<typeof SentimentScoreSchema>

export const BatchDetectSentimentItemResultSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The zero-based index of the document in the input list.' }),
      ]),
    ),
    Sentiment: Type.Optional(
      Type.Intersect([
        SentimentTypeSchema,
        Type.Any({ description: 'The sentiment detected in the document.' }),
      ]),
    ),
    SentimentScore: Type.Optional(
      Type.Intersect([
        SentimentScoreSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of its sentiment detection.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDetectSentimentItemResult',
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  },
)

export type BatchDetectSentimentItemResult = Static<typeof BatchDetectSentimentItemResultSchema>

export const ListOfDetectSentimentResultSchema = Type.Array(BatchDetectSentimentItemResultSchema, {
  ref: 'ListOfDetectSentimentResult',
})

export type ListOfDetectSentimentResult = Static<typeof ListOfDetectSentimentResultSchema>

export const BatchDetectSentimentResponseSchema = Type.Object(
  {
    ResultList: Type.Intersect([
      ListOfDetectSentimentResultSchema,
      Type.Any({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
    ]),
    ErrorList: Type.Intersect([
      BatchItemErrorListSchema,
      Type.Any({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
    ]),
  },
  { ref: 'BatchDetectSentimentResponse' },
)

export type BatchDetectSentimentResponse = Static<typeof BatchDetectSentimentResponseSchema>

export const BatchDetectSentimentRequestSchema = Type.Object(
  {
    TextList: Type.Intersect([
      CustomerInputStringListSchema,
      Type.Any({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB. ',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
    ]),
  },
  { ref: 'BatchDetectSentimentRequest' },
)

export type BatchDetectSentimentRequest = Static<typeof BatchDetectSentimentRequestSchema>

export const PartOfSpeechTagTypeSchema = Type.Union(
  [
    Type.Literal('ADJ'),
    Type.Literal('ADP'),
    Type.Literal('ADV'),
    Type.Literal('AUX'),
    Type.Literal('CONJ'),
    Type.Literal('CCONJ'),
    Type.Literal('DET'),
    Type.Literal('INTJ'),
    Type.Literal('NOUN'),
    Type.Literal('NUM'),
    Type.Literal('O'),
    Type.Literal('PART'),
    Type.Literal('PRON'),
    Type.Literal('PROPN'),
    Type.Literal('PUNCT'),
    Type.Literal('SCONJ'),
    Type.Literal('SYM'),
    Type.Literal('VERB'),
  ],
  { ref: 'PartOfSpeechTagType' },
)

export type PartOfSpeechTagType = Static<typeof PartOfSpeechTagTypeSchema>

export const PartOfSpeechTagSchema = Type.Object(
  {
    Tag: Type.Optional(
      Type.Intersect([
        PartOfSpeechTagTypeSchema,
        Type.Any({ description: 'Identifies the part of speech that the token represents.' }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The confidence that Amazon Comprehend has that the part of speech was correctly identified.',
        }),
      ]),
    ),
  },
  {
    ref: 'PartOfSpeechTag',
    description:
      'Identifies the part of speech represented by the token and gives the confidence that Amazon Comprehend has that the part of speech was correctly identified. For more information about the parts of speech that Amazon Comprehend can identify, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
  },
)

export type PartOfSpeechTag = Static<typeof PartOfSpeechTagSchema>

export const SyntaxTokenSchema = Type.Object(
  {
    TokenId: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'A unique identifier for a token.' }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The word that was recognized in the source text.' }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The zero-based offset from the beginning of the source text to the first character in the word.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The zero-based offset from the beginning of the source text to the last character in the word.',
        }),
      ]),
    ),
    PartOfSpeech: Type.Optional(
      Type.Intersect([
        PartOfSpeechTagSchema,
        Type.Any({
          description:
            'Provides the part of speech label and the confidence level that Amazon Comprehend has that the part of speech was correctly identified. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SyntaxToken',
    description:
      'Represents a work in the input text that was recognized and assigned a part of speech. There is one syntax token record for each word in the source text.',
  },
)

export type SyntaxToken = Static<typeof SyntaxTokenSchema>

export const ListOfSyntaxTokensSchema = Type.Array(SyntaxTokenSchema, { ref: 'ListOfSyntaxTokens' })

export type ListOfSyntaxTokens = Static<typeof ListOfSyntaxTokensSchema>

export const BatchDetectSyntaxItemResultSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The zero-based index of the document in the input list.' }),
      ]),
    ),
    SyntaxTokens: Type.Optional(
      Type.Intersect([
        ListOfSyntaxTokensSchema,
        Type.Any({
          description: 'The syntax tokens for the words in the document, one token for each word.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDetectSyntaxItemResult',
    description:
      'The result of calling the operation. The operation returns one object that is successfully processed by the operation.',
  },
)

export type BatchDetectSyntaxItemResult = Static<typeof BatchDetectSyntaxItemResultSchema>

export const ListOfDetectSyntaxResultSchema = Type.Array(BatchDetectSyntaxItemResultSchema, {
  ref: 'ListOfDetectSyntaxResult',
})

export type ListOfDetectSyntaxResult = Static<typeof ListOfDetectSyntaxResultSchema>

export const BatchDetectSyntaxResponseSchema = Type.Object(
  {
    ResultList: Type.Intersect([
      ListOfDetectSyntaxResultSchema,
      Type.Any({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
    ]),
    ErrorList: Type.Intersect([
      BatchItemErrorListSchema,
      Type.Any({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
    ]),
  },
  { ref: 'BatchDetectSyntaxResponse' },
)

export type BatchDetectSyntaxResponse = Static<typeof BatchDetectSyntaxResponseSchema>

export const SyntaxLanguageCodeSchema = Type.Union(
  [
    Type.Literal('en'),
    Type.Literal('es'),
    Type.Literal('fr'),
    Type.Literal('de'),
    Type.Literal('it'),
    Type.Literal('pt'),
  ],
  { ref: 'SyntaxLanguageCode' },
)

export type SyntaxLanguageCode = Static<typeof SyntaxLanguageCodeSchema>

export const BatchDetectSyntaxRequestSchema = Type.Object(
  {
    TextList: Type.Intersect([
      CustomerInputStringListSchema,
      Type.Any({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size for each document is 5 KB.',
      }),
    ]),
    LanguageCode: Type.Intersect([
      SyntaxLanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. You can specify any of the following languages supported by Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), or Portuguese ("pt"). All documents must be in the same language.',
      }),
    ]),
  },
  { ref: 'BatchDetectSyntaxRequest' },
)

export type BatchDetectSyntaxRequest = Static<typeof BatchDetectSyntaxRequestSchema>

export const ListOfDescriptiveMentionIndicesSchema = Type.Array(IntegerSchema, {
  ref: 'ListOfDescriptiveMentionIndices',
})

export type ListOfDescriptiveMentionIndices = Static<typeof ListOfDescriptiveMentionIndicesSchema>

export const TargetedSentimentEntityTypeSchema = Type.Union(
  [
    Type.Literal('PERSON'),
    Type.Literal('LOCATION'),
    Type.Literal('ORGANIZATION'),
    Type.Literal('FACILITY'),
    Type.Literal('BRAND'),
    Type.Literal('COMMERCIAL_ITEM'),
    Type.Literal('MOVIE'),
    Type.Literal('MUSIC'),
    Type.Literal('BOOK'),
    Type.Literal('SOFTWARE'),
    Type.Literal('GAME'),
    Type.Literal('PERSONAL_TITLE'),
    Type.Literal('EVENT'),
    Type.Literal('DATE'),
    Type.Literal('QUANTITY'),
    Type.Literal('ATTRIBUTE'),
    Type.Literal('OTHER'),
  ],
  { ref: 'TargetedSentimentEntityType' },
)

export type TargetedSentimentEntityType = Static<typeof TargetedSentimentEntityTypeSchema>

export const MentionSentimentSchema = Type.Object(
  {
    Sentiment: Type.Optional(
      Type.Intersect([
        SentimentTypeSchema,
        Type.Any({ description: 'The sentiment of the mention. ' }),
      ]),
    ),
    SentimentScore: Type.Optional(SentimentScoreSchema),
  },
  {
    ref: 'MentionSentiment',
    description:
      '<p>Contains the sentiment and sentiment score for one mention of an entity.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  },
)

export type MentionSentiment = Static<typeof MentionSentimentSchema>

export const TargetedSentimentMentionSchema = Type.Object(
  {
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'Model confidence that the entity is relevant. Value range is zero to one, where one is highest confidence.',
        }),
      ]),
    ),
    GroupScore: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The confidence that all the entities mentioned in the group relate to the same entity.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The text in the document that identifies the entity.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TargetedSentimentEntityTypeSchema,
        Type.Any({
          description:
            'The type of the entity. Amazon Comprehend supports a variety of <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html#how-targeted-sentiment-entities">entity types</a>.',
        }),
      ]),
    ),
    MentionSentiment: Type.Optional(
      Type.Intersect([
        MentionSentimentSchema,
        Type.Any({ description: 'Contains the sentiment and sentiment score for the mention.' }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The offset into the document text where the mention begins.' }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The offset into the document text where the mention ends.' }),
      ]),
    ),
  },
  {
    ref: 'TargetedSentimentMention',
    description:
      '<p>Information about one mention of an entity. The mention information includes the location of the mention in the text and the sentiment of the mention.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  },
)

export type TargetedSentimentMention = Static<typeof TargetedSentimentMentionSchema>

export const ListOfMentionsSchema = Type.Array(TargetedSentimentMentionSchema, {
  ref: 'ListOfMentions',
})

export type ListOfMentions = Static<typeof ListOfMentionsSchema>

export const TargetedSentimentEntitySchema = Type.Object(
  {
    DescriptiveMentionIndex: Type.Optional(
      Type.Intersect([
        ListOfDescriptiveMentionIndicesSchema,
        Type.Any({
          description:
            'One or more index into the Mentions array that provides the best name for the entity group.',
        }),
      ]),
    ),
    Mentions: Type.Optional(
      Type.Intersect([
        ListOfMentionsSchema,
        Type.Any({
          description:
            'An array of mentions of the entity in the document. The array represents a co-reference group. See <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html#how-targeted-sentiment-values"> Co-reference group</a> for an example. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetedSentimentEntity',
    description:
      '<p>Information about one of the entities found by targeted sentiment analysis.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  },
)

export type TargetedSentimentEntity = Static<typeof TargetedSentimentEntitySchema>

export const ListOfTargetedSentimentEntitiesSchema = Type.Array(TargetedSentimentEntitySchema, {
  ref: 'ListOfTargetedSentimentEntities',
})

export type ListOfTargetedSentimentEntities = Static<typeof ListOfTargetedSentimentEntitiesSchema>

export const BatchDetectTargetedSentimentItemResultSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The zero-based index of this result in the input list.' }),
      ]),
    ),
    Entities: Type.Optional(
      Type.Intersect([
        ListOfTargetedSentimentEntitiesSchema,
        Type.Any({ description: 'An array of targeted sentiment entities.' }),
      ]),
    ),
  },
  {
    ref: 'BatchDetectTargetedSentimentItemResult',
    description: 'Analysis results for one of the documents in the batch.',
  },
)

export type BatchDetectTargetedSentimentItemResult = Static<
  typeof BatchDetectTargetedSentimentItemResultSchema
>

export const ListOfDetectTargetedSentimentResultSchema = Type.Array(
  BatchDetectTargetedSentimentItemResultSchema,
  { ref: 'ListOfDetectTargetedSentimentResult' },
)

export type ListOfDetectTargetedSentimentResult = Static<
  typeof ListOfDetectTargetedSentimentResultSchema
>

export const BatchDetectTargetedSentimentResponseSchema = Type.Object(
  {
    ResultList: Type.Intersect([
      ListOfDetectTargetedSentimentResultSchema,
      Type.Any({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
    ]),
    ErrorList: Type.Intersect([
      BatchItemErrorListSchema,
      Type.Any({ description: 'List of errors that the operation can return.' }),
    ]),
  },
  { ref: 'BatchDetectTargetedSentimentResponse' },
)

export type BatchDetectTargetedSentimentResponse = Static<
  typeof BatchDetectTargetedSentimentResponseSchema
>

export const BatchDetectTargetedSentimentRequestSchema = Type.Object(
  {
    TextList: Type.Intersect([
      CustomerInputStringListSchema,
      Type.Any({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. Currently, English is the only supported language.',
      }),
    ]),
  },
  { ref: 'BatchDetectTargetedSentimentRequest' },
)

export type BatchDetectTargetedSentimentRequest = Static<
  typeof BatchDetectTargetedSentimentRequestSchema
>

export const DocumentClassSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the class.' })]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The confidence score that Amazon Comprehend has this class correctly attributed.',
        }),
      ]),
    ),
    Page: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Page number in the input document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentClass',
    description: 'Specifies the class that categorizes the document being analyzed',
  },
)

export type DocumentClass = Static<typeof DocumentClassSchema>

export const ListOfClassesSchema = Type.Array(DocumentClassSchema, { ref: 'ListOfClasses' })

export type ListOfClasses = Static<typeof ListOfClassesSchema>

export const DocumentLabelSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the label.' })]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The confidence score that Amazon Comprehend has this label correctly attributed.',
        }),
      ]),
    ),
    Page: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Page number where the label occurs. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentLabel',
    description:
      'Specifies one of the label or labels that categorize the document being analyzed.',
  },
)

export type DocumentLabel = Static<typeof DocumentLabelSchema>

export const ListOfLabelsSchema = Type.Array(DocumentLabelSchema, { ref: 'ListOfLabels' })

export type ListOfLabels = Static<typeof ListOfLabelsSchema>

export const ExtractedCharactersListItemSchema = Type.Object(
  {
    Page: Type.Optional(Type.Intersect([IntegerSchema, Type.Any({ description: 'Page number.' })])),
    Count: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Number of characters extracted from each page.' }),
      ]),
    ),
  },
  {
    ref: 'ExtractedCharactersListItem',
    description: 'Array of the number of characters extracted from each page.',
  },
)

export type ExtractedCharactersListItem = Static<typeof ExtractedCharactersListItemSchema>

export const ListOfExtractedCharactersSchema = Type.Array(ExtractedCharactersListItemSchema, {
  ref: 'ListOfExtractedCharacters',
})

export type ListOfExtractedCharacters = Static<typeof ListOfExtractedCharactersSchema>

export const DocumentMetadataSchema = Type.Object(
  {
    Pages: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Number of pages in the document.' }),
      ]),
    ),
    ExtractedCharacters: Type.Optional(
      Type.Intersect([
        ListOfExtractedCharactersSchema,
        Type.Any({
          description:
            'List of pages in the document, with the number of characters extracted from each page.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentMetadata',
    description: 'Information about the document, discovered during text extraction.',
  },
)

export type DocumentMetadata = Static<typeof DocumentMetadataSchema>

export const DocumentTypeSchema = Type.Union(
  [
    Type.Literal('NATIVE_PDF'),
    Type.Literal('SCANNED_PDF'),
    Type.Literal('MS_WORD'),
    Type.Literal('IMAGE'),
    Type.Literal('PLAIN_TEXT'),
    Type.Literal('TEXTRACT_DETECT_DOCUMENT_TEXT_JSON'),
    Type.Literal('TEXTRACT_ANALYZE_DOCUMENT_JSON'),
  ],
  { ref: 'DocumentType' },
)

export type DocumentType = Static<typeof DocumentTypeSchema>

export const DocumentTypeListItemSchema = Type.Object(
  {
    Page: Type.Optional(Type.Intersect([IntegerSchema, Type.Any({ description: 'Page number.' })])),
    Type: Type.Optional(
      Type.Intersect([DocumentTypeSchema, Type.Any({ description: 'Document type.' })]),
    ),
  },
  { ref: 'DocumentTypeListItem', description: 'Document type for each page in the document.' },
)

export type DocumentTypeListItem = Static<typeof DocumentTypeListItemSchema>

export const ListOfDocumentTypeSchema = Type.Array(DocumentTypeListItemSchema, {
  ref: 'ListOfDocumentType',
})

export type ListOfDocumentType = Static<typeof ListOfDocumentTypeSchema>

export const PageBasedErrorCodeSchema = Type.Union(
  [
    Type.Literal('TEXTRACT_BAD_PAGE'),
    Type.Literal('TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED'),
    Type.Literal('PAGE_CHARACTERS_EXCEEDED'),
    Type.Literal('PAGE_SIZE_EXCEEDED'),
    Type.Literal('INTERNAL_SERVER_ERROR'),
  ],
  { ref: 'PageBasedErrorCode' },
)

export type PageBasedErrorCode = Static<typeof PageBasedErrorCodeSchema>

export const ErrorsListItemSchema = Type.Object(
  {
    Page: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Page number where the error occurred.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        PageBasedErrorCodeSchema,
        Type.Any({ description: 'Error code for the cause of the error.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Text message explaining the reason for the error.' }),
      ]),
    ),
  },
  {
    ref: 'ErrorsListItem',
    description:
      '<p>Text extraction encountered one or more page-level errors in the input document.</p> <p>The <code>ErrorCode</code> contains one of the following values:</p> <ul> <li> <p>TEXTRACT_BAD_PAGE - Amazon Textract cannot read the page. For more information about page limits in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-document.html"> Page Quotas in Amazon Textract</a>.</p> </li> <li> <p>TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED - The number of requests exceeded your throughput limit. For more information about throughput quotas in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-quotas-explained.html"> Default quotas in Amazon Textract</a>.</p> </li> <li> <p>PAGE_CHARACTERS_EXCEEDED - Too many text characters on the page (10,000 characters maximum).</p> </li> <li> <p>PAGE_SIZE_EXCEEDED - The maximum page size is 10 MB.</p> </li> <li> <p>INTERNAL_SERVER_ERROR - The request encountered a service issue. Try the API request again.</p> </li> </ul>',
  },
)

export type ErrorsListItem = Static<typeof ErrorsListItemSchema>

export const ListOfErrorsSchema = Type.Array(ErrorsListItemSchema, { ref: 'ListOfErrors' })

export type ListOfErrors = Static<typeof ListOfErrorsSchema>

export const PageBasedWarningCodeSchema = Type.Union(
  [
    Type.Literal('INFERENCING_PLAINTEXT_WITH_NATIVE_TRAINED_MODEL'),
    Type.Literal('INFERENCING_NATIVE_DOCUMENT_WITH_PLAINTEXT_TRAINED_MODEL'),
  ],
  { ref: 'PageBasedWarningCode' },
)

export type PageBasedWarningCode = Static<typeof PageBasedWarningCodeSchema>

export const WarningsListItemSchema = Type.Object(
  {
    Page: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Page number in the input document.' }),
      ]),
    ),
    WarnCode: Type.Optional(
      Type.Intersect([
        PageBasedWarningCodeSchema,
        Type.Any({ description: 'The type of warning.' }),
      ]),
    ),
    WarnMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Text message associated with the warning.' }),
      ]),
    ),
  },
  {
    ref: 'WarningsListItem',
    description:
      '<p>The system identified one of the following warnings while processing the input document:</p> <ul> <li> <p>The document to classify is plain text, but the classifier is a native model.</p> </li> <li> <p>The document to classify is semi-structured, but the classifier is a plain-text model.</p> </li> </ul>',
  },
)

export type WarningsListItem = Static<typeof WarningsListItemSchema>

export const ListOfWarningsSchema = Type.Array(WarningsListItemSchema, { ref: 'ListOfWarnings' })

export type ListOfWarnings = Static<typeof ListOfWarningsSchema>

export const ClassifyDocumentResponseSchema = Type.Object(
  {
    Classes: Type.Optional(
      Type.Intersect([
        ListOfClassesSchema,
        Type.Any({
          description:
            'The classes used by the document being analyzed. These are used for multi-class trained models. Individual classes are mutually exclusive and each document is expected to have only a single class assigned to it. For example, an animal can be a dog or a cat, but not both at the same time. ',
        }),
      ]),
    ),
    Labels: Type.Optional(
      Type.Intersect([
        ListOfLabelsSchema,
        Type.Any({
          description:
            'The labels used the document being analyzed. These are used for multi-label trained models. Individual labels represent different categories that are related in some manner and are not mutually exclusive. For example, a movie can be just an action movie, or it can be an action movie, a science fiction movie, and a comedy, all at the same time. ',
        }),
      ]),
    ),
    DocumentMetadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataSchema,
        Type.Any({
          description:
            'Extraction information about the document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
        }),
      ]),
    ),
    DocumentType: Type.Optional(
      Type.Intersect([
        ListOfDocumentTypeSchema,
        Type.Any({
          description:
            'The document type for each page in the input document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
        }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        ListOfErrorsSchema,
        Type.Any({
          description:
            'Page-level errors that the system detected while processing the input document. The field is empty if the system encountered no errors.',
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        ListOfWarningsSchema,
        Type.Any({
          description:
            '<p>Warnings detected while processing the input document. The response includes a warning if there is a mismatch between the input document type and the model type associated with the endpoint that you specified. The response can also include warnings for individual pages that have a mismatch. </p> <p>The field is empty if the system generated no warnings.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ClassifyDocumentResponse' },
)

export type ClassifyDocumentResponse = Static<typeof ClassifyDocumentResponseSchema>

export const DocumentClassifierEndpointArnSchema = Type.String({
  ref: 'DocumentClassifierEndpointArn',
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier-endpoint/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export type DocumentClassifierEndpointArn = Static<typeof DocumentClassifierEndpointArnSchema>

export const SemiStructuredDocumentBlobSchema = Type.String({
  ref: 'SemiStructuredDocumentBlob',
  minLength: 1,
})

export type SemiStructuredDocumentBlob = Static<typeof SemiStructuredDocumentBlobSchema>

export const DocumentReadActionSchema = Type.Union(
  [Type.Literal('TEXTRACT_DETECT_DOCUMENT_TEXT'), Type.Literal('TEXTRACT_ANALYZE_DOCUMENT')],
  { ref: 'DocumentReadAction' },
)

export type DocumentReadAction = Static<typeof DocumentReadActionSchema>

export const DocumentReadModeSchema = Type.Union(
  [Type.Literal('SERVICE_DEFAULT'), Type.Literal('FORCE_DOCUMENT_READ_ACTION')],
  { ref: 'DocumentReadMode' },
)

export type DocumentReadMode = Static<typeof DocumentReadModeSchema>

export const DocumentReadFeatureTypesSchema = Type.Union(
  [Type.Literal('TABLES'), Type.Literal('FORMS')],
  {
    ref: 'DocumentReadFeatureTypes',
    description:
      '<p>Specifies the type of Amazon Textract features to apply. If you chose <code>TEXTRACT_ANALYZE_DOCUMENT</code> as the read action, you must specify one or both of the following values:</p> <ul> <li> <p> <code>TABLES</code> - Returns additional information about any tables that are detected in the input document. </p> </li> <li> <p> <code>FORMS</code> - Returns additional information about any forms that are detected in the input document. </p> </li> </ul>',
  },
)

export type DocumentReadFeatureTypes = Static<typeof DocumentReadFeatureTypesSchema>

export const ListOfDocumentReadFeatureTypesSchema = Type.Array(DocumentReadFeatureTypesSchema, {
  ref: 'ListOfDocumentReadFeatureTypes',
  minItems: 1,
  maxItems: 2,
})

export type ListOfDocumentReadFeatureTypes = Static<typeof ListOfDocumentReadFeatureTypesSchema>

export const DocumentReaderConfigSchema = Type.Object(
  {
    DocumentReadAction: Type.Intersect([
      DocumentReadActionSchema,
      Type.Any({
        description:
          '<p>This field defines the Amazon Textract API operation that Amazon Comprehend uses to extract text from PDF files and image files. Enter one of the following values:</p> <ul> <li> <p> <code>TEXTRACT_DETECT_DOCUMENT_TEXT</code> - The Amazon Comprehend service uses the <code>DetectDocumentText</code> API operation. </p> </li> <li> <p> <code>TEXTRACT_ANALYZE_DOCUMENT</code> - The Amazon Comprehend service uses the <code>AnalyzeDocument</code> API operation. </p> </li> </ul>',
      }),
    ]),
    DocumentReadMode: Type.Optional(
      Type.Intersect([
        DocumentReadModeSchema,
        Type.Any({
          description:
            '<p>Determines the text extraction actions for PDF files. Enter one of the following values:</p> <ul> <li> <p> <code>SERVICE_DEFAULT</code> - use the Amazon Comprehend service defaults for PDF files.</p> </li> <li> <p> <code>FORCE_DOCUMENT_READ_ACTION</code> - Amazon Comprehend uses the Textract API specified by DocumentReadAction for all PDF files, including digital PDF files. </p> </li> </ul>',
        }),
      ]),
    ),
    FeatureTypes: Type.Optional(
      Type.Intersect([
        ListOfDocumentReadFeatureTypesSchema,
        Type.Any({
          description:
            '<p>Specifies the type of Amazon Textract features to apply. If you chose <code>TEXTRACT_ANALYZE_DOCUMENT</code> as the read action, you must specify one or both of the following values:</p> <ul> <li> <p> <code>TABLES</code> - Returns information about any tables that are detected in the input document. </p> </li> <li> <p> <code>FORMS</code> - Returns information and the data from any forms that are detected in the input document. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentReaderConfig',
    description:
      '<p>Provides configuration parameters to override the default actions for extracting text from PDF documents and image files. </p> <p> By default, Amazon Comprehend performs the following actions to extract text from files, based on the input file type: </p> <ul> <li> <p> <b>Word files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Digital PDF files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Image files and scanned PDF files</b> - Amazon Comprehend uses the Amazon Textract <code>DetectDocumentText</code> API to extract the text. </p> </li> </ul> <p> <code>DocumentReaderConfig</code> does not apply to plain text files or Word files.</p> <p> For image files and PDF documents, you can override these default actions using the fields listed below. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-set-textract-options.html"> Setting text extraction options</a> in the Comprehend Developer Guide. </p>',
  },
)

export type DocumentReaderConfig = Static<typeof DocumentReaderConfigSchema>

export const ClassifyDocumentRequestSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        CustomerInputStringSchema,
        Type.Any({
          description:
            'The document text to be analyzed. If you enter text using this parameter, do not use the <code>Bytes</code> parameter.',
        }),
      ]),
    ),
    EndpointArn: Type.Intersect([
      DocumentClassifierEndpointArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Number (ARN) of the endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      }),
    ]),
    Bytes: Type.Optional(
      Type.Intersect([
        SemiStructuredDocumentBlobSchema,
        Type.Any({
          description:
            '<p>Use the <code>Bytes</code> parameter to input a text, PDF, Word or image file. You can also use the <code>Bytes</code> parameter to input an Amazon Textract <code>DetectDocumentText</code> or <code>AnalyzeDocument</code> output file.</p> <p>Provide the input document as a sequence of base64-encoded bytes. If your code uses an Amazon Web Services SDK to classify documents, the SDK may encode the document file bytes for you. </p> <p>The maximum length of this field depends on the input document type. For details, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync.html"> Inputs for real-time custom analysis</a> in the Comprehend Developer Guide. </p> <p>If you use the <code>Bytes</code> parameter, do not use the <code>Text</code> parameter.</p>',
        }),
      ]),
    ),
    DocumentReaderConfig: Type.Optional(
      Type.Intersect([
        DocumentReaderConfigSchema,
        Type.Any({
          description:
            'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
        }),
      ]),
    ),
  },
  { ref: 'ClassifyDocumentRequest' },
)

export type ClassifyDocumentRequest = Static<typeof ClassifyDocumentRequestSchema>

export const ResourceUnavailableExceptionSchema = Type.Any({ ref: 'ResourceUnavailableException' })

export type ResourceUnavailableException = Static<typeof ResourceUnavailableExceptionSchema>

export const PiiEntityTypeSchema = Type.Union(
  [
    Type.Literal('BANK_ACCOUNT_NUMBER'),
    Type.Literal('BANK_ROUTING'),
    Type.Literal('CREDIT_DEBIT_NUMBER'),
    Type.Literal('CREDIT_DEBIT_CVV'),
    Type.Literal('CREDIT_DEBIT_EXPIRY'),
    Type.Literal('PIN'),
    Type.Literal('EMAIL'),
    Type.Literal('ADDRESS'),
    Type.Literal('NAME'),
    Type.Literal('PHONE'),
    Type.Literal('SSN'),
    Type.Literal('DATE_TIME'),
    Type.Literal('PASSPORT_NUMBER'),
    Type.Literal('DRIVER_ID'),
    Type.Literal('URL'),
    Type.Literal('AGE'),
    Type.Literal('USERNAME'),
    Type.Literal('PASSWORD'),
    Type.Literal('AWS_ACCESS_KEY'),
    Type.Literal('AWS_SECRET_KEY'),
    Type.Literal('IP_ADDRESS'),
    Type.Literal('MAC_ADDRESS'),
    Type.Literal('ALL'),
    Type.Literal('LICENSE_PLATE'),
    Type.Literal('VEHICLE_IDENTIFICATION_NUMBER'),
    Type.Literal('UK_NATIONAL_INSURANCE_NUMBER'),
    Type.Literal('CA_SOCIAL_INSURANCE_NUMBER'),
    Type.Literal('US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER'),
    Type.Literal('UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER'),
    Type.Literal('IN_PERMANENT_ACCOUNT_NUMBER'),
    Type.Literal('IN_NREGA'),
    Type.Literal('INTERNATIONAL_BANK_ACCOUNT_NUMBER'),
    Type.Literal('SWIFT_CODE'),
    Type.Literal('UK_NATIONAL_HEALTH_SERVICE_NUMBER'),
    Type.Literal('CA_HEALTH_NUMBER'),
    Type.Literal('IN_AADHAAR'),
    Type.Literal('IN_VOTER_NUMBER'),
  ],
  { ref: 'PiiEntityType' },
)

export type PiiEntityType = Static<typeof PiiEntityTypeSchema>

export const EntityLabelSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([PiiEntityTypeSchema, Type.Any({ description: 'The name of the label.' })]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityLabel',
    description:
      'Specifies one of the label or labels that categorize the personally identifiable information (PII) entity being analyzed.',
  },
)

export type EntityLabel = Static<typeof EntityLabelSchema>

export const ListOfEntityLabelsSchema = Type.Array(EntityLabelSchema, { ref: 'ListOfEntityLabels' })

export type ListOfEntityLabels = Static<typeof ListOfEntityLabelsSchema>

export const ContainsPiiEntitiesResponseSchema = Type.Object(
  {
    Labels: Type.Optional(
      Type.Intersect([
        ListOfEntityLabelsSchema,
        Type.Any({
          description:
            'The labels used in the document being analyzed. Individual labels represent personally identifiable information (PII) entity types.',
        }),
      ]),
    ),
  },
  { ref: 'ContainsPiiEntitiesResponse' },
)

export type ContainsPiiEntitiesResponse = Static<typeof ContainsPiiEntitiesResponseSchema>

export const ContainsPiiEntitiesRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A UTF-8 text string. The maximum string size is 100 KB.' }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. Currently, English is the only valid language.',
      }),
    ]),
  },
  { ref: 'ContainsPiiEntitiesRequest' },
)

export type ContainsPiiEntitiesRequest = Static<typeof ContainsPiiEntitiesRequestSchema>

export const ComprehendDatasetArnSchema = Type.String({
  ref: 'ComprehendDatasetArn',
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel/[a-zA-Z0-9](-*[a-zA-Z0-9])*/dataset/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export type ComprehendDatasetArn = Static<typeof ComprehendDatasetArnSchema>

export const CreateDatasetResponseSchema = Type.Object(
  {
    DatasetArn: Type.Optional(
      Type.Intersect([
        ComprehendDatasetArnSchema,
        Type.Any({ description: 'The ARN of the dataset.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetResponse' },
)

export type CreateDatasetResponse = Static<typeof CreateDatasetResponseSchema>

export const ComprehendFlywheelArnSchema = Type.String({
  ref: 'ComprehendFlywheelArn',
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export type ComprehendFlywheelArn = Static<typeof ComprehendFlywheelArnSchema>

export const ComprehendArnNameSchema = Type.String({
  ref: 'ComprehendArnName',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  maxLength: 63,
})

export type ComprehendArnName = Static<typeof ComprehendArnNameSchema>

export const DatasetTypeSchema = Type.Union([Type.Literal('TRAIN'), Type.Literal('TEST')], {
  ref: 'DatasetType',
})

export type DatasetType = Static<typeof DatasetTypeSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$',
  maxLength: 2048,
})

export type Description = Static<typeof DescriptionSchema>

export const AttributeNamesListItemSchema = Type.String({
  ref: 'AttributeNamesListItem',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  minLength: 1,
  maxLength: 63,
})

export type AttributeNamesListItem = Static<typeof AttributeNamesListItemSchema>

export const AttributeNamesListSchema = Type.Array(AttributeNamesListItemSchema, {
  ref: 'AttributeNamesList',
})

export type AttributeNamesList = Static<typeof AttributeNamesListSchema>

export const S3UriSchema = Type.String({
  ref: 'S3Uri',
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 1024,
})

export type S3Uri = Static<typeof S3UriSchema>

export const AugmentedManifestsDocumentTypeFormatSchema = Type.Union(
  [Type.Literal('PLAIN_TEXT_DOCUMENT'), Type.Literal('SEMI_STRUCTURED_DOCUMENT')],
  { ref: 'AugmentedManifestsDocumentTypeFormat' },
)

export type AugmentedManifestsDocumentTypeFormat = Static<
  typeof AugmentedManifestsDocumentTypeFormatSchema
>

export const DatasetAugmentedManifestsListItemSchema = Type.Object(
  {
    AttributeNames: Type.Intersect([
      AttributeNamesListSchema,
      Type.Any({
        description:
          '<p>The JSON attribute that contains the annotations for your training documents. The number of attribute names that you specify depends on whether your augmented manifest file is the output of a single labeling job or a chained labeling job.</p> <p>If your file is the output of a single labeling job, specify the LabelAttributeName key that was used when the job was created in Ground Truth.</p> <p>If your file is the output of a chained labeling job, specify the LabelAttributeName key for one or more jobs in the chain. Each LabelAttributeName key provides the annotations from an individual job.</p>',
      }),
    ]),
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({ description: 'The Amazon S3 location of the augmented manifest file.' }),
    ]),
    AnnotationDataS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The S3 prefix to the annotation files that are referred in the augmented manifest file.',
        }),
      ]),
    ),
    SourceDocumentsS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The S3 prefix to the source files (PDFs) that are referred to in the augmented manifest file.',
        }),
      ]),
    ),
    DocumentType: Type.Optional(
      Type.Intersect([
        AugmentedManifestsDocumentTypeFormatSchema,
        Type.Any({
          description:
            "<p>The type of augmented manifest. If you don't specify, the default is PlainTextDocument. </p> <p> <code>PLAIN_TEXT_DOCUMENT</code> A document type that represents any unicode text that is encoded in UTF-8.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetAugmentedManifestsListItem',
    description:
      'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  },
)

export type DatasetAugmentedManifestsListItem = Static<
  typeof DatasetAugmentedManifestsListItemSchema
>

export const DatasetAugmentedManifestsListSchema = Type.Array(
  DatasetAugmentedManifestsListItemSchema,
  { ref: 'DatasetAugmentedManifestsList' },
)

export type DatasetAugmentedManifestsList = Static<typeof DatasetAugmentedManifestsListSchema>

export const DatasetDataFormatSchema = Type.Union(
  [Type.Literal('COMPREHEND_CSV'), Type.Literal('AUGMENTED_MANIFEST')],
  { ref: 'DatasetDataFormat' },
)

export type DatasetDataFormat = Static<typeof DatasetDataFormatSchema>

export const LabelDelimiterSchema = Type.String({
  ref: 'LabelDelimiter',
  pattern: '^[ ~!@#$%^*\\-_+=|\\\\:;\\t>?/]$',
  minLength: 1,
  maxLength: 1,
})

export type LabelDelimiter = Static<typeof LabelDelimiterSchema>

export const DatasetDocumentClassifierInputDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          '<p>The Amazon S3 URI for the input data. The S3 bucket must be in the same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of input files.</p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
      }),
    ]),
    LabelDelimiter: Type.Optional(
      Type.Intersect([
        LabelDelimiterSchema,
        Type.Any({
          description:
            "Indicates the delimiter used to separate each label for training a multi-label classifier. The default delimiter between labels is a pipe (|). You can use a different character as a delimiter (if it's an allowed character) by specifying it under Delimiter for labels. If the training documents use a delimiter other than the default or the delimiter you specify, the labels on that line will be combined to make a single unique label, such as LABELLABELLABEL.",
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetDocumentClassifierInputDataConfig',
    description:
      '<p>Describes the dataset input data configuration for a document classifier model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  },
)

export type DatasetDocumentClassifierInputDataConfig = Static<
  typeof DatasetDocumentClassifierInputDataConfigSchema
>

export const DatasetEntityRecognizerAnnotationsSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          ' Specifies the Amazon S3 location where the training documents for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
      }),
    ]),
  },
  {
    ref: 'DatasetEntityRecognizerAnnotations',
    description: 'Describes the annotations associated with a entity recognizer.',
  },
)

export type DatasetEntityRecognizerAnnotations = Static<
  typeof DatasetEntityRecognizerAnnotationsSchema
>

export const InputFormatSchema = Type.Union(
  [Type.Literal('ONE_DOC_PER_FILE'), Type.Literal('ONE_DOC_PER_LINE')],
  { ref: 'InputFormat' },
)

export type InputFormat = Static<typeof InputFormatSchema>

export const DatasetEntityRecognizerDocumentsSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          ' Specifies the Amazon S3 location where the documents for the dataset are located. ',
      }),
    ]),
    InputFormat: Type.Optional(
      Type.Intersect([
        InputFormatSchema,
        Type.Any({
          description:
            ' Specifies how the text in an input file should be processed. This is optional, and the default is ONE_DOC_PER_LINE. ONE_DOC_PER_FILE - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers. ONE_DOC_PER_LINE - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetEntityRecognizerDocuments',
    description: 'Describes the documents submitted with a dataset for an entity recognizer model.',
  },
)

export type DatasetEntityRecognizerDocuments = Static<typeof DatasetEntityRecognizerDocumentsSchema>

export const DatasetEntityRecognizerEntityListSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description: 'Specifies the Amazon S3 location where the entity list is located.',
      }),
    ]),
  },
  {
    ref: 'DatasetEntityRecognizerEntityList',
    description:
      '<p>Describes the dataset entity list for an entity recognizer model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-training-data-cer.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  },
)

export type DatasetEntityRecognizerEntityList = Static<
  typeof DatasetEntityRecognizerEntityListSchema
>

export const DatasetEntityRecognizerInputDataConfigSchema = Type.Object(
  {
    Annotations: Type.Optional(
      Type.Intersect([
        DatasetEntityRecognizerAnnotationsSchema,
        Type.Any({
          description:
            'The S3 location of the annotation documents for your custom entity recognizer.',
        }),
      ]),
    ),
    Documents: Type.Intersect([
      DatasetEntityRecognizerDocumentsSchema,
      Type.Any({
        description:
          'The format and location of the training documents for your custom entity recognizer.',
      }),
    ]),
    EntityList: Type.Optional(
      Type.Intersect([
        DatasetEntityRecognizerEntityListSchema,
        Type.Any({
          description: 'The S3 location of the entity list for your custom entity recognizer.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetEntityRecognizerInputDataConfig',
    description:
      'Specifies the format and location of the input data. You must provide either the <code>Annotations</code> parameter or the <code>EntityList</code> parameter.',
  },
)

export type DatasetEntityRecognizerInputDataConfig = Static<
  typeof DatasetEntityRecognizerInputDataConfigSchema
>

export const DatasetInputDataConfigSchema = Type.Object(
  {
    AugmentedManifests: Type.Optional(
      Type.Intersect([
        DatasetAugmentedManifestsListSchema,
        Type.Any({
          description:
            'A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth. ',
        }),
      ]),
    ),
    DataFormat: Type.Optional(
      Type.Intersect([
        DatasetDataFormatSchema,
        Type.Any({
          description:
            '<p> <code>COMPREHEND_CSV</code>: The data format is a two-column CSV file, where the first column contains labels and the second column contains documents.</p> <p> <code>AUGMENTED_MANIFEST</code>: The data format </p>',
        }),
      ]),
    ),
    DocumentClassifierInputDataConfig: Type.Optional(
      Type.Intersect([
        DatasetDocumentClassifierInputDataConfigSchema,
        Type.Any({
          description:
            '<p>The input properties for training a document classifier model. </p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
        }),
      ]),
    ),
    EntityRecognizerInputDataConfig: Type.Optional(
      Type.Intersect([
        DatasetEntityRecognizerInputDataConfigSchema,
        Type.Any({ description: 'The input properties for training an entity recognizer model.' }),
      ]),
    ),
  },
  {
    ref: 'DatasetInputDataConfig',
    description: 'Specifies the format and location of the input data for the dataset.',
  },
)

export type DatasetInputDataConfig = Static<typeof DatasetInputDataConfigSchema>

export const ClientRequestTokenStringSchema = Type.String({
  ref: 'ClientRequestTokenString',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestTokenString = Static<typeof ClientRequestTokenStringSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'The initial part of a key-value pair that forms a tag associated with a given resource. For instance, if you want to show which resources are used by which departments, you might use “Department” as the key portion of the pair, with multiple possible values such as “sales,” “legal,” and “administration.” ',
      }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            ' The second part of a key-value pair that forms a tag associated with a given resource. For instance, if you want to show which resources are used by which departments, you might use “Department” as the initial (key) portion of the pair, with a value of “sales” to indicate the sales department. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with the key-value pair ‘Department’:’Sales’ might be added to a resource to indicate its use by a particular department. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    FlywheelArn: Type.Intersect([
      ComprehendFlywheelArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Number (ARN) of the flywheel of the flywheel to receive the data.',
      }),
    ]),
    DatasetName: Type.Intersect([
      ComprehendArnNameSchema,
      Type.Any({ description: 'Name of the dataset.' }),
    ]),
    DatasetType: Type.Optional(
      Type.Intersect([
        DatasetTypeSchema,
        Type.Any({
          description:
            'The dataset type. You can specify that the data in a dataset is for training the model or for testing the model.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'Description of the dataset.' })]),
    ),
    InputDataConfig: Type.Intersect([
      DatasetInputDataConfigSchema,
      Type.Any({
        description:
          'Information about the input data configuration. The type of input data varies based on the format of the input and whether the data is for a classifier model or an entity recognition model.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'Tags for the dataset.' })]),
    ),
  },
  { ref: 'CreateDatasetRequest' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ResourceLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = Static<typeof ResourceLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DocumentClassifierArnSchema = Type.String({
  ref: 'DocumentClassifierArn',
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier/[a-zA-Z0-9](-*[a-zA-Z0-9])*(/version/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?',
  maxLength: 256,
})

export type DocumentClassifierArn = Static<typeof DocumentClassifierArnSchema>

export const CreateDocumentClassifierResponseSchema = Type.Object(
  {
    DocumentClassifierArn: Type.Optional(
      Type.Intersect([
        DocumentClassifierArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that identifies the document classifier.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDocumentClassifierResponse' },
)

export type CreateDocumentClassifierResponse = Static<typeof CreateDocumentClassifierResponseSchema>

export const VersionNameSchema = Type.String({
  ref: 'VersionName',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  maxLength: 63,
})

export type VersionName = Static<typeof VersionNameSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'IamRoleArn',
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const DocumentClassifierDataFormatSchema = Type.Union(
  [Type.Literal('COMPREHEND_CSV'), Type.Literal('AUGMENTED_MANIFEST')],
  { ref: 'DocumentClassifierDataFormat' },
)

export type DocumentClassifierDataFormat = Static<typeof DocumentClassifierDataFormatSchema>

export const SplitSchema = Type.Union([Type.Literal('TRAIN'), Type.Literal('TEST')], {
  ref: 'Split',
})

export type Split = Static<typeof SplitSchema>

export const AugmentedManifestsListItemSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({ description: 'The Amazon S3 location of the augmented manifest file.' }),
    ]),
    Split: Type.Optional(
      Type.Intersect([
        SplitSchema,
        Type.Any({
          description:
            "<p>The purpose of the data you've provided in the augmented manifest. You can either train or test this data. If you don't specify, the default is train.</p> <p>TRAIN - all of the documents in the manifest will be used for training. If no test documents are provided, Amazon Comprehend will automatically reserve a portion of the training documents for testing.</p> <p> TEST - all of the documents in the manifest will be used for testing.</p>",
        }),
      ]),
    ),
    AttributeNames: Type.Intersect([
      AttributeNamesListSchema,
      Type.Any({
        description:
          '<p>The JSON attribute that contains the annotations for your training documents. The number of attribute names that you specify depends on whether your augmented manifest file is the output of a single labeling job or a chained labeling job.</p> <p>If your file is the output of a single labeling job, specify the LabelAttributeName key that was used when the job was created in Ground Truth.</p> <p>If your file is the output of a chained labeling job, specify the LabelAttributeName key for one or more jobs in the chain. Each LabelAttributeName key provides the annotations from an individual job.</p>',
      }),
    ]),
    AnnotationDataS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The S3 prefix to the annotation files that are referred in the augmented manifest file.',
        }),
      ]),
    ),
    SourceDocumentsS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The S3 prefix to the source files (PDFs) that are referred to in the augmented manifest file.',
        }),
      ]),
    ),
    DocumentType: Type.Optional(
      Type.Intersect([
        AugmentedManifestsDocumentTypeFormatSchema,
        Type.Any({
          description:
            "<p>The type of augmented manifest. PlainTextDocument or SemiStructuredDocument. If you don't specify, the default is PlainTextDocument. </p> <ul> <li> <p> <code>PLAIN_TEXT_DOCUMENT</code> A document type that represents any unicode text that is encoded in UTF-8.</p> </li> <li> <p> <code>SEMI_STRUCTURED_DOCUMENT</code> A document type with positional and structural context, like a PDF. For training with Amazon Comprehend, only PDFs are supported. For inference, Amazon Comprehend support PDFs, DOCX and TXT.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'AugmentedManifestsListItem',
    description:
      'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  },
)

export type AugmentedManifestsListItem = Static<typeof AugmentedManifestsListItemSchema>

export const DocumentClassifierAugmentedManifestsListSchema = Type.Array(
  AugmentedManifestsListItemSchema,
  { ref: 'DocumentClassifierAugmentedManifestsList' },
)

export type DocumentClassifierAugmentedManifestsList = Static<
  typeof DocumentClassifierAugmentedManifestsListSchema
>

export const DocumentClassifierDocumentTypeFormatSchema = Type.Union(
  [Type.Literal('PLAIN_TEXT_DOCUMENT'), Type.Literal('SEMI_STRUCTURED_DOCUMENT')],
  { ref: 'DocumentClassifierDocumentTypeFormat' },
)

export type DocumentClassifierDocumentTypeFormat = Static<
  typeof DocumentClassifierDocumentTypeFormatSchema
>

export const DocumentClassifierDocumentsSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          'The S3 URI location of the training documents specified in the S3Uri CSV file.',
      }),
    ]),
    TestS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The S3 URI location of the test documents included in the TestS3Uri CSV file. This field is not required if you do not specify a test CSV file.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentClassifierDocuments',
    description:
      'The location of the training documents. This parameter is required in a request to create a native classifier model.',
  },
)

export type DocumentClassifierDocuments = Static<typeof DocumentClassifierDocumentsSchema>

export const DocumentClassifierInputDataConfigSchema = Type.Object(
  {
    DataFormat: Type.Optional(
      Type.Intersect([
        DocumentClassifierDataFormatSchema,
        Type.Any({
          description:
            "<p>The format of your training data:</p> <ul> <li> <p> <code>COMPREHEND_CSV</code>: A two-column CSV file, where labels are provided in the first column, and documents are provided in the second. If you use this value, you must provide the <code>S3Uri</code> parameter in your request.</p> </li> <li> <p> <code>AUGMENTED_MANIFEST</code>: A labeled dataset that is produced by Amazon SageMaker Ground Truth. This file is in JSON lines format. Each line is a complete JSON object that contains a training document and its associated labels. </p> <p>If you use this value, you must provide the <code>AugmentedManifests</code> parameter in your request.</p> </li> </ul> <p>If you don't specify a value, Amazon Comprehend uses <code>COMPREHEND_CSV</code> as the default.</p>",
        }),
      ]),
    ),
    S3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            '<p>The Amazon S3 URI for the input data. The S3 bucket must be in the same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of input files.</p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
        }),
      ]),
    ),
    TestS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'This specifies the Amazon S3 location where the test annotations for an entity recognizer are located. The URI must be in the same Amazon Web Services Region as the API endpoint that you are calling. ',
        }),
      ]),
    ),
    LabelDelimiter: Type.Optional(
      Type.Intersect([
        LabelDelimiterSchema,
        Type.Any({
          description:
            "Indicates the delimiter used to separate each label for training a multi-label classifier. The default delimiter between labels is a pipe (|). You can use a different character as a delimiter (if it's an allowed character) by specifying it under Delimiter for labels. If the training documents use a delimiter other than the default or the delimiter you specify, the labels on that line will be combined to make a single unique label, such as LABELLABELLABEL.",
        }),
      ]),
    ),
    AugmentedManifests: Type.Optional(
      Type.Intersect([
        DocumentClassifierAugmentedManifestsListSchema,
        Type.Any({
          description:
            '<p>A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>AUGMENTED_MANIFEST</code>.</p>',
        }),
      ]),
    ),
    DocumentType: Type.Optional(
      Type.Intersect([
        DocumentClassifierDocumentTypeFormatSchema,
        Type.Any({
          description:
            'The type of input documents for training the model. Provide plain-text documents to create a plain-text model, and provide semi-structured documents to create a native model.',
        }),
      ]),
    ),
    Documents: Type.Optional(
      Type.Intersect([
        DocumentClassifierDocumentsSchema,
        Type.Any({
          description:
            'The S3 location of the training documents. This parameter is required in a request to create a native classifier model.',
        }),
      ]),
    ),
    DocumentReaderConfig: Type.Optional(DocumentReaderConfigSchema),
  },
  {
    ref: 'DocumentClassifierInputDataConfig',
    description:
      '<p>The input properties for training a document classifier. </p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  },
)

export type DocumentClassifierInputDataConfig = Static<
  typeof DocumentClassifierInputDataConfigSchema
>

export const KmsKeyIdSchema = Type.String({
  ref: 'KmsKeyId',
  pattern: '^\\p{ASCII}+$',
  maxLength: 2048,
})

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const DocumentClassifierOutputDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            '<p>When you use the <code>OutputDataConfig</code> object while creating a custom classifier, you specify the Amazon S3 location where you want to write the confusion matrix and other output files. The URI must be in the same Region as the API endpoint that you are calling. The location is used as the prefix for the actual location of this output file.</p> <p>When the custom classifier job is finished, the service creates the output file in a directory specific to the job. The <code>S3Uri</code> field contains the location of the output file, called <code>output.tar.gz</code>. It is a compressed archive that contains the confusion matrix.</p>',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job. The KmsKeyId can be one of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>KMS Key Alias: <code>"alias/ExampleAlias"</code> </p> </li> <li> <p>ARN of a KMS Key Alias: <code>"arn:aws:kms:us-west-2:111122223333:alias/ExampleAlias"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    FlywheelStatsS3Prefix: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The Amazon S3 prefix for the data lake location of the flywheel statistics.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentClassifierOutputDataConfig',
    description:
      'Provide the location for output data from a custom classifier job. This field is mandatory if you are training a native classifier model.',
  },
)

export type DocumentClassifierOutputDataConfig = Static<
  typeof DocumentClassifierOutputDataConfigSchema
>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '[-0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 32,
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'SecurityGroupIds',
  minItems: 1,
  maxItems: 5,
})

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '[-0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 32,
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetsSchema = Type.Array(SubnetIdSchema, {
  ref: 'Subnets',
  minItems: 1,
  maxItems: 16,
})

export type Subnets = Static<typeof SubnetsSchema>

export const VpcConfigSchema = Type.Object(
  {
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdsSchema,
      Type.Any({
        description:
          'The ID number for a security group on an instance of your private VPC. Security groups on your VPC function serve as a virtual firewall to control inbound and outbound traffic and provides security for the resources that you’ll be accessing on the VPC. This ID number is preceded by "sg-", for instance: "sg-03b388029b0a285ea". For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for your VPC</a>. ',
      }),
    ]),
    Subnets: Type.Intersect([
      SubnetsSchema,
      Type.Any({
        description:
          'The ID for each subnet being used in your private VPC. This subnet is a subset of the a range of IPv4 addresses used by the VPC and is specific to a given availability zone in the VPC’s Region. This ID number is preceded by "subnet-", for instance: "subnet-04ccf456919e69055". For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">VPCs and Subnets</a>. ',
      }),
    ]),
  },
  {
    ref: 'VpcConfig',
    description:
      ' Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for the job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
  },
)

export type VpcConfig = Static<typeof VpcConfigSchema>

export const DocumentClassifierModeSchema = Type.Union(
  [Type.Literal('MULTI_CLASS'), Type.Literal('MULTI_LABEL')],
  { ref: 'DocumentClassifierMode' },
)

export type DocumentClassifierMode = Static<typeof DocumentClassifierModeSchema>

export const PolicySchema = Type.String({
  ref: 'Policy',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 20000,
})

export type Policy = Static<typeof PolicySchema>

export const CreateDocumentClassifierRequestSchema = Type.Object(
  {
    DocumentClassifierName: Type.Intersect([
      ComprehendArnNameSchema,
      Type.Any({ description: 'The name of the document classifier.' }),
    ]),
    VersionName: Type.Optional(
      Type.Intersect([
        VersionNameSchema,
        Type.Any({
          description:
            'The version name given to the newly created classifier. Version names can have a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same classifier name in the Amazon Web Services account/Amazon Web Services Region.',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the document classifier. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        }),
      ]),
    ),
    InputDataConfig: Type.Intersect([
      DocumentClassifierInputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        DocumentClassifierOutputDataConfigSchema,
        Type.Any({
          description:
            'Specifies the location for the output files from a custom classifier job. This parameter is required for a request that creates a native classifier model.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. You can specify any of the languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
    ]),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your custom classifier. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        DocumentClassifierModeSchema,
        Type.Any({
          description:
            'Indicates the mode in which the classifier will be trained. The classifier can be trained in multi-class mode, which identifies one and only one class for each document, or multi-label mode, which identifies one or more labels for each document. In multi-label mode, multiple labels for an individual document are separated by a delimiter. The default delimiter between labels is a pipe (|).',
        }),
      ]),
    ),
    ModelKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ModelPolicy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            '<p>The resource-based policy to attach to your custom document classifier model. You can use this policy to allow another Amazon Web Services account to import your custom model.</p> <p>Provide your policy as a JSON body that you enter as a UTF-8 encoded string without line breaks. To provide valid JSON, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDocumentClassifierRequest' },
)

export type CreateDocumentClassifierRequest = Static<typeof CreateDocumentClassifierRequestSchema>

export const KmsKeyValidationExceptionSchema = Type.Any({ ref: 'KmsKeyValidationException' })

export type KmsKeyValidationException = Static<typeof KmsKeyValidationExceptionSchema>

export const ComprehendEndpointArnSchema = Type.String({
  ref: 'ComprehendEndpointArn',
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier-endpoint|entity-recognizer-endpoint)/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export type ComprehendEndpointArn = Static<typeof ComprehendEndpointArnSchema>

export const ComprehendModelArnSchema = Type.String({
  ref: 'ComprehendModelArn',
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier|entity-recognizer)/[a-zA-Z0-9](-*[a-zA-Z0-9])*(/version/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?',
  maxLength: 256,
})

export type ComprehendModelArn = Static<typeof ComprehendModelArnSchema>

export const CreateEndpointResponseSchema = Type.Object(
  {
    EndpointArn: Type.Optional(
      Type.Intersect([
        ComprehendEndpointArnSchema,
        Type.Any({
          description: 'The Amazon Resource Number (ARN) of the endpoint being created.',
        }),
      ]),
    ),
    ModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEndpointResponse' },
)

export type CreateEndpointResponse = Static<typeof CreateEndpointResponseSchema>

export const ComprehendEndpointNameSchema = Type.String({
  ref: 'ComprehendEndpointName',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  maxLength: 40,
})

export type ComprehendEndpointName = Static<typeof ComprehendEndpointNameSchema>

export const InferenceUnitsIntegerSchema = Type.Integer({
  ref: 'InferenceUnitsInteger',
  minimum: 1,
})

export type InferenceUnitsInteger = Static<typeof InferenceUnitsIntegerSchema>

export const CreateEndpointRequestSchema = Type.Object(
  {
    EndpointName: Type.Intersect([
      ComprehendEndpointNameSchema,
      Type.Any({
        description:
          'This is the descriptive suffix that becomes part of the <code>EndpointArn</code> used for all subsequent requests to this resource. ',
      }),
    ]),
    ModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Number (ARN) of the model to which the endpoint will be attached.',
        }),
      ]),
    ),
    DesiredInferenceUnits: Type.Intersect([
      InferenceUnitsIntegerSchema,
      Type.Any({
        description:
          ' The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            'An idempotency token provided by the customer. If this token matches a previous endpoint creation request, Amazon Comprehend will not return a <code>ResourceInUseException</code>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the endpoint. A tag is a key-value pair that adds metadata to the endpoint. For example, a tag with "Sales" as the key might be added to an endpoint to indicate its use by the sales department. ',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to trained custom models encrypted with a customer managed key (ModelKmsKeyId).',
        }),
      ]),
    ),
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Number (ARN) of the flywheel to which the endpoint will be attached.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEndpointRequest' },
)

export type CreateEndpointRequest = Static<typeof CreateEndpointRequestSchema>

export const EntityRecognizerArnSchema = Type.String({
  ref: 'EntityRecognizerArn',
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer/[a-zA-Z0-9](-*[a-zA-Z0-9])*(/version/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?',
  maxLength: 256,
})

export type EntityRecognizerArn = Static<typeof EntityRecognizerArnSchema>

export const CreateEntityRecognizerResponseSchema = Type.Object(
  {
    EntityRecognizerArn: Type.Optional(
      Type.Intersect([
        EntityRecognizerArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEntityRecognizerResponse' },
)

export type CreateEntityRecognizerResponse = Static<typeof CreateEntityRecognizerResponseSchema>

export const EntityRecognizerDataFormatSchema = Type.Union(
  [Type.Literal('COMPREHEND_CSV'), Type.Literal('AUGMENTED_MANIFEST')],
  { ref: 'EntityRecognizerDataFormat' },
)

export type EntityRecognizerDataFormat = Static<typeof EntityRecognizerDataFormatSchema>

export const EntityTypeNameSchema = Type.String({
  ref: 'EntityTypeName',
  pattern: '^(?![^\\n\\r\\t,]*\\\\n|\\\\r|\\\\t)[^\\n\\r\\t,]+$',
  maxLength: 64,
})

export type EntityTypeName = Static<typeof EntityTypeNameSchema>

export const EntityTypesListItemSchema = Type.Object(
  {
    Type: Type.Intersect([
      EntityTypeNameSchema,
      Type.Any({
        description:
          '<p>An entity type within a labeled training dataset that Amazon Comprehend uses to train a custom entity recognizer.</p> <p>Entity types must not contain the following invalid characters: \\n (line break), \\\\n (escaped line break, \\r (carriage return), \\\\r (escaped carriage return), \\t (tab), \\\\t (escaped tab), space, and , (comma).</p>',
      }),
    ]),
  },
  {
    ref: 'EntityTypesListItem',
    description:
      'An entity type within a labeled training dataset that Amazon Comprehend uses to train a custom entity recognizer.',
  },
)

export type EntityTypesListItem = Static<typeof EntityTypesListItemSchema>

export const EntityTypesListSchema = Type.Array(EntityTypesListItemSchema, {
  ref: 'EntityTypesList',
})

export type EntityTypesList = Static<typeof EntityTypesListSchema>

export const EntityRecognizerDocumentsSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          ' Specifies the Amazon S3 location where the training documents for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
      }),
    ]),
    TestS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            ' Specifies the Amazon S3 location where the test documents for an entity recognizer are located. The URI must be in the same Amazon Web Services Region as the API endpoint that you are calling.',
        }),
      ]),
    ),
    InputFormat: Type.Optional(
      Type.Intersect([
        InputFormatSchema,
        Type.Any({
          description:
            ' Specifies how the text in an input file should be processed. This is optional, and the default is ONE_DOC_PER_LINE. ONE_DOC_PER_FILE - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers. ONE_DOC_PER_LINE - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityRecognizerDocuments',
    description: 'Describes the training documents submitted with an entity recognizer.',
  },
)

export type EntityRecognizerDocuments = Static<typeof EntityRecognizerDocumentsSchema>

export const EntityRecognizerAnnotationsSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          ' Specifies the Amazon S3 location where the annotations for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
      }),
    ]),
    TestS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            ' Specifies the Amazon S3 location where the test annotations for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityRecognizerAnnotations',
    description: 'Describes the annotations associated with a entity recognizer.',
  },
)

export type EntityRecognizerAnnotations = Static<typeof EntityRecognizerAnnotationsSchema>

export const EntityRecognizerEntityListSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          'Specifies the Amazon S3 location where the entity list is located. The URI must be in the same Region as the API endpoint that you are calling.',
      }),
    ]),
  },
  {
    ref: 'EntityRecognizerEntityList',
    description: 'Describes the entity list submitted with an entity recognizer.',
  },
)

export type EntityRecognizerEntityList = Static<typeof EntityRecognizerEntityListSchema>

export const EntityRecognizerAugmentedManifestsListSchema = Type.Array(
  AugmentedManifestsListItemSchema,
  { ref: 'EntityRecognizerAugmentedManifestsList' },
)

export type EntityRecognizerAugmentedManifestsList = Static<
  typeof EntityRecognizerAugmentedManifestsListSchema
>

export const EntityRecognizerInputDataConfigSchema = Type.Object(
  {
    DataFormat: Type.Optional(
      Type.Intersect([
        EntityRecognizerDataFormatSchema,
        Type.Any({
          description:
            "<p>The format of your training data:</p> <ul> <li> <p> <code>COMPREHEND_CSV</code>: A CSV file that supplements your training documents. The CSV file contains information about the custom entities that your trained model will detect. The required format of the file depends on whether you are providing annotations or an entity list.</p> <p>If you use this value, you must provide your CSV file by using either the <code>Annotations</code> or <code>EntityList</code> parameters. You must provide your training documents by using the <code>Documents</code> parameter.</p> </li> <li> <p> <code>AUGMENTED_MANIFEST</code>: A labeled dataset that is produced by Amazon SageMaker Ground Truth. This file is in JSON lines format. Each line is a complete JSON object that contains a training document and its labels. Each label annotates a named entity in the training document. </p> <p>If you use this value, you must provide the <code>AugmentedManifests</code> parameter in your request.</p> </li> </ul> <p>If you don't specify a value, Amazon Comprehend uses <code>COMPREHEND_CSV</code> as the default.</p>",
        }),
      ]),
    ),
    EntityTypes: Type.Intersect([
      EntityTypesListSchema,
      Type.Any({
        description:
          "<p>The entity types in the labeled training data that Amazon Comprehend uses to train the custom entity recognizer. Any entity types that you don't specify are ignored.</p> <p>A maximum of 25 entity types can be used at one time to train an entity recognizer. Entity types must not contain the following invalid characters: \\n (line break), \\\\n (escaped line break), \\r (carriage return), \\\\r (escaped carriage return), \\t (tab), \\\\t (escaped tab), space, and , (comma). </p>",
      }),
    ]),
    Documents: Type.Optional(
      Type.Intersect([
        EntityRecognizerDocumentsSchema,
        Type.Any({
          description:
            '<p>The S3 location of the folder that contains the training documents for your custom entity recognizer.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
        }),
      ]),
    ),
    Annotations: Type.Optional(
      Type.Intersect([
        EntityRecognizerAnnotationsSchema,
        Type.Any({
          description: 'The S3 location of the CSV file that annotates your training documents.',
        }),
      ]),
    ),
    EntityList: Type.Optional(
      Type.Intersect([
        EntityRecognizerEntityListSchema,
        Type.Any({
          description:
            'The S3 location of the CSV file that has the entity list for your custom entity recognizer.',
        }),
      ]),
    ),
    AugmentedManifests: Type.Optional(
      Type.Intersect([
        EntityRecognizerAugmentedManifestsListSchema,
        Type.Any({
          description:
            '<p>A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>AUGMENTED_MANIFEST</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityRecognizerInputDataConfig',
    description: 'Specifies the format and location of the input data.',
  },
)

export type EntityRecognizerInputDataConfig = Static<typeof EntityRecognizerInputDataConfigSchema>

export const CreateEntityRecognizerRequestSchema = Type.Object(
  {
    RecognizerName: Type.Intersect([
      ComprehendArnNameSchema,
      Type.Any({
        description:
          'The name given to the newly created recognizer. Recognizer names can be a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The name must be unique in the account/Region.',
      }),
    ]),
    VersionName: Type.Optional(
      Type.Intersect([
        VersionNameSchema,
        Type.Any({
          description:
            'The version name given to the newly created recognizer. Version names can be a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same recognizer name in the account/Region.',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the entity recognizer. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        }),
      ]),
    ),
    InputDataConfig: Type.Intersect([
      EntityRecognizerInputDataConfigSchema,
      Type.Any({
        description:
          'Specifies the format and location of the input data. The S3 bucket containing the input data must be located in the same Region as the entity recognizer being created. ',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            " A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          ' You can specify any of the following languages: English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), German ("de"), or Portuguese ("pt"). If you plan to use this entity recognizer with PDF, Word, or image input files, you must specify English as the language. All training documents must be in the same language.',
      }),
    ]),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your custom entity recognizer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    ModelKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ModelPolicy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            '<p>The JSON resource-based policy to attach to your custom entity recognizer model. You can use this policy to allow another Amazon Web Services account to import your custom model.</p> <p>Provide your JSON as a UTF-8 encoded string without line breaks. To provide valid JSON for your policy, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateEntityRecognizerRequest' },
)

export type CreateEntityRecognizerRequest = Static<typeof CreateEntityRecognizerRequestSchema>

export const CreateFlywheelResponseSchema = Type.Object(
  {
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
      ]),
    ),
    ActiveModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the active model version.' }),
      ]),
    ),
  },
  { ref: 'CreateFlywheelResponse' },
)

export type CreateFlywheelResponse = Static<typeof CreateFlywheelResponseSchema>

export const LabelListItemSchema = Type.String({
  ref: 'LabelListItem',
  pattern: '^\\P{C}*$',
  maxLength: 5000,
})

export type LabelListItem = Static<typeof LabelListItemSchema>

export const LabelsListSchema = Type.Array(LabelListItemSchema, {
  ref: 'LabelsList',
  maxItems: 1000,
})

export type LabelsList = Static<typeof LabelsListSchema>

export const DocumentClassificationConfigSchema = Type.Object(
  {
    Mode: Type.Intersect([
      DocumentClassifierModeSchema,
      Type.Any({
        description:
          'Classification mode indicates whether the documents are <code>MULTI_CLASS</code> or <code>MULTI_LABEL</code>.',
      }),
    ]),
    Labels: Type.Optional(
      Type.Intersect([
        LabelsListSchema,
        Type.Any({ description: 'One or more labels to associate with the custom classifier.' }),
      ]),
    ),
  },
  {
    ref: 'DocumentClassificationConfig',
    description: 'Configuration required for a custom classification model.',
  },
)

export type DocumentClassificationConfig = Static<typeof DocumentClassificationConfigSchema>

export const EntityRecognitionConfigSchema = Type.Object(
  {
    EntityTypes: Type.Intersect([
      EntityTypesListSchema,
      Type.Any({ description: 'Up to 25 entity types that the model is trained to recognize.' }),
    ]),
  },
  {
    ref: 'EntityRecognitionConfig',
    description: 'Configuration required for an entity recognition model.',
  },
)

export type EntityRecognitionConfig = Static<typeof EntityRecognitionConfigSchema>

export const TaskConfigSchema = Type.Object(
  {
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({ description: 'Language code for the language that the model supports.' }),
    ]),
    DocumentClassificationConfig: Type.Optional(
      Type.Intersect([
        DocumentClassificationConfigSchema,
        Type.Any({ description: 'Configuration required for a classification model.' }),
      ]),
    ),
    EntityRecognitionConfig: Type.Optional(
      Type.Intersect([
        EntityRecognitionConfigSchema,
        Type.Any({ description: 'Configuration required for an entity recognition model.' }),
      ]),
    ),
  },
  {
    ref: 'TaskConfig',
    description: 'Configuration about the custom classifier associated with the flywheel.',
  },
)

export type TaskConfig = Static<typeof TaskConfigSchema>

export const ModelTypeSchema = Type.Union(
  [Type.Literal('DOCUMENT_CLASSIFIER'), Type.Literal('ENTITY_RECOGNIZER')],
  { ref: 'ModelType' },
)

export type ModelType = Static<typeof ModelTypeSchema>

export const FlywheelS3UriSchema = Type.String({
  ref: 'FlywheelS3Uri',
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 512,
})

export type FlywheelS3Uri = Static<typeof FlywheelS3UriSchema>

export const DataSecurityConfigSchema = Type.Object(
  {
    ModelKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description: 'ID for the KMS key that Amazon Comprehend uses to encrypt the volume.',
        }),
      ]),
    ),
    DataLakeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'ID for the KMS key that Amazon Comprehend uses to encrypt the data in the data lake.',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(VpcConfigSchema),
  },
  { ref: 'DataSecurityConfig', description: 'Data security configuration.' },
)

export type DataSecurityConfig = Static<typeof DataSecurityConfigSchema>

export const CreateFlywheelRequestSchema = Type.Object(
  {
    FlywheelName: Type.Intersect([
      ComprehendArnNameSchema,
      Type.Any({ description: 'Name for the flywheel.' }),
    ]),
    ActiveModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description:
            'To associate an existing model with the flywheel, specify the Amazon Resource Number (ARN) of the model version.',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend the permissions required to access the flywheel data in the data lake.',
      }),
    ]),
    TaskConfig: Type.Optional(
      Type.Intersect([
        TaskConfigSchema,
        Type.Any({
          description: 'Configuration about the custom classifier associated with the flywheel.',
        }),
      ]),
    ),
    ModelType: Type.Optional(
      Type.Intersect([ModelTypeSchema, Type.Any({ description: 'The model type.' })]),
    ),
    DataLakeS3Uri: Type.Intersect([
      FlywheelS3UriSchema,
      Type.Any({
        description:
          'Enter the S3 location for the data lake. You can specify a new S3 bucket or a new folder of an existing S3 bucket. The flywheel creates the data lake at this location.',
      }),
    ]),
    DataSecurityConfig: Type.Optional(
      Type.Intersect([
        DataSecurityConfigSchema,
        Type.Any({ description: 'Data security configurations.' }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to associate with this flywheel.' }),
      ]),
    ),
  },
  { ref: 'CreateFlywheelRequest' },
)

export type CreateFlywheelRequest = Static<typeof CreateFlywheelRequestSchema>

export const DeleteDocumentClassifierResponseSchema = Type.Object(
  {},
  { ref: 'DeleteDocumentClassifierResponse' },
)

export type DeleteDocumentClassifierResponse = Static<typeof DeleteDocumentClassifierResponseSchema>

export const DeleteDocumentClassifierRequestSchema = Type.Object(
  {
    DocumentClassifierArn: Type.Intersect([
      DocumentClassifierArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) that identifies the document classifier. ',
      }),
    ]),
  },
  { ref: 'DeleteDocumentClassifierRequest' },
)

export type DeleteDocumentClassifierRequest = Static<typeof DeleteDocumentClassifierRequestSchema>

export const DeleteEndpointResponseSchema = Type.Object({}, { ref: 'DeleteEndpointResponse' })

export type DeleteEndpointResponse = Static<typeof DeleteEndpointResponseSchema>

export const DeleteEndpointRequestSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      ComprehendEndpointArnSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the endpoint being deleted.' }),
    ]),
  },
  { ref: 'DeleteEndpointRequest' },
)

export type DeleteEndpointRequest = Static<typeof DeleteEndpointRequestSchema>

export const DeleteEntityRecognizerResponseSchema = Type.Object(
  {},
  { ref: 'DeleteEntityRecognizerResponse' },
)

export type DeleteEntityRecognizerResponse = Static<typeof DeleteEntityRecognizerResponseSchema>

export const DeleteEntityRecognizerRequestSchema = Type.Object(
  {
    EntityRecognizerArn: Type.Intersect([
      EntityRecognizerArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
      }),
    ]),
  },
  { ref: 'DeleteEntityRecognizerRequest' },
)

export type DeleteEntityRecognizerRequest = Static<typeof DeleteEntityRecognizerRequestSchema>

export const DeleteFlywheelResponseSchema = Type.Object({}, { ref: 'DeleteFlywheelResponse' })

export type DeleteFlywheelResponse = Static<typeof DeleteFlywheelResponseSchema>

export const DeleteFlywheelRequestSchema = Type.Object(
  {
    FlywheelArn: Type.Intersect([
      ComprehendFlywheelArnSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel to delete.' }),
    ]),
  },
  { ref: 'DeleteFlywheelRequest' },
)

export type DeleteFlywheelRequest = Static<typeof DeleteFlywheelRequestSchema>

export const DeleteResourcePolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyResponse' },
)

export type DeleteResourcePolicyResponse = Static<typeof DeleteResourcePolicyResponseSchema>

export const PolicyRevisionIdSchema = Type.String({
  ref: 'PolicyRevisionId',
  pattern: '[0-9A-Fa-f]+',
  maxLength: 64,
})

export type PolicyRevisionId = Static<typeof PolicyRevisionIdSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ComprehendModelArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the custom model version that has the policy to delete.',
      }),
    ]),
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        PolicyRevisionIdSchema,
        Type.Any({ description: 'The revision ID of the policy to delete.' }),
      ]),
    ),
  },
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const DatasetStatusSchema = Type.Union(
  [Type.Literal('CREATING'), Type.Literal('COMPLETED'), Type.Literal('FAILED')],
  { ref: 'DatasetStatus' },
)

export type DatasetStatus = Static<typeof DatasetStatusSchema>

export const AnyLengthStringSchema = Type.String({ ref: 'AnyLengthString' })

export type AnyLengthString = Static<typeof AnyLengthStringSchema>

export const NumberOfDocumentsSchema = Type.Integer({ ref: 'NumberOfDocuments' })

export type NumberOfDocuments = Static<typeof NumberOfDocumentsSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const DatasetPropertiesSchema = Type.Object(
  {
    DatasetArn: Type.Optional(
      Type.Intersect([
        ComprehendDatasetArnSchema,
        Type.Any({ description: 'The ARN of the dataset.' }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        ComprehendArnNameSchema,
        Type.Any({ description: 'The name of the dataset.' }),
      ]),
    ),
    DatasetType: Type.Optional(
      Type.Intersect([
        DatasetTypeSchema,
        Type.Any({ description: 'The dataset type (training data or test data).' }),
      ]),
    ),
    DatasetS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({ description: 'The S3 URI where the dataset is stored.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'Description of the dataset.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({
          description:
            'The dataset status. While the system creates the dataset, the status is <code>CREATING</code>. When the dataset is ready to use, the status changes to <code>COMPLETED</code>. ',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of the dataset.' }),
      ]),
    ),
    NumberOfDocuments: Type.Optional(
      Type.Intersect([
        NumberOfDocumentsSchema,
        Type.Any({ description: 'The number of documents in the dataset.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'Creation time of the dataset.' })]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Time when the data from the dataset becomes available in the data lake.',
        }),
      ]),
    ),
  },
  { ref: 'DatasetProperties', description: 'Properties associated with the dataset.' },
)

export type DatasetProperties = Static<typeof DatasetPropertiesSchema>

export const DescribeDatasetResponseSchema = Type.Object(
  {
    DatasetProperties: Type.Optional(
      Type.Intersect([
        DatasetPropertiesSchema,
        Type.Any({ description: 'The dataset properties.' }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetResponse' },
)

export type DescribeDatasetResponse = Static<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = Type.Object(
  {
    DatasetArn: Type.Intersect([
      ComprehendDatasetArnSchema,
      Type.Any({ description: 'The ARN of the dataset.' }),
    ]),
  },
  { ref: 'DescribeDatasetRequest' },
)

export type DescribeDatasetRequest = Static<typeof DescribeDatasetRequestSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export type JobId = Static<typeof JobIdSchema>

export const ComprehendArnSchema = Type.String({
  ref: 'ComprehendArn',
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-]{1,64}/[a-zA-Z0-9](-*[a-zA-Z0-9])*((/dataset/[a-zA-Z0-9](-*[a-zA-Z0-9])*)|(/version/[a-zA-Z0-9](-*[a-zA-Z0-9])*))?',
  maxLength: 256,
})

export type ComprehendArn = Static<typeof ComprehendArnSchema>

export const JobNameSchema = Type.String({
  ref: 'JobName',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type JobName = Static<typeof JobNameSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('STOP_REQUESTED'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const InputDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          '<p>The Amazon S3 URI for the input data. The URI must be in same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of data files. </p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p>',
      }),
    ]),
    InputFormat: Type.Optional(
      Type.Intersect([
        InputFormatSchema,
        Type.Any({
          description:
            '<p>Specifies how the text in an input file should be processed:</p> <ul> <li> <p> <code>ONE_DOC_PER_FILE</code> - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers.</p> </li> <li> <p> <code>ONE_DOC_PER_LINE</code> - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.</p> </li> </ul>',
        }),
      ]),
    ),
    DocumentReaderConfig: Type.Optional(
      Type.Intersect([
        DocumentReaderConfigSchema,
        Type.Any({
          description:
            'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputDataConfig',
    description:
      'The input properties for an inference job. The document reader config field applies only to non-text inputs for custom analysis.',
  },
)

export type InputDataConfig = Static<typeof InputDataConfigSchema>

export const OutputDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          '<p>When you use the <code>OutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. The URI must be in the same Region as the API endpoint that you are calling. The location is used as the prefix for the actual location of the output file.</p> <p>When the topic detection job is finished, the service creates an output file in a directory specific to the job. The <code>S3Uri</code> field contains the location of the output file, called <code>output.tar.gz</code>. It is a compressed archive that contains the ouput of the operation.</p> <p> For a PII entity detection job, the output file is plain text, not a compressed archive. The output file name is the same as the input file, with <code>.out</code> appended at the end. </p>',
      }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job. The KmsKeyId can be one of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>KMS Key Alias: <code>"alias/ExampleAlias"</code> </p> </li> <li> <p>ARN of a KMS Key Alias: <code>"arn:aws:kms:us-west-2:111122223333:alias/ExampleAlias"</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'OutputDataConfig',
    description: '<p>Provides configuration parameters for the output of inference jobs.</p> <p/>',
  },
)

export type OutputDataConfig = Static<typeof OutputDataConfigSchema>

export const DocumentClassificationJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier assigned to the document classification job.' }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the document classification job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:document-classification-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name that you assigned to the document classification job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The current status of the document classification job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of the job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time that the document classification job was submitted for processing.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the document classification job completed.' }),
      ]),
    ),
    DocumentClassifierArn: Type.Optional(
      Type.Intersect([
        DocumentClassifierArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that identifies the document classifier. ',
        }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The input data configuration that you supplied when you created the document classification job.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        OutputDataConfigSchema,
        Type.Any({
          description:
            'The output data configuration that you supplied when you created the document classification job.',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your document classification job. For more information, see <a href="https://docs.aws.amazon.com/vppc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      ]),
    ),
  },
  {
    ref: 'DocumentClassificationJobProperties',
    description: 'Provides information about a document classification job.',
  },
)

export type DocumentClassificationJobProperties = Static<
  typeof DocumentClassificationJobPropertiesSchema
>

export const DescribeDocumentClassificationJobResponseSchema = Type.Object(
  {
    DocumentClassificationJobProperties: Type.Optional(
      Type.Intersect([
        DocumentClassificationJobPropertiesSchema,
        Type.Any({
          description:
            'An object that describes the properties associated with the document classification job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDocumentClassificationJobResponse' },
)

export type DescribeDocumentClassificationJobResponse = Static<
  typeof DescribeDocumentClassificationJobResponseSchema
>

export const DescribeDocumentClassificationJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartDocumentClassificationJob</code> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeDocumentClassificationJobRequest' },
)

export type DescribeDocumentClassificationJobRequest = Static<
  typeof DescribeDocumentClassificationJobRequestSchema
>

export const JobNotFoundExceptionSchema = Type.Any({ ref: 'JobNotFoundException' })

export type JobNotFoundException = Static<typeof JobNotFoundExceptionSchema>

export const ModelStatusSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('TRAINING'),
    Type.Literal('DELETING'),
    Type.Literal('STOP_REQUESTED'),
    Type.Literal('STOPPED'),
    Type.Literal('IN_ERROR'),
    Type.Literal('TRAINED'),
    Type.Literal('TRAINED_WITH_WARNING'),
  ],
  { ref: 'ModelStatus' },
)

export type ModelStatus = Static<typeof ModelStatusSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const ClassifierEvaluationMetricsSchema = Type.Object(
  {
    Accuracy: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The fraction of the labels that were correct recognized. It is computed by dividing the number of labels in the test documents that were correctly recognized by the total number of labels in the test documents.',
        }),
      ]),
    ),
    Precision: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of the usefulness of the classifier results in the test data. High precision means that the classifier returned substantially more relevant results than irrelevant ones.',
        }),
      ]),
    ),
    Recall: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of how complete the classifier results are for the test data. High recall means that the classifier returned most of the relevant results. ',
        }),
      ]),
    ),
    F1Score: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of how accurate the classifier results are for the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. The highest score is 1, and the worst score is 0. ',
        }),
      ]),
    ),
    MicroPrecision: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of the usefulness of the recognizer results in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. Unlike the Precision metric which comes from averaging the precision of all available labels, this is based on the overall score of all precision scores added together.',
        }),
      ]),
    ),
    MicroRecall: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of how complete the classifier results are for the test data. High recall means that the classifier returned most of the relevant results. Specifically, this indicates how many of the correct categories in the text that the model can predict. It is a percentage of correct categories in the text that can found. Instead of averaging the recall scores of all labels (as with Recall), micro Recall is based on the overall score of all recall scores added together.',
        }),
      ]),
    ),
    MicroF1Score: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of how accurate the classifier results are for the test data. It is a combination of the <code>Micro Precision</code> and <code>Micro Recall</code> values. The <code>Micro F1Score</code> is the harmonic mean of the two scores. The highest score is 1, and the worst score is 0.',
        }),
      ]),
    ),
    HammingLoss: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'Indicates the fraction of labels that are incorrectly predicted. Also seen as the fraction of wrong labels compared to the total number of labels. Scores closer to zero are better.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClassifierEvaluationMetrics',
    description:
      'Describes the result metrics for the test data associated with an documentation classifier.',
  },
)

export type ClassifierEvaluationMetrics = Static<typeof ClassifierEvaluationMetricsSchema>

export const ClassifierMetadataSchema = Type.Object(
  {
    NumberOfLabels: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of labels in the input data. ' }),
      ]),
    ),
    NumberOfTrainedDocuments: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of documents in the input data that were used to train the classifier. Typically this is 80 to 90 percent of the input documents.',
        }),
      ]),
    ),
    NumberOfTestDocuments: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of documents in the input data that were used to test the classifier. Typically this is 10 to 20 percent of the input documents, up to 10,000 documents.',
        }),
      ]),
    ),
    EvaluationMetrics: Type.Optional(
      Type.Intersect([
        ClassifierEvaluationMetricsSchema,
        Type.Any({
          description:
            ' Describes the result metrics for the test data associated with an documentation classifier.',
        }),
      ]),
    ),
  },
  { ref: 'ClassifierMetadata', description: 'Provides information about a document classifier.' },
)

export type ClassifierMetadata = Static<typeof ClassifierMetadataSchema>

export const DocumentClassifierPropertiesSchema = Type.Object(
  {
    DocumentClassifierArn: Type.Optional(
      Type.Intersect([
        DocumentClassifierArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that identifies the document classifier.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The language code for the language of the documents that the classifier was trained on.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({
          description:
            "<p>The status of the document classifier. If the status is <code>TRAINED</code> the classifier is ready to use. If the status is <code>TRAINED_WITH_WARNINGS</code> the classifier training succeeded, but you should review the warnings returned in the <code>CreateDocumentClassifier</code> response.</p> <p> If the status is <code>FAILED</code> you can see additional information about why the classifier wasn't trained in the <code>Message</code> field.</p>",
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'Additional information about the status of the classifier.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time that the document classifier was submitted for training.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that training the document classifier completed.' }),
      ]),
    ),
    TrainingStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Indicates the time when the training starts on documentation classifiers. You are billed for the time interval between this time and the value of TrainingEndTime. ',
        }),
      ]),
    ),
    TrainingEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time that training of the document classifier was completed. Indicates the time when the training completes on documentation classifiers. You are billed for the time interval between this time and the value of TrainingStartTime.',
        }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        DocumentClassifierInputDataConfigSchema,
        Type.Any({
          description:
            'The input data configuration that you supplied when you created the document classifier for training.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        DocumentClassifierOutputDataConfigSchema,
        Type.Any({
          description:
            ' Provides output results configuration parameters for custom classifier jobs.',
        }),
      ]),
    ),
    ClassifierMetadata: Type.Optional(
      Type.Intersect([
        ClassifierMetadataSchema,
        Type.Any({
          description:
            'Information about the document classifier, including the number of documents used for training the classifier, the number of documents used for test the classifier, and an accuracy rating.',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your custom classifier. For more information, see <a href="https://docs.aws.amazon.com/vppc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        DocumentClassifierModeSchema,
        Type.Any({
          description:
            'Indicates the mode in which the specific classifier was trained. This also indicates the format of input documents and the format of the confusion matrix. Each classifier can only be trained in one mode and this cannot be changed once the classifier is trained.',
        }),
      ]),
    ),
    ModelKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        VersionNameSchema,
        Type.Any({ description: 'The version name that you assigned to the document classifier.' }),
      ]),
    ),
    SourceModelArn: Type.Optional(
      Type.Intersect([
        DocumentClassifierArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source model. This model was imported from a different Amazon Web Services account to create the document classifier model in your Amazon Web Services account.',
        }),
      ]),
    ),
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      ]),
    ),
  },
  {
    ref: 'DocumentClassifierProperties',
    description: 'Provides information about a document classifier.',
  },
)

export type DocumentClassifierProperties = Static<typeof DocumentClassifierPropertiesSchema>

export const DescribeDocumentClassifierResponseSchema = Type.Object(
  {
    DocumentClassifierProperties: Type.Optional(
      Type.Intersect([
        DocumentClassifierPropertiesSchema,
        Type.Any({
          description:
            'An object that contains the properties associated with a document classifier.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDocumentClassifierResponse' },
)

export type DescribeDocumentClassifierResponse = Static<
  typeof DescribeDocumentClassifierResponseSchema
>

export const DescribeDocumentClassifierRequestSchema = Type.Object(
  {
    DocumentClassifierArn: Type.Intersect([
      DocumentClassifierArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the document classifier. The <code>CreateDocumentClassifier</code> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeDocumentClassifierRequest' },
)

export type DescribeDocumentClassifierRequest = Static<
  typeof DescribeDocumentClassifierRequestSchema
>

export const DominantLanguageDetectionJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The identifier assigned to the dominant language detection job.',
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the dominant language detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:dominant-language-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:dominant-language-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({
          description: 'The name that you assigned to the dominant language detection job.',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The current status of the dominant language detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description for the status of a job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time that the dominant language detection job was submitted for processing.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the dominant language detection job completed.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The input data configuration that you supplied when you created the dominant language detection job.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        OutputDataConfigSchema,
        Type.Any({
          description:
            'The output data configuration that you supplied when you created the dominant language detection job.',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your dominant language detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DominantLanguageDetectionJobProperties',
    description: 'Provides information about a dominant language detection job.',
  },
)

export type DominantLanguageDetectionJobProperties = Static<
  typeof DominantLanguageDetectionJobPropertiesSchema
>

export const DescribeDominantLanguageDetectionJobResponseSchema = Type.Object(
  {
    DominantLanguageDetectionJobProperties: Type.Optional(
      Type.Intersect([
        DominantLanguageDetectionJobPropertiesSchema,
        Type.Any({
          description:
            'An object that contains the properties associated with a dominant language detection job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDominantLanguageDetectionJobResponse' },
)

export type DescribeDominantLanguageDetectionJobResponse = Static<
  typeof DescribeDominantLanguageDetectionJobResponseSchema
>

export const DescribeDominantLanguageDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartDominantLanguageDetectionJob</code> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeDominantLanguageDetectionJobRequest' },
)

export type DescribeDominantLanguageDetectionJobRequest = Static<
  typeof DescribeDominantLanguageDetectionJobRequestSchema
>

export const EndpointStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('IN_SERVICE'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'EndpointStatus' },
)

export type EndpointStatus = Static<typeof EndpointStatusSchema>

export const EndpointPropertiesSchema = Type.Object(
  {
    EndpointArn: Type.Optional(
      Type.Intersect([
        ComprehendEndpointArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the endpoint.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EndpointStatusSchema,
        Type.Any({
          description:
            'Specifies the status of the endpoint. Because the endpoint updates and creation are asynchronous, so customers will need to wait for the endpoint to be <code>Ready</code> status before making inference requests.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({
          description: 'Specifies a reason for failure in cases of <code>Failed</code> status.',
        }),
      ]),
    ),
    ModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
        }),
      ]),
    ),
    DesiredModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description:
            'ARN of the new model to use for updating an existing endpoint. This ARN is going to be different from the model ARN when the update is in progress',
        }),
      ]),
    ),
    DesiredInferenceUnits: Type.Optional(
      Type.Intersect([
        InferenceUnitsIntegerSchema,
        Type.Any({
          description:
            'The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
        }),
      ]),
    ),
    CurrentInferenceUnits: Type.Optional(
      Type.Intersect([
        InferenceUnitsIntegerSchema,
        Type.Any({
          description:
            'The number of inference units currently used by the model using this endpoint.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The creation date and time of the endpoint.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the endpoint was last modified.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to trained custom models encrypted with a customer managed key (ModelKmsKeyId).',
        }),
      ]),
    ),
    DesiredDataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'Data access role ARN to use in case the new model is encrypted with a customer KMS key.',
        }),
      ]),
    ),
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      ]),
    ),
  },
  {
    ref: 'EndpointProperties',
    description:
      'Specifies information about the specified endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
  },
)

export type EndpointProperties = Static<typeof EndpointPropertiesSchema>

export const DescribeEndpointResponseSchema = Type.Object(
  {
    EndpointProperties: Type.Optional(
      Type.Intersect([
        EndpointPropertiesSchema,
        Type.Any({ description: 'Describes information associated with the specific endpoint.' }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointResponse' },
)

export type DescribeEndpointResponse = Static<typeof DescribeEndpointResponseSchema>

export const DescribeEndpointRequestSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      ComprehendEndpointArnSchema,
      Type.Any({
        description: 'The Amazon Resource Number (ARN) of the endpoint being described.',
      }),
    ]),
  },
  { ref: 'DescribeEndpointRequest' },
)

export type DescribeEndpointRequest = Static<typeof DescribeEndpointRequestSchema>

export const EntitiesDetectionJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier assigned to the entities detection job.' }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name that you assigned the entities detection job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The current status of the entities detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of a job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time that the entities detection job was submitted for processing.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the entities detection job completed' }),
      ]),
    ),
    EntityRecognizerArn: Type.Optional(
      Type.Intersect([
        EntityRecognizerArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
        }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The input data configuration that you supplied when you created the entities detection job.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        OutputDataConfigSchema,
        Type.Any({
          description:
            'The output data configuration that you supplied when you created the entities detection job. ',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code of the input documents.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your entity detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the flywheel associated with this job.',
        }),
      ]),
    ),
  },
  {
    ref: 'EntitiesDetectionJobProperties',
    description: 'Provides information about an entities detection job.',
  },
)

export type EntitiesDetectionJobProperties = Static<typeof EntitiesDetectionJobPropertiesSchema>

export const DescribeEntitiesDetectionJobResponseSchema = Type.Object(
  {
    EntitiesDetectionJobProperties: Type.Optional(
      Type.Intersect([
        EntitiesDetectionJobPropertiesSchema,
        Type.Any({
          description:
            'An object that contains the properties associated with an entities detection job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEntitiesDetectionJobResponse' },
)

export type DescribeEntitiesDetectionJobResponse = Static<
  typeof DescribeEntitiesDetectionJobResponseSchema
>

export const DescribeEntitiesDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartEntitiesDetectionJob</code> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeEntitiesDetectionJobRequest' },
)

export type DescribeEntitiesDetectionJobRequest = Static<
  typeof DescribeEntitiesDetectionJobRequestSchema
>

export const EntityRecognizerEvaluationMetricsSchema = Type.Object(
  {
    Precision: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of the usefulness of the recognizer results in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. ',
        }),
      ]),
    ),
    Recall: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of how complete the recognizer results are for the test data. High recall means that the recognizer returned most of the relevant results.',
        }),
      ]),
    ),
    F1Score: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of how accurate the recognizer results are for the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. For plain text entity recognizer models, the range is 0 to 100, where 100 is the best score. For PDF/Word entity recognizer models, the range is 0 to 1, where 1 is the best score. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityRecognizerEvaluationMetrics',
    description: 'Detailed information about the accuracy of an entity recognizer. ',
  },
)

export type EntityRecognizerEvaluationMetrics = Static<
  typeof EntityRecognizerEvaluationMetricsSchema
>

export const EntityTypesEvaluationMetricsSchema = Type.Object(
  {
    Precision: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of the usefulness of the recognizer results for a specific entity type in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. ',
        }),
      ]),
    ),
    Recall: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of how complete the recognizer results are for a specific entity type in the test data. High recall means that the recognizer returned most of the relevant results.',
        }),
      ]),
    ),
    F1Score: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A measure of how accurate the recognizer results are for a specific entity type in the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. The highest score is 1, and the worst score is 0. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityTypesEvaluationMetrics',
    description:
      'Detailed information about the accuracy of an entity recognizer for a specific entity type. ',
  },
)

export type EntityTypesEvaluationMetrics = Static<typeof EntityTypesEvaluationMetricsSchema>

export const EntityRecognizerMetadataEntityTypesListItemSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({
          description:
            'Type of entity from the list of entity types in the metadata of an entity recognizer. ',
        }),
      ]),
    ),
    EvaluationMetrics: Type.Optional(
      Type.Intersect([
        EntityTypesEvaluationMetricsSchema,
        Type.Any({
          description:
            'Detailed information about the accuracy of the entity recognizer for a specific item on the list of entity types. ',
        }),
      ]),
    ),
    NumberOfTrainMentions: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Indicates the number of times the given entity type was seen in the training data. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityRecognizerMetadataEntityTypesListItem',
    description:
      'Individual item from the list of entity types in the metadata of an entity recognizer.',
  },
)

export type EntityRecognizerMetadataEntityTypesListItem = Static<
  typeof EntityRecognizerMetadataEntityTypesListItemSchema
>

export const EntityRecognizerMetadataEntityTypesListSchema = Type.Array(
  EntityRecognizerMetadataEntityTypesListItemSchema,
  { ref: 'EntityRecognizerMetadataEntityTypesList' },
)

export type EntityRecognizerMetadataEntityTypesList = Static<
  typeof EntityRecognizerMetadataEntityTypesListSchema
>

export const EntityRecognizerMetadataSchema = Type.Object(
  {
    NumberOfTrainedDocuments: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of documents in the input data that were used to train the entity recognizer. Typically this is 80 to 90 percent of the input documents.',
        }),
      ]),
    ),
    NumberOfTestDocuments: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of documents in the input data that were used to test the entity recognizer. Typically this is 10 to 20 percent of the input documents.',
        }),
      ]),
    ),
    EvaluationMetrics: Type.Optional(
      Type.Intersect([
        EntityRecognizerEvaluationMetricsSchema,
        Type.Any({
          description: 'Detailed information about the accuracy of an entity recognizer.',
        }),
      ]),
    ),
    EntityTypes: Type.Optional(
      Type.Intersect([
        EntityRecognizerMetadataEntityTypesListSchema,
        Type.Any({ description: 'Entity types from the metadata of an entity recognizer.' }),
      ]),
    ),
  },
  {
    ref: 'EntityRecognizerMetadata',
    description: 'Detailed information about an entity recognizer.',
  },
)

export type EntityRecognizerMetadata = Static<typeof EntityRecognizerMetadataSchema>

export const EntityRecognizerOutputDataConfigSchema = Type.Object(
  {
    FlywheelStatsS3Prefix: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The Amazon S3 prefix for the data lake location of the flywheel statistics.',
        }),
      ]),
    ),
  },
  { ref: 'EntityRecognizerOutputDataConfig', description: 'Output data configuration.' },
)

export type EntityRecognizerOutputDataConfig = Static<typeof EntityRecognizerOutputDataConfigSchema>

export const EntityRecognizerPropertiesSchema = Type.Object(
  {
    EntityRecognizerArn: Type.Optional(
      Type.Intersect([
        EntityRecognizerArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            ' The language of the input documents. All documents must be in the same language. Only English ("en") is currently supported.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({ description: 'Provides the status of the entity recognizer.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: ' A description of the status of the recognizer.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the recognizer was submitted for processing.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the recognizer creation completed.' }),
      ]),
    ),
    TrainingStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that training of the entity recognizer started.' }),
      ]),
    ),
    TrainingEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that training of the entity recognizer was completed.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        EntityRecognizerInputDataConfigSchema,
        Type.Any({ description: 'The input data properties of an entity recognizer.' }),
      ]),
    ),
    RecognizerMetadata: Type.Optional(
      Type.Intersect([
        EntityRecognizerMetadataSchema,
        Type.Any({ description: ' Provides information about an entity recognizer.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your custom entity recognizer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    ModelKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        VersionNameSchema,
        Type.Any({ description: 'The version name you assigned to the entity recognizer.' }),
      ]),
    ),
    SourceModelArn: Type.Optional(
      Type.Intersect([
        EntityRecognizerArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source model. This model was imported from a different Amazon Web Services account to create the entity recognizer model in your Amazon Web Services account.',
        }),
      ]),
    ),
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        EntityRecognizerOutputDataConfigSchema,
        Type.Any({ description: 'Output data configuration.' }),
      ]),
    ),
  },
  {
    ref: 'EntityRecognizerProperties',
    description: 'Describes information about an entity recognizer.',
  },
)

export type EntityRecognizerProperties = Static<typeof EntityRecognizerPropertiesSchema>

export const DescribeEntityRecognizerResponseSchema = Type.Object(
  {
    EntityRecognizerProperties: Type.Optional(
      Type.Intersect([
        EntityRecognizerPropertiesSchema,
        Type.Any({ description: 'Describes information associated with an entity recognizer.' }),
      ]),
    ),
  },
  { ref: 'DescribeEntityRecognizerResponse' },
)

export type DescribeEntityRecognizerResponse = Static<typeof DescribeEntityRecognizerResponseSchema>

export const DescribeEntityRecognizerRequestSchema = Type.Object(
  {
    EntityRecognizerArn: Type.Intersect([
      EntityRecognizerArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
      }),
    ]),
  },
  { ref: 'DescribeEntityRecognizerRequest' },
)

export type DescribeEntityRecognizerRequest = Static<typeof DescribeEntityRecognizerRequestSchema>

export const EventTypeStringSchema = Type.String({
  ref: 'EventTypeString',
  pattern: '[A-Z_]*',
  minLength: 1,
  maxLength: 40,
})

export type EventTypeString = Static<typeof EventTypeStringSchema>

export const TargetEventTypesSchema = Type.Array(EventTypeStringSchema, {
  ref: 'TargetEventTypes',
  minItems: 1,
})

export type TargetEventTypes = Static<typeof TargetEventTypesSchema>

export const EventsDetectionJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier assigned to the events detection job.' }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the events detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:events-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:events-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name you assigned the events detection job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The current status of the events detection job.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of the events detection job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time that the events detection job was submitted for processing.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the events detection job completed.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The input data configuration that you supplied when you created the events detection job.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        OutputDataConfigSchema,
        Type.Any({
          description:
            'The output data configuration that you supplied when you created the events detection job.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code of the input documents.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    TargetEventTypes: Type.Optional(
      Type.Intersect([
        TargetEventTypesSchema,
        Type.Any({ description: 'The types of events that are detected by the job.' }),
      ]),
    ),
  },
  {
    ref: 'EventsDetectionJobProperties',
    description: 'Provides information about an events detection job.',
  },
)

export type EventsDetectionJobProperties = Static<typeof EventsDetectionJobPropertiesSchema>

export const DescribeEventsDetectionJobResponseSchema = Type.Object(
  {
    EventsDetectionJobProperties: Type.Optional(
      Type.Intersect([
        EventsDetectionJobPropertiesSchema,
        Type.Any({
          description:
            'An object that contains the properties associated with an event detection job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsDetectionJobResponse' },
)

export type DescribeEventsDetectionJobResponse = Static<
  typeof DescribeEventsDetectionJobResponseSchema
>

export const DescribeEventsDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the events detection job.' }),
    ]),
  },
  { ref: 'DescribeEventsDetectionJobRequest' },
)

export type DescribeEventsDetectionJobRequest = Static<
  typeof DescribeEventsDetectionJobRequestSchema
>

export const FlywheelStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'FlywheelStatus' },
)

export type FlywheelStatus = Static<typeof FlywheelStatusSchema>

export const FlywheelIterationIdSchema = Type.String({
  ref: 'FlywheelIterationId',
  pattern: '[0-9]{8}T[0-9]{6}Z',
  maxLength: 63,
})

export type FlywheelIterationId = Static<typeof FlywheelIterationIdSchema>

export const FlywheelPropertiesSchema = Type.Object(
  {
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
      ]),
    ),
    ActiveModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the active model version.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to access the flywheel data.',
        }),
      ]),
    ),
    TaskConfig: Type.Optional(
      Type.Intersect([
        TaskConfigSchema,
        Type.Any({
          description: 'Configuration about the custom classifier associated with the flywheel.',
        }),
      ]),
    ),
    DataLakeS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({ description: 'Amazon S3 URI of the data lake location. ' }),
      ]),
    ),
    DataSecurityConfig: Type.Optional(
      Type.Intersect([
        DataSecurityConfigSchema,
        Type.Any({ description: 'Data security configuration.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FlywheelStatusSchema,
        Type.Any({ description: 'The status of the flywheel.' }),
      ]),
    ),
    ModelType: Type.Optional(
      Type.Intersect([
        ModelTypeSchema,
        Type.Any({ description: "Model type of the flywheel's model." }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of the flywheel.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Creation time of the flywheel.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Last modified time for the flywheel.' }),
      ]),
    ),
    LatestFlywheelIteration: Type.Optional(
      Type.Intersect([
        FlywheelIterationIdSchema,
        Type.Any({ description: 'The most recent flywheel iteration.' }),
      ]),
    ),
  },
  { ref: 'FlywheelProperties', description: 'The flywheel properties.' },
)

export type FlywheelProperties = Static<typeof FlywheelPropertiesSchema>

export const DescribeFlywheelResponseSchema = Type.Object(
  {
    FlywheelProperties: Type.Optional(
      Type.Intersect([
        FlywheelPropertiesSchema,
        Type.Any({ description: 'The flywheel properties.' }),
      ]),
    ),
  },
  { ref: 'DescribeFlywheelResponse' },
)

export type DescribeFlywheelResponse = Static<typeof DescribeFlywheelResponseSchema>

export const DescribeFlywheelRequestSchema = Type.Object(
  {
    FlywheelArn: Type.Intersect([
      ComprehendFlywheelArnSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
    ]),
  },
  { ref: 'DescribeFlywheelRequest' },
)

export type DescribeFlywheelRequest = Static<typeof DescribeFlywheelRequestSchema>

export const FlywheelIterationStatusSchema = Type.Union(
  [
    Type.Literal('TRAINING'),
    Type.Literal('EVALUATING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('STOP_REQUESTED'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'FlywheelIterationStatus' },
)

export type FlywheelIterationStatus = Static<typeof FlywheelIterationStatusSchema>

export const FlywheelModelEvaluationMetricsSchema = Type.Object(
  {
    AverageF1Score: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The average F1 score from the evaluation metrics.' }),
      ]),
    ),
    AveragePrecision: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'Average precision metric for the model.' }),
      ]),
    ),
    AverageRecall: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'Average recall metric for the model.' }),
      ]),
    ),
    AverageAccuracy: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'Average accuracy metric for the model.' }),
      ]),
    ),
  },
  {
    ref: 'FlywheelModelEvaluationMetrics',
    description: 'The evaluation metrics associated with the evaluated model.',
  },
)

export type FlywheelModelEvaluationMetrics = Static<typeof FlywheelModelEvaluationMetricsSchema>

export const FlywheelIterationPropertiesSchema = Type.Object(
  {
    FlywheelArn: Type.Optional(
      Type.Intersect([ComprehendFlywheelArnSchema, Type.Any({ description: '<p/>' })]),
    ),
    FlywheelIterationId: Type.Optional(
      Type.Intersect([FlywheelIterationIdSchema, Type.Any({ description: '<p/>' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The creation start time of the flywheel iteration.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The completion time of this flywheel iteration.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FlywheelIterationStatusSchema,
        Type.Any({ description: 'The status of the flywheel iteration.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of the flywheel iteration.' }),
      ]),
    ),
    EvaluatedModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description: 'The ARN of the evaluated model associated with this flywheel iteration.',
        }),
      ]),
    ),
    EvaluatedModelMetrics: Type.Optional(FlywheelModelEvaluationMetricsSchema),
    TrainedModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description: 'The ARN of the trained model associated with this flywheel iteration.',
        }),
      ]),
    ),
    TrainedModelMetrics: Type.Optional(
      Type.Intersect([
        FlywheelModelEvaluationMetricsSchema,
        Type.Any({ description: 'The metrics associated with the trained model.' }),
      ]),
    ),
    EvaluationManifestS3Prefix: Type.Optional(
      Type.Intersect([S3UriSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  {
    ref: 'FlywheelIterationProperties',
    description: 'The configuration properties of a flywheel iteration.',
  },
)

export type FlywheelIterationProperties = Static<typeof FlywheelIterationPropertiesSchema>

export const DescribeFlywheelIterationResponseSchema = Type.Object(
  {
    FlywheelIterationProperties: Type.Optional(
      Type.Intersect([
        FlywheelIterationPropertiesSchema,
        Type.Any({ description: 'The configuration properties of a flywheel iteration.' }),
      ]),
    ),
  },
  { ref: 'DescribeFlywheelIterationResponse' },
)

export type DescribeFlywheelIterationResponse = Static<
  typeof DescribeFlywheelIterationResponseSchema
>

export const DescribeFlywheelIterationRequestSchema = Type.Object(
  {
    FlywheelArn: Type.Intersect([ComprehendFlywheelArnSchema, Type.Any({ description: '<p/>' })]),
    FlywheelIterationId: Type.Intersect([
      FlywheelIterationIdSchema,
      Type.Any({ description: '<p/>' }),
    ]),
  },
  { ref: 'DescribeFlywheelIterationRequest' },
)

export type DescribeFlywheelIterationRequest = Static<typeof DescribeFlywheelIterationRequestSchema>

export const KeyPhrasesDetectionJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier assigned to the key phrases detection job.' }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the key phrases detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:key-phrases-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:key-phrases-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name that you assigned the key phrases detection job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The current status of the key phrases detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of a job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time that the key phrases detection job was submitted for processing.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the key phrases detection job completed.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The input data configuration that you supplied when you created the key phrases detection job.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        OutputDataConfigSchema,
        Type.Any({
          description:
            'The output data configuration that you supplied when you created the key phrases detection job.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code of the input documents.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your key phrases detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'KeyPhrasesDetectionJobProperties',
    description: 'Provides information about a key phrases detection job.',
  },
)

export type KeyPhrasesDetectionJobProperties = Static<typeof KeyPhrasesDetectionJobPropertiesSchema>

export const DescribeKeyPhrasesDetectionJobResponseSchema = Type.Object(
  {
    KeyPhrasesDetectionJobProperties: Type.Optional(
      Type.Intersect([
        KeyPhrasesDetectionJobPropertiesSchema,
        Type.Any({
          description:
            'An object that contains the properties associated with a key phrases detection job. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeKeyPhrasesDetectionJobResponse' },
)

export type DescribeKeyPhrasesDetectionJobResponse = Static<
  typeof DescribeKeyPhrasesDetectionJobResponseSchema
>

export const DescribeKeyPhrasesDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartKeyPhrasesDetectionJob</code> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeKeyPhrasesDetectionJobRequest' },
)

export type DescribeKeyPhrasesDetectionJobRequest = Static<
  typeof DescribeKeyPhrasesDetectionJobRequestSchema
>

export const PiiOutputDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          '<p>When you use the <code>PiiOutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. </p> <p> For a PII entity detection job, the output file is plain text, not a compressed archive. The output file name is the same as the input file, with <code>.out</code> appended at the end. </p>',
      }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job.',
        }),
      ]),
    ),
  },
  {
    ref: 'PiiOutputDataConfig',
    description: 'Provides configuration parameters for the output of PII entity detection jobs.',
  },
)

export type PiiOutputDataConfig = Static<typeof PiiOutputDataConfigSchema>

export const ListOfPiiEntityTypesSchema = Type.Array(PiiEntityTypeSchema, {
  ref: 'ListOfPiiEntityTypes',
})

export type ListOfPiiEntityTypes = Static<typeof ListOfPiiEntityTypesSchema>

export const PiiEntitiesDetectionMaskModeSchema = Type.Union(
  [Type.Literal('MASK'), Type.Literal('REPLACE_WITH_PII_ENTITY_TYPE')],
  { ref: 'PiiEntitiesDetectionMaskMode' },
)

export type PiiEntitiesDetectionMaskMode = Static<typeof PiiEntitiesDetectionMaskModeSchema>

export const MaskCharacterSchema = Type.String({
  ref: 'MaskCharacter',
  pattern: '[!@#$%&*]',
  minLength: 1,
  maxLength: 1,
})

export type MaskCharacter = Static<typeof MaskCharacterSchema>

export const RedactionConfigSchema = Type.Object(
  {
    PiiEntityTypes: Type.Optional(
      Type.Intersect([
        ListOfPiiEntityTypesSchema,
        Type.Any({
          description:
            'An array of the types of PII entities that Amazon Comprehend detects in the input text for your request.',
        }),
      ]),
    ),
    MaskMode: Type.Optional(
      Type.Intersect([
        PiiEntitiesDetectionMaskModeSchema,
        Type.Any({
          description:
            'Specifies whether the PII entity is redacted with the mask character or the entity type.',
        }),
      ]),
    ),
    MaskCharacter: Type.Optional(
      Type.Intersect([
        MaskCharacterSchema,
        Type.Any({
          description: 'A character that replaces each character in the redacted PII entity.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedactionConfig',
    description: 'Provides configuration parameters for PII entity redaction.',
  },
)

export type RedactionConfig = Static<typeof RedactionConfigSchema>

export const PiiEntitiesDetectionModeSchema = Type.Union(
  [Type.Literal('ONLY_REDACTION'), Type.Literal('ONLY_OFFSETS')],
  { ref: 'PiiEntitiesDetectionMode' },
)

export type PiiEntitiesDetectionMode = Static<typeof PiiEntitiesDetectionModeSchema>

export const PiiEntitiesDetectionJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier assigned to the PII entities detection job.' }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the PII entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:pii-entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:pii-entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name that you assigned the PII entities detection job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The current status of the PII entities detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of a job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time that the PII entities detection job was submitted for processing.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the PII entities detection job completed.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({ description: 'The input properties for a PII entities detection job.' }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        PiiOutputDataConfigSchema,
        Type.Any({
          description:
            'The output data configuration that you supplied when you created the PII entities detection job.',
        }),
      ]),
    ),
    RedactionConfig: Type.Optional(
      Type.Intersect([
        RedactionConfigSchema,
        Type.Any({
          description:
            '<p>Provides configuration parameters for PII entity redaction.</p> <p>This parameter is required if you set the <code>Mode</code> parameter to <code>ONLY_REDACTION</code>. In that case, you must provide a <code>RedactionConfig</code> definition that includes the <code>PiiEntityTypes</code> parameter.</p>',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code of the input documents' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        PiiEntitiesDetectionModeSchema,
        Type.Any({
          description:
            'Specifies whether the output provides the locations (offsets) of PII entities or a file in which PII entities are redacted.',
        }),
      ]),
    ),
  },
  {
    ref: 'PiiEntitiesDetectionJobProperties',
    description: 'Provides information about a PII entities detection job.',
  },
)

export type PiiEntitiesDetectionJobProperties = Static<
  typeof PiiEntitiesDetectionJobPropertiesSchema
>

export const DescribePiiEntitiesDetectionJobResponseSchema = Type.Object(
  { PiiEntitiesDetectionJobProperties: Type.Optional(PiiEntitiesDetectionJobPropertiesSchema) },
  { ref: 'DescribePiiEntitiesDetectionJobResponse' },
)

export type DescribePiiEntitiesDetectionJobResponse = Static<
  typeof DescribePiiEntitiesDetectionJobResponseSchema
>

export const DescribePiiEntitiesDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Comprehend generated for the job. The operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribePiiEntitiesDetectionJobRequest' },
)

export type DescribePiiEntitiesDetectionJobRequest = Static<
  typeof DescribePiiEntitiesDetectionJobRequestSchema
>

export const DescribeResourcePolicyResponseSchema = Type.Object(
  {
    ResourcePolicy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'The JSON body of the resource-based policy.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the policy was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the policy was last modified.' }),
      ]),
    ),
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        PolicyRevisionIdSchema,
        Type.Any({
          description:
            'The revision ID of the policy. Each time you modify a policy, Amazon Comprehend assigns a new revision ID, and it deletes the prior version of the policy.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeResourcePolicyResponse' },
)

export type DescribeResourcePolicyResponse = Static<typeof DescribeResourcePolicyResponseSchema>

export const DescribeResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ComprehendModelArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the custom model version that has the resource policy.',
      }),
    ]),
  },
  { ref: 'DescribeResourcePolicyRequest' },
)

export type DescribeResourcePolicyRequest = Static<typeof DescribeResourcePolicyRequestSchema>

export const SentimentDetectionJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier assigned to the sentiment detection job.' }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name that you assigned to the sentiment detection job' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The current status of the sentiment detection job. If the status is <code>FAILED</code>, the <code>Messages</code> field shows the reason for the failure.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of a job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time that the sentiment detection job was submitted for processing.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the sentiment detection job ended.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The input data configuration that you supplied when you created the sentiment detection job.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        OutputDataConfigSchema,
        Type.Any({
          description:
            'The output data configuration that you supplied when you created the sentiment detection job.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code of the input documents.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your sentiment detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SentimentDetectionJobProperties',
    description: 'Provides information about a sentiment detection job.',
  },
)

export type SentimentDetectionJobProperties = Static<typeof SentimentDetectionJobPropertiesSchema>

export const DescribeSentimentDetectionJobResponseSchema = Type.Object(
  {
    SentimentDetectionJobProperties: Type.Optional(
      Type.Intersect([
        SentimentDetectionJobPropertiesSchema,
        Type.Any({
          description:
            'An object that contains the properties associated with a sentiment detection job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSentimentDetectionJobResponse' },
)

export type DescribeSentimentDetectionJobResponse = Static<
  typeof DescribeSentimentDetectionJobResponseSchema
>

export const DescribeSentimentDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Comprehend generated for the job. The operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeSentimentDetectionJobRequest' },
)

export type DescribeSentimentDetectionJobRequest = Static<
  typeof DescribeSentimentDetectionJobRequestSchema
>

export const TargetedSentimentDetectionJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The identifier assigned to the targeted sentiment detection job.',
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the targeted sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:targeted-sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:targeted-sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({
          description: 'The name that you assigned to the targeted sentiment detection job.',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The current status of the targeted sentiment detection job. If the status is <code>FAILED</code>, the <code>Messages</code> field shows the reason for the failure.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of a job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time that the targeted sentiment detection job was submitted for processing.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the targeted sentiment detection job ended.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(InputDataConfigSchema),
    OutputDataConfig: Type.Optional(OutputDataConfigSchema),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code of the input documents.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt the data on the storage volume attached to the ML compute instance(s) that process the targeted sentiment detection job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(VpcConfigSchema),
  },
  {
    ref: 'TargetedSentimentDetectionJobProperties',
    description: 'Provides information about a targeted sentiment detection job.',
  },
)

export type TargetedSentimentDetectionJobProperties = Static<
  typeof TargetedSentimentDetectionJobPropertiesSchema
>

export const DescribeTargetedSentimentDetectionJobResponseSchema = Type.Object(
  {
    TargetedSentimentDetectionJobProperties: Type.Optional(
      Type.Intersect([
        TargetedSentimentDetectionJobPropertiesSchema,
        Type.Any({
          description:
            'An object that contains the properties associated with a targeted sentiment detection job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTargetedSentimentDetectionJobResponse' },
)

export type DescribeTargetedSentimentDetectionJobResponse = Static<
  typeof DescribeTargetedSentimentDetectionJobResponseSchema
>

export const DescribeTargetedSentimentDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartTargetedSentimentDetectionJob</code> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeTargetedSentimentDetectionJobRequest' },
)

export type DescribeTargetedSentimentDetectionJobRequest = Static<
  typeof DescribeTargetedSentimentDetectionJobRequestSchema
>

export const TopicsDetectionJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier assigned to the topic detection job.' }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the topics detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:topics-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:topics-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name of the topic detection job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The current status of the topic detection job. If the status is <code>Failed</code>, the reason for the failure is shown in the <code>Message</code> field.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description for the status of a job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time that the topic detection job was submitted for processing.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the topic detection job was completed.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The input data configuration supplied when you created the topic detection job.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        OutputDataConfigSchema,
        Type.Any({
          description:
            'The output data configuration supplied when you created the topic detection job.',
        }),
      ]),
    ),
    NumberOfTopics: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of topics to detect supplied when you created the topic detection job. The default is 10. ',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your job data. ',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your topic detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TopicsDetectionJobProperties',
    description: 'Provides information about a topic detection job.',
  },
)

export type TopicsDetectionJobProperties = Static<typeof TopicsDetectionJobPropertiesSchema>

export const DescribeTopicsDetectionJobResponseSchema = Type.Object(
  {
    TopicsDetectionJobProperties: Type.Optional(
      Type.Intersect([
        TopicsDetectionJobPropertiesSchema,
        Type.Any({ description: 'The list of properties for the requested job.' }),
      ]),
    ),
  },
  { ref: 'DescribeTopicsDetectionJobResponse' },
)

export type DescribeTopicsDetectionJobResponse = Static<
  typeof DescribeTopicsDetectionJobResponseSchema
>

export const DescribeTopicsDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier assigned by the user to the detection job.' }),
    ]),
  },
  { ref: 'DescribeTopicsDetectionJobRequest' },
)

export type DescribeTopicsDetectionJobRequest = Static<
  typeof DescribeTopicsDetectionJobRequestSchema
>

export const DetectDominantLanguageResponseSchema = Type.Object(
  {
    Languages: Type.Optional(
      Type.Intersect([
        ListOfDominantLanguagesSchema,
        Type.Any({
          description:
            '<p>Array of languages that Amazon Comprehend detected in the input text. The array is sorted in descending order of the score (the dominant language is always the first element in the array).</p> <p>For each language, the response returns the RFC 5646 language code and the level of confidence that Amazon Comprehend has in the accuracy of its inference. For more information about RFC 5646, see <a href="https://tools.ietf.org/html/rfc5646">Tags for Identifying Languages</a> on the <i>IETF Tools</i> web site.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DetectDominantLanguageResponse' },
)

export type DetectDominantLanguageResponse = Static<typeof DetectDominantLanguageResponseSchema>

export const DetectDominantLanguageRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      CustomerInputStringSchema,
      Type.Any({
        description:
          'A UTF-8 text string. The string must contain at least 20 characters. The maximum string size is 100 KB.',
      }),
    ]),
  },
  { ref: 'DetectDominantLanguageRequest' },
)

export type DetectDominantLanguageRequest = Static<typeof DetectDominantLanguageRequestSchema>

export const BlockTypeSchema = Type.Union([Type.Literal('LINE'), Type.Literal('WORD')], {
  ref: 'BlockType',
})

export type BlockType = Static<typeof BlockTypeSchema>

export const BoundingBoxSchema = Type.Object(
  {
    Height: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The height of the bounding box as a ratio of the overall document page height.',
        }),
      ]),
    ),
    Left: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The left coordinate of the bounding box as a ratio of overall document page width.',
        }),
      ]),
    ),
    Top: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The top coordinate of the bounding box as a ratio of overall document page height.',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The width of the bounding box as a ratio of the overall document page width.',
        }),
      ]),
    ),
  },
  {
    ref: 'BoundingBox',
    description:
      '<p>The bounding box around the detected page or around an element on a document page. The left (x-coordinate) and top (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_BoundingBox.html">BoundingBox</a> in the Amazon Textract API reference.</p>',
  },
)

export type BoundingBox = Static<typeof BoundingBoxSchema>

export const PointSchema = Type.Object(
  {
    X: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The value of the X coordinate for a point on a polygon' }),
      ]),
    ),
    Y: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The value of the Y coordinate for a point on a polygon' }),
      ]),
    ),
  },
  {
    ref: 'Point',
    description:
      '<p>The X and Y coordinates of a point on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Point.html">Point</a> in the Amazon Textract API reference.</p>',
  },
)

export type Point = Static<typeof PointSchema>

export const PolygonSchema = Type.Array(PointSchema, { ref: 'Polygon' })

export type Polygon = Static<typeof PolygonSchema>

export const GeometrySchema = Type.Object(
  {
    BoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({
          description:
            'An axis-aligned coarse representation of the location of the recognized item on the document page.',
        }),
      ]),
    ),
    Polygon: Type.Optional(
      Type.Intersect([
        PolygonSchema,
        Type.Any({
          description:
            'Within the bounding box, a fine-grained polygon around the recognized item.',
        }),
      ]),
    ),
  },
  {
    ref: 'Geometry',
    description:
      '<p>Information about the location of items on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Geometry.html">Geometry</a> in the Amazon Textract API reference.</p>',
  },
)

export type Geometry = Static<typeof GeometrySchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const RelationshipTypeSchema = Type.Literal('CHILD', { ref: 'RelationshipType' })

export type RelationshipType = Static<typeof RelationshipTypeSchema>

export const RelationshipsListItemSchema = Type.Object(
  {
    Ids: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'Identifers of the child blocks.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RelationshipTypeSchema,
        Type.Any({ description: 'Only supported relationship is a child relationship.' }),
      ]),
    ),
  },
  { ref: 'RelationshipsListItem', description: 'List of child blocks for the current block.' },
)

export type RelationshipsListItem = Static<typeof RelationshipsListItemSchema>

export const ListOfRelationshipsSchema = Type.Array(RelationshipsListItemSchema, {
  ref: 'ListOfRelationships',
})

export type ListOfRelationships = Static<typeof ListOfRelationshipsSchema>

export const BlockSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Unique identifier for the block.' })]),
    ),
    BlockType: Type.Optional(
      Type.Intersect([
        BlockTypeSchema,
        Type.Any({
          description:
            "<p>The block represents a line of text or one word of text.</p> <ul> <li> <p>WORD - A word that's detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p>LINE - A string of tab-delimited, contiguous words that are detected on a document page</p> </li> </ul>",
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The word or line of text extracted from the block.' }),
      ]),
    ),
    Page: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Page number where the block appears.' }),
      ]),
    ),
    Geometry: Type.Optional(
      Type.Intersect([
        GeometrySchema,
        Type.Any({
          description: 'Co-ordinates of the rectangle or polygon that contains the text.',
        }),
      ]),
    ),
    Relationships: Type.Optional(
      Type.Intersect([
        ListOfRelationshipsSchema,
        Type.Any({
          description:
            "A list of child blocks of the current block. For example, a LINE object has child blocks for each WORD block that's part of the line of text. ",
        }),
      ]),
    ),
  },
  {
    ref: 'Block',
    description:
      '<p>Information about each word or line of text in the input document.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Block.html">Block</a> in the Amazon Textract API reference.</p>',
  },
)

export type Block = Static<typeof BlockSchema>

export const ListOfBlocksSchema = Type.Array(BlockSchema, { ref: 'ListOfBlocks' })

export type ListOfBlocks = Static<typeof ListOfBlocksSchema>

export const DetectEntitiesResponseSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Intersect([
        ListOfEntitiesSchema,
        Type.Any({
          description:
            '<p>A collection of entities identified in the input text. For each entity, the response provides the entity text, entity type, where the entity text begins and ends, and the level of confidence that Amazon Comprehend has in the detection. </p> <p>If your request uses a custom entity recognition model, Amazon Comprehend detects the entities that the model is trained to recognize. Otherwise, it detects the default entity types. For a list of default entity types, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html">Entities</a> in the Comprehend Developer Guide. </p>',
        }),
      ]),
    ),
    DocumentMetadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataSchema,
        Type.Any({
          description:
            'Information about the document, discovered during text extraction. This field is present in the response only if your request used the <code>Byte</code> parameter. ',
        }),
      ]),
    ),
    DocumentType: Type.Optional(
      Type.Intersect([
        ListOfDocumentTypeSchema,
        Type.Any({
          description:
            'The document type for each page in the input document. This field is present in the response only if your request used the <code>Byte</code> parameter. ',
        }),
      ]),
    ),
    Blocks: Type.Optional(
      Type.Intersect([
        ListOfBlocksSchema,
        Type.Any({
          description:
            '<p>Information about each block of text in the input document. Blocks are nested. A page block contains a block for each line of text, which contains a block for each word. </p> <p>The <code>Block</code> content for a Word input document does not include a <code>Geometry</code> field.</p> <p>The <code>Block</code> field is not present in the response for plain-text inputs.</p>',
        }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        ListOfErrorsSchema,
        Type.Any({
          description:
            'Page-level errors that the system detected while processing the input document. The field is empty if the system encountered no errors.',
        }),
      ]),
    ),
  },
  { ref: 'DetectEntitiesResponse' },
)

export type DetectEntitiesResponse = Static<typeof DetectEntitiesResponseSchema>

export const EntityRecognizerEndpointArnSchema = Type.String({
  ref: 'EntityRecognizerEndpointArn',
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer-endpoint/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export type EntityRecognizerEndpointArn = Static<typeof EntityRecognizerEndpointArnSchema>

export const DetectEntitiesRequestSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        CustomerInputStringSchema,
        Type.Any({
          description:
            'A UTF-8 text string. The maximum string size is 100 KB. If you enter text using this parameter, do not use the <code>Bytes</code> parameter.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            '<p>The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. If your request includes the endpoint for a custom entity recognition model, Amazon Comprehend uses the language of your custom model, and it ignores any language code that you specify here.</p> <p>All input documents must be in the same language.</p>',
        }),
      ]),
    ),
    EndpointArn: Type.Optional(
      Type.Intersect([
        EntityRecognizerEndpointArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name of an endpoint that is associated with a custom entity recognition model. Provide an endpoint if you want to detect entities by using your own custom model instead of the default model that is used by Amazon Comprehend.</p> <p>If you specify an endpoint, Amazon Comprehend uses the language of your custom model, and it ignores any language code that you provide in your request.</p> <p>For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.</p>',
        }),
      ]),
    ),
    Bytes: Type.Optional(
      Type.Intersect([
        SemiStructuredDocumentBlobSchema,
        Type.Any({
          description:
            '<p>This field applies only when you use a custom entity recognition model that was trained with PDF annotations. For other cases, enter your text input in the <code>Text</code> field.</p> <p> Use the <code>Bytes</code> parameter to input a text, PDF, Word or image file. Using a plain-text file in the <code>Bytes</code> parameter is equivelent to using the <code>Text</code> parameter (the <code>Entities</code> field in the response is identical).</p> <p>You can also use the <code>Bytes</code> parameter to input an Amazon Textract <code>DetectDocumentText</code> or <code>AnalyzeDocument</code> output file.</p> <p>Provide the input document as a sequence of base64-encoded bytes. If your code uses an Amazon Web Services SDK to detect entities, the SDK may encode the document file bytes for you. </p> <p>The maximum length of this field depends on the input document type. For details, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync.html"> Inputs for real-time custom analysis</a> in the Comprehend Developer Guide. </p> <p>If you use the <code>Bytes</code> parameter, do not use the <code>Text</code> parameter.</p>',
        }),
      ]),
    ),
    DocumentReaderConfig: Type.Optional(
      Type.Intersect([
        DocumentReaderConfigSchema,
        Type.Any({
          description:
            'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
        }),
      ]),
    ),
  },
  { ref: 'DetectEntitiesRequest' },
)

export type DetectEntitiesRequest = Static<typeof DetectEntitiesRequestSchema>

export const DetectKeyPhrasesResponseSchema = Type.Object(
  {
    KeyPhrases: Type.Optional(
      Type.Intersect([
        ListOfKeyPhrasesSchema,
        Type.Any({
          description:
            'A collection of key phrases that Amazon Comprehend identified in the input text. For each key phrase, the response provides the text of the key phrase, where the key phrase begins and ends, and the level of confidence that Amazon Comprehend has in the accuracy of the detection. ',
        }),
      ]),
    ),
  },
  { ref: 'DetectKeyPhrasesResponse' },
)

export type DetectKeyPhrasesResponse = Static<typeof DetectKeyPhrasesResponseSchema>

export const DetectKeyPhrasesRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      CustomerInputStringSchema,
      Type.Any({
        description:
          'A UTF-8 text string. The string must contain less than 100 KB of UTF-8 encoded characters.',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
    ]),
  },
  { ref: 'DetectKeyPhrasesRequest' },
)

export type DetectKeyPhrasesRequest = Static<typeof DetectKeyPhrasesRequestSchema>

export const PiiEntitySchema = Type.Object(
  {
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([PiiEntityTypeSchema, Type.Any({ description: "The entity's type." })]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The zero-based offset from the beginning of the source text to the first character in the entity.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The zero-based offset from the beginning of the source text to the last character in the entity.',
        }),
      ]),
    ),
  },
  { ref: 'PiiEntity', description: 'Provides information about a PII entity.' },
)

export type PiiEntity = Static<typeof PiiEntitySchema>

export const ListOfPiiEntitiesSchema = Type.Array(PiiEntitySchema, { ref: 'ListOfPiiEntities' })

export type ListOfPiiEntities = Static<typeof ListOfPiiEntitiesSchema>

export const DetectPiiEntitiesResponseSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Intersect([
        ListOfPiiEntitiesSchema,
        Type.Any({
          description:
            'A collection of PII entities identified in the input text. For each entity, the response provides the entity type, where the entity text begins and ends, and the level of confidence that Amazon Comprehend has in the detection.',
        }),
      ]),
    ),
  },
  { ref: 'DetectPiiEntitiesResponse' },
)

export type DetectPiiEntitiesResponse = Static<typeof DetectPiiEntitiesResponseSchema>

export const DetectPiiEntitiesRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A UTF-8 text string. The maximum string size is 100 KB.' }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. Currently, English is the only valid language.',
      }),
    ]),
  },
  { ref: 'DetectPiiEntitiesRequest' },
)

export type DetectPiiEntitiesRequest = Static<typeof DetectPiiEntitiesRequestSchema>

export const DetectSentimentResponseSchema = Type.Object(
  {
    Sentiment: Type.Optional(
      Type.Intersect([
        SentimentTypeSchema,
        Type.Any({
          description:
            'The inferred sentiment that Amazon Comprehend has the highest level of confidence in.',
        }),
      ]),
    ),
    SentimentScore: Type.Optional(
      Type.Intersect([
        SentimentScoreSchema,
        Type.Any({
          description:
            'An object that lists the sentiments, and their corresponding confidence levels.',
        }),
      ]),
    ),
  },
  { ref: 'DetectSentimentResponse' },
)

export type DetectSentimentResponse = Static<typeof DetectSentimentResponseSchema>

export const DetectSentimentRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      CustomerInputStringSchema,
      Type.Any({ description: 'A UTF-8 text string. The maximum string size is 5 KB.' }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
    ]),
  },
  { ref: 'DetectSentimentRequest' },
)

export type DetectSentimentRequest = Static<typeof DetectSentimentRequestSchema>

export const DetectSyntaxResponseSchema = Type.Object(
  {
    SyntaxTokens: Type.Optional(
      Type.Intersect([
        ListOfSyntaxTokensSchema,
        Type.Any({
          description:
            'A collection of syntax tokens describing the text. For each token, the response provides the text, the token type, where the text begins and ends, and the level of confidence that Amazon Comprehend has that the token is correct. For a list of token types, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
        }),
      ]),
    ),
  },
  { ref: 'DetectSyntaxResponse' },
)

export type DetectSyntaxResponse = Static<typeof DetectSyntaxResponseSchema>

export const DetectSyntaxRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      CustomerInputStringSchema,
      Type.Any({ description: 'A UTF-8 string. The maximum string size is 5 KB.' }),
    ]),
    LanguageCode: Type.Intersect([
      SyntaxLanguageCodeSchema,
      Type.Any({
        description:
          'The language code of the input documents. You can specify any of the following languages supported by Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), or Portuguese ("pt").',
      }),
    ]),
  },
  { ref: 'DetectSyntaxRequest' },
)

export type DetectSyntaxRequest = Static<typeof DetectSyntaxRequestSchema>

export const DetectTargetedSentimentResponseSchema = Type.Object(
  {
    Entities: Type.Optional(
      Type.Intersect([
        ListOfTargetedSentimentEntitiesSchema,
        Type.Any({
          description:
            'Targeted sentiment analysis for each of the entities identified in the input text.',
        }),
      ]),
    ),
  },
  { ref: 'DetectTargetedSentimentResponse' },
)

export type DetectTargetedSentimentResponse = Static<typeof DetectTargetedSentimentResponseSchema>

export const DetectTargetedSentimentRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      CustomerInputStringSchema,
      Type.Any({ description: 'A UTF-8 text string. The maximum string length is 5 KB.' }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. Currently, English is the only supported language.',
      }),
    ]),
  },
  { ref: 'DetectTargetedSentimentRequest' },
)

export type DetectTargetedSentimentRequest = Static<typeof DetectTargetedSentimentRequestSchema>

export const ImportModelResponseSchema = Type.Object(
  {
    ModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the custom model being imported.',
        }),
      ]),
    ),
  },
  { ref: 'ImportModelResponse' },
)

export type ImportModelResponse = Static<typeof ImportModelResponseSchema>

export const ImportModelRequestSchema = Type.Object(
  {
    SourceModelArn: Type.Intersect([
      ComprehendModelArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the custom model to import.' }),
    ]),
    ModelName: Type.Optional(
      Type.Intersect([
        ComprehendArnNameSchema,
        Type.Any({
          description:
            'The name to assign to the custom model that is created in Amazon Comprehend by this import.',
        }),
      ]),
    ),
    VersionName: Type.Optional(
      Type.Intersect([
        VersionNameSchema,
        Type.Any({
          description:
            'The version name given to the custom model that is created by this import. Version names can have a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same classifier name in the account/Region.',
        }),
      ]),
    ),
    ModelKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to use Amazon Key Management Service (KMS) to encrypt or decrypt the custom model.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the custom model that is created by this import. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
  },
  { ref: 'ImportModelRequest' },
)

export type ImportModelRequest = Static<typeof ImportModelRequestSchema>

export const DatasetPropertiesListSchema = Type.Array(DatasetPropertiesSchema, {
  ref: 'DatasetPropertiesList',
})

export type DatasetPropertiesList = Static<typeof DatasetPropertiesListSchema>

export const ListDatasetsResponseSchema = Type.Object(
  {
    DatasetPropertiesList: Type.Optional(
      Type.Intersect([
        DatasetPropertiesListSchema,
        Type.Any({ description: 'The dataset properties list.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListDatasetsResponse' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const DatasetFilterSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: 'Filter the datasets based on the dataset status.' }),
      ]),
    ),
    DatasetType: Type.Optional(
      Type.Intersect([
        DatasetTypeSchema,
        Type.Any({ description: 'Filter the datasets based on the dataset type.' }),
      ]),
    ),
    CreationTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Filter the datasets to include datasets created after the specified time.',
        }),
      ]),
    ),
    CreationTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Filter the datasets to include datasets created before the specified time.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetFilter',
    description: 'Filter the datasets based on creation time or dataset status.',
  },
)

export type DatasetFilter = Static<typeof DatasetFilterSchema>

export const MaxResultsIntegerSchema = Type.Integer({
  ref: 'MaxResultsInteger',
  minimum: 1,
  maximum: 500,
})

export type MaxResultsInteger = Static<typeof MaxResultsIntegerSchema>

export const ListDatasetsRequestSchema = Type.Object(
  {
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        DatasetFilterSchema,
        Type.Any({ description: 'Filters the datasets to be returned in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'Maximum number of results to return in a response. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetsRequest' },
)

export type ListDatasetsRequest = Static<typeof ListDatasetsRequestSchema>

export const InvalidFilterExceptionSchema = Type.Any({ ref: 'InvalidFilterException' })

export type InvalidFilterException = Static<typeof InvalidFilterExceptionSchema>

export const DocumentClassificationJobPropertiesListSchema = Type.Array(
  DocumentClassificationJobPropertiesSchema,
  { ref: 'DocumentClassificationJobPropertiesList' },
)

export type DocumentClassificationJobPropertiesList = Static<
  typeof DocumentClassificationJobPropertiesListSchema
>

export const ListDocumentClassificationJobsResponseSchema = Type.Object(
  {
    DocumentClassificationJobPropertiesList: Type.Optional(
      Type.Intersect([
        DocumentClassificationJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListDocumentClassificationJobsResponse' },
)

export type ListDocumentClassificationJobsResponse = Static<
  typeof ListDocumentClassificationJobsResponseSchema
>

export const DocumentClassificationJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'Filters on the name of the job.' })]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentClassificationJobFilter',
    description:
      'Provides information for filtering a list of document classification jobs. For more information, see the operation. You can provide only one filter parameter in each request.',
  },
)

export type DocumentClassificationJobFilter = Static<typeof DocumentClassificationJobFilterSchema>

export const ListDocumentClassificationJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        DocumentClassificationJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListDocumentClassificationJobsRequest' },
)

export type ListDocumentClassificationJobsRequest = Static<
  typeof ListDocumentClassificationJobsRequestSchema
>

export const DocumentClassifierSummarySchema = Type.Object(
  {
    DocumentClassifierName: Type.Optional(
      Type.Intersect([
        ComprehendArnNameSchema,
        Type.Any({ description: 'The name that you assigned the document classifier.' }),
      ]),
    ),
    NumberOfVersions: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of versions you created.' }),
      ]),
    ),
    LatestVersionCreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time that the latest document classifier version was submitted for processing.',
        }),
      ]),
    ),
    LatestVersionName: Type.Optional(
      Type.Intersect([
        VersionNameSchema,
        Type.Any({
          description: 'The version name you assigned to the latest document classifier version.',
        }),
      ]),
    ),
    LatestVersionStatus: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({ description: 'Provides the status of the latest document classifier version.' }),
      ]),
    ),
  },
  {
    ref: 'DocumentClassifierSummary',
    description: 'Describes information about a document classifier and its versions.',
  },
)

export type DocumentClassifierSummary = Static<typeof DocumentClassifierSummarySchema>

export const DocumentClassifierSummariesListSchema = Type.Array(DocumentClassifierSummarySchema, {
  ref: 'DocumentClassifierSummariesList',
})

export type DocumentClassifierSummariesList = Static<typeof DocumentClassifierSummariesListSchema>

export const ListDocumentClassifierSummariesResponseSchema = Type.Object(
  {
    DocumentClassifierSummariesList: Type.Optional(
      Type.Intersect([
        DocumentClassifierSummariesListSchema,
        Type.Any({ description: 'The list of summaries of document classifiers.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListDocumentClassifierSummariesResponse' },
)

export type ListDocumentClassifierSummariesResponse = Static<
  typeof ListDocumentClassifierSummariesResponseSchema
>

export const ListDocumentClassifierSummariesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return on each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListDocumentClassifierSummariesRequest' },
)

export type ListDocumentClassifierSummariesRequest = Static<
  typeof ListDocumentClassifierSummariesRequestSchema
>

export const DocumentClassifierPropertiesListSchema = Type.Array(
  DocumentClassifierPropertiesSchema,
  { ref: 'DocumentClassifierPropertiesList' },
)

export type DocumentClassifierPropertiesList = Static<typeof DocumentClassifierPropertiesListSchema>

export const ListDocumentClassifiersResponseSchema = Type.Object(
  {
    DocumentClassifierPropertiesList: Type.Optional(
      Type.Intersect([
        DocumentClassifierPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListDocumentClassifiersResponse' },
)

export type ListDocumentClassifiersResponse = Static<typeof ListDocumentClassifiersResponseSchema>

export const DocumentClassifierFilterSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({ description: 'Filters the list of classifiers based on status.' }),
      ]),
    ),
    DocumentClassifierName: Type.Optional(
      Type.Intersect([
        ComprehendArnNameSchema,
        Type.Any({ description: 'The name that you assigned to the document classifier' }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of classifiers based on the time that the classifier was submitted for processing. Returns only classifiers submitted before the specified time. Classifiers are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of classifiers based on the time that the classifier was submitted for processing. Returns only classifiers submitted after the specified time. Classifiers are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentClassifierFilter',
    description:
      'Provides information for filtering a list of document classifiers. You can only specify one filtering parameter in a request. For more information, see the <code>ListDocumentClassifiers</code> operation.',
  },
)

export type DocumentClassifierFilter = Static<typeof DocumentClassifierFilterSchema>

export const ListDocumentClassifiersRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        DocumentClassifierFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListDocumentClassifiersRequest' },
)

export type ListDocumentClassifiersRequest = Static<typeof ListDocumentClassifiersRequestSchema>

export const DominantLanguageDetectionJobPropertiesListSchema = Type.Array(
  DominantLanguageDetectionJobPropertiesSchema,
  { ref: 'DominantLanguageDetectionJobPropertiesList' },
)

export type DominantLanguageDetectionJobPropertiesList = Static<
  typeof DominantLanguageDetectionJobPropertiesListSchema
>

export const ListDominantLanguageDetectionJobsResponseSchema = Type.Object(
  {
    DominantLanguageDetectionJobPropertiesList: Type.Optional(
      Type.Intersect([
        DominantLanguageDetectionJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListDominantLanguageDetectionJobsResponse' },
)

export type ListDominantLanguageDetectionJobsResponse = Static<
  typeof ListDominantLanguageDetectionJobsResponseSchema
>

export const DominantLanguageDetectionJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'Filters on the name of the job.' })]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'DominantLanguageDetectionJobFilter',
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  },
)

export type DominantLanguageDetectionJobFilter = Static<
  typeof DominantLanguageDetectionJobFilterSchema
>

export const ListDominantLanguageDetectionJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        DominantLanguageDetectionJobFilterSchema,
        Type.Any({
          description:
            'Filters that jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListDominantLanguageDetectionJobsRequest' },
)

export type ListDominantLanguageDetectionJobsRequest = Static<
  typeof ListDominantLanguageDetectionJobsRequestSchema
>

export const EndpointPropertiesListSchema = Type.Array(EndpointPropertiesSchema, {
  ref: 'EndpointPropertiesList',
})

export type EndpointPropertiesList = Static<typeof EndpointPropertiesListSchema>

export const ListEndpointsResponseSchema = Type.Object(
  {
    EndpointPropertiesList: Type.Optional(
      Type.Intersect([
        EndpointPropertiesListSchema,
        Type.Any({
          description:
            'Displays a list of endpoint properties being retrieved by the service in response to the request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListEndpointsResponse' },
)

export type ListEndpointsResponse = Static<typeof ListEndpointsResponseSchema>

export const EndpointFilterSchema = Type.Object(
  {
    ModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EndpointStatusSchema,
        Type.Any({
          description:
            'Specifies the status of the endpoint being returned. Possible values are: Creating, Ready, Updating, Deleting, Failed.',
        }),
      ]),
    ),
    CreationTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Specifies a date before which the returned endpoint or endpoints were created.',
        }),
      ]),
    ),
    CreationTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Specifies a date after which the returned endpoint or endpoints were created.',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointFilter',
    description:
      'The filter used to determine which endpoints are returned. You can filter jobs on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
  },
)

export type EndpointFilter = Static<typeof EndpointFilterSchema>

export const ListEndpointsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        EndpointFilterSchema,
        Type.Any({
          description:
            'Filters the endpoints that are returned. You can filter endpoints on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListEndpointsRequest' },
)

export type ListEndpointsRequest = Static<typeof ListEndpointsRequestSchema>

export const EntitiesDetectionJobPropertiesListSchema = Type.Array(
  EntitiesDetectionJobPropertiesSchema,
  { ref: 'EntitiesDetectionJobPropertiesList' },
)

export type EntitiesDetectionJobPropertiesList = Static<
  typeof EntitiesDetectionJobPropertiesListSchema
>

export const ListEntitiesDetectionJobsResponseSchema = Type.Object(
  {
    EntitiesDetectionJobPropertiesList: Type.Optional(
      Type.Intersect([
        EntitiesDetectionJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListEntitiesDetectionJobsResponse' },
)

export type ListEntitiesDetectionJobsResponse = Static<
  typeof ListEntitiesDetectionJobsResponseSchema
>

export const EntitiesDetectionJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'Filters on the name of the job.' })]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'EntitiesDetectionJobFilter',
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  },
)

export type EntitiesDetectionJobFilter = Static<typeof EntitiesDetectionJobFilterSchema>

export const ListEntitiesDetectionJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        EntitiesDetectionJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListEntitiesDetectionJobsRequest' },
)

export type ListEntitiesDetectionJobsRequest = Static<typeof ListEntitiesDetectionJobsRequestSchema>

export const EntityRecognizerSummarySchema = Type.Object(
  {
    RecognizerName: Type.Optional(
      Type.Intersect([
        ComprehendArnNameSchema,
        Type.Any({ description: ' The name that you assigned the entity recognizer.' }),
      ]),
    ),
    NumberOfVersions: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: ' The number of versions you created.' }),
      ]),
    ),
    LatestVersionCreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The time that the latest entity recognizer version was submitted for processing.',
        }),
      ]),
    ),
    LatestVersionName: Type.Optional(
      Type.Intersect([
        VersionNameSchema,
        Type.Any({
          description: ' The version name you assigned to the latest entity recognizer version.',
        }),
      ]),
    ),
    LatestVersionStatus: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({ description: ' Provides the status of the latest entity recognizer version.' }),
      ]),
    ),
  },
  {
    ref: 'EntityRecognizerSummary',
    description: ' Describes the information about an entity recognizer and its versions.',
  },
)

export type EntityRecognizerSummary = Static<typeof EntityRecognizerSummarySchema>

export const EntityRecognizerSummariesListSchema = Type.Array(EntityRecognizerSummarySchema, {
  ref: 'EntityRecognizerSummariesList',
})

export type EntityRecognizerSummariesList = Static<typeof EntityRecognizerSummariesListSchema>

export const ListEntityRecognizerSummariesResponseSchema = Type.Object(
  {
    EntityRecognizerSummariesList: Type.Optional(
      Type.Intersect([
        EntityRecognizerSummariesListSchema,
        Type.Any({ description: 'The list entity recognizer summaries.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListEntityRecognizerSummariesResponse' },
)

export type ListEntityRecognizerSummariesResponse = Static<
  typeof ListEntityRecognizerSummariesResponseSchema
>

export const ListEntityRecognizerSummariesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return on each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListEntityRecognizerSummariesRequest' },
)

export type ListEntityRecognizerSummariesRequest = Static<
  typeof ListEntityRecognizerSummariesRequestSchema
>

export const EntityRecognizerPropertiesListSchema = Type.Array(EntityRecognizerPropertiesSchema, {
  ref: 'EntityRecognizerPropertiesList',
})

export type EntityRecognizerPropertiesList = Static<typeof EntityRecognizerPropertiesListSchema>

export const ListEntityRecognizersResponseSchema = Type.Object(
  {
    EntityRecognizerPropertiesList: Type.Optional(
      Type.Intersect([
        EntityRecognizerPropertiesListSchema,
        Type.Any({ description: 'The list of properties of an entity recognizer.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListEntityRecognizersResponse' },
)

export type ListEntityRecognizersResponse = Static<typeof ListEntityRecognizersResponseSchema>

export const EntityRecognizerFilterSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({ description: 'The status of an entity recognizer.' }),
      ]),
    ),
    RecognizerName: Type.Optional(
      Type.Intersect([
        ComprehendArnNameSchema,
        Type.Any({ description: 'The name that you assigned the entity recognizer.' }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of entities based on the time that the list was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of entities based on the time that the list was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityRecognizerFilter',
    description:
      'Provides information for filtering a list of entity recognizers. You can only specify one filtering parameter in a request. For more information, see the <code>ListEntityRecognizers</code> operation./&gt;',
  },
)

export type EntityRecognizerFilter = Static<typeof EntityRecognizerFilterSchema>

export const ListEntityRecognizersRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        EntityRecognizerFilterSchema,
        Type.Any({
          description:
            'Filters the list of entities returned. You can filter on <code>Status</code>, <code>SubmitTimeBefore</code>, or <code>SubmitTimeAfter</code>. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: ' The maximum number of results to return on each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListEntityRecognizersRequest' },
)

export type ListEntityRecognizersRequest = Static<typeof ListEntityRecognizersRequestSchema>

export const EventsDetectionJobPropertiesListSchema = Type.Array(
  EventsDetectionJobPropertiesSchema,
  { ref: 'EventsDetectionJobPropertiesList' },
)

export type EventsDetectionJobPropertiesList = Static<typeof EventsDetectionJobPropertiesListSchema>

export const ListEventsDetectionJobsResponseSchema = Type.Object(
  {
    EventsDetectionJobPropertiesList: Type.Optional(
      Type.Intersect([
        EventsDetectionJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListEventsDetectionJobsResponse' },
)

export type ListEventsDetectionJobsResponse = Static<typeof ListEventsDetectionJobsResponseSchema>

export const EventsDetectionJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'Filters on the name of the events detection job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventsDetectionJobFilter',
    description: 'Provides information for filtering a list of event detection jobs.',
  },
)

export type EventsDetectionJobFilter = Static<typeof EventsDetectionJobFilterSchema>

export const ListEventsDetectionJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        EventsDetectionJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in each page.' }),
      ]),
    ),
  },
  { ref: 'ListEventsDetectionJobsRequest' },
)

export type ListEventsDetectionJobsRequest = Static<typeof ListEventsDetectionJobsRequestSchema>

export const FlywheelIterationPropertiesListSchema = Type.Array(FlywheelIterationPropertiesSchema, {
  ref: 'FlywheelIterationPropertiesList',
})

export type FlywheelIterationPropertiesList = Static<typeof FlywheelIterationPropertiesListSchema>

export const ListFlywheelIterationHistoryResponseSchema = Type.Object(
  {
    FlywheelIterationPropertiesList: Type.Optional(
      Type.Intersect([
        FlywheelIterationPropertiesListSchema,
        Type.Any({ description: 'List of flywheel iteration properties' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Next token' })]),
    ),
  },
  { ref: 'ListFlywheelIterationHistoryResponse' },
)

export type ListFlywheelIterationHistoryResponse = Static<
  typeof ListFlywheelIterationHistoryResponseSchema
>

export const FlywheelIterationFilterSchema = Type.Object(
  {
    CreationTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filter the flywheel iterations to include iterations created after the specified time.',
        }),
      ]),
    ),
    CreationTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filter the flywheel iterations to include iterations created before the specified time.',
        }),
      ]),
    ),
  },
  {
    ref: 'FlywheelIterationFilter',
    description: 'Filter the flywheel iterations based on creation time.',
  },
)

export type FlywheelIterationFilter = Static<typeof FlywheelIterationFilterSchema>

export const ListFlywheelIterationHistoryRequestSchema = Type.Object(
  {
    FlywheelArn: Type.Intersect([
      ComprehendFlywheelArnSchema,
      Type.Any({ description: 'The ARN of the flywheel.' }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        FlywheelIterationFilterSchema,
        Type.Any({ description: 'Filter the flywheel iteration history based on creation time.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Next token' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({ description: 'Maximum number of iteration history results to return' }),
      ]),
    ),
  },
  { ref: 'ListFlywheelIterationHistoryRequest' },
)

export type ListFlywheelIterationHistoryRequest = Static<
  typeof ListFlywheelIterationHistoryRequestSchema
>

export const FlywheelSummarySchema = Type.Object(
  {
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      ]),
    ),
    ActiveModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({ description: 'ARN of the active model version for the flywheel.' }),
      ]),
    ),
    DataLakeS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({ description: 'Amazon S3 URI of the data lake location. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FlywheelStatusSchema,
        Type.Any({ description: 'The status of the flywheel.' }),
      ]),
    ),
    ModelType: Type.Optional(
      Type.Intersect([
        ModelTypeSchema,
        Type.Any({ description: "Model type of the flywheel's model." }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of the flywheel.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Creation time of the flywheel.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Last modified time for the flywheel.' }),
      ]),
    ),
    LatestFlywheelIteration: Type.Optional(
      Type.Intersect([
        FlywheelIterationIdSchema,
        Type.Any({ description: 'The most recent flywheel iteration.' }),
      ]),
    ),
  },
  { ref: 'FlywheelSummary', description: 'Flywheel summary information.' },
)

export type FlywheelSummary = Static<typeof FlywheelSummarySchema>

export const FlywheelSummaryListSchema = Type.Array(FlywheelSummarySchema, {
  ref: 'FlywheelSummaryList',
})

export type FlywheelSummaryList = Static<typeof FlywheelSummaryListSchema>

export const ListFlywheelsResponseSchema = Type.Object(
  {
    FlywheelSummaryList: Type.Optional(
      Type.Intersect([
        FlywheelSummaryListSchema,
        Type.Any({
          description:
            'A list of flywheel properties retrieved by the service in response to the request. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListFlywheelsResponse' },
)

export type ListFlywheelsResponse = Static<typeof ListFlywheelsResponseSchema>

export const FlywheelFilterSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        FlywheelStatusSchema,
        Type.Any({ description: 'Filter the flywheels based on the flywheel status.' }),
      ]),
    ),
    CreationTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filter the flywheels to include flywheels created after the specified time.',
        }),
      ]),
    ),
    CreationTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filter the flywheels to include flywheels created before the specified time.',
        }),
      ]),
    ),
  },
  {
    ref: 'FlywheelFilter',
    description: 'Filter the flywheels based on creation time or flywheel status.',
  },
)

export type FlywheelFilter = Static<typeof FlywheelFilterSchema>

export const ListFlywheelsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        FlywheelFilterSchema,
        Type.Any({
          description:
            'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'Maximum number of results to return in a response. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListFlywheelsRequest' },
)

export type ListFlywheelsRequest = Static<typeof ListFlywheelsRequestSchema>

export const KeyPhrasesDetectionJobPropertiesListSchema = Type.Array(
  KeyPhrasesDetectionJobPropertiesSchema,
  { ref: 'KeyPhrasesDetectionJobPropertiesList' },
)

export type KeyPhrasesDetectionJobPropertiesList = Static<
  typeof KeyPhrasesDetectionJobPropertiesListSchema
>

export const ListKeyPhrasesDetectionJobsResponseSchema = Type.Object(
  {
    KeyPhrasesDetectionJobPropertiesList: Type.Optional(
      Type.Intersect([
        KeyPhrasesDetectionJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListKeyPhrasesDetectionJobsResponse' },
)

export type ListKeyPhrasesDetectionJobsResponse = Static<
  typeof ListKeyPhrasesDetectionJobsResponseSchema
>

export const KeyPhrasesDetectionJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'Filters on the name of the job.' })]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'KeyPhrasesDetectionJobFilter',
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  },
)

export type KeyPhrasesDetectionJobFilter = Static<typeof KeyPhrasesDetectionJobFilterSchema>

export const ListKeyPhrasesDetectionJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        KeyPhrasesDetectionJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListKeyPhrasesDetectionJobsRequest' },
)

export type ListKeyPhrasesDetectionJobsRequest = Static<
  typeof ListKeyPhrasesDetectionJobsRequestSchema
>

export const PiiEntitiesDetectionJobPropertiesListSchema = Type.Array(
  PiiEntitiesDetectionJobPropertiesSchema,
  { ref: 'PiiEntitiesDetectionJobPropertiesList' },
)

export type PiiEntitiesDetectionJobPropertiesList = Static<
  typeof PiiEntitiesDetectionJobPropertiesListSchema
>

export const ListPiiEntitiesDetectionJobsResponseSchema = Type.Object(
  {
    PiiEntitiesDetectionJobPropertiesList: Type.Optional(
      Type.Intersect([
        PiiEntitiesDetectionJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListPiiEntitiesDetectionJobsResponse' },
)

export type ListPiiEntitiesDetectionJobsResponse = Static<
  typeof ListPiiEntitiesDetectionJobsResponseSchema
>

export const PiiEntitiesDetectionJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'Filters on the name of the job.' })]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'PiiEntitiesDetectionJobFilter',
    description: 'Provides information for filtering a list of PII entity detection jobs.',
  },
)

export type PiiEntitiesDetectionJobFilter = Static<typeof PiiEntitiesDetectionJobFilterSchema>

export const ListPiiEntitiesDetectionJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        PiiEntitiesDetectionJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in each page.' }),
      ]),
    ),
  },
  { ref: 'ListPiiEntitiesDetectionJobsRequest' },
)

export type ListPiiEntitiesDetectionJobsRequest = Static<
  typeof ListPiiEntitiesDetectionJobsRequestSchema
>

export const SentimentDetectionJobPropertiesListSchema = Type.Array(
  SentimentDetectionJobPropertiesSchema,
  { ref: 'SentimentDetectionJobPropertiesList' },
)

export type SentimentDetectionJobPropertiesList = Static<
  typeof SentimentDetectionJobPropertiesListSchema
>

export const ListSentimentDetectionJobsResponseSchema = Type.Object(
  {
    SentimentDetectionJobPropertiesList: Type.Optional(
      Type.Intersect([
        SentimentDetectionJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListSentimentDetectionJobsResponse' },
)

export type ListSentimentDetectionJobsResponse = Static<
  typeof ListSentimentDetectionJobsResponseSchema
>

export const SentimentDetectionJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'Filters on the name of the job.' })]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'SentimentDetectionJobFilter',
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  },
)

export type SentimentDetectionJobFilter = Static<typeof SentimentDetectionJobFilterSchema>

export const ListSentimentDetectionJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        SentimentDetectionJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListSentimentDetectionJobsRequest' },
)

export type ListSentimentDetectionJobsRequest = Static<
  typeof ListSentimentDetectionJobsRequestSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource you are querying.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags associated with the Amazon Comprehend resource being queried. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ComprehendArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource you are querying. ',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TargetedSentimentDetectionJobPropertiesListSchema = Type.Array(
  TargetedSentimentDetectionJobPropertiesSchema,
  { ref: 'TargetedSentimentDetectionJobPropertiesList' },
)

export type TargetedSentimentDetectionJobPropertiesList = Static<
  typeof TargetedSentimentDetectionJobPropertiesListSchema
>

export const ListTargetedSentimentDetectionJobsResponseSchema = Type.Object(
  {
    TargetedSentimentDetectionJobPropertiesList: Type.Optional(
      Type.Intersect([
        TargetedSentimentDetectionJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListTargetedSentimentDetectionJobsResponse' },
)

export type ListTargetedSentimentDetectionJobsResponse = Static<
  typeof ListTargetedSentimentDetectionJobsResponseSchema
>

export const TargetedSentimentDetectionJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'Filters on the name of the job.' })]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetedSentimentDetectionJobFilter',
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the <code>ListTargetedSentimentDetectionJobs</code> operation.',
  },
)

export type TargetedSentimentDetectionJobFilter = Static<
  typeof TargetedSentimentDetectionJobFilterSchema
>

export const ListTargetedSentimentDetectionJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        TargetedSentimentDetectionJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListTargetedSentimentDetectionJobsRequest' },
)

export type ListTargetedSentimentDetectionJobsRequest = Static<
  typeof ListTargetedSentimentDetectionJobsRequestSchema
>

export const TopicsDetectionJobPropertiesListSchema = Type.Array(
  TopicsDetectionJobPropertiesSchema,
  { ref: 'TopicsDetectionJobPropertiesList' },
)

export type TopicsDetectionJobPropertiesList = Static<typeof TopicsDetectionJobPropertiesListSchema>

export const ListTopicsDetectionJobsResponseSchema = Type.Object(
  {
    TopicsDetectionJobPropertiesList: Type.Optional(
      Type.Intersect([
        TopicsDetectionJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListTopicsDetectionJobsResponse' },
)

export type ListTopicsDetectionJobsResponse = Static<typeof ListTopicsDetectionJobsResponseSchema>

export const TopicsDetectionJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(Type.Intersect([JobNameSchema, Type.Any({ description: '<p/>' })])),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list of topic detection jobs based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Only returns jobs submitted before the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Only returns jobs submitted after the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
  },
  {
    ref: 'TopicsDetectionJobFilter',
    description:
      'Provides information for filtering topic detection jobs. For more information, see .',
  },
)

export type TopicsDetectionJobFilter = Static<typeof TopicsDetectionJobFilterSchema>

export const ListTopicsDetectionJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        TopicsDetectionJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListTopicsDetectionJobsRequest' },
)

export type ListTopicsDetectionJobsRequest = Static<typeof ListTopicsDetectionJobsRequestSchema>

export const PutResourcePolicyResponseSchema = Type.Object(
  {
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        PolicyRevisionIdSchema,
        Type.Any({
          description:
            'The revision ID of the policy. Each time you modify a policy, Amazon Comprehend assigns a new revision ID, and it deletes the prior version of the policy.',
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyResponse' },
)

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ComprehendModelArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the custom model to attach the policy to.',
      }),
    ]),
    ResourcePolicy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          '<p>The JSON resource-based policy to attach to your custom model. Provide your JSON as a UTF-8 encoded string without line breaks. To provide valid JSON for your policy, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
      }),
    ]),
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        PolicyRevisionIdSchema,
        Type.Any({
          description:
            "The revision ID that Amazon Comprehend assigned to the policy that you are updating. If you are creating a new policy that has no prior version, don't use this parameter. Amazon Comprehend creates the revision ID for you.",
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const StartDocumentClassificationJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of the job, use this identifier with the <code>DescribeDocumentClassificationJob</code> operation.',
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the document classification job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:document-classification-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the job:</p> <ul> <li> <p>SUBMITTED - The job has been received and queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. For details, use the <code>DescribeDocumentClassificationJob</code> operation.</p> </li> <li> <p>STOP_REQUESTED - Amazon Comprehend has received a stop request for the job and is processing the request.</p> </li> <li> <p>STOPPED - The job was successfully stopped without completing.</p> </li> </ul>',
        }),
      ]),
    ),
    DocumentClassifierArn: Type.Optional(
      Type.Intersect([
        DocumentClassifierArnSchema,
        Type.Any({ description: 'The ARN of the custom classification model.' }),
      ]),
    ),
  },
  { ref: 'StartDocumentClassificationJobResponse' },
)

export type StartDocumentClassificationJobResponse = Static<
  typeof StartDocumentClassificationJobResponseSchema
>

export const StartDocumentClassificationJobRequestSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    DocumentClassifierArn: Type.Optional(
      Type.Intersect([
        DocumentClassifierArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the document classifier to use to process the job.',
        }),
      ]),
    ),
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files.' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your document classification job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the document classification job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Number (ARN) of the flywheel associated with the model to use.',
        }),
      ]),
    ),
  },
  { ref: 'StartDocumentClassificationJobRequest' },
)

export type StartDocumentClassificationJobRequest = Static<
  typeof StartDocumentClassificationJobRequestSchema
>

export const StartDominantLanguageDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the dominant language detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:dominant-language-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:dominant-language-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StartDominantLanguageDetectionJobResponse' },
)

export type StartDominantLanguageDetectionJobResponse = Static<
  typeof StartDominantLanguageDetectionJobResponseSchema
>

export const StartDominantLanguageDetectionJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files.' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'An identifier for the job.' })]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your dominant language detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the dominant language detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
  },
  { ref: 'StartDominantLanguageDetectionJobRequest' },
)

export type StartDominantLanguageDetectionJobRequest = Static<
  typeof StartDominantLanguageDetectionJobRequestSchema
>

export const StartEntitiesDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of job, use this identifier with the operation.',
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> <li> <p>STOP_REQUESTED - Amazon Comprehend has received a stop request for the job and is processing the request.</p> </li> <li> <p>STOPPED - The job was successfully stopped without completing.</p> </li> </ul>',
        }),
      ]),
    ),
    EntityRecognizerArn: Type.Optional(
      Type.Intersect([
        EntityRecognizerArnSchema,
        Type.Any({ description: 'The ARN of the custom entity recognition model.' }),
      ]),
    ),
  },
  { ref: 'StartEntitiesDetectionJobResponse' },
)

export type StartEntitiesDetectionJobResponse = Static<
  typeof StartEntitiesDetectionJobResponseSchema
>

export const StartEntitiesDetectionJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files.' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    EntityRecognizerArn: Type.Optional(
      Type.Intersect([
        EntityRecognizerArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies the specific entity recognizer to be used by the <code>StartEntitiesDetectionJob</code>. This ARN is optional and is only used for a custom entity recognition job.',
        }),
      ]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. All documents must be in the same language. You can specify any of the languages supported by Amazon Comprehend. If custom entities recognition is used, this parameter is ignored and the language used for training the model is used instead.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your entity detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the entities detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Number (ARN) of the flywheel associated with the model to use.',
        }),
      ]),
    ),
  },
  { ref: 'StartEntitiesDetectionJobRequest' },
)

export type StartEntitiesDetectionJobRequest = Static<typeof StartEntitiesDetectionJobRequestSchema>

export const StartEventsDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            "An unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the events detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:events-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:events-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The status of the events detection job.' }),
      ]),
    ),
  },
  { ref: 'StartEventsDetectionJobResponse' },
)

export type StartEventsDetectionJobResponse = Static<typeof StartEventsDetectionJobResponseSchema>

export const StartEventsDetectionJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files.' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The identifier of the events detection job.' }),
      ]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({ description: 'The language code of the input documents.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "An unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    TargetEventTypes: Type.Intersect([
      TargetEventTypesSchema,
      Type.Any({ description: 'The types of events to detect in the input documents.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the events detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
  },
  { ref: 'StartEventsDetectionJobRequest' },
)

export type StartEventsDetectionJobRequest = Static<typeof StartEventsDetectionJobRequestSchema>

export const StartFlywheelIterationResponseSchema = Type.Object(
  {
    FlywheelArn: Type.Optional(
      Type.Intersect([ComprehendFlywheelArnSchema, Type.Any({ description: '<p/>' })]),
    ),
    FlywheelIterationId: Type.Optional(
      Type.Intersect([FlywheelIterationIdSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'StartFlywheelIterationResponse' },
)

export type StartFlywheelIterationResponse = Static<typeof StartFlywheelIterationResponseSchema>

export const StartFlywheelIterationRequestSchema = Type.Object(
  {
    FlywheelArn: Type.Intersect([
      ComprehendFlywheelArnSchema,
      Type.Any({ description: 'The ARN of the flywheel.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
  },
  { ref: 'StartFlywheelIterationRequest' },
)

export type StartFlywheelIterationRequest = Static<typeof StartFlywheelIterationRequestSchema>

export const StartKeyPhrasesDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the key phrase detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:key-phrases-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:key-phrases-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StartKeyPhrasesDetectionJobResponse' },
)

export type StartKeyPhrasesDetectionJobResponse = Static<
  typeof StartKeyPhrasesDetectionJobResponseSchema
>

export const StartKeyPhrasesDetectionJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files.' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            ' Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your key phrases detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the key phrases detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
  },
  { ref: 'StartKeyPhrasesDetectionJobRequest' },
)

export type StartKeyPhrasesDetectionJobRequest = Static<
  typeof StartKeyPhrasesDetectionJobRequestSchema
>

export const StartPiiEntitiesDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier generated for the job.' }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the PII entity detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:pii-entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:pii-entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([JobStatusSchema, Type.Any({ description: 'The status of the job.' })]),
    ),
  },
  { ref: 'StartPiiEntitiesDetectionJobResponse' },
)

export type StartPiiEntitiesDetectionJobResponse = Static<
  typeof StartPiiEntitiesDetectionJobResponseSchema
>

export const StartPiiEntitiesDetectionJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'The input properties for a PII entities detection job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({
        description:
          'Provides conﬁguration parameters for the output of PII entity detection jobs.',
      }),
    ]),
    Mode: Type.Intersect([
      PiiEntitiesDetectionModeSchema,
      Type.Any({
        description:
          'Specifies whether the output provides the locations (offsets) of PII entities or a file in which PII entities are redacted.',
      }),
    ]),
    RedactionConfig: Type.Optional(
      Type.Intersect([
        RedactionConfigSchema,
        Type.Any({
          description:
            '<p>Provides configuration parameters for PII entity redaction.</p> <p>This parameter is required if you set the <code>Mode</code> parameter to <code>ONLY_REDACTION</code>. In that case, you must provide a <code>RedactionConfig</code> definition that includes the <code>PiiEntityTypes</code> parameter.</p>',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. Currently, English is the only valid language.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the PII entities detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
  },
  { ref: 'StartPiiEntitiesDetectionJobRequest' },
)

export type StartPiiEntitiesDetectionJobRequest = Static<
  typeof StartPiiEntitiesDetectionJobRequestSchema
>

export const StartSentimentDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StartSentimentDetectionJobResponse' },
)

export type StartSentimentDetectionJobResponse = Static<
  typeof StartSentimentDetectionJobResponseSchema
>

export const StartSentimentDetectionJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files. ' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your sentiment detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the sentiment detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
  },
  { ref: 'StartSentimentDetectionJobRequest' },
)

export type StartSentimentDetectionJobRequest = Static<
  typeof StartSentimentDetectionJobRequestSchema
>

export const StartTargetedSentimentDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribeTargetedSentimentDetectionJob</code> operation.',
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the targeted sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:targeted-sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:targeted-sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the <code>DescribeTargetedSentimentDetectionJob</code> operation.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StartTargetedSentimentDetectionJobResponse' },
)

export type StartTargetedSentimentDetectionJobResponse = Static<
  typeof StartTargetedSentimentDetectionJobResponseSchema
>

export const StartTargetedSentimentDetectionJobRequestSchema = Type.Object(
  {
    InputDataConfig: InputDataConfigSchema,
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files. ' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions.html#auth-role-permissions">Role-based permissions</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. Currently, English is the only supported language.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(VpcConfigSchema),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the targeted sentiment detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
  },
  { ref: 'StartTargetedSentimentDetectionJobRequest' },
)

export type StartTargetedSentimentDetectionJobRequest = Static<
  typeof StartTargetedSentimentDetectionJobRequestSchema
>

export const StartTopicsDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of the job, use this identifier with the <code>DescribeTopicDetectionJob</code> operation.',
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        ComprehendArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the topics detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:topics-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the job: </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the <code>DescribeTopicDetectionJob</code> operation.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StartTopicsDetectionJobResponse' },
)

export type StartTopicsDetectionJobResponse = Static<typeof StartTopicsDetectionJobResponseSchema>

export const NumberOfTopicsIntegerSchema = Type.Integer({
  ref: 'NumberOfTopicsInteger',
  minimum: 1,
  maximum: 100,
})

export type NumberOfTopicsInteger = Static<typeof NumberOfTopicsIntegerSchema>

export const StartTopicsDetectionJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({
        description:
          'Specifies where to send the output files. The output is a compressed archive with two files, <code>topic-terms.csv</code> that lists the terms associated with each topic, and <code>doc-topics.csv</code> that lists the documents associated with each topic',
      }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    NumberOfTopics: Type.Optional(
      Type.Intersect([
        NumberOfTopicsIntegerSchema,
        Type.Any({ description: 'The number of topics to detect.' }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your topic detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to associate with the topics detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
      ]),
    ),
  },
  { ref: 'StartTopicsDetectionJobRequest' },
)

export type StartTopicsDetectionJobRequest = Static<typeof StartTopicsDetectionJobRequestSchema>

export const StopDominantLanguageDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier of the dominant language detection job to stop.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopDominantLanguageDetectionJob</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StopDominantLanguageDetectionJobResponse' },
)

export type StopDominantLanguageDetectionJobResponse = Static<
  typeof StopDominantLanguageDetectionJobResponseSchema
>

export const StopDominantLanguageDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the dominant language detection job to stop.' }),
    ]),
  },
  { ref: 'StopDominantLanguageDetectionJobRequest' },
)

export type StopDominantLanguageDetectionJobRequest = Static<
  typeof StopDominantLanguageDetectionJobRequestSchema
>

export const StopEntitiesDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier of the entities detection job to stop.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopEntitiesDetectionJob</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StopEntitiesDetectionJobResponse' },
)

export type StopEntitiesDetectionJobResponse = Static<typeof StopEntitiesDetectionJobResponseSchema>

export const StopEntitiesDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the entities detection job to stop.' }),
    ]),
  },
  { ref: 'StopEntitiesDetectionJobRequest' },
)

export type StopEntitiesDetectionJobRequest = Static<typeof StopEntitiesDetectionJobRequestSchema>

export const StopEventsDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier of the events detection job to stop.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The status of the events detection job.' }),
      ]),
    ),
  },
  { ref: 'StopEventsDetectionJobResponse' },
)

export type StopEventsDetectionJobResponse = Static<typeof StopEventsDetectionJobResponseSchema>

export const StopEventsDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the events detection job to stop.' }),
    ]),
  },
  { ref: 'StopEventsDetectionJobRequest' },
)

export type StopEventsDetectionJobRequest = Static<typeof StopEventsDetectionJobRequestSchema>

export const StopKeyPhrasesDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier of the key phrases detection job to stop.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopKeyPhrasesDetectionJob</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StopKeyPhrasesDetectionJobResponse' },
)

export type StopKeyPhrasesDetectionJobResponse = Static<
  typeof StopKeyPhrasesDetectionJobResponseSchema
>

export const StopKeyPhrasesDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the key phrases detection job to stop.' }),
    ]),
  },
  { ref: 'StopKeyPhrasesDetectionJobRequest' },
)

export type StopKeyPhrasesDetectionJobRequest = Static<
  typeof StopKeyPhrasesDetectionJobRequestSchema
>

export const StopPiiEntitiesDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier of the PII entities detection job to stop.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The status of the PII entities detection job.' }),
      ]),
    ),
  },
  { ref: 'StopPiiEntitiesDetectionJobResponse' },
)

export type StopPiiEntitiesDetectionJobResponse = Static<
  typeof StopPiiEntitiesDetectionJobResponseSchema
>

export const StopPiiEntitiesDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the PII entities detection job to stop.' }),
    ]),
  },
  { ref: 'StopPiiEntitiesDetectionJobRequest' },
)

export type StopPiiEntitiesDetectionJobRequest = Static<
  typeof StopPiiEntitiesDetectionJobRequestSchema
>

export const StopSentimentDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier of the sentiment detection job to stop.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopSentimentDetectionJob</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StopSentimentDetectionJobResponse' },
)

export type StopSentimentDetectionJobResponse = Static<
  typeof StopSentimentDetectionJobResponseSchema
>

export const StopSentimentDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the sentiment detection job to stop.' }),
    ]),
  },
  { ref: 'StopSentimentDetectionJobRequest' },
)

export type StopSentimentDetectionJobRequest = Static<typeof StopSentimentDetectionJobRequestSchema>

export const StopTargetedSentimentDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The identifier of the targeted sentiment detection job to stop.',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopSentimentDetectionJob</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StopTargetedSentimentDetectionJobResponse' },
)

export type StopTargetedSentimentDetectionJobResponse = Static<
  typeof StopTargetedSentimentDetectionJobResponseSchema
>

export const StopTargetedSentimentDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the targeted sentiment detection job to stop.' }),
    ]),
  },
  { ref: 'StopTargetedSentimentDetectionJobRequest' },
)

export type StopTargetedSentimentDetectionJobRequest = Static<
  typeof StopTargetedSentimentDetectionJobRequestSchema
>

export const StopTrainingDocumentClassifierResponseSchema = Type.Object(
  {},
  { ref: 'StopTrainingDocumentClassifierResponse' },
)

export type StopTrainingDocumentClassifierResponse = Static<
  typeof StopTrainingDocumentClassifierResponseSchema
>

export const StopTrainingDocumentClassifierRequestSchema = Type.Object(
  {
    DocumentClassifierArn: Type.Intersect([
      DocumentClassifierArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the document classifier currently being trained.',
      }),
    ]),
  },
  { ref: 'StopTrainingDocumentClassifierRequest' },
)

export type StopTrainingDocumentClassifierRequest = Static<
  typeof StopTrainingDocumentClassifierRequestSchema
>

export const StopTrainingEntityRecognizerResponseSchema = Type.Object(
  {},
  { ref: 'StopTrainingEntityRecognizerResponse' },
)

export type StopTrainingEntityRecognizerResponse = Static<
  typeof StopTrainingEntityRecognizerResponseSchema
>

export const StopTrainingEntityRecognizerRequestSchema = Type.Object(
  {
    EntityRecognizerArn: Type.Intersect([
      EntityRecognizerArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the entity recognizer currently being trained.',
      }),
    ]),
  },
  { ref: 'StopTrainingEntityRecognizerRequest' },
)

export type StopTrainingEntityRecognizerRequest = Static<
  typeof StopTrainingEntityRecognizerRequestSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ComprehendArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource to which you want to associate the tags. ',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'Tags being associated with a specific Amazon Comprehend resource. There can be a maximum of 50 tags (both existing and pending) associated with a specific resource. ',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ComprehendArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) of the given Amazon Comprehend resource from which you want to remove the tags. ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'The initial part of a key-value pair that forms a tag being removed from a given resource. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. Keys must be unique and cannot be duplicated for a particular resource. ',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const TooManyTagKeysExceptionSchema = Type.Any({ ref: 'TooManyTagKeysException' })

export type TooManyTagKeysException = Static<typeof TooManyTagKeysExceptionSchema>

export const UpdateEndpointResponseSchema = Type.Object(
  {
    DesiredModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the new model.' }),
      ]),
    ),
  },
  { ref: 'UpdateEndpointResponse' },
)

export type UpdateEndpointResponse = Static<typeof UpdateEndpointResponseSchema>

export const UpdateEndpointRequestSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      ComprehendEndpointArnSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the endpoint being updated.' }),
    ]),
    DesiredModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({
          description: 'The ARN of the new model to use when updating an existing endpoint.',
        }),
      ]),
    ),
    DesiredInferenceUnits: Type.Optional(
      Type.Intersect([
        InferenceUnitsIntegerSchema,
        Type.Any({
          description:
            ' The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
        }),
      ]),
    ),
    DesiredDataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'Data access role ARN to use in case the new model is encrypted with a customer CMK.',
        }),
      ]),
    ),
    FlywheelArn: Type.Optional(
      Type.Intersect([
        ComprehendFlywheelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      ]),
    ),
  },
  { ref: 'UpdateEndpointRequest' },
)

export type UpdateEndpointRequest = Static<typeof UpdateEndpointRequestSchema>

export const UpdateFlywheelResponseSchema = Type.Object(
  {
    FlywheelProperties: Type.Optional(
      Type.Intersect([
        FlywheelPropertiesSchema,
        Type.Any({ description: 'The flywheel properties.' }),
      ]),
    ),
  },
  { ref: 'UpdateFlywheelResponse' },
)

export type UpdateFlywheelResponse = Static<typeof UpdateFlywheelResponseSchema>

export const UpdateDataSecurityConfigSchema = Type.Object(
  {
    ModelKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    VolumeKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description: 'ID for the KMS key that Amazon Comprehend uses to encrypt the volume.',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(VpcConfigSchema),
  },
  { ref: 'UpdateDataSecurityConfig', description: 'Data security configuration.' },
)

export type UpdateDataSecurityConfig = Static<typeof UpdateDataSecurityConfigSchema>

export const UpdateFlywheelRequestSchema = Type.Object(
  {
    FlywheelArn: Type.Intersect([
      ComprehendFlywheelArnSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the flywheel to update.' }),
    ]),
    ActiveModelArn: Type.Optional(
      Type.Intersect([
        ComprehendModelArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the active model version.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to access the flywheel data.',
        }),
      ]),
    ),
    DataSecurityConfig: Type.Optional(
      Type.Intersect([
        UpdateDataSecurityConfigSchema,
        Type.Any({ description: 'Flywheel data security configuration.' }),
      ]),
    ),
  },
  { ref: 'UpdateFlywheelRequest' },
)

export type UpdateFlywheelRequest = Static<typeof UpdateFlywheelRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
